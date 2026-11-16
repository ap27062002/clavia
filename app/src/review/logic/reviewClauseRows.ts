import type { ClauseOption, ClauseSegment, ClauseStatus, ReviewClauseRow } from '@/data/contracts'

import type { ClausePosition, ClauseReason, CountedPosition, RedlineSpan } from '../types'
import { cannotBeApplied } from './clauseSections'
import { clauseIdFromTitle } from './clauseIds'
import { isInsertionOnly } from './buildRedline'
import { clauseWordingFromQuotes, shapedLikeFound } from './clauseWording'
import { TYPED_NUMBER } from './sectionNumbers'
import type { AddPlace, ReviewClause, WordingOption } from './reviewClauses'

// Reads the OBJ_lb_contract_review_clause rows "LB | review.analyse_document" writes for one
// document into the clauses the pane keeps. Pure: the run reads the rows, this maps them.
//
// These are the rows the app's own contract review reads (@/data/contracts), so they are read
// the way it reads them: the grade is `status`, the tracked changes are `segments` drawn span by
// span with no space added between them (ContractPane), and the explanation is `summary` with
// its `reasoning` underneath. Every field is still read defensively: the model wrote most of them.

/** The app's grade, as the pane names it. `not_in_playbook` is the pane's "none". */
const POSITION_BY_STATUS: Record<ClauseStatus, ClausePosition> = {
  walkaway: 'unacceptable',
  fallback: 'fallback',
  preferred: 'preferred',
  missing: 'missing',
  not_in_playbook: 'none',
  unscored: 'unscored',
}

/**
 * The scorer's own verdict, `position.position` ({position, confidence, …}), in the words it
 * writes ("Preferred", "Acceptable fallback", "Unacceptable"). Read only where `status` says
 * nothing: `status` is the grade, and the one a person changes in the app's review.
 */
const POSITION_BY_VERDICT: Record<string, CountedPosition> = {
  preferred: 'preferred',
  'starting position': 'preferred',
  fallback: 'fallback',
  'acceptable fallback': 'fallback',
  unacceptable: 'unacceptable',
  'not acceptable': 'unacceptable',
  walkaway: 'unacceptable',
}

/**
 * Where an option's wording lands (`lands`), else its key, else its label, in the pane's words.
 * "LB | review.analyse_document" keys its one option `suggested` and says where it lands only in
 * the label ("Preferred", "Fallback"), so without the label a fallback read as the starting
 * position and took the picker's "Starting Position" place (LB-263).
 */
const POSITION_BY_OPTION: Record<string, CountedPosition> = {
  ...POSITION_BY_VERDICT,
  starting: 'preferred',
}

// The rows carry no verdict of their own, but the Word engine's Accept button reads one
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

const lookUp = <T>(table: Record<string, T>, value: unknown): T | undefined =>
  table[asText(value).trim().toLowerCase()]

/** The clause's position: its grade, else the scorer's verdict, else unscored. */
export function positionOf(row: Pick<ReviewClauseRow, 'status' | 'position'>): ClausePosition {
  const graded = POSITION_BY_STATUS[row.status as ClauseStatus] as ClausePosition | undefined
  if (graded && graded !== 'unscored') return graded
  const verdict = isPlainObject(row.position) ? lookUp(POSITION_BY_VERDICT, row.position.position) : undefined
  return verdict ?? 'unscored'
}

/**
 * The tracked changes as redline spans. They keep their own spaces, as the app's review draws
 * them (`RedlineJoin` ''): `del` is the document's wording going, `ins` the wording coming in,
 * anything else kept.
 */
export function segmentSpans(segments: unknown): RedlineSpan[] {
  if (!Array.isArray(segments)) return []
  return segments.flatMap((segment: ClauseSegment | null) => {
    const text = asText(segment?.text)
    if (!text) return []
    const change = segment?.kind === 'del' ? 'deleted' : segment?.kind === 'ins' ? 'inserted' : undefined
    return [{ text, ...(change ? { change } : {}) } satisfies RedlineSpan]
  })
}

/** One side of a redline: the proposed wording (no deletions) or the document's (no insertions). */
export function spansSide(spans: RedlineSpan[], side: 'proposed' | 'original'): string {
  const drop = side === 'proposed' ? 'deleted' : 'inserted'
  return spans
    .filter((span) => span.change !== drop)
    .map((span) => span.text)
    .join('')
    .replace(/\s+/g, ' ')
    .trim()
}

const sameWording = (left: string, right: string) =>
  left.replace(/\s+/g, ' ').trim().toLowerCase() === right.replace(/\s+/g, ' ').trim().toLowerCase()

function optionPosition(option: ClauseOption | undefined, fallback: CountedPosition): CountedPosition {
  return (
    lookUp(POSITION_BY_OPTION, option?.lands) ??
    lookUp(POSITION_BY_OPTION, option?.key) ??
    lookUp(POSITION_BY_OPTION, option?.label) ??
    // a numbered fallback ("Fallback 2") is a fallback too
    (/^fallback\s*\d+$/i.test(asText(option?.label).trim()) ? 'fallback' : undefined) ??
    fallback
  )
}

/**
 * Every wording on offer, in picker order. The first is the one the tracked changes propose
 * (`segments`), drawn as they are; the row's `options` follow, each one the card diffs against
 * the document itself. An option with the same wording as the tracked changes is that first
 * one, and lends it its label and where it lands.
 */
function toOptions(row: ReviewClauseRow): WordingOption[] {
  const spans = segmentSpans(row.segments)
  const proposed = spansSide(spans, 'proposed')
  const rowOptions = (Array.isArray(row.options) ? row.options : []).filter(
    (option): option is ClauseOption => isPlainObject(option) && Boolean(asText(option.text).trim()),
  )
  const matching = proposed ? rowOptions.find((option) => sameWording(asText(option.text), proposed)) : undefined

  const fromSegments: WordingOption[] =
    proposed && spans.some((span) => span.change)
      ? [
          {
            id: 'option-0',
            position: optionPosition(matching, 'preferred'),
            ...(asText(matching?.label).trim() ? { label: asText(matching?.label).trim() } : {}),
            ...(asText(matching?.key).trim() ? { key: asText(matching?.key).trim() } : {}),
            wording: proposed,
            redline: spans,
            redlineJoin: '',
          },
        ]
      : []
  const rest = rowOptions
    .filter((option) => option !== matching)
    .map((option, index) => ({
      id: `option-${String(index + 1)}`,
      position: optionPosition(option, 'preferred'),
      ...(asText(option.label).trim() ? { label: asText(option.label).trim() } : {}),
      ...(asText(option.key).trim() ? { key: asText(option.key).trim() } : {}),
      wording: asText(option.text).trim(),
    }))
  return [...fromSegments, ...rest]
}

function toReasons(row: ReviewClauseRow): ClauseReason[] {
  const reasoning = Array.isArray(row.reasoning) ? row.reasoning : []
  return reasoning.flatMap((reason) => {
    // a line the model left as a bare quote is still a reason
    const text = asText(reason?.text).trim() || asText(reason?.quote).trim()
    return text ? [{ text }] : []
  })
}

/** The reasons' quotes: the run keeps only those it found in the document, word for word. */
function quotesOf(row: ReviewClauseRow): string[] {
  const reasoning = Array.isArray(row.reasoning) ? row.reasoning : []
  return reasoning.flatMap((reason) => {
    const quote = asText(reason?.quote).trim()
    return quote ? [quote] : []
  })
}

/**
 * One review clause row, or nothing when it has no heading to show. `documentText` is the
 * document the run read: a clause the run sent no wording for is found in it by its reasons'
 * quotes (LB-841).
 */
export function toReviewClauseFromRow(row: ReviewClauseRow, documentText?: string): ReviewClause | undefined {
  const title = asText(row.heading).trim() || asText(row.topic).trim()
  if (!title) return undefined
  const position = positionOf(row)
  const sent = toOptions(row)
  // the document's own wording: the clause as it reads, else the tracked changes' old side, else
  // (a missing clause has none) the words around its reasons' quotes in the document
  const sentText =
    asText(row.text).trim() || spansSide(segmentSpans(row.segments), 'original') || asText(row.original).trim()
  const found =
    sentText || position === 'missing'
      ? undefined
      : clauseWordingFromQuotes(documentText, quotesOf(row), sent.map((option) => option.wording))
  const clauseText = sentText || found || ''
  const options = found ? againstFound(sent, found) : sent
  const summary = asText(row.summary).trim() || asText(row.deep_summary).trim() || asText(row.issue).trim()
  const reasons = toReasons(row)
  const recommendation = RECOMMENDATION_BY_POSITION[position]
  const playbookClauseKey = asText(row.playbook_clause).trim()
  // a missing clause goes where the run placed it, else at the end; none when the playbook wants
  // it left out (LB-632)
  const addAt = position === 'missing' && row.should_add !== false ? addPlaceOf(row) : undefined
  return {
    // by title, so a clause keeps its id (and its Word records) from run to run
    id: clauseIdFromTitle(title),
    title,
    position,
    ...(clauseText ? { clauseText } : {}),
    // no wording of its own (a clause in two places, 8.3 and 8.5): its quotes number it and Go to finds it
    ...(!clauseText && position !== 'missing' && quotesOf(row).length ? { quotes: quotesOf(row) } : {}),
    ...(playbookClauseKey ? { playbookClauseKey } : {}),
    ...(summary ? { summary } : {}),
    ...(reasons.length ? { reasons } : {}),
    ...(recommendation ? { recommendation } : {}),
    options,
    ...(options[0] ? { optionId: options[0].id } : {}),
    // a clause that matches the playbook proposes nothing, nor does one no wording can be written for
    hideSuggestion: position === 'preferred' || (cannotBeApplied(position) && !addAt) || options.length === 0,
    ...(addAt ? { addAt } : {}),
  }
}

/** The section a missing clause follows, as the run named it; `{}` for the end of the document. */
function addPlaceOf(row: ReviewClauseRow): AddPlace {
  // the run writes the number as the document shows it ("2.", "3.2)"); the document's own numbers
  // are read without that trailing mark, so it is dropped here (LB-632)
  const number = asText(row.insert_after_number).trim().replace(/[.)]+$/, '')
  const title = asText(row.insert_after_title).trim()
  return { ...(number ? { number } : {}), ...(title ? { title } : {}) }
}

/**
 * [LB-841] The options of a clause whose wording was found in the document. The analysis sent such
 * a clause as one insertion (the whole proposal new, nothing struck): that redline goes, so the
 * card diffs the proposal against the found wording, offers "with comment", and the engine finds
 * the clause by it. A number the proposal opens with ("11.2 ") that the found wording does not
 * have is Word's own numbering: kept, Apply would write it into the text a second time. And the
 * proposal is laid out in the clause's own paragraphs (`shapedLikeFound`).
 */
function againstFound(options: WordingOption[], found: string): WordingOption[] {
  const numbered = TYPED_NUMBER.test(found)
  return options.map((option) => {
    const wording = shapedLikeFound(found, numbered ? option.wording : option.wording.replace(TYPED_NUMBER, '').trim())
    if (!(option.redline && isInsertionOnly(option.redline)) && wording === option.wording) return option
    const { redline: _insertion, redlineJoin: _join, ...rest } = option
    return option.redline && isInsertionOnly(option.redline) ? { ...rest, wording } : { ...option, wording }
  })
}

/** Every review clause row, in reading order (`n`), as the pane's clauses. */
export function toReviewClausesFromRows(rows: unknown, documentText?: string): ReviewClause[] {
  if (!Array.isArray(rows)) return []
  return rows
    .filter((row): row is ReviewClauseRow => isPlainObject(row))
    .toSorted((left, right) => (Number(left.n) || 0) - (Number(right.n) || 0))
    .flatMap((row) => toReviewClauseFromRow(row, documentText) ?? [])
}
