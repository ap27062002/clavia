import type { AnalysisIssue } from '@/data/wordPlaybooks'
import type { EngineClause } from '@/word/engine/types'
import type { ClauseDetail, ClausePosition, ClauseReason, ContractReview, CountedPosition, ReviewedClause } from '../types'
import { buildRedline } from './buildRedline'
import { cannotBeApplied } from './clauseSections'
import { clauseIdFromTitle } from './clauseIds'

/** One playbook wording the reader can pick for a clause. */
export interface WordingOption {
  id: string
  position: CountedPosition
  label?: string
  wording: string
  /** The analysis's redline of this wording; the Word engine finds the clause by its old side. */
  diffHtml?: string
}

/** One analysed clause as the session keeps it: every wording on offer, and which one shows. */
export interface ReviewClause {
  id: string
  title: string
  position: ClausePosition
  clauseText?: string
  rationale?: string
  options: WordingOption[]
  optionId?: string
  /** accept, counter, reject or not_available, as the analysis wrote it. */
  recommendation?: string
  /** No proposal to show: the clause already matches, or no wording can be written. */
  hideSuggestion: boolean
}

const POSITION_BY_CLASSIFICATION: Record<string, ClausePosition> = {
  baseline: 'preferred',
  fallback: 'fallback',
  redline: 'unacceptable',
  missing: 'missing',
}

// most replies carry only a recommendation, so a clause with no classification is scored by it
const POSITION_BY_RECOMMENDATION: Record<string, ClausePosition> = {
  accept: 'preferred',
  counter: 'fallback',
  reject: 'unacceptable',
  not_available: 'missing',
}

function toPosition({ classification, recommendation }: AnalysisIssue): ClausePosition {
  return (
    POSITION_BY_CLASSIFICATION[classification ?? ''] ??
    POSITION_BY_RECOMMENDATION[recommendation ?? ''] ??
    'unscored'
  )
}

// a playbook that wants no such clause sends it back "missing" with nothing to insert: the
// document already meets the playbook there
function scorePosition(issue: AnalysisIssue, options: WordingOption[]): ClausePosition {
  const position = toPosition(issue)
  return position === 'missing' && options.length === 0 ? 'preferred' : position
}

// what the analysis writes in place of the wording of a clause the document does not have
const NOT_AVAILABLE = 'not available'

function documentWording(clauseText: string | undefined) {
  const text = clauseText?.trim()
  return text && text.toLowerCase() !== NOT_AVAILABLE ? clauseText : undefined
}

function toOptions(issue: AnalysisIssue): WordingOption[] {
  const options = (issue.positions ?? []).reduce<WordingOption[]>((acc, option, index) => {
    if (!option.updatedClauseText) return acc
    const label = option.label?.trim()
    // the starting position comes first, then one entry per fallback
    const isStarting = label ? /starting/i.test(label) : index === 0
    acc.push({
      id: `option-${String(index)}`,
      position: isStarting ? 'preferred' : 'fallback',
      ...(label ? { label } : {}),
      wording: option.updatedClauseText,
      ...(option.diffHtml ? { diffHtml: option.diffHtml } : {}),
    })
    return acc
  }, [])
  if (options.length > 0 || !issue.updatedClauseText) return options
  return [{ id: 'option-0', position: 'preferred', wording: issue.updatedClauseText }]
}

/** One clause of the analysis reply, or nothing when it has no title. */
export function toReviewClause(issue: AnalysisIssue): ReviewClause | undefined {
  const title = issue.provision?.trim()
  if (!title) return undefined
  const options = toOptions(issue)
  const clauseText = documentWording(issue.clauseText)
  const position = scorePosition(issue, options)
  return {
    id: clauseIdFromTitle(title),
    title,
    position,
    ...(clauseText ? { clauseText } : {}),
    ...(issue.rationale ? { rationale: issue.rationale } : {}),
    ...(issue.recommendation ? { recommendation: issue.recommendation } : {}),
    options,
    ...(options[0] ? { optionId: options[0].id } : {}),
    // keyed on the score, not the recommendation alone: a clause scored preferred proposes nothing
    hideSuggestion:
      position === 'preferred' ||
      cannotBeApplied(position) ||
      issue.recommendation === 'accept' ||
      options.length === 0,
  }
}

/** Adds clauses as they arrive, replacing one already held under the same id. */
export function mergeClauses(current: ReviewClause[], incoming: ReviewClause[]): ReviewClause[] {
  const byId = new Map(current.map((clause) => [clause.id, clause]))
  for (const clause of incoming) byId.set(clause.id, clause)
  return [...byId.values()]
}

export function updateClause(
  clauses: ReviewClause[],
  clauseId: string,
  update: (clause: ReviewClause) => ReviewClause,
): ReviewClause[] {
  return clauses.map((clause) => (clause.id === clauseId ? update(clause) : clause))
}

export function chooseOption(clause: ReviewClause, optionId: string): ReviewClause {
  return clause.options.some((option) => option.id === optionId) ? { ...clause, optionId } : clause
}

/** Puts the AI's new wording into the option on screen, so switching away and back keeps it. */
export function rewordOption(clause: ReviewClause, wording: string, diffHtml?: string): ReviewClause {
  return {
    ...clause,
    options: clause.options.map((option) =>
      option.id === clause.optionId ? { ...option, wording, ...(diffHtml ? { diffHtml } : {}) } : option,
    ),
  }
}

export function selectedOption(clause: ReviewClause): WordingOption | undefined {
  return clause.options.find((option) => option.id === clause.optionId)
}

/**
 * The rationale split into a summary and bullet reasons, only where the model itself wrote a break:
 * a blank line, a new line, or a line starting with a bullet or a number.
 */
export function splitRationale(rationale: string): { summary: string; reasons?: ClauseReason[] } {
  const blocks = rationale
    .split(/\n\s*\n|\n/)
    .map((block) => block.replace(/^\s*(?:[-•*]|\d+[.)])\s+/, '').trim())
    .filter(Boolean)

  const [summary, ...rest] = blocks
  if (!summary) return { summary: rationale.trim() }
  if (rest.length === 0) return { summary }
  return { summary, reasons: rest.map((text) => ({ text })) }
}

/** One session clause as the list draws it, with the shown wording as a redline. */
export function toReviewedClause(clause: ReviewClause): ReviewedClause {
  const { id, title, position, clauseText, rationale } = clause
  const shown = clause.hideSuggestion || cannotBeApplied(position) ? undefined : selectedOption(clause)
  const suggestion = shown && {
    position: shown.position,
    optionId: shown.id,
    positions: clause.options.map((option) => ({
      id: option.id,
      position: option.position,
      ...(option.label ? { label: option.label } : {}),
    })),
    // buildRedline keeps the spaces, so the spans join back with nothing between them
    redline: buildRedline(clauseText ?? '', shown.wording),
    redlineJoin: '' as const,
  }
  const detail: ClauseDetail | undefined = rationale
    ? { ...splitRationale(rationale), ...(suggestion ? { suggestion } : {}) }
    : suggestion
      ? { summary: '', suggestion }
      : undefined
  const recommendation = clause.recommendation?.toLowerCase()
  return {
    id,
    title,
    position,
    ...(clauseText ? { clauseText } : {}),
    ...(detail ? { detail } : {}),
    ...(recommendation ? { recommendation } : {}),
  }
}

/** A whole review, ready to draw. */
export function toReview(playbookId: string, playbookName: string, clauses: ReviewClause[]): ContractReview {
  return { playbookId, playbookName, clauses: clauses.map(toReviewedClause) }
}

/** The clause as the Word engine reads it: the shown wording and its redline. */
export function toEngineClause(clause: ReviewClause): EngineClause {
  const option = selectedOption(clause)
  return {
    id: clause.id,
    title: clause.title,
    diffHtml: option?.diffHtml ?? '',
    ...(clause.clauseText ? { clauseText: clause.clauseText } : {}),
    ...(option ? { proposedText: option.wording } : {}),
    ...(clause.rationale ? { rationale: clause.rationale } : {}),
    ...(clause.recommendation ? { recommendation: clause.recommendation } : {}),
  }
}
