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
  /**
   * A missing clause's card (LB-632): where Add puts the wording, in the card's words ("Add after
   * 3.2 Late Payment" or "Add at the end of the document"). The card says Add, not Apply.
   */
  addLabel?: string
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
  /** The section number the document shows for this clause ("9.2"), drawn before its title (LB-644). */
  section?: string
  /**
   * A clause with no wording of its own, as one the document holds in two places (8.3 and 8.5): the
   * words its reasons quote from the document, by which it is numbered and gone to.
   */
  quotes?: string[]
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
  /** How many clauses the playbook has, when that is known. */
  clauseCount?: number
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

/** One drafted wording a playbook clause holds: contract language the pane can propose. */
export interface PlaybookWording {
  label: string
  /** Where the document lands once this wording is in. */
  position: CountedPosition
  wording: string
}

/** One playbook clause, as the playbook defines it. */
export interface PlaybookClause {
  id: string
  title: string
  startingPosition: string
  notAcceptable: string[]
  fallbacks: string[]
  /**
   * The drafted wordings, starting position first, then each fallback: what the pane proposes
   * for a clause the analysis wrote no wording for. Absent when the playbook drafted none.
   */
  wordings?: PlaybookWording[]
  /**
   * Every place the position picker can offer, starting position first, then each fallback by
   * its own number: the drafted wording where there is one, else the position as the playbook
   * writes it (LB-263). Absent when the clause has no position at all.
   */
  places?: PlaybookWording[]
}
