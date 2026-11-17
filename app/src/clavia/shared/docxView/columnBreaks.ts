// Ours (loop3 bug hunt, 2026-11-17): a column break (w:br w:type="column") drawn. docx-preview
// parses it and draws nothing (renderBreak keeps only line breaks), so the words after it ran on in
// the same column. On the parsed tree, a break in a section of one column becomes a page break (as
// in Word: there is no next column, so the next page); in a section of columns it becomes an empty
// mark docx-preview does draw (a bookmark's span). On the drawn page each paragraph is cut at its
// marks and the rest starts the next column (CSS break-before: column). A page's columns can take
// one break fewer than they are: the rest of a break in the last column starts the next page, as
// in Word, never a column past the page's right edge. A break in a table cell is left out, as before.
import { MAX_DEPTH, type ParsedElement, type ParsedDocument } from './parsedTree'
import { SPLIT_CONTINUATION_CLASS } from './splitContinuations'
import { MARK } from './wordMarkup'

/** the id prefix of a column break's mark; a bookmark of the file's own never starts with it */
export const COLUMN_MARK = '_lbcolbrk'

interface Columns {
  columns?: { numberOfColumns?: number }
}

/**
 * Each column break in the body: a page break in a section of one column, a mark in a section of
 * columns; one in a table is left as it is (drawn as nothing). How many marks and page breaks.
 */
export function markColumnBreaks(parsed: unknown): { marks: number; pages: number } {
  const body = (parsed as ParsedDocument).documentPart?.body as (ParsedElement & { props?: Columns }) | undefined
  const out = { marks: 0, pages: 0 }
  if (!body?.children) return out
  // each top-level element's section: the next paragraph that closes one, else the body's own
  const children = body.children as (ParsedElement & { sectionProps?: Columns })[]
  const columnsOf: number[] = new Array(children.length)
  let props: Columns | undefined = body.props
  for (let i = children.length - 1; i >= 0; i--) {
    if (children[i].sectionProps) props = children[i].sectionProps
    columnsOf[i] = props?.columns?.numberOfColumns ?? 1
  }
  const visit = (el: ParsedElement, depth: number, columns: number) => {
    if (depth > MAX_DEPTH || !el.children || el.type === 'table') return
    el.children.forEach((child, i) => {
      if (child.type === 'break' && (child as { break?: string }).break === 'column') {
        if (columns > 1) el.children![i] = { type: 'bookmarkStart', name: `${COLUMN_MARK}${out.marks++}` } as ParsedElement
        else {
          el.children![i] = { type: 'break', break: 'page' } as ParsedElement
          out.pages++
        }
      } else visit(child, depth + 1, columns)
    })
  }
  children.forEach((child, i) => visit(child, 1, columnsOf[i]))
  return out
}

/** Cuts the mark's paragraph there: what follows moves to a copy of it (each inline element on the way cloned empty). */
function cutAt(mark: HTMLElement): HTMLElement | undefined {
  const p = mark.closest('p')
  if (!p) {
    mark.remove()
    return undefined
  }
  const rest = p.cloneNode(false) as HTMLElement
  rest.removeAttribute('id')
  // the clone path from the paragraph down to the mark's parent, then every node after the mark
  let into: Element = rest
  const path: Element[] = []
  for (let at: Element | null = mark.parentElement; at && at !== p; at = at.parentElement) path.unshift(at)
  for (const el of path) {
    const copy = el.cloneNode(false) as Element
    copy.removeAttribute('id')
    into.appendChild(copy)
    into = copy
  }
  // move what follows the mark, level by level, from the mark up to the paragraph
  let level: Node = mark
  let target: Element | null = into
  while (level !== p && target) {
    while (level.nextSibling) target.appendChild(level.nextSibling)
    level = level.parentNode!
    target = target.parentElement
  }
  mark.remove()
  // one paragraph still: no space between the halves, no second first-line indent or list number
  rest.classList.add(SPLIT_CONTINUATION_CLASS)
  rest.style.marginTop = '0'
  p.style.marginBottom = '0'
  p.after(rest)
  return rest
}

/**
 * Cuts each paragraph at its column-break marks and starts each rest in the next column; past the
 * last column of its page, the rest starts the next page (newPageAt).
 * How many paragraphs were cut.
 */
export function breakAtColumnMarks(root: ParentNode): number {
  const marks = [...root.querySelectorAll<HTMLElement>(`span[id^="${COLUMN_MARK}"]`)]
  const rests: HTMLElement[] = []
  // from the last: a paragraph with two breaks is cut at its second first, then its first
  for (const mark of marks.reverse()) {
    const rest = cutAt(mark)
    if (rest) rests.unshift(rest)
  }
  let article: Element | undefined
  let used = 0
  for (const rest of rests) {
    const host = rest.parentElement
    // a paragraph not straight in a page's columns (in a link, a list wrapper): cut, not moved
    if (!host || host.tagName !== 'ARTICLE') continue
    if (host !== article) {
      article = host
      used = 0
    }
    const columns = Number.parseInt((host as HTMLElement).style.columnCount) || 1
    if (used < columns - 1) {
      rest.style.breakBefore = 'column'
      used++
      continue
    }
    // the last column is full: what follows starts the columns again, on the next page
    const next = host.cloneNode(false) as HTMLElement
    for (let at: ChildNode | null = rest; at; ) {
      const following: ChildNode | null = at.nextSibling
      next.appendChild(at)
      at = following
    }
    next.dataset.lbxColumnPage = ''
    host.after(next)
    newPageAt(next)
    article = next
    used = 0
  }
  return rests.length
}

/**
 * Starts a new page at `article`: it and the page's columns after it move to a copy of the page,
 * with copies of its header and footer (its notes stay). The page cut (paginate.ts) then lays the
 * new page out as any other.
 */
export function newPageAt(article: HTMLElement): void {
  const page = article.parentElement
  if (!page || page.tagName !== 'SECTION') return
  const next = page.cloneNode(false) as HTMLElement
  const header = [...page.children].find((c) => c.tagName === 'HEADER')
  const footer = [...page.children].find((c) => c.tagName === 'FOOTER')
  if (header) next.appendChild(header.cloneNode(true))
  for (let at: Element | null = article; at; ) {
    const following: Element | null = at.nextElementSibling
    if (at.tagName === 'ARTICLE') next.appendChild(at)
    at = following
  }
  // the footnotes of the references that moved go with them: the last ones of the page's list
  const notes = [...page.children].find((c) => c.tagName === 'OL')
  const moved = [...next.querySelectorAll(`span[id="${MARK}n"]`)].length
  if (notes && moved > 0) {
    const list = notes.cloneNode(false) as HTMLElement
    const items = [...notes.children].slice(-moved)
    for (const item of items) list.appendChild(item)
    next.appendChild(list)
    if (notes.children.length === 0) notes.remove()
  }
  if (footer) next.appendChild(footer.cloneNode(true))
  page.after(next)
}

/** on a page made at a column break, and on a page whose columns hold one */
const COLUMN_PAGE_ATTR = 'data-lbx-column-page'

/**
 * The column breaks drawn (breakAtColumnMarks), then checked once laid out: each page's columns
 * must fit the page. CSS columns are even, so where the words between two breaks run longer than a
 * column (Word would carry them on into the next column) the page would be drawn up to twice the
 * paper's height, and the page cut, which measures columns as one, would not cut it. Then the whole
 * file is drawn as before, its column breaks left out (main's flow): never a page longer than Word's.
 * `layout` lays the pages out (a hidden frame, layoutFrame.ts); without one the breaks are kept.
 */
export async function settleColumnBreaks(
  root: HTMLElement,
  className: string,
  layout: (html: string) => Promise<{ doc: Document; close: () => void } | undefined>,
): Promise<'drawn' | 'left out' | 'none'> {
  const before = root.cloneNode(true) as HTMLElement
  for (const mark of before.querySelectorAll(`span[id^="${COLUMN_MARK}"]`)) mark.remove()
  if (breakAtColumnMarks(root) === 0) return 'none'
  for (const article of root.querySelectorAll<HTMLElement>(`section.${className} > article`)) {
    if (article.querySelector(':scope > p[style*="break-before"]') || article.dataset.lbxColumnPage !== undefined) article.closest('section')?.setAttribute(COLUMN_PAGE_ATTR, '')
  }
  let fits = true
  let frame: { doc: Document; close: () => void } | undefined
  try {
    frame = await layout(root.innerHTML)
    if (frame) fits = columnsFit(frame.doc, className)
  } catch (failure) {
    console.warn('[DocxView] column breaks not checked', failure)
  } finally {
    frame?.close()
  }
  if (fits) {
    for (const page of root.querySelectorAll(`[${COLUMN_PAGE_ATTR}]`)) page.removeAttribute(COLUMN_PAGE_ATTR)
    return 'drawn'
  }
  root.replaceChildren(...before.childNodes)
  return 'left out'
}

/** Whether every column block on a page holding a column break fits the page's room for its body. */
export function columnsFit(doc: Document, className: string): boolean {
  const pt = (v: string) => Number.parseFloat(v) * (96 / 72)
  for (const page of doc.querySelectorAll<HTMLElement>(`section.${className}[${COLUMN_PAGE_ATTR}]`)) {
    const room = pt(page.style.minHeight) - pt(page.style.paddingTop || '0') - pt(page.style.paddingBottom || '0')
    if (!Number.isFinite(room) || room <= 0) continue
    for (const article of page.querySelectorAll<HTMLElement>(':scope > article')) {
      if ((Number.parseInt(article.style.columnCount) || 1) < 2) continue
      // a pixel or two of rounding is not a page too long
      if (article.getBoundingClientRect().height > room + 2) return false
    }
  }
  return true
}
