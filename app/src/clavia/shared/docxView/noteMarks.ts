// Ours: a footnote's own mark at the foot of the page, with its number. Word writes the mark inside
// the note as w:footnoteRef, which docx-preview drops, so a note written "[" mark "]" drew as an empty
// "[]" under the list's own number. The mark is kept as a stand-in character (markNoteRefs, before
// parsing) and filled with the note's number (fillNoteMarks, on the drawn page); the list's own
// number is then hidden, as Word shows only the mark. Numbers follow the file's footnote settings
// (w:footnotePr: w:numFmt, w:numStart, w:numRestart="eachPage").
import { formatPageNumber } from './pageNumbers'
import { MARK } from './wordMarkup'

/** Stand-ins for a note's own mark: private-use characters no document text is drawn with. */
export const FOOTNOTE_MARK = '\uE000'
export const ENDNOTE_MARK = '\uE001'
/** on the box holding a footnote's own number at the page's foot (fillNoteMarks) */
export const NOTE_NUMBER_ATTR = 'data-lbx-note-number'
/** on a footnote moved to the page after its reference's (paginate.ts), as Word continues one */
export const CARRIED_NOTE_ATTR = 'data-lbx-carried'

export interface NoteNumbering {
  format: string
  start: number
  restartEachPage: boolean
}

/** Each w:footnoteRef / w:endnoteRef (the mark inside a note) as a run of its stand-in character. */
export function markNoteRefs(xml: string): string {
  if (!xml.includes('Ref')) return xml
  return xml
    .replace(/<w:footnoteRef\s*\/>/g, `<w:t>${FOOTNOTE_MARK}</w:t>`)
    .replace(/<w:endnoteRef\s*\/>/g, `<w:t>${ENDNOTE_MARK}</w:t>`)
}

/**
 * The document's footnote numbering (settings.xml w:footnotePr); Word's defaults when unset. Its
 * w:numStart is not followed: Word's own viewer numbered a file saying numStart 8 from 1 (First
 * Homes model s106, 2026-11-14), so the first footnote is 1, as there.
 */
export function footnoteNumbering(settingsXml: string): NoteNumbering {
  const pr = /<w:footnotePr>([\s\S]*?)<\/w:footnotePr>/.exec(settingsXml)?.[1] ?? ''
  return {
    format: /<w:numFmt\b[^>]*\bw:val="(\w+)"/.exec(pr)?.[1] ?? 'decimal',
    start: 1,
    restartEachPage: /<w:numRestart\b[^>]*\bw:val="eachPage"/.test(pr),
  }
}

const CHICAGO = ['*', '†', '‡', '§']

/** A note's number as its format writes it. */
export function formatNoteNumber(n: number, format: string): string {
  // symbols doubled each round of four, up to four of a kind; past that, digits
  if (format === 'chicago' && n >= 1 && n <= 16) return CHICAGO[(n - 1) % 4].repeat(Math.floor((n - 1) / 4) + 1)
  if (format === 'chicago') return String(n)
  return formatPageNumber(n, undefined, format)
}

/**
 * Each note list at a page's foot: the stand-in in each note filled with that note's number (the
 * list's `start` and the note's place in it), and the list's own numbers hidden when it held marks.
 */
export function fillNoteMarks(root: HTMLElement, className: string, footnotes: NoteNumbering): void {
  for (const ol of root.querySelectorAll<HTMLOListElement>(`section.${className} > ol`)) {
    const start = Number(ol.getAttribute('start') ?? 1)
    let filled = false
    ;[...ol.children].forEach((li, i) => {
      const walker = li.ownerDocument.createTreeWalker(li, NodeFilter.SHOW_TEXT)
      const texts: Text[] = []
      while (walker.nextNode()) texts.push(walker.currentNode as Text)
      for (const text of texts) {
        if (!text.data.includes(FOOTNOTE_MARK) && !text.data.includes(ENDNOTE_MARK)) continue
        const note = formatNoteNumber(start + i, footnotes.format)
        // endnotes are numbered on through the document in digits, as their references are drawn
        text.data = text.data.replaceAll(ENDNOTE_MARK, String(start + i))
        filled = true
        // a footnote's number in a box of its own, so it can be numbered again once the pages are cut (drawnMarks.ts)
        const at = text.data.indexOf(FOOTNOTE_MARK)
        if (at < 0) continue
        const mark = text.splitText(at)
        mark.splitText(1)
        const box = li.ownerDocument.createElement('span')
        box.setAttribute(NOTE_NUMBER_ATTR, '')
        box.textContent = note
        mark.replaceWith(box)
        // any further mark in the same text (none in a file Word wrote) is filled as it was
        if (box.nextSibling?.nodeType === 3) (box.nextSibling as Text).data = (box.nextSibling as Text).data.replaceAll(FOOTNOTE_MARK, note)
      }
    })
    if (filled) ol.classList.add('lbx-notes')
  }
}

export const noteCss = (className: string) => `.${className} ol.lbx-notes{list-style:none;padding-left:0}`

/** The superscript number drawn for each body footnote reference, found by its kept mark (`${MARK}n`). */
export function footnoteNumberSups(root: HTMLElement): Set<Element> {
  const out = new Set<Element>()
  for (const mark of root.querySelectorAll(`article span[id="${MARK}n"]`)) {
    let at = mark.nextElementSibling
    while (at && at.tagName === 'SPAN' && at.id.startsWith(MARK)) at = at.nextElementSibling
    const sup = [...(at?.querySelectorAll('sup') ?? [])].pop()
    if (sup) out.add(sup)
  }
  return out
}
