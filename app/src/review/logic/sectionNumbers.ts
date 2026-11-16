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

/**
 * How far above an unnumbered paragraph its section's number is looked for, in paragraphs that are
 * not bullets: the items of a bulleted list under "1.3" all belong to 1.3, however many there are
 * (QA, 16 Nov: a clause starting at the 4th bullet showed no number).
 */
const LOOK_BACK = 3

/** The most bullets walked over on the way up: a list longer than this is read as no section's. */
const MAX_BULLETS = 40

/** A paragraph Word draws a bullet before: a list item whose mark holds no letter or digit. */
const isBullet = (paragraph: NumberedParagraph) => {
  const list = (paragraph.list ?? '').trim()
  return Boolean(list) && !/[0-9a-z]/i.test(list)
}

/** A number typed at the start of a paragraph: "9.2 ", "12. ", "Section 4.1 ", "Article 7 ". */
export const TYPED_NUMBER = /^\s*(?:(?:section|article|clause)\s+)?(\d+(?:\.\d+)*)[.)]?(?=\s|$)/i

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
    let steps = 0
    let bullets = 0
    for (let index = at; index >= 0 && steps <= LOOK_BACK && bullets <= MAX_BULLETS; index -= 1) {
      const paragraph = paragraphs[index]!
      const number = paragraphNumber(paragraph)
      if (number) return number
      if (isBullet(paragraph)) bullets += 1
      else steps += 1
    }
    return undefined
  })
}

/** Where a missing clause is added (LB-632): the paragraph it follows, and a typed number to lead it. */
export interface AddPoint {
  /** the words of the paragraph the clause goes after, as Word reads them */
  after: string
  /**
   * That paragraph's place in the document, counting every paragraph from 0 as Word lists them
   * (LB-895, LB-896): the words alone can sit in more than one place, or read like another paragraph
   */
  index: number
  /**
   * The clause is a section of its own, the next at the named clause's level ("4. " after a
   * section 3 with no numbered clauses of its own): its title goes on a line of its own, after
   * the number, and its wording below (legal-document.apply-suggestion.r.an-inserted-clause-takes-a-number)
   */
  heading?: boolean
  /**
   * With `heading`, the place of the section heading the new one is the next of ("8. Remedies"):
   * the added heading takes its look, not that of the wording it follows (QA, 16 Nov)
   */
  headingIndex?: number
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
  const lastOfDoc = filled[filled.length - 1]!
  const title = place.title ? squash(place.title) : ''
  const titled = (paragraph: NumberedParagraph) => Boolean(title) && squash(paragraph.text).replace(TYPED_NUMBER, '').trim().startsWith(title)
  const byNumber = place.number ? filled.filter(({ paragraph }) => paragraphNumber(paragraph) === place.number) : []
  const heading = byNumber.find(({ paragraph }) => titled(paragraph)) ?? byNumber[0] ?? filled.find(({ paragraph }) => titled(paragraph))
  if (!heading) return { after: lastOfDoc.paragraph.text.trim(), index: lastOfDoc.index }
  const sectionNumber = paragraphNumber(heading.paragraph)
  let last = heading
  // the section's own clauses, one level down (2.1, 2.2, 2.3 under 2): the new clause follows the last
  let lastClause: { paragraph: NumberedParagraph; number: string } | undefined
  // clauses lettered by hand inside the section, "(a)", "(iv)", "A.", read when no numbered one is
  let lettered: { paragraph: NumberedParagraph; marks: string[] } | undefined
  const depth = sectionNumber ? sectionNumber.split('.').length : 0
  for (const entry of filled.slice(filled.indexOf(heading) + 1)) {
    const number = paragraphNumber(entry.paragraph)
    const inside = Boolean(number && sectionNumber && isInside(number, sectionNumber))
    // the section ends at the next one at its level or above; a deeper number from elsewhere (a
    // stray "8.1" inside section 5, G6) is part of its text, not its end
    if (number && !inside && (!sectionNumber || number.split('.').length <= depth)) break
    if (number && inside && number.split('.').length === depth + 1) lastClause = { paragraph: entry.paragraph, number }
    const mark = number ? undefined : letterMark(entry.paragraph)
    if (mark) lettered = { paragraph: entry.paragraph, marks: [...(lettered?.marks ?? []), mark] }
    last = entry
  }
  // It takes the next number after the clause before it, inside the section, so it never repeats a
  // number below it (LB-632: "3" after 2.3 clashed with "3. Term"): 2.4 after 2.3, or 2.1 in a
  // section with no numbered clause yet. A typed number is written by hand; a list number Word draws
  // for the new paragraph itself.
  // A list number Word draws for the new paragraph itself; only a number typed by hand is written,
  // in the clause-before's own style ("Section 4.3", "2.4.", "(b)").
  const typedBy = (paragraph: NumberedParagraph) => !(paragraph.list ?? '').trim()
  let typed: string | undefined
  if (lastClause) {
    if (typedBy(lastClause.paragraph)) typed = restyle(lastClause.paragraph.text, nextNumber(lastClause.number))
  } else if (lettered && typedBy(lettered.paragraph)) {
    typed = nextLetterPrefix(lettered.paragraph.text, lettered.marks)
  } else if (sectionNumber && typedBy(heading.paragraph)) {
    // no numbered clause in the section: the clause it follows is the section itself, so the new one
    // is the next section, with a heading of its own (G6: "3.1" after "3." read as a part of 3)
    return {
      after: last.paragraph.text.trim(),
      index: last.index,
      prefix: restyle(heading.paragraph.text, nextNumber(sectionNumber)),
      heading: true,
      headingIndex: heading.index,
    }
  }
  return { after: last.paragraph.text.trim(), index: last.index, ...(typed ? { prefix: typed } : {}) }
}

/**
 * Where a missing clause goes when others were already added at its place (QA, 16 Nov: "Termination",
 * placed after section 3 like "Term and Survival" added before it, went in before it and also took
 * "4."): after the last of them, with the number after theirs ("5." after an added "4."). `records`
 * are the pane's apply records; an added clause's record holds what it wrote (`addText`) and the
 * paragraph it follows (`addAfter`). Undone adds have no record, so they count for nothing.
 */
export function afterEarlierAdds(
  point: AddPoint,
  records: Readonly<Record<string, object | undefined>>,
  self: string,
): AddPoint {
  let at = point
  const seen = new Set([self])
  for (;;) {
    const earlier = Object.entries(records)
      .map(([id, record]) => [id, (record ?? {}) as { addAfter?: unknown; addText?: unknown }] as const)
      .find(
        ([id, record]) =>
          !seen.has(id) &&
          typeof record.addText === 'string' &&
          typeof record.addAfter === 'string' &&
          squash(record.addAfter) === squash(at.after),
      )
    if (!earlier) return at
    const [id, record] = earlier
    seen.add(id)
    const lines = String(record.addText).split('\n').map((line) => line.trim()).filter(Boolean)
    if (!lines.length) return at
    // a number typed by hand follows theirs; a list number Word draws for the paragraph itself
    const theirs = paragraphNumber({ text: lines[0]! })
    const prefix = at.prefix && theirs ? restyle(lines[0]!, nextNumber(theirs)) : at.prefix
    at = { ...at, after: lines.at(-1)!, index: at.index + lines.length, ...(prefix ? { prefix } : {}) }
  }
}

/**
 * The next number written the way the clause before writes its own: "Section 4.2 " gives
 * "Section 4.3 ", "2.3. " gives "2.4. ", "2.3 " gives "2.4 " (LB-632).
 */
export function restyle(textBefore: string, next: string): string {
  const m = /^\s*((?:section|article|clause)\s+)?\d+(?:\.\d+)*([.)]?)/i.exec(textBefore)
  return `${m?.[1] ?? ''}${next}${m?.[2] ?? ''} `
}

/** A clause lettered by hand at the start of a paragraph: "(a)", "a)", "A.", "(iv)". */
const LETTER_MARK = /^\s*(\(?)([a-z]|[ivxlcdm]{2,6})([.)])\s/i

const isRoman = (mark: string) => /^[ivxlcdm]+$/i.test(mark)

function letterMark(paragraph: NumberedParagraph): string | undefined {
  if ((paragraph.list ?? '').trim()) return undefined
  return LETTER_MARK.exec(paragraph.text)?.[2]
}

const ROMAN: [number, string][] = [[1000, 'm'], [900, 'cm'], [500, 'd'], [400, 'cd'], [100, 'c'], [90, 'xc'], [50, 'l'], [40, 'xl'], [10, 'x'], [9, 'ix'], [5, 'v'], [4, 'iv'], [1, 'i']]

function fromRoman(mark: string): number {
  let rest = mark.toLowerCase()
  let total = 0
  for (const [value, letters] of ROMAN) {
    while (rest.startsWith(letters)) {
      total += value
      rest = rest.slice(letters.length)
    }
  }
  return total
}

function toRoman(value: number): string {
  let rest = value
  let out = ''
  for (const [n, letters] of ROMAN) {
    while (rest >= n) {
      out += letters
      rest -= n
    }
  }
  return out
}

/** a → b, z → aa, keeping the case. */
function nextLetter(mark: string): string {
  const upper = mark === mark.toUpperCase()
  const chars = mark.toLowerCase().split('')
  let i = chars.length - 1
  while (i >= 0 && chars[i] === 'z') chars[i--] = 'a'
  if (i < 0) chars.unshift('a')
  else chars[i] = String.fromCharCode(chars[i]!.charCodeAt(0) + 1)
  const next = chars.join('')
  return upper ? next.toUpperCase() : next
}

/**
 * The next hand-typed letter after the section's lettered clauses, in their own wrapping: "(a)" gives
 * "(b)", "A." gives "B.", and a run that starts at "i" counts in roman numerals, "(iv)" giving "(v)".
 */
export function nextLetterPrefix(textBefore: string, marks: string[]): string | undefined {
  const m = LETTER_MARK.exec(textBefore)
  const last = marks[marks.length - 1]
  if (!m || !last) return undefined
  const roman = /^i$/i.test(marks[0]!) && marks.every(isRoman) && (marks.length > 1 || last.toLowerCase() === 'i')
  const upper = last === last.toUpperCase()
  const next = roman ? toRoman(fromRoman(last) + 1) : nextLetter(last)
  const cased = roman ? (upper ? next.toUpperCase() : next) : next
  return `${m[1]}${cased}${m[3]} `
}
