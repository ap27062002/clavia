// The words and fixed lists the pane uses. The app has one language, so the words are plain strings.

import type { ApplyMode, ClausePosition, CountedPosition } from './types'

/** The risk bar's positions, worst first. */
export const COUNTED_POSITIONS: CountedPosition[] = ['unacceptable', 'fallback', 'preferred']

/** Where a document landed, in one or two words. */
export const POSITION_LABEL: Record<ClausePosition, string> = {
  unacceptable: 'Unacceptable',
  fallback: 'Fallback',
  preferred: 'Preferred',
  missing: 'Missing',
  none: 'Not in playbook',
  unscored: 'Not reviewed',
}

/** The playbook field a proposed wording comes from. */
export const POSITION_FIELD_LABEL: Record<CountedPosition, string> = {
  preferred: 'Starting position',
  fallback: 'Fallback',
  unacceptable: 'Not acceptable',
}

/** The position picker's name for the playbook's starting position (LB-263). */
export const STARTING_POSITION_LABEL = 'Starting Position'

/** The same chip, when the wording adds a clause the document does not have. */
export const POSITION_INSERT_LABEL: Record<CountedPosition, string> = {
  preferred: 'Insert preferred wording',
  fallback: 'Insert fallback wording',
  unacceptable: 'Insert not acceptable wording',
}

/** The Apply menu, in order. */
export const APPLY_MODES: ApplyMode[] = ['tracked', 'untracked', 'comment']

export const APPLY_MODE_LABEL: Record<ApplyMode, string> = {
  tracked: 'Apply as tracked change',
  untracked: 'Apply without tracking',
  comment: 'Apply with comment',
}

/** The same three choices on a missing clause's card, which adds the clause (LB-632). */
export const ADD_MODE_LABEL: Record<ApplyMode, string> = {
  tracked: 'Add as tracked change',
  untracked: 'Add without tracking',
  comment: 'Add with comment',
}

/**
 * What each Apply choice does to the document, shown beside it on hover (LB-636): whether it can
 * be undone. Without tracking writes the wording straight in, and offers no Undo once applied.
 */
export const APPLY_MODE_NOTE: Record<ApplyMode, string> = {
  tracked: 'Edits appear as tracked changes and can be undone.',
  untracked: "Edits are applied permanently and can't be undone.",
  comment: 'Edits appear as tracked changes with your comment, and can be undone.',
}

export const DEFAULT_APPLY_MODE: ApplyMode = 'tracked'

/**
 * The narrowest a risk bar segment may be, as a percent of the bar, so its number stays readable.
 */
export const MIN_SEGMENT_WIDTH_PCT = 10.5

/** The section headings under the scored list. */
export const MISSING_SECTION_LABEL = 'Missing from this document'
export const UNCOVERED_SECTION_LABEL = 'Not covered by this playbook'
