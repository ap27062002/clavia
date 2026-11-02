import type { PlaybookClause } from '../types'
import type { ReviewClause, WordingOption } from './reviewClauses'
import { matchPlaybookClause } from './storedPlaybook'

// LB-247: the analysis ("LB | review.analyse_document") sometimes writes a fallback or walkaway
// clause with no `options` and no tracked changes, so the pane had no wording to propose and
// hid the suggestion card. The playbook the clause was graded against holds its own drafted
// wordings, so the card proposes those instead, and diffs each one against the document.

const sameWording = (left: string, right: string) =>
  left.replace(/\s+/g, ' ').trim().toLowerCase() === right.replace(/\s+/g, ' ').trim().toLowerCase()

/**
 * The clause with the playbook's drafted wordings as its options, when it is yellow or red and
 * the analysis offered none. Starting position first, then each fallback; a wording the
 * document already reads is left out. Any other clause comes back as it was.
 */
export function withPlaybookOptions(clause: ReviewClause, playbookClauses: PlaybookClause[]): ReviewClause {
  const isOffWording = clause.position === 'fallback' || clause.position === 'unacceptable'
  if (!isOffWording || clause.options.length > 0) return clause
  const wordings = matchPlaybookClause(playbookClauses, clause)?.wordings ?? []
  const options: WordingOption[] = wordings
    .filter((wording) => !clause.clauseText || !sameWording(wording.wording, clause.clauseText))
    .map((wording, index) => ({
      id: `playbook-${String(index)}`,
      position: wording.position,
      label: wording.label,
      wording: wording.wording,
    }))
  if (options.length === 0) return clause
  return { ...clause, options, optionId: options[0].id, hideSuggestion: false }
}

/** Every clause of a review, each given the playbook's wordings where it has none of its own. */
export function withPlaybookOptionsAll(
  clauses: ReviewClause[] | undefined,
  playbookClauses: PlaybookClause[],
): ReviewClause[] | undefined {
  if (!clauses || playbookClauses.length === 0) return clauses
  return clauses.map((clause) => withPlaybookOptions(clause, playbookClauses))
}
