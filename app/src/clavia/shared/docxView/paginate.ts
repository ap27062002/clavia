// Ours: the drawn pages broken where they run past the page's foot. docx-preview breaks pages only
// where Word saved a break (a rendered-page mark, a page or section break), so a file saved without
// those marks, or with stale ones, drew whole chapters as one tall page and every "Page X of Y" was
// wrong. This is an approximation, not Word's layout engine: pages are cut between paragraphs and
// between table rows (a table's heading rows repeated), a paragraph set to keep with the next stays
// with it, and a paragraph is never split across pages.
//
// Measuring needs layout, and the viewer's frame runs no script. So the drawn tree is laid out in
// a hidden frame of our own first, one that also runs no script (sandbox without allow-scripts) and
// carries the same CSP, measured from here, cut, and handed back before it is serialized into the
// viewer's frame. Nothing about what the viewer's frame may do changes.

import { sectionsOfPages } from './drawnMarks'
import { pageNumbers } from './pageNumbers'
import type { SectionNumbering } from './wordMarkup'

/** One thing that can start a page: a paragraph or table of the page's body, or one table row. */
export interface Unit {
  top: number
  bottom: number
  /** a paragraph that keeps with the next (Word's keepNext) */
  keepNext: boolean
  /** set on a table row: which table on the page, and the row's index in it */
  table?: number
  row?: number
  /** a heading row Word repeats at the top of each page the table runs onto (w:tblHeader) */
  header?: boolean
  /** a row a cell above reaches into (a vertical merge): the table breaks before it only when the merge is taller than a page */
  joined?: boolean
  /** on a joined row: where the merged rows reaching into it end, in px */
  mergeBottom?: number
  /** an empty paragraph (or a section's end mark): never the only thing a new page would hold */
  empty?: boolean
}

/**
 * The units each new page begins at, from their measured places on one long page: a new page
 * starts at the first unit that runs past `limit` (the body's height on the page), moved back over
 * paragraphs that keep with the next, past a table's heading rows, and to the first row of a merged
 * cell when its rows fit on one page, as long as that leaves something on the page before. A merged
 * cell taller than a page is cut between its rows, as Word cuts it. Linear in the number of units.
 */
export function planBreaks(units: Unit[], limit: number): number[] {
  const cuts: number[] = []
  if (units.length === 0) return cuts
  const headings = headingHeights(units)
  // the empty paragraphs at the body's end hang off its last page, as Word lets them
  let solid = units.length - 1
  while (solid > 0 && units[solid].empty) solid--
  let first = 0
  let top = units[0].top
  let extra = 0
  for (let u = first + 1; u <= solid; u++) {
    if (units[u].bottom - top + extra <= limit) continue
    let c = u
    const table = units[c].table
    if (table !== undefined) {
      // a merged cell reaching into the row moves whole, back to its first row, when its rows fit on a page
      let m = c
      while (m > first && units[m].joined && units[m - 1].table === table) m--
      if (m < c && (units[c].mergeBottom ?? units[c].bottom) - units[m].top + (units[m].row ? (headings.get(table) ?? 0) : 0) <= limit) c = m
      // never right after the table's heading rows: the whole table moves
      while (c > first && units[c - 1].table === table && units[c - 1].header) c--
    }
    // the paragraphs before that keep with the next go along
    while (c > first && units[c - 1].keepNext && units[c - 1].table === undefined) c--
    if (c <= first) c = u
    cuts.push(c)
    first = c
    top = units[c].top
    const starts = units[c].table
    extra = starts !== undefined && units[c].row ? (headings.get(starts) ?? 0) : 0
  }
  return cuts
}

/** Each table's heading rows' height, repeated on each page it runs onto: one pass. */
function headingHeights(units: Unit[]): Map<number, number> {
  const out = new Map<number, number>()
  for (const unit of units) {
    if (unit.table === undefined || !unit.header) continue
    // only the rows at the table's top: a heading row further down is not repeated
    if (unit.row !== undefined && unit.row > 0 && !out.has(unit.table)) continue
    out.set(unit.table, (out.get(unit.table) ?? 0) + unit.bottom - unit.top)
  }
  return out
}

/** Where a page is cut: before `el`, a child of one of the page's articles, or inside it before `row`. */
export interface Cut {
  el: HTMLElement
  /** set when `el` is a table broken between its rows: the first row on the new page */
  row?: HTMLElement
  /** how many of the table's first rows repeat at the top of the new page */
  headerRows?: number
  /** the row's index in its table, and the cells merged down into it from above (mergeOrigins) */
  rowIndex?: number
  standIns?: StandIn[]
}

/** A cell docx-preview hid in a row because a cell above is merged down over it (w:vMerge). */
export interface StandIn {
  cell: HTMLTableCellElement
  /** the merged cell, and its row's index */
  origin: HTMLTableCellElement
  originRow: number
}

/**
 * For each row a merged cell reaches into, the hidden cells standing in its place, with the merged
 * cell each stands for: by grid column, the cells' column spans counted (docx-preview keeps a hidden
 * cell in each place a merged cell covers). One pass over the cells.
 */
export function mergeOrigins(rows: HTMLElement[]): Map<number, StandIn[]> {
  const out = new Map<number, StandIn[]>()
  const open = new Map<number, { cell: HTMLTableCellElement; row: number; until: number }>()
  rows.forEach((tr, i) => {
    let column = 0
    for (const child of tr.children) {
      const cell = child as HTMLTableCellElement
      if (cell.style.display === 'none') {
        const merged = open.get(column)
        if (merged && merged.until >= i) {
          const list = out.get(i) ?? []
          list.push({ cell, origin: merged.cell, originRow: merged.row })
          out.set(i, list)
        }
      } else if (cell.rowSpan > 1) open.set(column, { cell, row: i, until: i + cell.rowSpan - 1 })
      column += Math.max(1, cell.colSpan || 1)
    }
  })
  return out
}

/**
 * The merged cells a table cut at row `rowIndex` divides: each keeps the rows left on its page, and
 * its hidden stand-in on the new page becomes an empty cell drawn as it is (its borders, fill and
 * width) for the rows after, so the row's other cells stay in their columns, as Word draws it.
 */
function keepMergedColumns(rowIndex: number, standIns: StandIn[]) {
  for (const { cell, origin, originRow } of standIns) {
    const after = originRow + origin.rowSpan - rowIndex
    if (after <= 0) continue
    origin.rowSpan = rowIndex - originRow
    for (const attr of origin.attributes) if (attr.name !== 'rowspan' && attr.name !== 'id') cell.setAttribute(attr.name, attr.value)
    if (!origin.hasAttribute('style')) cell.removeAttribute('style')
    cell.rowSpan = after
  }
}

/** on a heading row repeated at the top of a page a table runs onto: read once, not twice */
export const REPEAT_ATTR = 'data-lbx-repeat'
/** on a paragraph that keeps with the next, from markKeepNext; removed once pages are cut */
export const KEEP_NEXT_CLASS = 'lbx-keep-next'

const rowsOf = (table: Element) =>
  [...table.children].flatMap((child) => (child.tagName === 'TR' ? [child] : /^T(BODY|HEAD|FOOT)$/.test(child.tagName) ? [...child.children].filter((r) => r.tagName === 'TR') : []))

/** The table's first `n` rows, without walking the rest. */
function firstRows(table: Element, n: number): Element[] {
  const out: Element[] = []
  for (const child of table.children) {
    if (out.length >= n) break
    if (child.tagName === 'TR') out.push(child)
    else if (/^T(BODY|HEAD|FOOT)$/.test(child.tagName)) {
      for (let r = child.firstElementChild; r && out.length < n; r = r.nextElementSibling) if (r.tagName === 'TR') out.push(r)
    }
  }
  return out
}

/** The table's rows from `row` on, moved into a copy of it placed after it, its heading rows repeated. */
function splitTable(table: HTMLElement, row: HTMLElement, headerRows: number): HTMLElement {
  const copy = table.cloneNode(false) as HTMLElement
  for (const child of table.children) if (child.tagName === 'COLGROUP') copy.appendChild(child.cloneNode(true))
  const parent = row.parentElement!
  const into = parent === table ? copy : (copy.appendChild(parent.cloneNode(false)) as HTMLElement)
  for (const heading of firstRows(table, headerRows)) {
    if (heading === row) break
    const repeated = heading.cloneNode(true) as HTMLElement
    repeated.setAttribute(REPEAT_ATTR, '')
    into.appendChild(repeated)
  }
  let at: ChildNode | null = row
  while (at) {
    const next: ChildNode | null = at.nextSibling
    into.appendChild(at)
    at = next
  }
  table.after(copy)
  return copy
}

/** What is moved with a block: the inline leftovers just before it (a bookmark's empty span). */
function startOf(el: HTMLElement): ChildNode {
  let start: ChildNode = el
  while (start.previousSibling && !(start.previousSibling.nodeType === 1 && isBlock(start.previousSibling as Element))) start = start.previousSibling
  return start
}
const isBlock = (el: Element) => /^(P|TABLE|DIV|ARTICLE|OL|UL|SECTION|H[1-6])$/.test(el.tagName)

/**
 * Cuts one drawn page at each of `cuts` (in page order): each part after a cut becomes a page of
 * its own, after this one, with the same size and margins, and the header and footer `bands` gives
 * for it (the part's number, from 1), or this page's own. A table cut between rows
 * goes on with its heading rows repeated. The page's footnotes stay on its first part.
 */
export function splitPage(page: HTMLElement, cuts: Cut[], bands: Bands | ((part: number) => Bands) = bandsOf(page)): HTMLElement[] {
  const made: HTMLElement[] = []
  // from the last cut back, so each earlier cut finds its part still whole
  for (let k = cuts.length - 1; k >= 0; k--) {
    const cut = cuts[k]
    // the part after cut k is part k + 1 of the page
    const { header, footer } = typeof bands === 'function' ? bands(k + 1) : bands
    const first = cut.row ? splitTable(cut.el, cut.row, cut.headerRows ?? 0) : cut.el
    if (cut.row && cut.standIns && cut.rowIndex !== undefined) keepMergedColumns(cut.rowIndex, cut.standIns)
    const article = first.parentElement
    if (!article || article.parentElement !== page) continue
    const next = page.cloneNode(false) as HTMLElement
    if (header) next.appendChild(header.cloneNode(true))
    const part = next.appendChild(article.cloneNode(false)) as HTMLElement
    // newspaper columns filled one after the other (fillLastColumnsPageSequentially) only on the
    // last part: a part with more after it is a full page, balanced
    if (article.style.columnFill) article.style.removeProperty('column-fill')
    let at: ChildNode | null = cut.row ? first : startOf(first)
    while (at) {
      const following: ChildNode | null = at.nextSibling
      part.appendChild(at)
      at = following
    }
    // the page's later articles (continuous sections drawn on this page) go whole
    let later = article.nextElementSibling
    while (later && later.tagName === 'ARTICLE') {
      const following = later.nextElementSibling
      next.appendChild(later)
      later = following
    }
    if (footer) next.appendChild(footer.cloneNode(true))
    page.after(next)
    made.unshift(next)
  }
  return made
}

/** A page's header and footer, as drawn. */
export interface Bands {
  header?: Element
  footer?: Element
}
const bandsOf = (page: Element): Bands => ({
  header: [...page.children].find((c) => c.tagName === 'HEADER'),
  footer: [...page.children].find((c) => c.tagName === 'FOOTER'),
})

export type BandKind = 'first' | 'even' | 'default'

/**
 * Which of its section's headers and footers a page shows, as Word chooses them: the first-page
 * ones on a section's first page when the section has a different first page (w:titlePg), the even
 * ones on a page whose NUMBER is even when the file has even and odd headers (w:evenAndOddHeaders),
 * else the default ones. By the number the page shows, not its place: a section that restarts at 1
 * (or i) begins on an odd page wherever it falls. Pure.
 */
export function bandKind(firstOfSection: boolean, pageNumber: number, titlePage: boolean, evenAndOdd: boolean): BandKind {
  if (firstOfSection && titlePage) return 'first'
  if (evenAndOdd && pageNumber % 2 === 0) return 'even'
  return 'default'
}

export interface BandRef {
  id?: string
  type?: string
}

/** The reference a page of `kind` shows: that kind's, else the default (docx-preview's fallback). */
export function refFor(refs: BandRef[] | undefined, kind: BandKind): BandRef | undefined {
  return refs?.find((r) => r.type === kind) ?? refs?.find((r) => r.type === 'default')
}

interface SectionBandProps {
  headerRefs?: BandRef[]
  footerRefs?: BandRef[]
  titlePage?: boolean
}

interface ParsedPart {
  path?: string
  rootElement?: { type?: string; children?: unknown[] }
}

/** The header or footer part a bookmark `${MARK}h<i>` marks (wordMarkup.ts markPart), by i. */
function markedParts(parts: ParsedPart[]): Map<number, string> {
  const out = new Map<number, string>()
  for (const part of parts) {
    if (!part.path || (part.rootElement?.type !== 'header' && part.rootElement?.type !== 'footer')) continue
    const stack = [...((part.rootElement.children ?? []) as { type?: string; name?: string; children?: unknown[] }[])]
    let seen = 0
    while (stack.length && seen++ < 64) {
      const node = stack.shift()!
      const m = node.type === 'bookmarkStart' && node.name ? /^_lbxh(\d+)$/.exec(node.name) : null
      if (m) {
        out.set(Number(m[1]), part.path)
        break
      }
      stack.unshift(...((node.children ?? []) as typeof stack))
    }
  }
  return out
}

/**
 * The headers and footers the pages made by a cut show: their section's default (or even) ones,
 * never its first-page ones (a cut page is never a section's first). Each part is taken from a
 * drawn page that shows it, or else drawn on its own by docx-preview (a section drawn as one page
 * never showed its default header).
 */
export class BandChooser {
  private readonly byPath = new Map<string, Element | null>()
  private readonly sections: SectionBandProps[]
  readonly evenAndOdd: boolean
  private readonly pathOf = new Map<string, string>()
  private readonly markedPath: Map<number, string>
  private readonly doc: Document
  private readonly parsed: Record<string, unknown> | undefined
  private readonly draw: DrawOptions | undefined

  constructor(doc: Document, parsed: Record<string, unknown> | undefined, draw: DrawOptions | undefined, pages: ParentNode = doc.body) {
    this.doc = doc
    this.parsed = parsed
    this.draw = draw
    const parsedDoc = (parsed ?? {}) as {
      documentPart?: { body?: { children?: { sectionProps?: SectionBandProps }[]; props?: SectionBandProps }; rels?: { id: string; target: string }[] }
      settingsPart?: { settings?: { evenAndOddHeaders?: boolean } }
      parts?: ParsedPart[]
    }
    const body = parsedDoc.documentPart?.body
    this.sections = [...(body?.children ?? []).flatMap((c) => (c.sectionProps ? [c.sectionProps] : [])), ...(body?.props ? [body.props] : [])]
    this.evenAndOdd = parsedDoc.settingsPart?.settings?.evenAndOddHeaders ?? false
    for (const rel of parsedDoc.documentPart?.rels ?? []) this.pathOf.set(rel.id, `word/${rel.target.replace(/^\/?(word\/)?/, '')}`)
    // the parts drawn on the measured pages, by the mark at their top
    this.markedPath = markedParts(parsedDoc.parts ?? [])
    for (const band of pages.querySelectorAll(`section > header, section > footer`)) {
      const path = this.pathOfBand(band)
      if (path && !this.byPath.has(path)) this.byPath.set(path, band)
    }
  }

  /** The header and footer of a page numbered `pageNumber`, not its section's first, in section `section`. */
  async bands(section: number, pageNumber: number): Promise<Bands> {
    const [header, footer] = await Promise.all([this.band(section, pageNumber, 'HEADER'), this.band(section, pageNumber, 'FOOTER')])
    return { header: header?.el, footer: footer?.el }
  }

  /**
   * One header or footer of such a page: the part's path (undefined when the page shows none, as for
   * an even page whose section has no even header) and the drawn part (undefined when it cannot be drawn).
   */
  async band(section: number, pageNumber: number, tag: 'HEADER' | 'FOOTER'): Promise<{ path?: string; el?: Element } | undefined> {
    const props = this.sections[section]
    if (!props) return undefined
    const kind = bandKind(false, pageNumber, Boolean(props.titlePage), this.evenAndOdd)
    const ref = refFor(tag === 'HEADER' ? props.headerRefs : props.footerRefs, kind)
    const path = ref?.id ? this.pathOf.get(ref.id) : undefined
    if (!path) return {}
    if (!this.byPath.has(path)) this.byPath.set(path, (await this.drawAlone(props, ref!, tag)) ?? null)
    return { path, el: this.byPath.get(path) ?? undefined }
  }

  /** Whether `section` shows its own header and footer on its first page (w:titlePg). */
  titlePage(section: number): boolean {
    return Boolean(this.sections[section]?.titlePage)
  }

  /** The part a drawn header or footer shows, by the mark at its top. */
  pathOfBand(band: Element | undefined): string | undefined {
    const mark = band?.querySelector('span[id^="_lbxh"]')
    return mark ? this.markedPath.get(Number(mark.id.slice(5))) : undefined
  }

  /** One part drawn by docx-preview on a page of its own (no styles drawn: the file's are in the tree). */
  private async drawAlone(props: SectionBandProps, ref: BandRef, tag: 'HEADER' | 'FOOTER'): Promise<Element | undefined> {
    if (!this.draw || !this.parsed) return undefined
    try {
      const { renderDocument } = await import('docx-preview')
      const parsed = this.parsed as Record<string, unknown> & { documentPart: Record<string, unknown> & { body: Record<string, unknown> } }
      const one = { ...props, titlePage: false, headerRefs: tag === 'HEADER' ? [{ ...ref, type: 'default' }] : [], footerRefs: tag === 'FOOTER' ? [{ ...ref, type: 'default' }] : [] }
      const documentPart = Object.assign(Object.create(Object.getPrototypeOf(parsed.documentPart)), parsed.documentPart, { body: { ...parsed.documentPart.body, children: [], props: one } })
      const alone = Object.assign(Object.create(Object.getPrototypeOf(parsed)), parsed, { documentPart, stylesPart: null, numberingPart: null, themePart: null, footnotesPart: null, endnotesPart: null })
      const holder = document.createElement('div')
      for (const node of await renderDocument(alone, this.draw.options)) holder.appendChild(node)
      const band = holder.querySelector(tag.toLowerCase())
      if (!band) return undefined
      this.draw.finish?.(holder)
      // parsed as the viewer's frame parses it, in the measured tree's document
      const template = this.doc.createElement('template')
      template.innerHTML = holder.querySelector(tag.toLowerCase())!.outerHTML
      return template.content.firstElementChild ?? undefined
    } catch (failure) {
      console.warn('[DocxView] a header could not be drawn for the cut pages', failure)
      return undefined
    }
  }
}

/** What drawing a header on its own needs: docx-preview's options, and the fixups after it. */
export interface DrawOptions {
  options: Record<string, unknown>
  finish?: (root: HTMLElement) => void
}

/** The markup a header or footer adds to each page it is copied onto, its pictures' data aside (sharePictures). */
const bandWeight = (el?: Element) => (el ? el.outerHTML.replace(/data:[^"'\s)]+/g, '').length : 0)

/**
 * A header's or footer's pictures, shown once in the markup however many pages show them: each
 * picture's data goes into one style rule, and each copy is a box with that rule's class. The
 * viewer's CSP loads images from `data:` only, which a style's url() also obeys.
 */
export function sharePictures(root: HTMLElement, className: string): void {
  const doc = root.ownerDocument
  const classes = new Map<string, string>()
  for (const img of root.querySelectorAll<HTMLImageElement>(`section.${className} > :is(header, footer) img[src^="data:"]`)) {
    const src = img.getAttribute('src') ?? ''
    if (src.length < SHARED_PICTURE_MIN || /["'\\()\s]/.test(src)) continue
    let name = classes.get(src)
    if (!name) classes.set(src, (name = `lbx-pic-${classes.size}`))
    const box = doc.createElement('span')
    for (const attr of img.attributes) if (attr.name !== 'src' && attr.name !== 'alt') box.setAttribute(attr.name, attr.value)
    box.classList.add(name)
    box.setAttribute('role', 'img')
    if (img.alt) box.setAttribute('aria-label', img.alt)
    if (!box.style.display || box.style.display === 'inline') box.style.display = 'inline-block'
    img.replaceWith(box)
  }
  if (classes.size === 0) return
  const sheet = doc.createElement('style')
  sheet.textContent = [...classes].map(([src, name]) => `.${className} .${name}{background:url(${src}) center/100% 100% no-repeat}`).join('\n')
  root.prepend(sheet)
}
/** A picture smaller than this is left as it is: a copy costs less than a rule. */
const SHARED_PICTURE_MIN = 2048

interface ParsedStyle {
  id?: string
  basedOn?: string | null
  paragraphProps?: { keepNext?: boolean }
}
interface ParsedNode {
  type?: string
  styleName?: string
  keepNext?: boolean
  className?: string
}

/**
 * Marks each body paragraph that keeps with the next, set on it or on its style (followed through
 * what the style is based on), so the cut can find it in the drawn tree. Before rendering.
 */
export function markKeepNext(document: unknown): void {
  const parsed = document as {
    documentPart?: { body?: { children?: ParsedNode[] } }
    stylesPart?: { styles?: ParsedStyle[] }
  }
  const styles = new Map((parsed.stylesPart?.styles ?? []).filter((s) => s.id).map((s) => [s.id!, s]))
  const keeps = (id: string | undefined): boolean => {
    for (let depth = 0, style = id ? styles.get(id) : undefined; style && depth < 32; depth++) {
      if (style.paragraphProps?.keepNext !== undefined) return style.paragraphProps.keepNext
      style = style.basedOn ? styles.get(style.basedOn) : undefined
    }
    return false
  }
  for (const node of parsed.documentPart?.body?.children ?? []) {
    if (node.type !== 'paragraph') continue
    if (node.keepNext ?? keeps(node.styleName)) node.className = node.className ? `${node.className} ${KEEP_NEXT_CLASS}` : KEEP_NEXT_CLASS
  }
}

const PT = 96 / 72
const pt = (value: string) => (value.endsWith('pt') ? Number.parseFloat(value) * PT : Number.NaN)

/**
 * Over this many pages drawn, or to be drawn once cut, or this many blocks and rows to measure, or
 * this much header and footer markup repeated on the new pages (a header holding a large picture),
 * the pages are left as docx-preview drew them.
 */
export const MAX_PAGES = 3000
export const MAX_UNITS = 300_000
export const MAX_REPEATED_CHARS = 40_000_000
/**
 * How far past its foot a drawn page may run before it is cut, as a share of the body's height. A
 * page docx-preview drew from Word's saved break runs a little past it where our fonts or spacing
 * are a little taller than Word's: cutting it would add a near-empty page before Word's break.
 */
export const OVERRUN = 1.3


export interface PaginateResult {
  /** pages before and after; equal when nothing was cut or the pages were left as they were */
  before: number
  after: number
  ms: number
  /** why the pages were left as drawn, when they were */
  skipped?: string
}

interface PagePlan {
  page: HTMLElement
  cuts: Cut[]
}

interface Measured {
  page: HTMLElement
  articles: HTMLElement[]
  /** each article's place on the page as Word fills it (columnFrames) */
  frames: ColumnFrame[]
  /** the body's room on the page, and how long it is drawn, in px */
  limit: number
  length: number
}

/** An article's place down the page: from `start` to `end`, and where a point measured in it falls. */
export interface ColumnFrame {
  start: number
  end: number
  at: (y: number) => number
}

/**
 * Each article of a page as Word fills it: one in N newspaper columns, measured in one column of
 * the column's width (setColumnsForMeasure), takes a Nth of that length on the page; the articles
 * follow one another with the gaps between them. Pure.
 */
export function columnFrames(articles: { top: number; bottom: number; columns: number }[]): ColumnFrame[] {
  const out: ColumnFrame[] = []
  articles.forEach(({ top, bottom, columns }, i) => {
    const n = Math.max(1, columns)
    const start = i === 0 ? top : out[i - 1].end + Math.max(0, top - articles[i - 1].bottom)
    out.push({ start, end: start + (bottom - top) / n, at: (y) => start + (y - top) / n })
  })
  return out
}

/** on an article in newspaper columns while it is measured: how many columns it is drawn in */
const COLUMNS_ATTR = 'data-lbx-columns'
const columnsOf = (article: HTMLElement) => Number(article.getAttribute(COLUMNS_ATTR)) || 1

/**
 * Before the one layout: each article in newspaper columns drawn as one column of its columns'
 * width, so its blocks can be measured in order (setting it back is restoreColumns). Pure writes.
 */
function setColumnsForMeasure(page: HTMLElement) {
  for (const article of page.children as HTMLCollectionOf<HTMLElement>) {
    if (article.tagName !== 'ARTICLE') continue
    const n = Number(article.style.columnCount)
    if (!(n > 1) || n > 64) continue
    const width = pt(page.style.width) - pt(page.style.paddingLeft) - pt(page.style.paddingRight)
    const gap = pt(article.style.columnGap)
    const column = (width - (Number.isFinite(gap) ? gap : 16) * (n - 1)) / n
    if (!(column > 0)) continue
    article.setAttribute(COLUMNS_ATTR, String(n))
    article.setAttribute(`${COLUMNS_ATTR}-style`, article.getAttribute('style') ?? '')
    article.style.columnCount = '1'
    article.style.width = `${column}px`
  }
}
function restoreColumns(root: ParentNode) {
  for (const article of root.querySelectorAll<HTMLElement>(`[${COLUMNS_ATTR}]`)) {
    article.setAttribute('style', article.getAttribute(`${COLUMNS_ATTR}-style`) ?? '')
    article.removeAttribute(COLUMNS_ATTR)
    article.removeAttribute(`${COLUMNS_ATTR}-style`)
  }
}

/** The body's room on one drawn page and its drawn length, or undefined when it cannot be cut. */
function measurePage(page: HTMLElement, win: Window): Measured | undefined {
  const articles = [...page.children].filter((c): c is HTMLElement => c.tagName === 'ARTICLE')
  if (articles.length === 0) return undefined
  // a page in newspaper columns left in them (one not set for measuring): its height is not its body's length
  if (articles.some((a) => a.style.columnCount && a.style.columnCount !== '1')) return undefined
  const height = pt(page.style.minHeight)
  if (!Number.isFinite(height)) return undefined
  const box = page.getBoundingClientRect()
  const footer = [...page.children].find((c): c is HTMLElement => c.tagName === 'FOOTER')
  const padBottom = Number.parseFloat(win.getComputedStyle(page).paddingBottom) || 0
  let foot = box.top + height - padBottom
  if (footer) {
    // the footer sits its own distance above the page's foot; a tall one pushes the body up
    const footerDistance = padBottom + (Number.parseFloat(win.getComputedStyle(footer).marginBottom) || 0)
    foot = Math.min(foot, box.top + height - footerDistance - footer.getBoundingClientRect().height)
  }
  const frames = columnFrames(
    articles.map((a) => {
      const r = a.getBoundingClientRect()
      return { top: r.top, bottom: r.bottom, columns: columnsOf(a) }
    }),
  )
  const bodyTop = frames[0].start
  const limit = foot - bodyTop
  if (!(limit > 0)) return undefined
  return { page, articles, frames, limit, length: frames[frames.length - 1].end - bodyTop }
}

/**
 * How much longer this file is drawn than Word draws it: the typical length of its pages that end
 * at a break Word saved, against the room on the page. Fonts and spacing that are not Word's
 * make every page run long by about the same share; cutting at the page's own height would then
 * add a page for each of Word's. 1 when there are too few full pages to tell. Pure.
 */
export function drawnScale(ratios: number[]): number {
  // a page far longer is several of Word's run together (its breaks were not saved): not counted
  const full = ratios.filter((r) => r >= 0.6 && r <= MAX_SCALE).sort((a, b) => a - b)
  if (full.length < 3) return 1
  const median = full[Math.floor(full.length / 2)]
  return Math.min(MAX_SCALE, Math.max(1, median))
}
// "at least" spacing is drawn as Word draws it (atLeastSpacing.ts), so a whole file runs long by
// little more than its stand-in fonts: a page 1.8 times the room is two of Word's run together (the
// Template Funding Agreement's sections, each a page of several, read as a scale of 2.3)
const MAX_SCALE = 1.8

/** Plans the cuts of one measured page, at `room` px of body each, or undefined when it has none. */
function planPage({ page, articles, frames }: Measured, room: number, win: Window, budget: { units: number }): PagePlan | undefined {
  const units: Unit[] = []
  const owners: Cut[] = []
  let tables = 0
  for (const [a, article] of articles.entries()) {
    const at = frames[a].at
    // by node type: a node moved in from the app's document keeps the app's prototypes
    for (const child of article.children as HTMLCollectionOf<HTMLElement>) {
      const rect = child.getBoundingClientRect()
      if (rect.height === 0 && !isBlock(child)) continue
      if (child.tagName === 'TABLE') {
        const rows = rowsOf(child) as HTMLElement[]
        const table = tables++
        const headerRows = countHeadingRows(rows)
        const joined = joinedRows(rows)
        const origins = joined.size > 0 ? mergeOrigins(rows) : undefined
        const rects = rows.map((tr) => tr.getBoundingClientRect())
        rows.forEach((tr, i) => {
          const until = joined.get(i)
          units.push({
            top: at(rects[i].top),
            bottom: at(rects[i].bottom),
            keepNext: false,
            table,
            row: i,
            header: i < headerRows,
            joined: until !== undefined,
            mergeBottom: until !== undefined ? at(rects[until].bottom) : undefined,
          })
          owners.push(i === 0 ? { el: child } : { el: child, row: tr, headerRows, rowIndex: i, standIns: origins?.get(i) })
        })
        if (rows.length > 0) continue
      }
      // with its margins: a page's first and last block keep theirs inside the article
      const margins = win.getComputedStyle(child)
      units.push({
        top: at(rect.top - (Number.parseFloat(margins.marginTop) || 0)),
        bottom: at(rect.bottom + (Number.parseFloat(margins.marginBottom) || 0)),
        keepNext: child.classList.contains(KEEP_NEXT_CLASS),
        empty: !child.textContent?.trim() && !child.querySelector('img, svg, table, iframe, object, canvas, hr'),
      })
      owners.push({ el: child })
    }
  }
  budget.units -= units.length
  if (budget.units < 0) return undefined
  const cuts = planBreaks(units, room)
  if (cuts.length === 0) return undefined
  return { page, cuts: cuts.map((c) => owners[c]) }
}

/** The rows Word repeats at the top of each page: the table's first rows marked w:tblHeader. */
function countHeadingRows(rows: HTMLElement[]): number {
  let n = 0
  while (n < rows.length && rows[n].hasAttribute(HEADING_ROW_ATTR)) n++
  // a table made only of heading rows repeats nothing
  return n === rows.length ? 0 : n
}

/** on a table row Word repeats on each page (w:tblHeader), set by markHeadingRows */
export const HEADING_ROW_ATTR = 'data-lbx-heading'

/**
 * The rows a cell from a row above reaches into (its rowspan), each with the last row the merged
 * cells reaching it cover. One pass over the cells.
 */
function joinedRows(rows: HTMLElement[]): Map<number, number> {
  const joined = new Map<number, number>()
  let until = -1
  rows.forEach((tr, i) => {
    if (i <= until) joined.set(i, until)
    for (const cell of tr.children) {
      const span = (cell as HTMLTableCellElement).rowSpan
      if (span > 1) until = Math.max(until, Math.min(rows.length - 1, i + span - 1))
    }
  })
  return joined
}

/**
 * Whether each table row of the body is a heading row Word repeats (w:tblHeader), every row of
 * every table in the order the xml has them. Word reads `<w:tblHeader/>` as on; docx-preview reads
 * it as off (it wants a w:val), so the flag is read here. One pass. Pure.
 */
export function headingRowFlags(documentXml: string): boolean[] {
  const out: boolean[] = []
  let open = -1
  for (const m of documentXml.matchAll(/<w:tr[\s>]|<w:tc[\s>]|<w:tblHeader\b([^>]*)>/g)) {
    if (m[0].startsWith('<w:tr')) open = out.push(false) - 1
    else if (m[0].startsWith('<w:tc')) open = -1
    else if (open >= 0 && !/w:val="(?:0|false|off)"/.test(m[1] ?? '')) out[open] = true
  }
  return out
}

/**
 * Marks the heading rows of the body's tables in the parsed tree, as markKeepNext marks paragraphs:
 * from the file's own flags (headingRowFlags) when its rows and the parsed rows are as many, else
 * from docx-preview's reading of them.
 */
export function markHeadingRows(document: unknown, documentXml = ''): void {
  const rows: ParsedTreeNode[] = []
  // every node, in order, without recursion: a crafted file nests tables thousands deep
  const stack = [...((document as { documentPart?: { body?: { children?: ParsedTreeNode[] } } }).documentPart?.body?.children ?? [])].reverse()
  while (stack.length) {
    const node = stack.pop()!
    if (node.type === 'row') rows.push(node)
    if (node.children?.length) for (let i = node.children.length - 1; i >= 0; i--) stack.push(node.children[i])
  }
  const flags = headingRowFlags(documentXml)
  const fromFile = flags.length === rows.length
  rows.forEach((row, i) => {
    if (fromFile ? flags[i] : row.isHeader) row.className = row.className ? `${row.className} ${HEADING_ROW_CLASS}` : HEADING_ROW_CLASS
  })
}
interface ParsedTreeNode {
  type?: string
  isHeader?: boolean
  className?: string
  children?: ParsedTreeNode[]
}
/** the class markHeadingRows puts on a heading row; swapped for HEADING_ROW_ATTR before measuring */
export const HEADING_ROW_CLASS = 'lbx-heading-row'

/** Swaps the parse-time classes for attributes the cut reads, or drops them at the end. */
function settleMarks(root: ParentNode, keep: boolean) {
  for (const row of root.querySelectorAll(`tr.${HEADING_ROW_CLASS}`)) {
    row.classList.remove(HEADING_ROW_CLASS)
    if (!row.classList.length) row.removeAttribute('class')
    if (keep) row.setAttribute(HEADING_ROW_ATTR, '')
  }
}
function dropMarks(root: ParentNode) {
  settleMarks(root, false)
  for (const el of root.querySelectorAll(`.${KEEP_NEXT_CLASS}`)) {
    el.classList.remove(KEEP_NEXT_CLASS)
    if (!el.classList.length) el.removeAttribute('class')
  }
  for (const el of root.querySelectorAll(`[${HEADING_ROW_ATTR}]`)) el.removeAttribute(HEADING_ROW_ATTR)
}

/** A hidden frame of ours to lay the drawn tree out in: no script, the viewer's CSP, our styles. */
async function measuringFrame(css: string, csp: string, width: number, body: string): Promise<HTMLIFrameElement> {
  const frame = document.createElement('iframe')
  // allow-same-origin only, so this page can measure it; no allow-scripts: nothing in it runs
  frame.setAttribute('sandbox', 'allow-same-origin')
  frame.setAttribute('aria-hidden', 'true')
  frame.tabIndex = -1
  frame.style.cssText = `position:fixed;left:-100000px;top:0;width:${Math.ceil(width)}px;height:600px;border:0;visibility:hidden;pointer-events:none`
  const loaded = new Promise<void>((done) => frame.addEventListener('load', () => done(), { once: true }))
  // the body is parsed hidden, and laid out once, when the fonts are in
  frame.srcdoc = `<!doctype html><html><head><meta http-equiv="Content-Security-Policy" content="${csp}"><style>${css.replace(/</g, '\\3c ')}</style></head><body style="display:none">${body}</body></html>`
  document.body.appendChild(frame)
  await loaded
  return frame
}

/**
 * Whether a style rule can match nothing in a document whose elements use only `used` classes: one
 * of each of its selectors' own classes is used by no element. Pure. Conservative: a selector with
 * an escape or a function left after its pseudo-classes' arguments are dropped is kept.
 */
export function matchesNothing(selectorText: string, used: Set<string>): boolean {
  return selectorText.split(',').every((selector) => {
    if (selector.includes('\\')) return false
    const own = selector.replace(/\[[^\]]*\]/g, '').replace(/:[\w-]+\([^()]*\)/g, '')
    if (own.includes('(')) return false
    return [...own.matchAll(/\.(-?[_a-zA-Z][\w-]*)/g)].some((m) => !used.has(m[1]))
  })
}

/**
 * Drops the frame's style rules that match nothing (a file's table styles for tables it does not
 * have: thousands of rules every cell is checked against). Only in the measuring frame, where it
 * changes no size and cuts most of the time the styles take; the viewer's frame keeps them all.
 */
function dropUnusedRules(doc: Document) {
  const used = new Set<string>()
  for (const el of doc.body.querySelectorAll('[class]')) for (const name of el.classList) used.add(name)
  for (const sheet of doc.styleSheets) {
    const rules = sheet.cssRules
    for (let i = rules.length - 1; i >= 0; i--) {
      const text = (rules[i] as CSSStyleRule).selectorText
      if (text && matchesNothing(text, used)) sheet.deleteRule(i)
    }
  }
}

/** A page's header and footer to set: `undefined` leaves that one as it is, `null` removes it. */
interface PageBands {
  page: HTMLElement
  header?: Element | null
  footer?: Element | null
}

/**
 * The header and footer of each page cut off another (`made`): its section's default ones, or its
 * even ones on a page whose number is even. With even and odd headers on, also each page docx-preview
 * drew whose header (or footer, on a page of one section) is the other kind: docx-preview chose by the
 * page's place, Word by its number (a section restarting at 1 begins on an odd page). A section's first
 * page with its own first-page header and footer is left as drawn.
 */
async function chooseBands(pages: HTMLElement[], made: Set<HTMLElement>, chooser: BandChooser, numbering: SectionNumbering[] | undefined, parsed: boolean): Promise<PageBands[]> {
  const { top, begins } = sectionsOfPages(pages)
  const numbers = numbering ? pageNumbers(top, numbering, begins) : pages.map((_, i) => i + 1)
  const out: PageBands[] = []
  for (const [i, page] of pages.entries()) {
    if (made.has(page)) {
      if (!parsed) continue
      const { header, footer } = await chooser.bands(top[i], numbers[i])
      out.push({ page, header: header ?? null, footer: footer ?? null })
      continue
    }
    if (!chooser.evenAndOdd || (begins[i].includes(top[i]) && chooser.titlePage(top[i]))) continue
    const own = bandsOf(page)
    const fix = { page } as PageBands
    const one = [...page.children].filter((c) => c.tagName === 'ARTICLE').length === 1
    for (const tag of one ? (['HEADER', 'FOOTER'] as const) : (['HEADER'] as const)) {
      const want = await chooser.band(top[i], numbers[i], tag)
      const drawn = tag === 'HEADER' ? own.header : own.footer
      if (!want || (want.path && !want.el) || want.path === chooser.pathOfBand(drawn)) continue
      if (!want.path && drawn && !chooser.pathOfBand(drawn)) continue
      fix[tag === 'HEADER' ? 'header' : 'footer'] = want.el ?? null
    }
    if (fix.header !== undefined || fix.footer !== undefined) out.push(fix)
  }
  return out
}

/** Sets a page's header (first) and footer (last), each a copy, as `bands` says. */
function setBands({ page, header, footer }: PageBands) {
  const own = bandsOf(page)
  if (header !== undefined) {
    own.header?.remove()
    if (header) page.prepend(header.cloneNode(true))
  }
  if (footer !== undefined) {
    own.footer?.remove()
    if (footer) page.append(footer.cloneNode(true))
  }
}

/** on a frame of the file's own html while it is measured without it: which html it gets back */
const PARKED_ATTR = 'data-lbx-srcdoc'

const delay = (ms: number) => new Promise<void>((done) => setTimeout(done, ms))
const FONT_WAIT_MS = 1500

/**
 * Lays the drawn pages out in a hidden frame and cuts each page that runs past its foot, beyond
 * the share every page of this file runs long (drawnScale). `html` is root's markup, its styles
 * sealed (render.ts sealStyles): measured as the viewer's frame will parse it, since a parse moves
 * some of docx-preview's nesting (a drawing inside a paragraph).
 *
 * Gives back the tree to finish and serialize: the frame's own body when pages were cut (the frame
 * is gone, its document is kept, and nothing in it ever ran), or `root` as it was when nothing was
 * cut, when there is no DOM to lay out in, when the file is too large to measure, or when anything
 * goes wrong: the preview is then drawn as before.
 */
export async function paginate(
  root: HTMLElement,
  html: string,
  {
    className,
    css,
    csp,
    signal,
    document: parsed,
    draw,
    numbering,
  }: {
    className: string
    css: string
    csp: string
    signal?: AbortSignal
    /** docx-preview's parsed file: which header and footer each section's pages show */
    document?: unknown
    /** to draw a header no measured page shows (a section drawn as one page) */
    draw?: DrawOptions
    /** each section's page numbering (w:pgNumType): which pages are even, for even headers */
    numbering?: SectionNumbering[]
  },
): Promise<{ tree: HTMLElement; result: PaginateResult }> {
  const started = performance.now()
  const pagesOf = (at: ParentNode) => [...at.querySelectorAll<HTMLElement>(`section.${className}`)]
  const before = pagesOf(root).length
  const done = (tree: HTMLElement, skipped?: string) => {
    dropMarks(tree)
    sharePictures(tree, className)
    return { tree, result: { before, after: pagesOf(tree).length, ms: Math.round(performance.now() - started), skipped } }
  }
  if (typeof document === 'undefined' || !document.body || before === 0) return done(root, 'nothing to measure')
  if (before > MAX_PAGES) return done(root, 'too many pages')
  const widest = Math.max(...pagesOf(root).map((p) => pt(p.style.width)).filter(Number.isFinite), 800)
  // a file's own html (an altChunk, which docx-preview frames) is not loaded in the measuring
  // frame, which shares this page's origin: only its box is measured, and it gets its html back
  const framed: string[] = []
  const restore = (at: ParentNode) => {
    for (const f of at.querySelectorAll(`iframe[${PARKED_ATTR}]`)) {
      const held = framed[Number(f.getAttribute(PARKED_ATTR))]
      f.removeAttribute(PARKED_ATTR)
      if (held !== undefined) f.setAttribute('srcdoc', held)
    }
  }
  if (html.includes('<iframe')) {
    for (const f of root.querySelectorAll('iframe[srcdoc]')) {
      f.setAttribute(PARKED_ATTR, String(framed.push(f.getAttribute('srcdoc')!) - 1))
      f.removeAttribute('srcdoc')
    }
    html = root.innerHTML
    restore(root)
  }
  let frame: HTMLIFrameElement | undefined
  try {
    frame = await measuringFrame(css, csp, widest + 80, html)
    const doc = frame.contentDocument
    const win = frame.contentWindow
    if (!doc || !win) return done(root, 'no frame')
    signal?.throwIfAborted()
    settleMarks(doc.body, true)
    dropUnusedRules(doc)
    // the stand-in fonts change line breaks: loaded before the one layout, not after it
    await Promise.race([Promise.all([...(doc.fonts ?? [])].map((face) => face.load().catch(() => undefined))), delay(FONT_WAIT_MS)])
    signal?.throwIfAborted()
    // pages in newspaper columns are measured in one column (columnFrames): written before the layout
    for (const page of pagesOf(doc.body)) setColumnsForMeasure(page)
    doc.body.style.display = ''
    // every read first, every write after: one layout for the whole file
    const measured = pagesOf(doc.body).map((page) => measurePage(page, win))
    // every page but the last ends at a break Word saved (or a section's end)
    const scale = drawnScale(measured.slice(0, -1).flatMap((m) => (m ? [m.length / m.limit] : [])))
    const budget = { units: MAX_UNITS }
    const plans: (PagePlan & { index: number })[] = []
    let after = measured.length
    for (const [index, m] of measured.entries()) {
      // within its share past the foot, a page is Word's own page drawn a little long: left as it is
      if (!m || m.length <= m.limit * scale * OVERRUN) continue
      const plan = planPage(m, m.limit * scale, win, budget)
      if (budget.units < 0) return done(root, 'too much to measure')
      if (!plan) continue
      plans.push({ ...plan, index })
      after += plan.cuts.length
    }
    if (plans.length === 0) {
      // nothing to cut: with even and odd headers, the drawn pages' own still go by their numbers
      if (parsed && (parsed as { settingsPart?: { settings?: { evenAndOddHeaders?: boolean } } }).settingsPart?.settings?.evenAndOddHeaders) {
        frame.remove()
        const chooser = new BandChooser(root.ownerDocument, parsed as Record<string, unknown>, draw, root)
        for (const b of await chooseBands(pagesOf(root), new Set(), chooser, numbering, true)) setBands(b)
      }
      return done(root)
    }
    // measured: from here on, no layout is wanted, and none is kept up to date while cutting
    doc.body.style.display = 'none'
    restoreColumns(doc.body)
    if (after > MAX_PAGES) return done(root, 'too many pages once cut')
    const made = new Set<HTMLElement>()
    // without the parsed file, a cut page shows the header and footer of the page it was cut from
    for (const plan of plans) for (const page of splitPage(plan.page, plan.cuts, parsed ? {} : bandsOf(plan.page))) made.add(page)
    signal?.throwIfAborted()
    // each page's header and footer by the number it shows, once the pages are cut
    const bands = await chooseBands(pagesOf(doc.body), made, new BandChooser(doc, parsed as Record<string, unknown> | undefined, draw), numbering, Boolean(parsed))
    signal?.throwIfAborted()
    // each header and footer is copied once for each new page (its pictures shared): weighed first,
    // and past the limit the new pages are still cut, without them
    const size = new Map<Element, number>()
    const weigh = (el?: Element | null) => (el ? (size.get(el) ?? size.set(el, bandWeight(el)).get(el)!) : 0)
    const repeated = bands.reduce((sum, b) => sum + (made.has(b.page) ? weigh(b.header) + weigh(b.footer) : 0), 0)
    const bare = repeated > MAX_REPEATED_CHARS
    if (bare) console.warn('[DocxView] headers too large to repeat: the cut pages are drawn without them')
    for (const b of bands) if (!bare || !made.has(b.page)) setBands(b)
    // the frame is gone before these are set: nothing loads
    frame.remove()
    restore(doc.body)
    return done(doc.body)
  } catch (failure) {
    if ((failure as Error)?.name === 'AbortError') throw failure
    console.warn('[DocxView] pages left as drawn', failure)
    return done(root, 'failed')
  } finally {
    frame?.remove()
  }
}
