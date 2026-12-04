// The pure logic of the Review Tables table screen (LB-1988): the seven answer types, the twelve option
// colours, the status a cell is in, the counts the footer shows, and what a typed answer must hold.
// No React here, so it can be tested on its own; the screen draws from it.
//
// Every rule it answers to is in prd/part-10-review-tables: kind.legal-review-answer-type (the seven
// types), kind.legal-review-cell-status (the eight statuses), feat.review-table-review.scope.progress-line
// (the footer's counts) and legal-review-answer.edit (what a typed answer accepts).
import type { ReviewTableAnswer, ReviewTableColumn, ReviewTableRow } from '@/data/reviewTables'

/* ── the seven answer types (kind.legal-review-answer-type) ──────────────────── */

export type AnswerType = ReviewTableColumn['type']

/** The seven types in the book's own order, with the glyph each draws. */
export const ANSWER_TYPES: { key: AnswerType; label: string; d: string }[] = [
  { key: 'text', label: 'Free text', d: '<path d="M5 6.5h14M5 11h14M5 15.5h9"/>' },
  { key: 'single', label: 'Single select', d: '<circle cx="12" cy="12" r="7.5"/><circle cx="12" cy="12" r="2.5"/>' },
  { key: 'multi', label: 'Multi-select', d: '<rect x="4.5" y="4.5" width="15" height="15" rx="3.5"/><path d="m8.5 12.2 2.4 2.3 4.6-5"/>' },
  { key: 'yes-no', label: 'Yes / No', d: '<circle cx="12" cy="12" r="8"/><path d="m8.5 12.2 2.4 2.4 4.6-4.8"/>' },
  { key: 'date', label: 'Date', d: '<rect x="4.5" y="5.5" width="15" height="14" rx="2.5"/><path d="M4.5 10h15M9 3.5v3.5M15 3.5v3.5"/>' },
  { key: 'number', label: 'Number', d: '<path d="M9.5 4.5 8 19.5M16 4.5l-1.5 15M5 9h14.5M4.5 15H19"/>' },
  { key: 'currency', label: 'Currency', d: '<path d="M12 4v16M16 7.5c-.8-1.3-2.2-2-4-2-2.4 0-4 1.2-4 3s1.6 2.6 4 3.2 4 1.5 4 3.3-1.6 3-4 3c-1.9 0-3.4-.8-4.2-2.2"/>' },
]

export const ANSWER_TYPE_LABEL: Record<AnswerType, string> = Object.fromEntries(
  ANSWER_TYPES.map((t) => [t.key, t.label]),
) as Record<AnswerType, string>

export function answerType(type: AnswerType) {
  return ANSWER_TYPES.find((t) => t.key === type) ?? ANSWER_TYPES[0]!
}

/* ── the twelve option colours, in turn (dec.2026-12-02.twelve-option-colours) ─ */

export const OPTION_COLOURS = [
  'grey', 'blue', 'green', 'amber', 'red', 'purple', 'teal', 'sky', 'rose', 'olive', 'brown', 'slate',
] as const
export type OptionColour = (typeof OPTION_COLOURS)[number]

export interface ReviewTableOption {
  value: string
  colour: OptionColour
}

/** The next colour for a new option: the first of the twelve no option holds yet. */
export function nextOptionColour(taken: string[]): OptionColour {
  return OPTION_COLOURS.find((c) => !taken.includes(c)) ?? OPTION_COLOURS[taken.length % OPTION_COLOURS.length]!
}

/* ── the eight cell statuses (kind.legal-review-cell-status) ─────────────────── */

export type CellStatus =
  | 'not-run'
  | 'unreadable'
  | 'not-found'
  | 'not-applicable'
  | 'needs-review'
  | 'flagged'
  | 'verified'
  | 'not-yet-verified'

/**
 * Which status one cell is in. Worked out, never stored: an unreadable row's every cell is Unreadable;
 * a cell with no answer is Not run; an empty answer says why; a flag wins over Needs review; otherwise
 * Verified or Not yet verified.
 */
export function cellStatus(answer: ReviewTableAnswer | undefined, unreadable: boolean): CellStatus {
  if (unreadable) return 'unreadable'
  if (!answer) return 'not-run'
  if (answer.flagged) return 'flagged'
  if (answer.verified) return 'verified'
  if (answer.emptyKind === 'not-found') return 'not-found'
  if (answer.emptyKind === 'not-applicable') return 'not-applicable'
  if (answer.needsReview) return 'needs-review'
  return 'not-yet-verified'
}

/** Whether the cell shows Clavia's low-confidence mark: Needs review, or a re-run's reading waiting. */
export function needsReview(answer: ReviewTableAnswer | undefined): boolean {
  return !!answer && !answer.verified && !answer.flagged && (!!answer.needsReview || !!answer.waiting)
}

/* ── the footer's counts (feat.review-table-review.scope.progress-line) ──────── */

export interface TableStats {
  verified: number
  needReview: number
  flagged: number
  comments: number
  /** Every answer in the columns shown, unreadable and Not run cells left out. */
  answers: number
  documents: number
  columns: number
}

export function tableStats(
  rows: ReviewTableRow[],
  columns: ReviewTableColumn[],
  answers: ReviewTableAnswer[],
  comments: number,
): TableStats {
  const byCell = new Map(answers.map((a) => [`${a.rowId}:${a.columnId}`, a]))
  let verified = 0
  let needReview = 0
  let flagged = 0
  let total = 0
  for (const row of rows) {
    if (row.unreadable) continue
    for (const column of columns) {
      const answer = byCell.get(`${row.id}:${column.id}`)
      if (!answer) continue
      total += 1
      if (answer.verified) verified += 1
      if (answer.flagged) flagged += 1
      if (needsReview(answer)) needReview += 1
    }
  }
  return { verified, needReview, flagged, comments, answers: total, documents: rows.length, columns: columns.length }
}

/** What the footer's progress bar shows: the share of the answers verified. */
export function verifiedPercent(stats: TableStats): number {
  return stats.answers ? Math.round((stats.verified / stats.answers) * 100) : 0
}

/* ── the footer's counts as a filter (feat.review-table-filters.scope.apply) ─── */

/** The four counts the footer offers, each a filter (screen.review-table.progress-*). */
export type CountFilter = 'nr' | 'ok' | 'flag' | 'cm'

/** Whether one cell answers the count: Needs review, Verified, Flagged, or has a comment. */
export function inCount(answer: ReviewTableAnswer | undefined, count: CountFilter, commentsHere = 0): boolean {
  if (count === 'cm') return commentsHere > 0
  if (!answer) return false
  if (count === 'nr') return needsReview(answer)
  if (count === 'ok') return answer.verified
  return answer.flagged
}

/**
 * Whether a row stays in view under a count: any cell of a shown column answers it, and an
 * unreadable row never does (its cells are not reviewed).
 */
export function rowInCount(
  row: ReviewTableRow,
  columns: ReviewTableColumn[],
  answers: ReviewTableAnswer[],
  comments: { rowId: string }[],
  count: CountFilter,
): boolean {
  if (count === 'cm') return comments.some((c) => c.rowId === row.id)
  if (row.unreadable) return false
  return columns.some((c) => inCount(answers.find((a) => a.rowId === row.id && a.columnId === c.id), count))
}

/* ── what a typed answer must hold (legal-review-answer.edit) ────────────────── */

export interface TypedAnswer {
  /** The value to save, or '' when the input changes nothing. */
  value: string
  /** The message to keep the field open with, or '' when it saves. */
  error: string
}

const DATE_FORMS = [
  /^(\d{1,2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d{4})$/,
  /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/,
  /^(\d{1,2})\.(\d{1,2})\.(\d{4})$/,
  /^(\d{4})-(\d{1,2})-(\d{1,2})$/,
]

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

/** A date typed as 30 Jun 2027, 30/06/2027, 30.06.2027 or 2027-06-30, saved as 30 Jun 2027. */
export function parseDate(input: string): string | null {
  const v = input.trim()
  for (const [i, re] of DATE_FORMS.entries()) {
    const m = v.match(re)
    if (!m) continue
    const [, a, b, c] = m
    const [day, month, year] = i === 0 ? [Number(a), MONTHS.indexOf(b!) + 1, Number(c)] : i === 3 ? [Number(c), Number(b), Number(a)] : [Number(a), Number(b), Number(c)]
    if (!day || !month || !year || month > 12) continue
    const at = new Date(Date.UTC(year, month - 1, day))
    if (at.getUTCFullYear() !== year || at.getUTCMonth() !== month - 1 || at.getUTCDate() !== day) return null
    return `${day} ${MONTHS[month - 1]} ${year}`
  }
  return null
}

/**
 * What a typed answer holds for its column's type. An empty or unchanged input changes nothing
 * (legal-review-answer.edit.r.empty-unchanged-input-changes-nothing).
 */
export function checkTypedAnswer(type: AnswerType, input: string, previous: string): TypedAnswer {
  const v = input.trim()
  if (!v || v === previous) return { value: '', error: '' }
  switch (type) {
    case 'date': {
      const date = parseDate(v)
      return date ? { value: date, error: '' } : { value: '', error: 'Enter a real date.' }
    }
    case 'number':
      return /\d/.test(v) ? { value: v, error: '' } : { value: '', error: 'Enter a number.' }
    case 'currency':
      return /[^\d\s.,]/.test(v) ? { value: v, error: '' } : { value: '', error: 'Add the currency.' }
    case 'yes-no':
      return /^(yes|no)$/i.test(v) ? { value: v[0]!.toUpperCase() + v.slice(1).toLowerCase(), error: '' } : { value: '', error: 'Pick Yes or No.' }
    default:
      return { value: v, error: '' }
  }
}

/* ── the grid's own geometry ─────────────────────────────────────────────────── */

/** The width each column starts at, by its type (the prototype's `defW`). */
export function defaultColumnWidth(type: AnswerType): number {
  if (type === 'single' || type === 'multi') return 204
  if (type === 'date') return 176
  return 184
}

/**
 * The grid's template, as the prototype's `gridCols()`: the number gutter (0px — its tick box sits in the
 * page margin), the Name column, one track per column, and the free track after the Add column cell. Every
 * row must hold exactly one cell per track, or grid auto-placement shifts the rows along by one.
 */
export function gridTemplate(columns: ReviewTableColumn[], widths: Record<string, number>, nameWidth = 340): string {
  const cols = columns.map((c) => `${widths[c.id] ?? defaultColumnWidth(c.type)}px`).join(' ')
  return `0px ${nameWidth}px ${cols} minmax(200px,1fr)`
}

/** A row's own document name, or '' when its document is gone. */
export function documentNameOf(documentId: string, documents: { id: string; name: string }[]): string {
  return documents.find((d) => d.id === documentId)?.name ?? ''
}

/**
 * What an Add from Repository says afterwards: how many documents became rows, and — a ticked
 * document the Repository no longer holds — how many were left out
 * (legal-review-row.add-from-the-repository.r.a-document-gone-before-the-add-is-left-out,
 * legal-review-row.add-as-rows.t.added-n-documents). Nothing said means nothing happened.
 */
export function repositoryAddWords(added: number, leftOut: number): string {
  const addedWords = added ? `${added} document${added === 1 ? '' : 's'} added. Clavia is reading every column.` : ''
  const leftWords = leftOut ? `${leftOut} document${leftOut === 1 ? ' was' : 's were'} left out.` : ''
  return [addedWords, leftWords].filter(Boolean).join(' ')
}
