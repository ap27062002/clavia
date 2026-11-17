// Ours (loop3 bug hunt, 2026-11-17): what a section draws around and beside its text that
// docx-preview 0.4.1 parses but never draws, or does not read at all:
//   page borders (w:pgBorders) ...... a box on each page of the section, from its edge or its text
//   line numbers (w:lnNumType) ...... lineNumbers.ts, from the settings read here
// Read once from word/document.xml, in the section order of wordMarkup.ts sectionsPass (each
// w:sectPr of the body or of a paragraph, never one kept in a w:sectPrChange).
import { sectionsOfPages } from './drawnMarks'

export interface BorderSide {
  /** a CSS border-style */
  style: string
  widthPt: number
  spacePt: number
  /** a CSS colour; Word's automatic colour is black */
  color: string
}

export interface PageBorders {
  offsetFrom: 'page' | 'text'
  display: 'allPages' | 'firstPage' | 'notFirstPage'
  sides: Partial<Record<'top' | 'left' | 'bottom' | 'right', BorderSide>>
  /**
   * From the text, Word's box goes round the header and the footer too (unless settings.xml says
   * w:bordersDoNotSurroundHeader / Footer): their distances from the page's edge, in points
   */
  headerPt?: number
  footerPt?: number
}

export interface LineNumbering {
  /** a number is drawn on every countBy-th line */
  countBy: number
  /** the number of the first line, each time the count restarts */
  first: number
  restart: 'newPage' | 'newSection' | 'continuous'
  /** from the text's left edge to the number's right edge; Word's "Auto" when unset */
  distancePt: number
}

export interface SectionDecor {
  borders?: PageBorders
  lineNumbers?: LineNumbering
}

const DECOR = /<w:(?:pgBorders|lnNumType)\b/

/** Whether the body has any section decoration: the passes below cost nothing for a file without. */
export const hasSectionDecor = (documentXml: string) => DECOR.test(documentXml)

const attr = (tag: string, name: string) => new RegExp(`\\sw:${name}="([^"]*)"`).exec(tag)?.[1]
const num = (tag: string, name: string) => {
  const v = attr(tag, name)
  const n = v === undefined || v === '' ? NaN : Number(v)
  return Number.isFinite(n) ? n : undefined
}

// Word's line kinds as the nearest CSS border style; the art borders (apples, stars…) as a thin line
const STYLE: Record<string, string> = {
  single: 'solid', thick: 'solid', double: 'double', triple: 'double', dotted: 'dotted', dashed: 'dashed', dashSmallGap: 'dashed',
  dotDash: 'dashed', dotDotDash: 'dotted', wave: 'solid', doubleWave: 'double', dashDotStroked: 'dashed',
  threeDEmboss: 'ridge', threeDEngrave: 'groove', outset: 'outset', inset: 'inset',
}

/** One side of a w:pgBorders, or undefined when it draws nothing. */
export function borderSide(tag: string): BorderSide | undefined {
  const val = attr(tag, 'val') ?? 'none'
  if (val === 'none' || val === 'nil') return undefined
  const known = STYLE[val] ?? (/^thi(?:n|ck)Thi/.test(val) ? 'double' : undefined)
  // an art border's w:sz is its width in points (1-31), a line's in eighths of a point
  const sz = num(tag, 'sz') ?? 4
  let widthPt = known ? sz / 8 : Math.min(sz, 31) / 8
  if (known === 'double') widthPt = Math.max(widthPt, 2.25)
  widthPt = Math.max(widthPt, 0.25)
  const color = attr(tag, 'color')
  return {
    style: known ?? 'solid',
    widthPt,
    spacePt: Math.max(0, Math.min(num(tag, 'space') ?? 0, 31)),
    color: color && /^[0-9a-f]{6}$/i.test(color) ? `#${color}` : '#000',
  }
}

/** A section's w:pgBorders, from its markup (`inner`: what is between its tags). */
export function readPageBorders(open: string, inner: string): PageBorders | undefined {
  const sides: PageBorders['sides'] = {}
  for (const name of ['top', 'left', 'bottom', 'right'] as const) {
    const tag = new RegExp(`<w:${name}\\b[^>]*>`).exec(inner)?.[0]
    const side = tag && borderSide(tag)
    if (side) sides[name] = side
  }
  if (Object.keys(sides).length === 0) return undefined
  const display = attr(open, 'display')
  return {
    offsetFrom: attr(open, 'offsetFrom') === 'page' ? 'page' : 'text',
    display: display === 'firstPage' || display === 'notFirstPage' ? display : 'allPages',
    sides,
  }
}

/** A section's w:lnNumType. Word stores the first number less one (w:start="0" numbers from 1). */
export function readLineNumbering(tag: string): LineNumbering {
  const restart = attr(tag, 'restart')
  const distance = num(tag, 'distance')
  return {
    countBy: Math.max(1, Math.min(100, Math.floor(num(tag, 'countBy') ?? 1))),
    first: Math.max(0, Math.floor(num(tag, 'start') ?? 0)) + 1,
    restart: restart === 'newSection' || restart === 'continuous' ? restart : 'newPage',
    distancePt: distance !== undefined && distance > 0 ? distance / 20 : 18,
  }
}

/**
 * Each section's decoration, in body order. A w:sectPr inside a w:sectPrChange (the section's old
 * properties, kept by a tracked change) is neither a section nor read.
 */
export function readSectionDecor(documentXml: string, settingsXml = ''): SectionDecor[] {
  const surroundHeader = !/<w:bordersDoNotSurroundHeader\b(?![^>]*w:val="(?:0|false|off)")/.test(settingsXml)
  const surroundFooter = !/<w:bordersDoNotSurroundFooter\b(?![^>]*w:val="(?:0|false|off)")/.test(settingsXml)
  const out: SectionDecor[] = []
  if (!hasSectionDecor(documentXml)) return out
  const OPEN = /<w:sectPr\b[^>]*?(\/?)>/g
  let m: RegExpExecArray | null
  while ((m = OPEN.exec(documentXml))) {
    if (m[1]) {
      out.push({})
      continue
    }
    // its end, past any w:sectPr nested in its w:sectPrChange
    const TAG = /<(\/?)w:sectPr\b[^>]*?(\/?)>/g
    TAG.lastIndex = OPEN.lastIndex
    let depth = 1
    let end = documentXml.length
    let t: RegExpExecArray | null
    while ((t = TAG.exec(documentXml))) {
      if (t[2]) continue
      depth += t[1] ? -1 : 1
      if (depth === 0) {
        end = t.index
        break
      }
    }
    const inner = documentXml.slice(OPEN.lastIndex, end).replace(/<w:sectPrChange\b[\s\S]*?<\/w:sectPrChange>/g, '')
    OPEN.lastIndex = end
    const decor: SectionDecor = {}
    const borders = /<w:pgBorders\b[^>]*?(\/?)>([\s\S]*?)(?:<\/w:pgBorders>|$)/.exec(inner)
    if (borders && !borders[1]) decor.borders = readPageBorders(borders[0], borders[2])
    const margins = /<w:pgMar\b[^>]*>/.exec(inner)?.[0]
    if (decor.borders?.offsetFrom === 'text' && margins) {
      const header = num(margins, 'header')
      const footer = num(margins, 'footer')
      if (surroundHeader && header !== undefined) decor.borders.headerPt = header / 20
      if (surroundFooter && footer !== undefined) decor.borders.footerPt = footer / 20
    }
    const lines = /<w:lnNumType\b[^>]*>/.exec(inner)?.[0]
    if (lines) decor.lineNumbers = readLineNumbering(lines)
    out.push(decor)
  }
  return out
}

const pt = (value: string | undefined) => {
  const n = Number.parseFloat(value ?? '')
  return Number.isFinite(n) ? n : 0
}

/** Where a page's border box goes, in points from the page's edges, and each side's CSS. Pure. */
export function borderBox(borders: PageBorders, margins: { top: number; left: number; bottom: number; right: number }): Record<string, string> {
  const css: Record<string, string> = {}
  for (const name of ['top', 'left', 'bottom', 'right'] as const) {
    const side = borders.sides[name]
    // from the page: the space is the page edge to the line; from the text: the line to the text
    // the text's edge: above the header and below the footer when the box goes round them
    const band = name === 'top' ? borders.headerPt : name === 'bottom' ? borders.footerPt : undefined
    const edge = band !== undefined ? Math.min(margins[name], band) : margins[name]
    const at = borders.offsetFrom === 'page' ? (side?.spacePt ?? 24) : Math.max(0, edge - (side?.spacePt ?? 4) - (side?.widthPt ?? 0))
    css[name] = `${round(at)}pt`
    if (side) css[`border-${name}`] = `${round(side.widthPt)}pt ${side.style} ${side.color}`
  }
  return css
}

const round = (n: number) => Math.round(n * 100) / 100

/** on the box drawn on a page for its section's page borders */
export const PAGE_BORDER_ATTR = 'data-lbx-page-border'

/**
 * Draws each page's section's border box, on the page, behind nothing (it takes no pointer and
 * moves no word). `pageSection[i]` is the section of page i, `firstOfSection[i]` whether page i is
 * its section's first page (for a box on the first page only, or on every page but the first).
 */
export function drawPageBorders(pages: HTMLElement[], decor: SectionDecor[], pageSection: number[], firstOfSection: boolean[]): number {
  let drawn = 0
  pages.forEach((page, i) => {
    const borders = decor[pageSection[i]]?.borders
    if (!borders) return
    if (borders.display === 'firstPage' && !firstOfSection[i]) return
    if (borders.display === 'notFirstPage' && firstOfSection[i]) return
    const s = page.style
    const css = borderBox(borders, { top: pt(s.paddingTop), left: pt(s.paddingLeft), bottom: pt(s.paddingBottom), right: pt(s.paddingRight) })
    const box = page.ownerDocument.createElement('div')
    box.setAttribute(PAGE_BORDER_ATTR, '')
    box.setAttribute('aria-hidden', 'true')
    box.style.cssText = 'position:absolute;box-sizing:border-box;pointer-events:none;' + Object.entries(css).map(([k, v]) => `${k}:${v}`).join(';')
    page.appendChild(box)
    drawn++
  })
  return drawn
}

/**
 * Draws the page borders of the cut pages under `root`, each page by the section it belongs to
 * (drawnMarks.ts sectionsOfPages: read before the section marks are removed).
 */
export function drawSectionBorders(root: ParentNode, decor: SectionDecor[], className: string): number {
  if (!decor.some((d) => d.borders)) return 0
  const pages = [...root.querySelectorAll<HTMLElement>(`section.${className}`)]
  const { top, begins } = sectionsOfPages(pages)
  const first = pages.map((_, i) => begins[i].includes(top[i]) || i === 0 || top[i] !== top[i - 1])
  return drawPageBorders(pages, decor, top, first)
}
