// Ours: a header's or footer's floating pictures (a logo) placed where Word places them, and its
// WordArt watermark ("DRAFT") drawn faded behind the page's words. docx-preview floats every
// floating picture to the left, whatever its offset, inside the header's flow (so a header with a
// logo grew and pushed the body down), and draws a VML watermark as an empty shape: its words are
// lost. Both are read here from the part's own xml and set on docx-preview's parsed tree, before
// it is drawn; a header is drawn on every page of its section, so they repeat with it.

const EMU_PER_PT = 12700

export interface Axis {
  /** what the place is measured from: page, margin, column, paragraph, line… (Word's relativeFrom) */
  from: string
  /** points from there, or a side to align to */
  offset?: number
  align?: string
}

export interface Anchor {
  h: Axis
  v: Axis
  width: number
  height: number
}

export interface Watermark {
  text: string
  fill: string
  opacity: number
  font?: string
  rotation: number
  width: number
  height: number
  /** centred on the page's margins, as Word's watermark gallery places it */
  center: boolean
}

/** The page a header's art is placed on, in points: its size and margins. */
export interface PageBox {
  width: number
  height: number
  left: number
  right: number
  top: number
  bottom: number
  header: number
  footer: number
}

const unescapeXml = (text: string) =>
  text.replace(/&(quot|apos|lt|gt|amp|#(\d+)|#x([0-9a-f]+));/gi, (all, name: string, dec?: string, hex?: string) => {
    if (dec) return String.fromCodePoint(Number(dec))
    if (hex) return String.fromCodePoint(Number.parseInt(hex, 16))
    return { quot: '"', apos: "'", lt: '<', gt: '>', amp: '&' }[name.toLowerCase()] ?? all
  })

/**
 * Each `<tag …>…</tag>` in `xml`: its open tag's attributes and its inner text, in one pass. A
 * crafted part with an open tag and no close cannot make this scan the rest of the part again
 * for each one (a lazy regular expression would, and stall on a large part).
 */
function* elements(xml: string, tag: string): Generator<[attrs: string, inner: string]> {
  const open = `<${tag}`
  const close = `</${tag}>`
  let at = xml.indexOf(open)
  while (at !== -1) {
    const after = xml.charCodeAt(at + open.length)
    // the whole name: <v:shape, not <v:shapetype
    if (after === 62 /* > */ || after === 32 || after === 9 || after === 10 || after === 13 || after === 47 /* / */) {
      const head = xml.indexOf('>', at)
      if (head === -1) return
      const end = xml.indexOf(close, head)
      if (end === -1) return
      yield [xml.slice(at + open.length, head), xml.slice(head + 1, end)]
      at = xml.indexOf(open, end + close.length)
    } else at = xml.indexOf(open, at + open.length)
  }
}

/** No page is larger than this (Word's own limit is 22 inches): a larger size is a crafted one. */
const MAX_PT = 22 * 72
const clamp = (n: number) => Math.max(-MAX_PT, Math.min(MAX_PT, n))

/**
 * A VML colour as a colour and nothing else: `#rgb`, `#rrggbb` or a colour's name; VML adds a
 * palette index after a space (`#c0c0c0 [3212]`). Anything else (a url(), an expression) is silver.
 */
export function colour(value: string | undefined): string {
  const first = value?.trim().split(/\s/)[0] ?? ''
  return /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i.test(first) || /^[a-z]{3,20}$/i.test(first) ? first : 'silver'
}

const round = (n: number) => Math.round(n * 100) / 100

function axis(xml: string, tag: 'positionH' | 'positionV'): Axis {
  const m = new RegExp(`<wp:${tag}\\b[^>]*?relativeFrom="(\\w+)"[^>]*>([\\s\\S]*?)</wp:${tag}>`).exec(xml)
  if (!m) return { from: 'column', offset: 0 }
  const offset = /<wp:posOffset>\s*(-?\d+)\s*<\/wp:posOffset>/.exec(m[2])
  if (offset) return { from: m[1], offset: round(clamp(Number(offset[1]) / EMU_PER_PT)) }
  const align = /<wp:align>\s*(\w+)\s*<\/wp:align>/.exec(m[2])
  return align ? { from: m[1], align: align[1] } : { from: m[1], offset: 0 }
}

/**
 * Each floating picture of a header or footer part (wp:anchor), by the relationship id of its image:
 * where it is placed and its size, in points. A picture shown inline is left out (drawn in its line).
 */
export function anchorsInPart(xml: string): Map<string, Anchor> {
  const out = new Map<string, Anchor>()
  for (const [, inner] of elements(xml, 'wp:anchor')) {
    const extent = /<wp:extent\b[^>]*?cx="(\d+)"[^>]*?cy="(\d+)"/.exec(inner)
    const anchor: Anchor = {
      h: axis(inner, 'positionH'),
      v: axis(inner, 'positionV'),
      width: extent ? round(clamp(Number(extent[1]) / EMU_PER_PT)) : 0,
      height: extent ? round(clamp(Number(extent[2]) / EMU_PER_PT)) : 0,
    }
    for (const blip of inner.matchAll(/<a:blip\b[^>]*?r:embed="([^"]+)"/g)) if (!out.has(blip[1])) out.set(blip[1], anchor)
  }
  return out
}

const attrOf = (tag: string, name: string) => {
  const m = new RegExp(`\\s${name}="([^"]*)"`).exec(tag)
  return m ? unescapeXml(m[1]) : undefined
}
const styleValue = (style: string, name: string) => new RegExp(`(?:^|;)\\s*${name}\\s*:\\s*([^;]+)`).exec(style)?.[1].trim()
const points = (value: string | undefined) => (value?.endsWith('pt') ? Number.parseFloat(value) : value?.endsWith('in') ? Number.parseFloat(value) * 72 : Number.NaN)

/**
 * Each WordArt watermark of a header part (a VML shape with a text path, as Word's Watermark menu
 * writes it), keyed by the shape's style text: docx-preview keeps that text, word for word, on the
 * shape it parses, which is how the two are matched.
 */
export function watermarksInPart(xml: string): Map<string, Watermark> {
  const out = new Map<string, Watermark>()
  for (const [attrs, inner] of elements(xml, 'v:shape')) {
    const path = /<v:textpath\b[^>]*>/.exec(inner)?.[0]
    if (!path) continue
    const text = attrOf(path, 'string')
    const style = attrOf(attrs, 'style')
    if (!text?.trim() || !style) continue
    const width = points(styleValue(style, 'width'))
    const height = points(styleValue(style, 'height'))
    if (!(width > 0) || !(height > 0)) continue
    const fill = /<v:fill\b[^>]*>/.exec(inner)?.[0]
    const opacity = Number.parseFloat(fill ? attrOf(fill, 'opacity') ?? '' : '')
    const font = styleValue(attrOf(path, 'style') ?? '', 'font-family')?.replace(/^["']|["']$/g, '')
    out.set(style, {
      text: text.trim(),
      fill: colour(attrOf(attrs, 'fillcolor')),
      opacity: Number.isFinite(opacity) ? Math.min(1, Math.max(0, opacity)) : 0.5,
      font: font?.replace(/[^\w .-]/g, '').trim() || undefined,
      rotation: Number.parseFloat(styleValue(style, 'rotation') ?? '') || 0,
      width: Math.min(width, MAX_PT),
      height: Math.min(height, MAX_PT),
      center: styleValue(style, 'mso-position-horizontal') === 'center',
    })
  }
  return out
}

/** Points from the page's left edge where a picture of `width` begins, on the horizontal axis. */
function fromLeft(h: Axis, width: number, page: PageBox): number {
  const pageBased = h.from === 'page'
  const start = pageBased ? 0 : page.left
  const span = pageBased ? page.width : page.width - page.left - page.right
  if (h.align === 'right' || h.align === 'outside') return start + span - width
  if (h.align === 'center') return start + (span - width) / 2
  return start + (h.offset ?? 0)
}

/** Where a floating picture is drawn: on the page (from the page or margins), or by its paragraph. */
export function anchorStyle(given: Anchor, page: PageBox): Record<string, string> {
  // never larger than the page it is on
  const anchor = { ...given, width: Math.min(given.width, page.width), height: Math.min(given.height, page.height) }
  const size = { width: `${anchor.width}pt`, height: `${anchor.height}pt` }
  const left = fromLeft(anchor.h, anchor.width, page)
  const pageTop: Record<string, number> = { page: 0, margin: page.top, topMargin: 0 }
  if (anchor.v.from in pageTop) {
    let top = pageTop[anchor.v.from] + (anchor.v.offset ?? 0)
    if (anchor.v.align === 'bottom') top = (anchor.v.from === 'page' ? page.height : page.height - page.bottom) - anchor.height
    else if (anchor.v.align === 'center') top = (anchor.v.from === 'page' ? page.height : page.height + page.top - page.bottom) / 2 - anchor.height / 2
    return { position: 'absolute', left: `${round(left)}pt`, top: `${round(top)}pt`, ...size }
  }
  // from its paragraph or line: an empty box where the paragraph is, the picture drawn out of it
  return { position: 'relative', display: 'inline-block', width: '0', height: '0', left: `${round(left - page.left)}pt`, top: `${anchor.v.offset ?? 0}pt`, 'vertical-align': 'top' }
}

/** The watermark's own box: the page's (or margins') centre, turned, drawn faded and behind the body. */
export function watermarkStyle(given: Watermark, page: PageBox): string {
  const mark = { ...given, width: Math.min(given.width, page.width), height: Math.min(given.height, page.height) }
  const left = mark.center ? page.left + (page.width - page.left - page.right - mark.width) / 2 : page.left
  const top = page.top + (page.height - page.top - page.bottom - mark.height) / 2
  return [
    'position:absolute',
    `left:${round(left)}pt`,
    `top:${round(top)}pt`,
    `width:${mark.width}pt`,
    `height:${mark.height}pt`,
    mark.rotation ? `transform:rotate(${mark.rotation}deg)` : '',
    'overflow:visible',
    'pointer-events:none',
    'z-index:0',
  ]
    .filter(Boolean)
    .join(';')
}

/** on a placed picture's or watermark's box: drawn as a span (finishHeaderArt), then removed */
export const ART_CLASS = 'lbx-header-art'
/** with ART_CLASS, on a picture placed on the page: docx-preview draws every picture's box `position: relative`, so this is set again after */
export const ON_PAGE_CLASS = 'lbx-header-art-page'

interface Node {
  type?: string
  tagName?: string
  className?: string
  cssStyle?: Record<string, string>
  cssStyleText?: string
  attrs?: Record<string, string>
  src?: string
  text?: string
  children?: Node[]
}

const pointsOf = (value: unknown, fallback: number) => {
  const n = typeof value === 'string' ? points(value) : Number.NaN
  return Number.isFinite(n) ? n : fallback
}

/** The page the body's last section sets, in points; Word's A4 defaults where it says nothing. */
export function pageBoxOf(document: unknown): PageBox {
  const props = (document as { documentPart?: { body?: { props?: { pageSize?: Record<string, unknown>; pageMargins?: Record<string, unknown> } } } }).documentPart?.body?.props
  const size = props?.pageSize ?? {}
  const margins = props?.pageMargins ?? {}
  return {
    width: pointsOf(size.width, 595.3),
    height: pointsOf(size.height, 841.9),
    left: pointsOf(margins.left, 72),
    right: pointsOf(margins.right, 72),
    top: pointsOf(margins.top, 72),
    bottom: pointsOf(margins.bottom, 72),
    header: pointsOf(margins.header, 36),
    footer: pointsOf(margins.footer, 36),
  }
}

const addClass = (node: Node, name = ART_CLASS) => {
  node.className = node.className ? `${node.className} ${name}` : name
}

/**
 * Sets each header and footer part's floating pictures and watermarks on docx-preview's parsed
 * tree (before it is drawn). `readPart` gives a part's xml by its path in the file.
 */
export async function placeHeaderArt(document: unknown, readPart: (path: string) => Promise<string | undefined>, page = pageBoxOf(document)): Promise<void> {
  const parts = ((document as { parts?: { path?: string; rootElement?: Node }[] }).parts ?? []).filter(
    (part) => part.path && (part.rootElement?.type === 'header' || part.rootElement?.type === 'footer'),
  )
  for (const part of parts) {
    const xml = await readPart(part.path!)
    if (!xml || !/<wp:anchor\b|<v:textpath\b/.test(xml)) continue
    const anchors = anchorsInPart(xml)
    const marks = watermarksInPart(xml)
    const visit = (node: Node, parent: Node | undefined, depth: number) => {
      if (depth > 64) return
      if (node.type === 'drawing') {
        const image = node.children?.find((c) => c.type === 'image')
        const anchor = image?.src ? anchors.get(image.src) : undefined
        if (anchor) {
          const { float: _float, ...rest } = node.cssStyle ?? {}
          node.cssStyle = { ...rest, ...anchorStyle(anchor, page) }
          addClass(node)
          if (node.cssStyle.position === 'absolute') addClass(node, ON_PAGE_CLASS)
        }
        return
      }
      if (node.type === 'vmlElement' && node.cssStyleText) {
        const mark = marks.get(node.cssStyleText)
        if (mark) {
          node.cssStyleText = watermarkStyle(mark, page)
          node.tagName = 'text'
          const px = (pt: number) => String(round((pt * 96) / 72))
          node.attrs = {
            x: '50%',
            y: '50%',
            'text-anchor': 'middle',
            'dominant-baseline': 'central',
            fill: mark.fill,
            'fill-opacity': String(mark.opacity),
            'font-size': px(Math.min(mark.height, page.height) * 0.8),
            textLength: px(Math.min(mark.width, page.width)),
            lengthAdjust: 'spacingAndGlyphs',
            ...(mark.font ? { 'font-family': mark.font } : {}),
          }
          node.children = [{ type: 'text', text: mark.text }]
          if (parent?.type === 'vmlPicture') addClass(parent)
          return
        }
      }
      for (const child of node.children ?? []) visit(child, node, depth + 1)
    }
    if (part.rootElement) visit(part.rootElement, undefined, 0)
  }
}

/**
 * docx-preview draws a picture's box as a <div> inside its paragraph; the frame's parse closes the
 * paragraph before it, and the header gains an empty line. A placed one is drawn as a span instead,
 * and one placed on the page is set back to its place there.
 */
export function finishHeaderArt(root: ParentNode): void {
  for (const box of root.querySelectorAll(`div.${ART_CLASS}`)) {
    const span = box.ownerDocument.createElement('span')
    for (const attr of box.attributes) span.setAttribute(attr.name, attr.value)
    span.classList.remove(ART_CLASS)
    if (span.classList.contains(ON_PAGE_CLASS)) {
      span.classList.remove(ON_PAGE_CLASS)
      span.style.position = 'absolute'
      span.style.display = 'block'
    }
    if (!span.classList.length) span.removeAttribute('class')
    span.append(...box.childNodes)
    box.replaceWith(span)
  }
}
