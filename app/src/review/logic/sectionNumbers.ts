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
