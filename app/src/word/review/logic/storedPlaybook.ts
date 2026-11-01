import type { Clause } from '@/clavia/data/playbooks'
import type { PlaybookClause } from '../types'

// A Legal Brain playbook's clauses as the pane shows them under "View playbook clause". They
// arrive in the playbook editor's view model (`@/clavia/playbooks/playbookModel`), read from the
// published version's snapshot or, with none, from the clause rows, so every fallback the
// editor keeps (up to four) is here too.

/** One editor clause as the pane's playbook clause: its positions, wording by wording. */
export function toPlaybookClause(clause: Clause): PlaybookClause {
  const walkaway = clause.walkaway.trim()
  return {
    id: clause.id,
    title: clause.topic,
    startingPosition: clause.preferred,
    notAcceptable: walkaway ? [walkaway] : [],
    // a gap the editor keeps in place under a later fallback is not a wording
    fallbacks: clause.fallbacks.map((fallback) => fallback.text).filter((wording) => wording.trim()),
  }
}

export const clauseTitleKey = (title: string) => title.trim().toLowerCase()

/** The playbook's own clause for an analysed one, matched by title (case and spaces ignored). */
export function findPlaybookClause(clauses: PlaybookClause[], title: string | undefined): PlaybookClause | undefined {
  if (!title) return undefined
  const wanted = clauseTitleKey(title)
  return clauses.find((clause) => clauseTitleKey(clause.title) === wanted)
}
