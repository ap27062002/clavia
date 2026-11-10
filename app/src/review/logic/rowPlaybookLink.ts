import type { ReviewedClause } from '../types'

/**
 * Where a clause's "View playbook clause" link is drawn (LB-248), as www's ClauseList decides it:
 *
 * - `card`: the clause has a suggestion card, and the card's head holds the link.
 * - `row`: in the clause's own row, right of its title (before the turned chevron). For an open
 *   clause with no card, and for a clause with nothing to open at all.
 * - `none`: nowhere right now. A closed clause with a detail but no card shows it once opened.
 *
 * It is never drawn under the summary any more: that was the old place, and QA bounced it.
 */
export type PlaybookLinkPlace = 'card' | 'row' | 'none'

export function playbookLinkPlace(clause: Pick<ReviewedClause, 'detail'>, isOpen: boolean): PlaybookLinkPlace {
  if (!clause.detail) return 'row'
  if (clause.detail.suggestion) return 'card'
  return isOpen ? 'row' : 'none'
}
