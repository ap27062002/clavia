import type { ClauseRecord, ClauseRecords, EngineClause } from '@/word/engine/types'
import type {
  ClauseDetail,
  ClausePosition,
  ClauseReason,
  ContractReview,
  CountedPosition,
  RedlineJoin,
  RedlineSpan,
  ReviewedClause,
} from '../types'
import { buildRedline } from './buildRedline'
import { cannotBeApplied } from './clauseSections'
import { positionOptionLabels } from './positionLabels'

/** One playbook wording the reader can pick for a clause. */
export interface WordingOption {
  id: string
  position: CountedPosition
  label?: string
  /** The analysis's key for the option (`starting`, `fallback_2`), when it wrote one. */
  key?: string
  wording: string
  /** A redline of this wording from Edit with AI; the Word engine finds the clause by its old side. */
  diffHtml?: string
  /**
   * The analysis's own redline of this wording against the document (the review clause's
   * `segments`). Drawn as is: a word diff of two wordings that share few words interleaves them
   * past reading.
   */
  redline?: RedlineSpan[]
  /** How `redline`'s spans join: '' when they carry their own spaces, as `segments` do. */
  redlineJoin?: RedlineJoin
}

/** One analysed clause as the session keeps it: every wording on offer, and which one shows. */
export interface ReviewClause {
  id: string
  title: string
  position: ClausePosition
  clauseText?: string
  /** With no clauseText: the words its reasons quote from the document (see ReviewedClause.quotes). */
  quotes?: string[]
  /** The OBJ_lb_playbook_clause key the review row was graded against (`playbook_clause`). */
  playbookClauseKey?: string
  /** Why the clause landed where it did, and the points behind it. */
  summary?: string
  reasons?: ClauseReason[]
  options: WordingOption[]
  optionId?: string
  /** The person picked `optionId` themselves; until then the card opens on Starting Position (LB-608). */
  optionPicked?: boolean
  /** accept, counter, reject or not_available, read from the position (see `reviewClauseRows`). */
  recommendation?: string
  /** No proposal to show: the clause already matches, or no wording can be written. */
  hideSuggestion: boolean
  /**
   * A missing clause the pane may add (LB-632): where the run placed it, `{}` for the end of the
   * document. Absent on every other clause, and on a missing one the playbook wants left out.
   */
  addAt?: AddPlace
}

/** Where a missing clause goes: after the section the run named, or (no number, no title) the end. */
export interface AddPlace {
  number?: string
  title?: string
}

export function updateClause(
  clauses: ReviewClause[],
  clauseId: string,
  update: (clause: ReviewClause) => ReviewClause,
): ReviewClause[] {
  return clauses.map((clause) => (clause.id === clauseId ? update(clause) : clause))
}

export function chooseOption(clause: ReviewClause, optionId: string): ReviewClause {
  return clause.options.some((option) => option.id === optionId) ? { ...clause, optionId, optionPicked: true } : clause
}

/**
 * Puts the AI's new wording into the option on screen, so switching away and back keeps it. The
 * analysis's redline described the old wording, so it goes, and the card diffs the new one.
 */
export function rewordOption(clause: ReviewClause, wording: string, diffHtml?: string): ReviewClause {
  return {
    ...clause,
    options: clause.options.map((option) => {
      if (option.id !== clause.optionId) return option
      const { redline: _stale, redlineJoin: _staleJoin, ...rest } = option
      return { ...rest, wording, ...(diffHtml ? { diffHtml } : {}) }
    }),
  }
}

export function selectedOption(clause: ReviewClause): WordingOption | undefined {
  return clause.options.find((option) => option.id === clause.optionId)
}

/** One session clause as the list draws it, with the shown wording as a redline. */
export function toReviewedClause(clause: ReviewClause): ReviewedClause {
  const { id, title, position, clauseText, summary, reasons } = clause
  // a missing clause the pane may add proposes the playbook's wording too (LB-632)
  const shown = clause.hideSuggestion || (cannotBeApplied(position) && !clause.addAt) ? undefined : selectedOption(clause)
  // the picker names each wording by where it lands: Starting Position, Fallback 1…N (LB-263)
  const labels = positionOptionLabels(clause.options)
  const suggestion = shown && {
    position: shown.position,
    optionId: shown.id,
    positions: clause.options.map((option) => ({
      id: option.id,
      position: option.position,
      label: labels.get(option.id) ?? option.label,
    })),
    ...(shown.redline?.length
      ? // the analysis's spans, joined as they were written
        { redline: shown.redline, redlineJoin: shown.redlineJoin ?? ('' as const) }
      : // buildRedline keeps the spaces, so the spans join back with nothing between them
        { redline: buildRedline(clauseText ?? '', shown.wording), redlineJoin: '' as const }),
    ...(clause.addAt ? { addLabel: addPlaceLabel(clause.addAt) } : {}),
  }
  // a missing clause the playbook wants, with no wording to add, says so instead of offering
  // nothing (LB-632, legal-document.apply-suggestion.r.a-missing-clause-with-no-drafted-wording)
  const allReasons = clause.addAt && !suggestion ? [...(reasons ?? []), { text: NO_WORDING_TO_ADD }] : reasons
  const detail: ClauseDetail | undefined =
    summary || allReasons?.length || suggestion
      ? {
          summary: summary ?? '',
          ...(allReasons?.length ? { reasons: allReasons } : {}),
          ...(suggestion ? { suggestion } : {}),
        }
      : undefined
  const recommendation = clause.recommendation?.toLowerCase()
  return {
    id,
    title,
    position,
    ...(clauseText ? { clauseText } : {}),
    ...(!clauseText && clause.quotes?.length ? { quotes: clause.quotes } : {}),
    ...(detail ? { detail } : {}),
    ...(recommendation ? { recommendation } : {}),
  }
}

/** A whole review, ready to draw. */
export function toReview(playbookId: string, playbookName: string, clauses: ReviewClause[]): ContractReview {
  return { playbookId, playbookName, clauses: clauses.map(toReviewedClause) }
}

/** The clause as the Word engine reads it: the shown wording and its redline. */
/** What a missing clause with nothing to add says, under its summary (LB-632). */
export const NO_WORDING_TO_ADD = 'The playbook has no drafted wording for this clause.'

/** Where Add puts a missing clause, in the card's words (LB-632). */
export function addPlaceLabel(place: AddPlace): string {
  const named = [place.number, place.title].filter(Boolean).join(' ')
  return named ? `Add after ${named}` : 'Add at the end of the document'
}

/**
 * The words an add writes (LB-632): the wording after its typed number; for a section of its own,
 * the number and the clause's title on a line of their own first, unless the wording opens with the
 * title already (G6, legal-document.apply-suggestion.r.an-inserted-clause-takes-a-number).
 */
export function addedText(title: string, wording: string, point: { prefix?: string; heading?: boolean }): string {
  const prefix = point.prefix ?? ''
  if (!point.heading) return `${prefix}${wording}`
  const firstLine = wording.split('\n')[0]!.trim()
  const titled = firstLine.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim() === title.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()
  return titled ? `${prefix}${wording}` : `${prefix}${title.trim()}\n${wording}`
}

/**
 * The apply that adds a missing clause (LB-632): the paragraph it goes after stays as it reads, and
 * the clause's wording follows it as a new paragraph, so the engine writes, tracks, comments and
 * undoes it like any other apply. `wording` is what was added, kept on the record for the Undo;
 * `index` is the place of the paragraph it goes after.
 */
export function toAddEngineClause(
  clause: ReviewClause,
  after: string,
  wording: string,
  index?: number,
  headingFrom?: number,
): EngineClause {
  return {
    id: clause.id,
    title: clause.title,
    diffHtml: '',
    clauseText: after,
    proposedText: `${after}\n${wording}`,
    // the paragraph it goes after, by its place: its words may sit in more than one place (LB-895, LB-896)
    ...(index === undefined ? {} : { paragraphIndex: index }),
    // nothing is written into the paragraph it follows, only new paragraphs after it (B2.10b)
    addsAfter: true,
    // a new section's heading looks like the heading it follows, not like the wording above it
    ...(headingFrom === undefined ? {} : { headingFrom }),
    ...(clause.summary ? { rationale: clause.summary } : {}),
  }
}

/**
 * The records once an added clause is undone (LB-632), `undone` being its record from before the
 * Undo: another clause added straight after it now follows what it followed, so that clause's Undo
 * still finds its place. Two missing clauses with no place both go at the end, the second after the first.
 */
export function afterAddUndone(records: ClauseRecords, undone: ClauseRecord | undefined): ClauseRecords {
  if (typeof undone?.addAfter !== 'string' || typeof undone.addText !== 'string') return records
  const lastLine = undone.addText.split('\n').map((line) => line.trim()).filter(Boolean).at(-1)
  if (!lastLine) return records
  const { addAfter, addIndex } = undone
  return Object.fromEntries(
    Object.entries(records).map(([id, record]) =>
      typeof record.addAfter === 'string' && record.addAfter.trim() === lastLine
        ? [id, { ...record, addAfter, ...(typeof addIndex === 'number' ? { addIndex } : {}) }]
        : [id, record],
    ),
  )
}

export function toEngineClause(clause: ReviewClause): EngineClause {
  const option = selectedOption(clause)
  return {
    id: clause.id,
    title: clause.title,
    diffHtml: option?.diffHtml ?? '',
    ...(clause.clauseText ? { clauseText: clause.clauseText } : {}),
    ...(option ? { proposedText: option.wording } : {}),
    // the summary is the default comment of "Apply with comment"
    ...(clause.summary ? { rationale: clause.summary } : {}),
    ...(clause.recommendation ? { recommendation: clause.recommendation } : {}),
  }
}
