import type { ClausePosition, ClauseReason, CountedPosition, RedlineSpan } from '../types'
import { cannotBeApplied } from './clauseSections'
import { clauseIdFromTitle } from './clauseIds'
import type { ReviewClause, WordingOption } from './reviewClauses'

// Reads one `ms_addin_contract_review` record, the row "Playbook | Analyse document" writes for
// one playbook, into the clauses the pane keeps. Pure: the run reads the record, this maps it.
//
// The record holds `pageInputs.data.clauses`, one entry per playbook clause plus any the model
// found in the document that the playbook lacks ("doc_1", "doc_2", …, position "none"). Every
// field is the model's, checked by the automation but still read defensively here.

/** One clause of the review record, as the automation stores it. */
export interface StoredReviewClause {
  id?: string
  title?: string
  position?: string
  /** The contract's own wording; '' when the clause is missing. */
  clauseText?: string
  startingPosition?: string
  notAcceptable?: string[]
  fallbacks?: string[]
  detail?: {
    summary?: string
    reasons?: { text?: string; citation?: number }[]
    suggestion?: { position?: string; redline?: RedlineSpan[] }
  }
}

const POSITIONS = new Set<ClausePosition>(['preferred', 'fallback', 'unacceptable', 'missing', 'none'])
const COUNTED = new Set<CountedPosition>(['preferred', 'fallback', 'unacceptable'])

// The record carries no verdict of its own, but the Word engine's Accept button reads one
// (accept / counter / reject). It is the position read back the way the old analysis scored a
// verdict, so "Accept changes" shows and acts exactly where it did before.
const RECOMMENDATION_BY_POSITION: Partial<Record<ClausePosition, string>> = {
  preferred: 'accept',
  fallback: 'counter',
  unacceptable: 'reject',
  missing: 'not_available',
}

const isPlainObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value)

const asText = (value: unknown) => (typeof value === 'string' ? value : '')

function toPosition(position: unknown): ClausePosition {
  return POSITIONS.has(position as ClausePosition) ? (position as ClausePosition) : 'unscored'
}

/**
 * One side of the model's redline. Its spans carry no spaces of their own, so they join with one
 * (`RedlineJoin` ' '): the kept and inserted pieces are the proposed wording, the kept and
 * deleted ones the document's wording today.
 */
export function redlineSide(redline: RedlineSpan[], side: 'proposed' | 'original'): string {
  const drop = side === 'proposed' ? 'deleted' : 'inserted'
  return redline
    .filter((span) => span.change !== drop && typeof span.text === 'string')
    .map((span) => span.text.trim())
    .filter(Boolean)
    .join(' ')
}

// The one wording the record proposes: its suggestion, where the model wrote one. With none
// there is nothing to offer, as with an old analysis clause that carried no wording: the
// playbook's own positions are guidance for a lawyer, not text to write into the contract, and
// they stay one click away under "View playbook clause".
function toOptions(clause: StoredReviewClause): WordingOption[] {
  const suggestion = clause.detail?.suggestion
  const redline = Array.isArray(suggestion?.redline) ? suggestion.redline : []
  const wording = redlineSide(redline, 'proposed')
  if (!wording) return []
  const position = COUNTED.has(suggestion?.position as CountedPosition)
    ? (suggestion?.position as CountedPosition)
    : 'preferred'
  const spans = redline.flatMap((span) => {
    const text = typeof span.text === 'string' ? span.text.trim() : ''
    if (!text) return []
    return [{ text, ...(span.change === 'inserted' || span.change === 'deleted' ? { change: span.change } : {}) }]
  })
  return [{ id: 'option-0', position, wording, redline: spans }]
}

function toReasons(clause: StoredReviewClause): ClauseReason[] {
  const reasons = Array.isArray(clause.detail?.reasons) ? clause.detail.reasons : []
  return reasons.flatMap((reason) => {
    const text = asText(reason?.text).trim()
    if (!text) return []
    return [{ text, ...(typeof reason.citation === 'number' ? { citation: reason.citation } : {}) }]
  })
}

/** One clause of the record, or nothing when it has no title. */
export function toReviewClause(clause: StoredReviewClause): ReviewClause | undefined {
  const title = asText(clause.title).trim()
  if (!title) return undefined
  const position = toPosition(clause.position)
  const options = toOptions(clause)
  // the document's own wording; where it is blank, the redline's original side is the same text
  const suggested = clause.detail?.suggestion?.redline
  const clauseText =
    asText(clause.clauseText).trim() || (Array.isArray(suggested) ? redlineSide(suggested, 'original') : '')
  const summary = asText(clause.detail?.summary).trim()
  const reasons = toReasons(clause)
  const recommendation = RECOMMENDATION_BY_POSITION[position]
  return {
    // by title, as before, so a clause keeps its id (and its Word records) from run to run
    id: clauseIdFromTitle(title),
    title,
    position,
    ...(clauseText ? { clauseText } : {}),
    ...(summary ? { summary } : {}),
    ...(reasons.length ? { reasons } : {}),
    ...(recommendation ? { recommendation } : {}),
    options,
    ...(options[0] ? { optionId: options[0].id } : {}),
    // a clause that matches the playbook proposes nothing, nor does one no wording can be written for
    hideSuggestion: position === 'preferred' || cannotBeApplied(position) || options.length === 0,
  }
}

/** Every clause in a review record, flat (`useData`'s shape) or with its `properties` nested. */
export function toReviewClauses(record: unknown): ReviewClause[] {
  if (!isPlainObject(record)) return []
  const fields = isPlainObject(record.properties) ? record.properties : record
  const pageInputs = isPlainObject(fields.pageInputs) ? fields.pageInputs : {}
  const data = isPlainObject(pageInputs.data) ? pageInputs.data : {}
  const clauses = Array.isArray(data.clauses) ? data.clauses : []
  return clauses.flatMap((clause) => (isPlainObject(clause) ? (toReviewClause(clause) ?? []) : []))
}
