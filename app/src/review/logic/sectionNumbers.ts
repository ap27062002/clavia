// The section number shown before a clause's title in the review list (LB-644,
// legal-document.run-playbook.r.a-clause-shows-its-section-number).
//
// The analysis reads the document as plain text, which leaves out Word's automatic numbering
// ("9.2" lives in the list, not in the paragraph's words), so its results carry no number. The
// pane finds each clause's paragraph in the document itself and reads the number Word shows
// there: the list number when the paragraph is in a numbered list, else a number typed at the
// start of its text. An unnumbered paragraph (a clause body under its heading "5. Term", or the
// second paragraph of a clause) takes the number of the nearest numbered paragraph just above it.

/** One paragraph of the document: its words, and the number Word draws before it ('' for none). */
export interface NumberedParagraph {
  text: string
  list?: string
}

/**
 * How much of a clause's opening is matched against the paragraphs, longest first: a paragraph's
 * text in Word keeps the words of a pending tracked deletion, which the analysis's text leaves
 * out, so a change early in the clause can break the longer match.
 */
const NEEDLE_LENGTHS = [60, 25]

/** A paragraph shorter than this is too short to say a clause starts with it. */
const MIN_PREFIX = 20

/** How far above an unnumbered paragraph its section's number is looked for. */
const LOOK_BACK = 3

/** A number typed at the start of a paragraph: "9.2 ", "12. ", "Section 4.1 ", "Article 7 ". */
const TYPED_NUMBER = /^\s*(?:(?:section|article|clause)\s+)?(\d+(?:\.\d+)*)[.)]?(?=\s|$)/i

const squash = (text: string) => text.replace(/\s+/g, ' ').trim().toLowerCase()

/** The number a paragraph shows, or undefined: a bullet ("•") is not a number. */
export function paragraphNumber(paragraph: NumberedParagraph): string | undefined {
  const list = (paragraph.list ?? '').trim()
  if (/[0-9a-z]/i.test(list)) return list.replace(/\.$/, '')
  return TYPED_NUMBER.exec(paragraph.text)?.[1]
}

/** The index of the paragraph a clause starts in, or -1. */
function findStart(paragraphs: string[], clauseText: string): number {
  // a clause that starts with its own typed number is matched on its words
  const clause = squash(clauseText).replace(TYPED_NUMBER, '').trim()
  if (!clause) return -1
  for (const length of NEEDLE_LENGTHS) {
    const needle = clause.slice(0, length)
    const inside = paragraphs.findIndex((text) => text.includes(needle))
    if (inside >= 0) return inside
  }
  // a clause the analysis wrote across paragraphs starts with a whole one
  return paragraphs.findIndex((text) => text.length >= MIN_PREFIX && clause.startsWith(text.replace(TYPED_NUMBER, '').trim()))
}

/**
 * The section number of each clause, by its wording as the analysis read it; undefined for a
 * clause with no wording (a missing one) or none found.
 */
export function sectionNumbersFor(paragraphs: NumberedParagraph[], clauseTexts: (string | undefined)[]): (string | undefined)[] {
  const texts = paragraphs.map((paragraph) => squash(paragraph.text))
  return clauseTexts.map((clauseText) => {
    if (!clauseText?.trim()) return undefined
    const at = findStart(texts, clauseText)
    if (at < 0) return undefined
    for (let index = at; index >= Math.max(0, at - LOOK_BACK); index -= 1) {
      const number = paragraphNumber(paragraphs[index]!)
      if (number) return number
    }
    return undefined
  })
}

/** Where a missing clause is added (LB-632): the paragraph it follows, and a typed number to lead it. */
export interface AddPoint {
  /** the words of the paragraph the clause goes after, as Word reads them */
  after: string
  /** "3.3 " when the section numbers are typed into the text; Word numbers a list item itself */
  prefix?: string
}

/** The next number at the same level: 3.2 → 3.3, 4 → 5. */
export function nextNumber(number: string): string {
  const parts = number.split('.')
  const last = Number(parts.pop())
  return [...parts, String(last + 1)].join('.')
}

/** Whether `number` sits inside the section numbered `parent` (3.2.1 is inside 3.2; 3.3 is not). */
const isInside = (number: string, parent: string) => number.startsWith(`${parent}.`)

/**
 * The paragraph a missing clause is added after (LB-632,
 * legal-document.apply-suggestion.r.where-a-missing-clause-goes): the last paragraph of the section
 * the run named — its heading, its body and its subsections, up to the next section at the same or
 * a higher level — else, with no section named or none found, the last paragraph of the document.
 * Undefined only for an empty document.
 */
export function addPointFor(paragraphs: NumberedParagraph[], place: { number?: string; title?: string }): AddPoint | undefined {
  const filled = paragraphs.map((paragraph, index) => ({ paragraph, index })).filter(({ paragraph }) => paragraph.text.trim())
  if (!filled.length) return undefined
  const lastOfDoc = filled[filled.length - 1]!.paragraph
  const title = place.title ? squash(place.title) : ''
  const titled = (paragraph: NumberedParagraph) => Boolean(title) && squash(paragraph.text).replace(TYPED_NUMBER, '').trim().startsWith(title)
  const byNumber = place.number ? filled.filter(({ paragraph }) => paragraphNumber(paragraph) === place.number) : []
  const heading = byNumber.find(({ paragraph }) => titled(paragraph)) ?? byNumber[0] ?? filled.find(({ paragraph }) => titled(paragraph))
  if (!heading) return { after: lastOfDoc.text.trim() }
  const sectionNumber = paragraphNumber(heading.paragraph)
  let last = heading
  for (const entry of filled.slice(filled.indexOf(heading) + 1)) {
    const number = paragraphNumber(entry.paragraph)
    if (number && (!sectionNumber || !isInside(number, sectionNumber))) break
    last = entry
  }
  // a typed number is written by hand; a list number Word draws for the new paragraph itself
  const typed = sectionNumber && !(heading.paragraph.list ?? '').trim() ? `${nextNumber(sectionNumber)} ` : undefined
  return { after: last.paragraph.text.trim(), ...(typed ? { prefix: typed } : {}) }
}
