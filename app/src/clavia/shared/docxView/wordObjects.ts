// Ours (loop3 bug hunt, 2026-11-17): things Word draws in a body that docx-preview 0.4.1 drops or
// draws another way, made drawable in the file's markup before it is parsed. Pure string passes on
// word/document.xml; each one leaves a file without its markup as it is, byte for byte.
//   an embedded object (w:object: a spreadsheet, a Visio drawing) shown as its preview picture
//   a table laid out right to left (w:bidiVisual), its first column at the right
//   a chart's or SmartArt's words, which are not drawn, counted so the "may not match" note shows
import { withFallbacksOnly, type TextCheck } from '@/clavia/shared/docxText'

const EMU_PER_PT = 12700
const PT_PER_UNIT: Record<string, number> = { pt: 1, in: 72, cm: 72 / 2.54, mm: 72 / 25.4, px: 0.75, pc: 12, emu: 1 / EMU_PER_PT }

/** A VML length ("144pt", "2in", "96px", "1.5cm") in points; undefined when it is not one. */
export function vmlPoints(value: string | undefined): number | undefined {
  const m = /^\s*(-?\d+(?:\.\d+)?)\s*(pt|in|cm|mm|px|pc|emu)?\s*$/i.exec(value ?? '')
  if (!m) return undefined
  const n = Number(m[1]) * PT_PER_UNIT[(m[2] ?? 'px').toLowerCase()]
  return Number.isFinite(n) && n > 0 ? n : undefined
}

const attrOf = (tag: string, name: string) => new RegExp(`\\s${name}="([^"]*)"`).exec(tag)?.[1]

const PIC = 'http://schemas.openxmlformats.org/drawingml/2006/picture'
const DML = 'http://schemas.openxmlformats.org/drawingml/2006/main'
const WP = 'http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing'

/** An inline DrawingML picture of the image `relId`, `w` by `h` points: what docx-preview draws as an <img>. */
function inlinePicture(relId: string, w: number, h: number, id: number): string {
  const cx = Math.round(w * EMU_PER_PT)
  const cy = Math.round(h * EMU_PER_PT)
  return (
    `<w:drawing><wp:inline xmlns:wp="${WP}" distT="0" distB="0" distL="0" distR="0"><wp:extent cx="${cx}" cy="${cy}"/><wp:docPr id="${id}" name="Object ${id}"/>` +
    `<a:graphic xmlns:a="${DML}"><a:graphicData uri="${PIC}"><pic:pic xmlns:pic="${PIC}"><pic:nvPicPr><pic:cNvPr id="${id}" name="Object ${id}"/><pic:cNvPicPr/></pic:nvPicPr>` +
    `<pic:blipFill><a:blip r:embed="${relId}"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill>` +
    `<pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="${cx}" cy="${cy}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing>`
  )
}

const OBJECT = /<w:object\b[^>]*?(?:\/>|>[\s\S]*?<\/w:object>)/g

/** A picture a browser draws: not Word's own metafiles (WMF, EMF), which an <img> shows as broken. */
export const DRAWABLE_PICTURE = /\.(?:png|jpe?g|gif|bmp|webp|svg)$/i

/**
 * Each embedded object (w:object) as the picture Word shows for it: its v:imagedata, at the size of
 * its v:shape (or the object's own w:dxaOrig and w:dyaOrig). docx-preview drops a w:object whole, so
 * the object left a gap between the words around it. An object with no picture, or whose picture
 * `drawable` refuses (a metafile, a relationship that leads nowhere), is left as it is.
 */
export function oleObjectPictures(xml: string, drawable: (relId: string) => boolean = () => true): string {
  if (!xml.includes('<w:object')) return xml
  const room = textBoxPt(xml)
  let id = 0x4c420000
  return xml.replace(OBJECT, (object) => {
    const data = /<v:imagedata\b[^>]*>/.exec(object)?.[0]
    const relId = data && (attrOf(data, 'r:id') ?? attrOf(data, 'o:relid'))
    if (!relId || !drawable(relId)) return object
    const shape = /<v:shape\b[^>]*>/.exec(object)?.[0] ?? ''
    const style = attrOf(shape, 'style') ?? ''
    const css = (name: string) => new RegExp(`(?:^|;)\\s*${name}\\s*:\\s*([^;]+)`, 'i').exec(style)?.[1]
    const open = /^<w:object\b[^>]*>/.exec(object)?.[0] ?? ''
    const twips = (name: string) => {
      const n = Number(attrOf(open, name))
      return Number.isFinite(n) && n > 0 ? n / 20 : undefined
    }
    const w = vmlPoints(css('width')) ?? twips('w:dxaOrig')
    const h = vmlPoints(css('height')) ?? twips('w:dyaOrig')
    if (!w || !h) return object
    // never wider or taller than the text: a picture past the page's edge would be cut off
    const scale = Math.min(1, room.width ? room.width / w : 1, room.height ? room.height / h : 1)
    return inlinePicture(relId, w * scale, h * scale, ++id)
  })
}

/**
 * The smallest text box of the body's sections, in points: page width less its side margins, page
 * height less its top and bottom ones. `textWidthPt` is its width.
 */
export function textBoxPt(xml: string): { width?: number; height?: number } {
  const out: { width?: number; height?: number } = {}
  for (const [sect] of xml.matchAll(/<w:sectPr\b[\s\S]*?<\/w:sectPr>/g)) {
    const size = /<w:pgSz\b[^>]*>/.exec(sect)?.[0] ?? ''
    const margins = /<w:pgMar\b[^>]*>/.exec(sect)?.[0] ?? ''
    const side = (name: string) => Math.abs(Number(attrOf(margins, name) ?? 0) || 0)
    const width = (Number(attrOf(size, 'w:w')) - side('w:left') - side('w:right') - side('w:gutter')) / 20
    const height = (Number(attrOf(size, 'w:h')) - side('w:top') - side('w:bottom')) / 20
    if (width > 0 && (out.width === undefined || width < out.width)) out.width = width
    if (height > 0 && (out.height === undefined || height < out.height)) out.height = height
  }
  return out
}

/** The narrowest text width of the body's sections (page width less its side margins), in points. */
export const textWidthPt = (xml: string): number | undefined => textBoxPt(xml).width

/**
 * A table laid out right to left (w:bidiVisual in its w:tblPr) handed to docx-preview as a right to
 * left direction (w:bidi, which it reads as `direction: rtl`), so its first column is drawn at the
 * right as Word draws it. Its cells' own words keep their direction (FRAME_STYLE, render.ts).
 */
export function visualRtlTables(xml: string): string {
  if (!xml.includes('<w:bidiVisual')) return xml
  return xml.replace(/<w:bidiVisual\b([^>]*?)\/>/g, (tag, attrs: string) => (/w:val="(?:0|false|off)"/.test(attrs) ? tag : '<w:bidi/>'))
}

/**
 * The markup of the body passes above, in one call: unchanged when it has none of their markup. An
 * object's picture is drawn only when the body's relationships lead to a picture a browser draws.
 */
export async function drawableObjects(
  xml: string,
  read: (path: string) => Promise<string | undefined>,
  exists: (path: string) => boolean = () => true,
): Promise<string> {
  let out = xml
  if (out.includes('<w:object')) {
    const targets = relationshipTargets((await read('word/_rels/document.xml.rels')) ?? '')
    out = oleObjectPictures(out, (id) => {
      const path = targets.get(id)
      return path !== undefined && DRAWABLE_PICTURE.test(path) && exists(path)
    })
  }
  return visualRtlTables(out)
}

const RELATIONSHIP = /<Relationship\b[^>]*>/g

/** A part's relationships (word/_rels/document.xml.rels): id to the part's path in the package. */
export function relationshipTargets(relsXml: string, base = 'word/'): Map<string, string> {
  const out = new Map<string, string>()
  for (const [tag] of relsXml.matchAll(RELATIONSHIP)) {
    const id = attrOf(tag, 'Id')
    const target = attrOf(tag, 'Target')
    if (!id || !target || attrOf(tag, 'TargetMode') === 'External') continue
    out.set(id, target.startsWith('/') ? target.slice(1) : normalize(base + target))
  }
  return out
}

function normalize(path: string): string {
  const out: string[] = []
  for (const part of path.split('/')) {
    if (part === '..') out.pop()
    else if (part !== '.' && part !== '') out.push(part)
  }
  return out.join('/')
}

/**
 * The relationship ids of the charts (c:chart r:id) and SmartArt data (dgm:relIds r:dm) the body
 * shows: the ones docx-preview draws as an empty box. One kept only in an mc:Choice, beside a
 * Fallback picture docx-preview draws instead, is not one of them.
 */
export function undrawnObjectRefs(documentXml: string): string[] {
  if (!/<(?:c:chart|dgm:relIds)\b/.test(documentXml)) return []
  const body = withFallbacksOnly(documentXml.match(/<w:body>([\s\S]*)<\/w:body>/)?.[1] ?? '')
  const out: string[] = []
  for (const [tag] of body.matchAll(/<(?:c:chart|dgm:relIds)\b[^>]*>/g)) {
    const id = tag.startsWith('<c:') ? attrOf(tag, 'r:id') : attrOf(tag, 'r:dm')
    if (id) out.push(id)
  }
  return out
}

const ENTITY: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" }

/** The words a chart or a SmartArt data part holds: its a:t runs and its cached c:v values. */
export function objectPartText(partXml: string): string {
  const words: string[] = []
  for (const m of partXml.matchAll(/<(a:t|c:v)\b[^>]*>([^<]*)<\/\1>/g)) {
    const text = m[2].replace(/&(amp|lt|gt|quot|apos);/g, (_, e: string) => ENTITY[e]).trim()
    if (text) words.push(text)
  }
  return words.join(' ')
}

/**
 * The words of the charts and SmartArt the body shows, which docx-preview draws as an empty box:
 * read from their parts through the body's relationships. Empty when there are none.
 */
export async function undrawnObjectText(documentXml: string, read: (path: string) => Promise<string | undefined>): Promise<string> {
  const refs = undrawnObjectRefs(documentXml)
  if (refs.length === 0) return ''
  const targets = relationshipTargets((await read('word/_rels/document.xml.rels')) ?? '')
  const words: string[] = []
  for (const id of refs) {
    const path = targets.get(id)
    const part = path ? await read(path) : undefined
    const text = part ? objectPartText(part) : ''
    if (text) words.push(text)
  }
  return words.join(' ')
}

/**
 * The text check with the undrawn objects' words counted: when they have any, the drawn pages do not
 * show every word of the file, so the check says so (the "may not match" note) even when the body's
 * own words all match.
 */
export function withUndrawnText(check: TextCheck, undrawn: string): TextCheck {
  if (!check.same || !undrawn) return check
  return { same: false, at: 0, expected: undrawn.slice(0, 50), drawn: '' }
}
