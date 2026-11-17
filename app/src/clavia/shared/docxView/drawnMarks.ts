// Ours: the drawn pages finished from the marks wordMarkup.ts left in the file (LB-506). Runs on
// the staging tree docx-preview drew, before it is serialized into the frame; every mark is
// removed at the end. Checked in a real browser (the test environment has no DOM).
import { markChangeAuthors, onDate } from './changeAuthors'
import { CARRIED_NOTE_ATTR, formatNoteNumber, NOTE_NUMBER_ATTR, type NoteNumbering } from './noteMarks'
import { formatPageNumber, pageNumbers } from './pageNumbers'
import type { PreparedDocx } from './prepareDocx'
import { MARK } from './wordMarkup'

// Data attributes, not classes: the frame's run-size rule reaches only a span with no class
// (styleOverrides.ts, `span:where(:not([class]))`), so a class would change the words' size.
/** on a run or paragraph whose formatting changed: `run` or `paragraph` */
export const FORMAT_ATTR = 'data-lbx-format'
/** on a row inserted or deleted whole: `ins` or `del` */
export const ROW_ATTR = 'data-lbx-row'

/** The next drawn element after a mark, skipping other marks placed at the same spot. */
function nextDrawn(mark: Element): Element | null {
  let at = mark.nextElementSibling
  while (at && at.tagName === 'SPAN' && at.id.startsWith(MARK)) at = at.nextElementSibling
  return at
}

const marks = (root: ParentNode, prefix: string) => [...root.querySelectorAll<HTMLElement>(`span[id^="${MARK}${prefix}"]`)]

const sectionOf = (mark: Element) => Number(mark.id.slice(MARK.length + 1))

/**
 * The section each drawn page belongs to (the one its first paragraph is in, for its number's
 * format), and the sections that begin on each page (where a numbering restart applies).
 */
export function sectionsOfPages(pages: HTMLElement[]): { top: number[]; begins: number[][] } {
  const articles = (page: HTMLElement) => [...page.children].filter((el) => el.tagName === 'ARTICLE')
  // A section's first paragraph that docx-preview split at Word's saved page mark leaves an empty
  // stub, with the mark, at the foot of the page before: that section begins on the next page.
  const trailing = (mark: Element, page: HTMLElement) => {
    const p = mark.closest('p')
    if (!p || p.textContent?.trim()) return false
    const last = articles(page).pop()
    const ps = last ? last.querySelectorAll('p') : []
    return ps[ps.length - 1] === p
  }
  const begins: number[][] = pages.map(() => [])
  const firstMark: (number | undefined)[] = pages.map(() => undefined)
  pages.forEach((page, i) => {
    // no descendant combinator: matching one walks up every ancestor of every candidate
    const first = articles(page)[0]?.querySelector('p')
    const atTop = first?.querySelector(`span[id^="${MARK}s"]`)
    for (const m of marks(page, 's')) {
      if (!m.closest('article')) continue
      const into = trailing(m, page) && i + 1 < pages.length ? i + 1 : i
      if (into !== i) firstMark[into] ??= sectionOf(m)
      begins[into].push(sectionOf(m))
    }
    if (atTop && !trailing(atTop, page)) firstMark[i] = sectionOf(atTop)
  })
  let running = 0
  const top = pages.map((_, i) => {
    const own = firstMark[i] ?? running
    if (begins[i].length > 0) running = begins[i][begins[i].length - 1]
    return own
  })
  return { top, begins }
}

/** Writes `value` as the field's result: the drawn runs between its two marks. */
function fillField(start: HTMLElement, value: string) {
  const result: Element[] = []
  let at = start.nextElementSibling
  while (at && !(at.tagName === 'SPAN' && at.id === `${MARK}q`)) {
    result.push(at)
    at = at.nextElementSibling
  }
  if (!at) return // no end mark beside it: the cached number stays
  // the first plain run takes the number; a tracked change inside the result is left as drawn
  const runs = result.filter((el) => el.tagName === 'SPAN')
  const [first, ...rest] = runs
  if (first) first.textContent = value
  else at.before(start.ownerDocument.createTextNode(value))
  for (const extra of rest) extra.remove()
}

/** Each page's PAGE, NUMPAGES and SECTIONPAGES fields, with that page's own numbers. */
function numberPages(pages: HTMLElement[], prepared: PreparedDocx) {
  const { top, begins } = sectionsOfPages(pages)
  const numbers = pageNumbers(top, prepared.sections, begins)
  pages.forEach((page, i) => {
    for (const start of marks(page, 'p-')) {
      const [, kind, format] = start.id.slice(MARK.length).split('-')
      const section = top[i]
      let value: string
      if (kind === 'PAGE') value = formatPageNumber(numbers[i], format, prepared.sections[section]?.fmt)
      else if (kind === 'NUMPAGES') value = formatPageNumber(pages.length, format)
      else value = formatPageNumber(top.filter((s) => s === section).length, format)
      fillField(start, value)
    }
  })
}

const WORD_NOTES: NoteNumbering = { format: 'decimal', start: 1, restartEachPage: false }

/**
 * Footnote references numbered on from page to page, as Word numbers them (docx-preview restarts
 * each page), from the file's footnote start and format, restarting each page when it says so.
 */
function numberFootnotes(pages: HTMLElement[], notes: NoteNumbering) {
  let count = notes.start - 1
  // the numbers of references whose notes went on to a later page (paginate.ts), in order
  let waiting: string[] = []
  for (const page of pages) {
    if (notes.restartEachPage) count = notes.start - 1
    const refs = marks(page, 'n').filter((m) => m.id === `${MARK}n` && m.closest('article'))
    const list = page.querySelector(':scope > ol')
    // the notes heading the list carried on from the page before (paginate.ts) come before this page's own
    const carried = list ? list.querySelectorAll(`:scope > li[${CARRIED_NOTE_ATTR}]`).length : 0
    if (refs.length === 0 && carried === 0) continue
    const first = count + 1
    const numbers: string[] = []
    for (const ref of refs) {
      const sup = [...(nextDrawn(ref)?.querySelectorAll('sup') ?? [])].pop()
      count++
      numbers.push(formatNoteNumber(count, notes.format))
      if (sup) sup.textContent = numbers[numbers.length - 1]
    }
    list?.setAttribute('start', String(first - carried))
    waiting = list ? numberNotes(list, waiting, numbers) : [...waiting, ...numbers]
  }
}

/**
 * Writes each note's own number, as its reference shows it: a note carried on from a page before
 * takes the next waiting number, a note of this page the next of `own`, and the rest of a note
 * begun before shows none. Gives the numbers still waiting. A list that does not line up with the
 * references (a reference in a header) is left as it was numbered.
 */
function numberNotes(list: Element, waiting: string[], own: string[]): string[] {
  const items = [...list.children] as HTMLElement[]
  const goesOn = (li: HTMLElement) => li.style.listStyle === 'none'
  const carried = items.filter((li) => li.hasAttribute(CARRIED_NOTE_ATTR) && !goesOn(li))
  const mine = items.filter((li) => !li.hasAttribute(CARRIED_NOTE_ATTR))
  if (carried.length > waiting.length || mine.length > own.length) return []
  carried.forEach((li, i) => setNoteNumber(li, waiting[i]))
  mine.forEach((li, i) => setNoteNumber(li, own[i]))
  return [...waiting.slice(carried.length), ...own.slice(mine.length)]
}

function setNoteNumber(li: Element, number: string) {
  const box = li.querySelector(`[${NOTE_NUMBER_ATTR}]`)
  if (box) box.textContent = number
}

/** Each formatting change, and each row inserted or deleted whole, marked with who made it. */
function markFormatting(root: HTMLElement, prepared: PreparedDocx) {
  for (const start of marks(root, 'f')) {
    const mark = prepared.formatMarks[Number(start.id.slice(MARK.length + 1))]
    if (!mark) continue
    const by = `by ${mark.author || 'an unknown author'}${onDate(mark.date)}`
    if (mark.kind === 'run') {
      const run = nextDrawn(start) as HTMLElement | null
      // a run of spaces has nothing to underline, and a decoration can move where its line wraps
      if (!run || !run.textContent?.trim()) continue
      run.setAttribute(FORMAT_ATTR, 'run')
      if (!run.title) run.title = `Formatted ${by}`
    } else if (mark.kind === 'paragraph') {
      const p = start.closest('p')
      if (!p) continue
      p.setAttribute(FORMAT_ATTR, 'paragraph')
      if (!p.title) p.title = `Paragraph formatted ${by}`
    } else {
      const row = start.closest('tr')
      if (!row) continue
      row.setAttribute(ROW_ATTR, mark.kind === 'row-ins' ? 'ins' : 'del')
      row.title = `Row ${mark.kind === 'row-ins' ? 'inserted' : 'deleted'} ${by}`
    }
  }
}

/** Each drawn header and footer's tracked changes, with their authors on hover. */
function markHeaderFooterAuthors(pages: HTMLElement[], prepared: PreparedDocx, className: string) {
  for (const page of pages) {
    for (const band of page.querySelectorAll(':scope > :is(header, footer)')) {
      const part = band.querySelector(`span[id^="${MARK}h"]`)
      const changes = part ? prepared.partChanges[Number(part.id.slice(MARK.length + 1))] : undefined
      if (changes?.length) markChangeAuthors(band, changes, className, ':is(ins, del)')
    }
  }
}

/**
 * Finishes the drawn pages from the marks, then removes every mark, unless `keepMarks`: the pages
 * are then finished again once cut (paginate.ts), which this does the same way a second time.
 */
export function finishDrawnMarks(root: HTMLElement, prepared: PreparedDocx, className: string, { keepMarks = false } = {}) {
  if (!prepared.marked) return
  const pages = [...root.querySelectorAll<HTMLElement>(`section.${className}`)]
  numberPages(pages, prepared)
  numberFootnotes(pages, prepared.footnotes ?? WORD_NOTES)
  markFormatting(root, prepared)
  markHeaderFooterAuthors(pages, prepared, className)
  if (keepMarks) return
  for (const mark of marks(root, '')) mark.remove()
}
