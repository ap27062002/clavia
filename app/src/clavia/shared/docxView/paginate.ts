// Ours: the drawn pages broken where they run past the page's foot. docx-preview breaks pages only
// where Word saved a break (a rendered-page mark, a page or section break), so a file saved without
// those marks, or with stale ones, drew whole chapters as one tall page and every "Page X of Y" was
// wrong. This is an approximation, not Word's layout engine: pages are cut between paragraphs and
// between table rows (a table's heading rows repeated), a row taller than a page between the blocks
// of its cells, a paragraph set to keep with the next stays with it, and a paragraph is never split
// across pages. Each footnote goes to the page its reference lands on, counted in that page's room.
//
// Measuring needs layout, and the viewer's frame runs no script. So the drawn tree is laid out in
// a hidden frame of our own first, one that also runs no script (sandbox without allow-scripts) and
// carries the same CSP, measured from here, cut, and handed back before it is serialized into the
// viewer's frame. Nothing about what the viewer's frame may do changes.

import { sectionsOfPages } from './drawnMarks'
import { CARRIED_NOTE_ATTR } from './noteMarks'
import { pageNumbers } from './pageNumbers'
import { MARK, type SectionNumbering } from './wordMarkup'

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
  /** the heights of the footnotes referenced in it, in order: they take room on its page */
  notes?: number[]
}

/** Where the pages begin (cuts), and how many of the notes, in order, each page shows up to. */
export interface Plan {
  cuts: number[]
  /** for each page, the index after its last footnote: the notes in between are the page's */
  notesUntil: number[]
}

/**
 * The units each new page begins at, from their measured places on one long page: a new page
 * starts at the first unit that runs past `limit` (the body's height on the page), moved back over
 * paragraphs that keep with the next, past a table's heading rows, and to the first row of a merged
 * cell when its rows fit on one page, as long as that leaves something on the page before. A merged
 * cell taller than a page is cut between its rows, as Word cuts it. Linear in the number of units.
 */
export function planBreaks(units: Unit[], limit: number): number[] {
  return planPages(units, limit).cuts
}

/**
 * planBreaks, with each unit's footnotes counted in the room of the page it lands on, and the list's
 * own spacing (`noteGap`) once on a page that has notes. Notes are counted in pieces (a note's
 * paragraphs): a unit stays on its page when it and its first note's first piece fit, its notes'
 * other pieces then going on to the next page, ahead of that page's own, as Word continues a
 * footnote. A page carried more than it can show shows one piece still, so every note ends
 * somewhere; the pieces left past the last page go on to pages of notes alone (`notesUntil` is then
 * longer than the pages). Linear in the number of units and pieces.
 */
export function planPages(units: Unit[], limit: number, noteGap = 0): Plan {
  const cuts: number[] = []
  const notesUntil: number[] = []
  if (units.length === 0) return { cuts, notesUntil }
  // the pieces in order, each unit's first piece's index, and their running sums
  const firstNote: number[] = []
  const sums = [0]
  for (const unit of units) {
    firstNote.push(sums.length - 1)
    for (const h of unit.notes ?? []) sums.push(sums[sums.length - 1] + h)
  }
  const total = sums.length - 1
  const noteRoom = (from: number, to: number) => (to > from ? sums[to] - sums[from] + noteGap : 0)
  const headings = headingHeights(units)
  // the empty paragraphs at the body's end hang off its last page, as Word lets them
  let solid = units.length - 1
  while (solid > 0 && units[solid].empty) solid--
  let first = 0
  let top = units[0].top
  let extra = 0
  // the first piece this page shows: the ones before it went on earlier pages
  let shown = 0
  /** Closes the page, its body `body` px long, showing the pieces up to `upTo` that fit under it. */
  const close = (body: number, upTo: number) => {
    let fits = shown
    while (fits < upTo && body + noteRoom(shown, fits + 1) <= limit) fits++
    // pieces carried onto this page that none of fit: one is shown still, or they would go on forever
    if (fits === shown && shown < firstNote[first]) fits++
    notesUntil.push(fits)
    shown = fits
  }
  for (let u = first + 1; u <= solid; u++) {
    const own = units[u].notes?.length ? 1 : 0
    if (units[u].bottom - top + extra + noteRoom(shown, firstNote[u] + own) <= limit) continue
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
    close(units[c - 1].bottom - top + extra, firstNote[c])
    cuts.push(c)
    first = c
    top = units[c].top
    const starts = units[c].table
    extra = starts !== undefined && units[c].row ? (headings.get(starts) ?? 0) : 0
  }
  if (total === 0) {
    notesUntil.push(0)
    return { cuts, notesUntil }
  }
  // the last page, then pages of the notes left alone, each showing what fits (one piece at least)
  let fits = shown
  const body = units[solid].bottom - top + extra
  while (fits < total && body + noteRoom(shown, fits + 1) <= limit) fits++
  notesUntil.push(fits)
  shown = fits
  while (shown < total) {
    fits = shown + 1
    while (fits < total && noteRoom(shown, fits + 1) <= limit) fits++
    notesUntil.push(fits)
    shown = fits
  }
  return { cuts, notesUntil }
}

/** A measured box: its top and bottom down the page, in px. */
export interface Box {
  top: number
  bottom: number
  /** a block with nothing drawn in it: never the first thing a cut moves */
  empty?: boolean
}

/** One place a row taller than a page can be cut: at `at`, the next page then starting at `top`. */
export interface Slice extends Box {
  at: number
}

const EPS = 0.5

/**
 * The places a row taller than a page can be cut, from the boxes of the blocks in its cells (the
 * blocks of nested tables' cells among them): at each block's top, the blocks reaching past it
 * going to the next page whole, so that page starts at the first of them. The first slice is the
 * whole row, cut before it. A place that would move the whole row is left out. Pure; linear after
 * sorting.
 */
export function rowSlices(leaves: Box[], rowTop: number, rowBottom: number): Slice[] {
  const sorted = [...leaves].sort((a, b) => a.top - b.top || a.bottom - b.bottom)
  const out: Slice[] = [{ top: rowTop, bottom: rowBottom, at: rowTop }]
  // a cut above every block's foot keeps nothing of the row: the row moves whole there instead
  const keeps = sorted.reduce((least, l) => Math.min(least, l.bottom), Number.POSITIVE_INFINITY)
  let p = 0
  let last = rowTop
  for (const { top: y, empty } of sorted) {
    // a cut moving only empty paragraphs would start a page of nothing (wb-smallworks p107)
    if (empty || y <= last + EPS || y < keeps - EPS) continue
    last = y
    // the first block, by its top, still reaching past y: once past, a block never reaches past a later y
    while (p < sorted.length && sorted[p].bottom <= y + EPS) p++
    const start = p < sorted.length && sorted[p].top < y ? sorted[p].top : y
    if (start <= rowTop + EPS) continue
    out[out.length - 1].bottom = y
    out.push({ top: start, bottom: rowBottom, at: y })
  }
  return out
}

/** Whether cutting a row at `y` leaves anything of it above: else it moves whole, never leaving an empty row behind. */
function keepsSome(tr: Element, y: number, boxes: Map<Element, Box>): boolean {
  for (const cell of tr.children) {
    const first = [...cell.children].find((c) => boxes.has(c))
    if (!first) continue
    const box = boxes.get(first)!
    if (box.bottom <= y + EPS) return true
    if (first.tagName !== 'TABLE' || box.top >= y - EPS) continue
    const row = rowsOf(first)[0]
    const rowBox = row && boxes.get(row)
    if (rowBox && (rowBox.bottom <= y + EPS || (rowBox.top < y - EPS && keepsSome(row, y, boxes)))) return true
  }
  return false
}

/**
 * Cuts a row at `y`: each cell's blocks that reach past `y` move, whole, into the same cell of a
 * copy of the row placed after it (the cell drawn as it is: its borders, fill and width), and a
 * nested table across `y` is cut between its rows, or inside its row across `y` in turn. Gives the
 * copy. `boxes` holds the blocks' and nested rows' measured places.
 */
export function splitRow(tr: HTMLElement, y: number, boxes: Map<Element, Box>): HTMLElement {
  const rest = tr.cloneNode(false) as HTMLElement
  rest.removeAttribute('id')
  for (const cell of tr.children) {
    const copy = rest.appendChild(cell.cloneNode(false)) as HTMLElement
    copy.removeAttribute('id')
    let at: Element | undefined
    for (const child of cell.children) {
      const box = boxes.get(child)
      if (box && box.bottom > y + EPS) {
        at = child
        break
      }
    }
    if (!at) continue
    let from: ChildNode | null = startOf(at as HTMLElement)
    if (at.tagName === 'TABLE' && boxes.get(at)!.top < y - EPS) {
      const rows = rowsOf(at) as HTMLElement[]
      const across = rows.find((r) => (boxes.get(r)?.bottom ?? Number.POSITIVE_INFINITY) > y + EPS)
      if (across) {
        const box = boxes.get(across)
        const goesOn = box && box.top < y - EPS && keepsSome(across, y, boxes) ? splitRow(across, y, boxes) : across
        // its first row going whole takes the whole table; else the table goes on in a copy (no heading rows: Word repeats none in a nested table)
        if (goesOn !== rows[0]) from = splitTable(at as HTMLElement, goesOn, 0)
      }
    }
    while (from) {
      const next: ChildNode | null = from.nextSibling
      copy.appendChild(from)
      from = next
    }
  }
  tr.after(rest)
  return rest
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
  /** set when the row itself is broken across the pages: where (splitRow), from its blocks' measured boxes */
  splitAt?: number
  boxes?: Map<Element, Box>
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

/** A page's note lists, and which footnote pieces each part of it shows (Plan.notesUntil). */
export interface PageNotes {
  footnotes?: HTMLElement
  /** the footnotes' pieces in order: each note's paragraphs, or the note itself when it has none */
  pieces?: Element[]
  until?: number[]
  /** each piece's reference's part: a piece on a later part is carried on (CARRIED_NOTE_ATTR) */
  owners?: number[]
  endnotes?: HTMLElement
}

/**
 * Cuts one drawn page at each of `cuts` (in page order): each part after a cut becomes a page of
 * its own, after this one, with the same size and margins, and the header and footer `bands` gives
 * for it (the part's number, from 1), or this page's own. A table cut between rows
 * goes on with its heading rows repeated; a row cut inside goes on in a copy of it. Each part shows
 * the footnotes `notes` gives it, the endnotes go to the last; without them, the notes stay on the first.
 */
export function splitPage(page: HTMLElement, cuts: Cut[], bands: Bands | ((part: number) => Bands) = bandsOf(page), notes?: PageNotes): HTMLElement[] {
  const made: HTMLElement[] = []
  // from the last cut back, so each earlier cut finds its part still whole
  for (let k = cuts.length - 1; k >= 0; k--) {
    const cut = cuts[k]
    // the part after cut k is part k + 1 of the page
    const { header, footer } = typeof bands === 'function' ? bands(k + 1) : bands
    const row = cut.row && cut.splitAt !== undefined && cut.boxes ? splitRow(cut.row, cut.splitAt, cut.boxes) : cut.row
    const first = row ? splitTable(cut.el, row, cut.headerRows ?? 0) : cut.el
    if (cut.row && cut.splitAt === undefined && cut.standIns && cut.rowIndex !== undefined) keepMergedColumns(cut.rowIndex, cut.standIns)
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
  if (notes) made.push(...placeNotes([page, ...made], notes))
  return made
}

/**
 * Each part's footnote pieces in a copy of the page's list, before its footer: a note cut between
 * parts goes on in a copy of it, its number not shown again. The pieces past the last part go on
 * pages of notes alone after it (given back). The endnotes go to the last part.
 */
function placeNotes(parts: HTMLElement[], { footnotes, pieces, until, owners, endnotes }: PageNotes): HTMLElement[] {
  const before = (part: HTMLElement) => [...part.children].find((c) => c.tagName === 'FOOTER') ?? null
  const added: HTMLElement[] = []
  if (footnotes && pieces && until && until.length >= parts.length) {
    // pages of notes alone: the last part's size, header and footer, an empty body
    const last = parts[parts.length - 1]
    while (parts.length < until.length) {
      const alone = last.cloneNode(false) as HTMLElement
      const article = [...last.children].filter((c) => c.tagName === 'ARTICLE').pop()
      for (const child of last.children) if (child.tagName === 'HEADER') alone.appendChild(child.cloneNode(true))
      if (article) alone.appendChild(article.cloneNode(false))
      for (const child of last.children) if (child.tagName === 'FOOTER') alone.appendChild(child.cloneNode(true))
      parts[parts.length - 1].after(alone)
      parts.push(alone)
      added.push(alone)
    }
    const notesOf = pieces.map((piece) => (piece.tagName === 'LI' ? piece : piece.parentElement!))
    const begun = new Set<Element>()
    let part = 0
    let list: HTMLElement | undefined
    let into: Element | undefined
    let from: Element | undefined
    pieces.forEach((piece, i) => {
      while (part < until.length - 1 && i >= until[part]) {
        part++
        list = undefined
      }
      const note = notesOf[i]
      const goesOn = begun.has(note)
      begun.add(note)
      if (part === 0) return
      if (!list) {
        list = footnotes.cloneNode(false) as HTMLElement
        parts[part].insertBefore(list, before(parts[part]))
        into = undefined
      }
      const carried = owners !== undefined && owners[i] < part
      if (piece === note) {
        if (carried) note.setAttribute(CARRIED_NOTE_ATTR, '')
        list.appendChild(note)
        into = undefined
        return
      }
      if (!into || from !== note) {
        into = list.appendChild(note.cloneNode(false)) as Element
        into.removeAttribute('id')
        from = note
        if (carried) into.setAttribute(CARRIED_NOTE_ATTR, '')
        // the rest of a note begun on the page before: Word shows its number once
        if (goesOn) (into as HTMLElement).style.listStyle = 'none'
      }
      // with the text and empty marks just before it
      const lead: ChildNode[] = []
      for (let at = piece.previousSibling; at && at.nodeType !== 1; at = at.previousSibling) lead.unshift(at)
      for (const node of lead) into.appendChild(node)
      into.appendChild(piece)
    })
    // a note whose pieces all went on to later parts
    const whole = new Set(pieces)
    for (const note of new Set(notesOf)) if (note.parentElement === footnotes && !whole.has(note) && note.children.length === 0) note.remove()
    if (footnotes.children.length === 0) footnotes.remove()
  }
  const last = parts[parts.length - 1]
  if (endnotes && parts.length > 1) last.insertBefore(endnotes, before(last))
  return added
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
  notes: PageNotes
  /** each table's columns as measured, in px: a table cut keeps them (freezeColumns) */
  columns: Map<Element, Columns>
}

/** A table's width and its columns' widths, as laid out on the measured page. */
export interface Columns {
  width: number
  cols: number[]
}

/**
 * The table's measured columns, from its colgroup, or undefined when it has none, or when it was laid
 * out wider than the box it sits in (one row's long unbroken run widened it): frozen, every part of
 * it would run past the page's edge and be clipped, so its parts are left to lay themselves out.
 */
function tableColumns(table: Element, win: Window): Columns | undefined {
  const cols: number[] = []
  for (const child of table.children) {
    if (child.tagName !== 'COLGROUP') continue
    for (const col of child.children) if (col.tagName === 'COL') cols.push(col.getBoundingClientRect().width)
  }
  if (cols.length === 0 || cols.some((w) => !(w > 0))) return undefined
  const width = table.getBoundingClientRect().width
  if (!fitsIn(width, roomFor(table, win))) return undefined
  return { width, cols }
}

/**
 * How wide a table may be laid out from where it starts: to the page's edge for a table of the body
 * (Word lets one run into the margin, the page clips past its edge), to its cell's padding for a
 * nested one.
 */
function roomFor(table: Element, win: Window): number {
  const box = table.parentElement
  if (!box) return 0
  const left = table.getBoundingClientRect().left
  if (box.tagName === 'ARTICLE') return (box.parentElement ?? box).getBoundingClientRect().right - left
  const style = win.getComputedStyle(box)
  return box.getBoundingClientRect().right - (Number.parseFloat(style.paddingRight) || 0) - (Number.parseFloat(style.borderRightWidth) || 0) - left
}

/** A table's grid as the file gives it (its colgroup's widths in pt), in px, or undefined. Pure. */
export function gridColumns(widths: string[]): Columns | undefined {
  const cols = widths.map((w) => pt(w))
  if (cols.length === 0 || cols.some((w) => !(w > 0))) return undefined
  return { width: cols.reduce((a, b) => a + b, 0), cols }
}

/** The page's tables laid out wider than their box, with no picture, whose own grid fits it, with that grid. Reads only. */
function tooWideTables(page: HTMLElement, win: Window): [HTMLElement, Columns][] {
  const out: [HTMLElement, Columns][] = []
  for (const table of page.querySelectorAll<HTMLElement>(':scope > article table')) {
    const room = roomFor(table, win)
    if (fitsIn(table.getBoundingClientRect().width, room)) continue
    // a picture may be what widened it: held to the grid, it would run past the page's edge instead
    if (table.querySelector('img, svg, object, canvas, iframe')) continue
    const cols = [...table.children].filter((c) => c.tagName === 'COLGROUP').flatMap((g) => [...g.children].filter((c) => c.tagName === 'COL')) as HTMLElement[]
    const grid = gridColumns(cols.map((c) => c.style.width))
    if (grid && fitsIn(grid.width, room)) out.push([table, grid])
  }
  return out
}

/** Whether a table laid out `width` px wide fits the `room` px of the box it sits in (a pixel's rounding allowed). Pure. */
export const fitsIn = (width: number, room: number) => width <= room + 1

/**
 * Sets a table to the columns it was measured with, before it is cut: each part of it then lays its
 * rows out as on the measured page. Laid out on their own, a table's parts choose new widths from
 * the rows each holds (wb-sbd2021: a part 1,162px wide on a 612px page, its rows three times taller).
 */
export function freezeColumns(table: HTMLElement, { width, cols }: Columns): void {
  const all = [...table.children].filter((c) => c.tagName === 'COLGROUP').flatMap((g) => [...g.children].filter((c) => c.tagName === 'COL')) as HTMLElement[]
  if (all.length !== cols.length) return
  all.forEach((col, i) => (col.style.width = `${cols[i]}px`))
  table.style.tableLayout = 'fixed'
  table.style.width = `${width}px`
}

interface Measured {
  page: HTMLElement
  articles: HTMLElement[]
  /** each article's place on the page as Word fills it (columnFrames) */
  frames: ColumnFrame[]
  /** the body's room on the page, and how long it is drawn, in px */
  limit: number
  length: number
  /** the note lists at the page's foot, in px: they take room on the page too */
  notes: number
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
  let notes = 0
  for (const list of page.children) if (list.tagName === 'OL') notes += outerHeight(list, win)
  return { page, articles, frames, limit, length: frames[frames.length - 1].end - bodyTop, notes }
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

const outerHeight = (el: Element, win: Window) => {
  const style = win.getComputedStyle(el)
  return el.getBoundingClientRect().height + (Number.parseFloat(style.marginTop) || 0) + (Number.parseFloat(style.marginBottom) || 0)
}

const MAX_NESTING = 16

/** Whether a block draws nothing: no words, no picture, no rule. */
const isEmpty = (el: Element) => !el.textContent?.trim() && !el.querySelector('img, svg, iframe, object, canvas, hr')

/** Whether a row can be cut inside: no cell of it merged down (a row merged into from above is not cut either). */
const sliceable = (tr: Element) => [...tr.children].every((cell) => (cell as HTMLTableCellElement).rowSpan <= 1)

/**
 * The boxes of the blocks in a row's cells, going into each nested table that can be cut between
 * its rows (its rows' boxes kept too): the leaves rowSlices cuts between. Without recursion.
 */
function cellLeaves(tr: HTMLElement, at: (y: number) => number, boxes: Map<Element, Box>, columns: Map<Element, Columns>, win: Window): Box[] {
  const leaves: Box[] = []
  const stack: [Element, number][] = [[tr, 0]]
  const boxOf = (el: Element) => {
    const r = el.getBoundingClientRect()
    const box = { top: at(r.top), bottom: at(r.bottom) }
    boxes.set(el, box)
    return box
  }
  while (stack.length) {
    const [row, depth] = stack.pop()!
    for (const cell of row.children) {
      for (const child of cell.children) {
        if (child.getBoundingClientRect().height === 0) continue
        const box = boxOf(child)
        // a table nested deeper than any real file's is a block: splitRow follows the boxes, so it stays shallow too
        const rows = child.tagName === 'TABLE' && depth < MAX_NESTING ? rowsOf(child) : []
        if (rows.length > 0 && rows.every(sliceable) && fitsIn(child.getBoundingClientRect().width, roomFor(child, win))) {
          const measured = tableColumns(child, win)
          if (measured) columns.set(child, measured)
          for (const nested of rows) {
            boxOf(nested)
            stack.push([nested, depth + 1])
          }
        } else leaves.push(isEmpty(child) ? { ...box, empty: true } : box)
      }
    }
  }
  return leaves
}

/** Plans the cuts of one measured page, at `room` px of body each, or undefined when it has none. */
function planPage({ page, articles, frames }: Measured, room: number, win: Window, budget: { units: number }): PagePlan | undefined {
  const units: Unit[] = []
  const owners: Cut[] = []
  // the unit each block and row begins, and the places a row taller than a page is cut
  const unitOf = new Map<Element, number>()
  const sliced = new Map<Element, { base: number; slices: Slice[]; boxes: Map<Element, Box> }>()
  const columns = new Map<Element, Columns>()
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
        const measured = rows.length > 1 ? tableColumns(child, win) : undefined
        if (measured) columns.set(child, measured)
        // a table laid out past the page's edge is cut only between its rows, as before: its parts would be clipped anyway
        const fits = fitsIn(child.getBoundingClientRect().width, roomFor(child, win))
        const headings = headerRows > 0 ? rects[headerRows - 1].bottom - rects[0].top : 0
        rows.forEach((tr, i) => {
          const until = joined.get(i)
          const unit: Unit = {
            top: at(rects[i].top),
            bottom: at(rects[i].bottom),
            keepNext: false,
            table,
            row: i,
            header: i < headerRows,
            // an empty row (a form's blank line) never starts a page alone at the body's end
            empty: isEmpty(tr),
            joined: until !== undefined,
            mergeBottom: until !== undefined ? at(rects[until].bottom) : undefined,
          }
          const owner: Cut = i === 0 ? { el: child } : { el: child, row: tr, headerRows, rowIndex: i, standIns: origins?.get(i) }
          unitOf.set(tr, units.length)
          // a row is cut between its cells' blocks where the page ends, as Word breaks a row across pages:
          // one that may not break (w:cantSplit) only when it is taller than a page (its heading rows above it)
          const tall = rects[i].height + headings > room
          if (fits && i >= headerRows && until === undefined && rects[i].height > 0 && (tall || !tr.hasAttribute(CANT_SPLIT_ATTR)) && sliceable(tr)) {
            const boxes = new Map<Element, Box>()
            const leaves = cellLeaves(tr, at, boxes, columns, win)
            budget.units -= leaves.length
            const slices = rowSlices(leaves, unit.top, unit.bottom)
            if (slices.length > 1) {
              sliced.set(tr, { base: units.length, slices, boxes })
              slices.forEach((slice, k) => {
                units.push({ ...unit, top: slice.top, bottom: slice.bottom })
                owners.push(k === 0 ? owner : { el: child, row: tr, headerRows, rowIndex: i, splitAt: slice.at, boxes })
              })
              return
            }
          }
          units.push(unit)
          owners.push(owner)
        })
        if (rows.length > 0) continue
      }
      // with its margins: a page's first and last block keep theirs inside the article
      const margins = win.getComputedStyle(child)
      unitOf.set(child, units.length)
      units.push({
        top: at(rect.top - (Number.parseFloat(margins.marginTop) || 0)),
        bottom: at(rect.bottom + (Number.parseFloat(margins.marginBottom) || 0)),
        keepNext: child.classList.contains(KEEP_NEXT_CLASS),
        empty: isEmpty(child),
      })
      owners.push({ el: child })
    }
  }
  budget.units -= units.length
  if (budget.units < 0) return undefined
  const { notes, noteUnits, noteGap } = pageNotes(page, articles, units, unitOf, sliced)
  const plan = planPages(units, room, noteGap)
  if (plan.cuts.length === 0) return undefined
  if (notes.footnotes) {
    notes.until = plan.notesUntil
    // each note's reference's part: how many cuts come at or before its unit
    let part = 0
    notes.owners = noteUnits.map((u) => {
      while (part < plan.cuts.length && plan.cuts[part] <= u) part++
      return part
    })
  }
  return { page, cuts: plan.cuts.map((c) => owners[c]), notes, columns }
}

/**
 * The page's footnote list, each footnote's height set on the unit its reference is in, in order,
 * and the list's own spacing; and its endnote list. When the references and the notes do not line
 * up one to one (a reference in a header), the notes are left where they are.
 */
function pageNotes(
  page: HTMLElement,
  articles: HTMLElement[],
  units: Unit[],
  unitOf: Map<Element, number>,
  sliced: Map<Element, { base: number; slices: Slice[]; boxes: Map<Element, Box> }>,
): { notes: PageNotes; noteUnits: number[]; noteGap: number } {
  const lists = [...page.children].filter((c): c is HTMLElement => c.tagName === 'OL')
  const refs = articles.flatMap((a) => [...a.querySelectorAll(`span[id="${MARK}n"]`)])
  if (refs.length === 0) return { notes: { endnotes: lists[0] }, noteUnits: [], noteGap: 0 }
  const list = lists[0]
  if (!list || list.children.length !== refs.length) return { notes: {}, noteUnits: [], noteGap: 0 }
  const noteUnits: number[] = []
  for (const ref of refs) {
    const u = unitOfRef(ref, unitOf, sliced)
    if (u === undefined) return { notes: {}, noteUnits: [], noteGap: 0 }
    // in the notes' order: a reference in a cell beside a later one goes with the later
    noteUnits.push(Math.max(u, noteUnits[noteUnits.length - 1] ?? 0))
  }
  // each note in pieces, its paragraphs, so a long one can go on to the next page between them
  const pieces: Element[] = []
  const pieceUnits: number[] = []
  ;[...list.children].forEach((li, i) => {
    const parts = li.children.length > 0 ? [...li.children] : [li]
    for (const piece of parts) {
      pieces.push(piece)
      pieceUnits.push(noteUnits[i])
    }
  })
  const rects = pieces.map((piece) => piece.getBoundingClientRect())
  const end = list.lastElementChild!.getBoundingClientRect().bottom
  rects.forEach((r, k) => {
    const unit = units[pieceUnits[k]]
    ;(unit.notes ??= []).push(Math.max(0, (k + 1 < rects.length ? rects[k + 1].top : Math.max(end, r.bottom)) - r.top))
  })
  // the list's own border and padding only: its top margin folds into the body's last margin, and
  // its bottom margin lies in the page's foot, as Word's notes end at the bottom margin
  const noteGap = Math.max(0, list.getBoundingClientRect().height - (end - list.firstElementChild!.getBoundingClientRect().top))
  return { notes: { footnotes: list, pieces, endnotes: lists[1] }, noteUnits: pieceUnits, noteGap }
}

/** The unit a footnote reference is in: its block's, its row's, or the slice of a cut row its block goes with. */
function unitOfRef(ref: Element, unitOf: Map<Element, number>, sliced: Map<Element, { base: number; slices: Slice[]; boxes: Map<Element, Box> }>): number | undefined {
  for (let el = ref.parentElement; el && el.tagName !== 'ARTICLE'; el = el.parentElement) {
    const cut = sliced.get(el)
    if (cut) {
      let leaf: Element | null = ref.parentElement
      while (leaf && leaf !== el && !cut.boxes.has(leaf)) leaf = leaf.parentElement
      const bottom = leaf && leaf !== el ? cut.boxes.get(leaf)!.bottom : cut.slices[0].bottom
      // the last place to cut that this block still reaches past: it moves with that slice
      let k = 0
      while (k + 1 < cut.slices.length && cut.slices[k + 1].at < bottom - EPS) k++
      return cut.base + k
    }
    const u = unitOf.get(el)
    if (u !== undefined) return u
  }
  return undefined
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
  return rowFlags(documentXml, 'tblHeader')
}

/** Whether each table row of the body may not break across pages (w:cantSplit), as headingRowFlags. Pure. */
export function cantSplitFlags(documentXml: string): boolean[] {
  return rowFlags(documentXml, 'cantSplit')
}

function rowFlags(documentXml: string, flag: 'tblHeader' | 'cantSplit'): boolean[] {
  const out: boolean[] = []
  let open = -1
  const pattern = flag === 'tblHeader' ? /<w:tr[\s>]|<w:tc[\s>]|<w:tblHeader\b([^>]*)>/g : /<w:tr[\s>]|<w:tc[\s>]|<w:cantSplit\b([^>]*)>/g
  for (const m of documentXml.matchAll(pattern)) {
    if (m[0].startsWith('<w:tr')) open = out.push(false) - 1
    else if (m[0].startsWith('<w:tc')) open = -1
    else if (open >= 0 && !/w:val="(?:0|false|off)"/.test(m[1] ?? '')) out[open] = true
  }
  return out
}

/**
 * Marks the heading rows of the body's tables in the parsed tree, as markKeepNext marks paragraphs:
 * from the file's own flags (headingRowFlags) when its rows and the parsed rows are as many, else
 * from docx-preview's reading of them. Also marks the rows that may not break across pages
 * (w:cantSplit): every row when the file's rows do not line up, as a row was never broken before.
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
  const keep = cantSplitFlags(documentXml)
  const keepFromFile = keep.length === rows.length
  const add = (row: ParsedTreeNode, name: string) => (row.className = row.className ? `${row.className} ${name}` : name)
  rows.forEach((row, i) => {
    if (fromFile ? flags[i] : row.isHeader) add(row, HEADING_ROW_CLASS)
    if (!keepFromFile || keep[i]) add(row, CANT_SPLIT_CLASS)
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
/** the class markHeadingRows puts on a row that may not break across pages; swapped for CANT_SPLIT_ATTR */
export const CANT_SPLIT_CLASS = 'lbx-cant-split'
/** on a table row that may not break across pages (w:cantSplit) unless it is taller than a page */
export const CANT_SPLIT_ATTR = 'data-lbx-cant-split'

/** Swaps the parse-time classes for attributes the cut reads, or drops them at the end. */
function settleMarks(root: ParentNode, keep: boolean) {
  for (const [name, attr] of [
    [HEADING_ROW_CLASS, HEADING_ROW_ATTR],
    [CANT_SPLIT_CLASS, CANT_SPLIT_ATTR],
  ]) {
    for (const row of root.querySelectorAll(`tr.${name}`)) {
      row.classList.remove(name)
      if (!row.classList.length) row.removeAttribute('class')
      if (keep) row.setAttribute(attr, '')
    }
  }
}
function dropMarks(root: ParentNode) {
  settleMarks(root, false)
  for (const el of root.querySelectorAll(`.${KEEP_NEXT_CLASS}`)) {
    el.classList.remove(KEEP_NEXT_CLASS)
    if (!el.classList.length) el.removeAttribute('class')
  }
  for (const el of root.querySelectorAll(`[${HEADING_ROW_ATTR}], [${CANT_SPLIT_ATTR}]`)) {
    el.removeAttribute(HEADING_ROW_ATTR)
    el.removeAttribute(CANT_SPLIT_ATTR)
  }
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
    const scale = drawnScale(measured.slice(0, -1).flatMap((m) => (m ? [(m.length + m.notes) / m.limit] : [])))
    const budget = { units: MAX_UNITS }
    // a page to cut whose table was laid out wider than its box (a long unbroken run in one cell): set
    // to Word's own grid and measured again, so its parts are cut as they will be drawn, inside the page
    const over = (m: Measured | undefined) => m !== undefined && m.length + m.notes > m.limit * scale * OVERRUN
    const regrid = measured.map((m) => (over(m) ? tooWideTables(m!.page, win) : []))
    if (regrid.some((tables) => tables.length > 0)) {
      for (const tables of regrid) for (const [table, grid] of tables) freezeColumns(table, grid)
      regrid.forEach((tables, i) => {
        if (tables.length > 0) measured[i] = measurePage(measured[i]!.page, win)
      })
    }
    const plans: (PagePlan & { index: number })[] = []
    let after = measured.length
    for (const [index, m] of measured.entries()) {
      // within its share past the foot, a page is Word's own page drawn a little long: left as it is
      if (!m || m.length + m.notes <= m.limit * scale * OVERRUN) continue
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
    for (const plan of plans) {
      // each table cut keeps the columns it was measured with, and so does each table nested in a row cut inside
      for (const cut of plan.cuts) {
        if (!cut.row) continue
        const own = plan.columns.get(cut.el)
        if (own) freezeColumns(cut.el, own)
        if (cut.splitAt === undefined) continue
        for (const nested of cut.row.querySelectorAll('table')) {
          const measured = plan.columns.get(nested)
          if (measured) freezeColumns(nested as HTMLElement, measured)
        }
      }
      for (const page of splitPage(plan.page, plan.cuts, parsed ? {} : bandsOf(plan.page), plan.notes)) made.add(page)
    }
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




