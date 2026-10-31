// The shapes the Playbook review pane works with.

/**
 * Where one clause of the document landed against the playbook.
 *   preferred     matches the playbook's starting position
 *   fallback      matches one of its fallbacks
 *   unacceptable  matches what it will not accept
 *   missing       the playbook has this clause and the document does not
 *   none          the document has this clause and the playbook says nothing about it
 *   unscored      nobody has judged it yet
 */
export type ClausePosition =
  | 'preferred'
  | 'fallback'
  | 'unacceptable'
  | 'missing'
  | 'none'
  | 'unscored'

/** The three positions the risk bar counts. */
export type CountedPosition = Exclude<ClausePosition, 'missing' | 'none' | 'unscored'>

export type PositionCounts = Record<CountedPosition, number>

/** How redline spans join back into text: '' when they carry their own spaces, ' ' when not. */
export type RedlineJoin = '' | ' '

/** One run of a redline: kept, removed or added text. */
export interface RedlineSpan {
  text: string
  change?: 'inserted' | 'deleted'
}

/** One bullet under a clause's summary. */
export interface ClauseReason {
  text: string
  citation?: number
}

/** What the playbook asks for, where the document has nothing to redline. */
export interface ClauseFacts {
  requirement: string
  concession?: string
}

/** One wording the position picker offers. */
export interface PositionOption {
  id: string
  position: CountedPosition
  label?: string
}

/** The wording the pane proposes for a clause. */
export interface ClauseSuggestion {
  redlineJoin: RedlineJoin
  /** The playbook field the wording comes from. */
  position: CountedPosition
  redline: RedlineSpan[]
  rationale?: string
  /** Every wording the playbook holds for this clause, in picker order. */
  positions?: PositionOption[]
  /** Which of `positions` is shown. */
  optionId?: string
}

/** What a clause row opens to. */
export interface ClauseDetail {
  summary: string
  reasons?: ClauseReason[]
  facts?: ClauseFacts
  suggestion?: ClauseSuggestion
}

/** One clause as the list draws it. */
export interface ReviewedClause {
  id: string
  title: string
  position: ClausePosition
  /** The document's own wording, as the analysis read it. */
  clauseText?: string
  detail?: ClauseDetail
  /** The analysis's verdict: accept, counter, reject or not_available. */
  recommendation?: string
}

/** One document reviewed against one playbook. */
export interface ContractReview {
  playbookName: string
  playbookId?: string
  clauses: ReviewedClause[]
}

/** One playbook as the library lists it. */
export interface PlaybookSummary {
  id: string
  name: string
  description?: string
  isRecommended?: boolean
  /** Already run this session. */
  isReviewed?: boolean
  positionCounts?: PositionCounts
}

/** How a wording goes into Word. */
export type ApplyMode = 'tracked' | 'untracked' | 'comment'

/**
 * What a write into Word answers. `false` means the document did not take it; anything else
 * (true, nothing) means it did, or that we cannot tell yet.
 */
export type DocumentActionResult = boolean | void | Promise<boolean | void>

/** One playbook clause, as the playbook defines it. */
export interface PlaybookClause {
  id: string
  title: string
  startingPosition: string
  notAcceptable: string[]
  fallbacks: string[]
}

export interface PlaybookSection {
  id: string
  title: string
  clauses: PlaybookClause[]
}

export interface StoredPlaybook {
  name: string
  description?: string
  sections: PlaybookSection[]
}
