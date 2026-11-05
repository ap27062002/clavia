import type { Clause } from '@/clavia/data/playbooks'
import type { PlaybookClause, PlaybookWording } from '../types'

// A Legal Brain playbook's clauses as the pane shows them under "View playbook clause". They
// arrive in the playbook editor's view model (`@/clavia/playbooks/playbookModel`), read from the
// published version's snapshot or, with none, from the clause rows, so every fallback the
// editor keeps (up to four) is here too.

/** One editor clause as the pane's playbook clause: its positions, wording by wording. */
export function toPlaybookClause(clause: Clause): PlaybookClause {
  const walkaway = clause.walkaway.trim()
  const wordings = draftedWordings(clause)
  const places = placeWordings(clause)
  return {
    id: clause.id,
    title: clause.topic,
    startingPosition: clause.preferred,
    notAcceptable: walkaway ? [walkaway] : [],
    // a gap the editor keeps in place under a later fallback is not a wording
    fallbacks: clause.fallbacks.map((fallback) => fallback.text).filter((wording) => wording.trim()),
    ...(wordings.length ? { wordings } : {}),
    ...(places.length ? { places } : {}),
  }
}

/**
 * LB-263: every place on the playbook, in the position picker's order, each with the wording it
 * offers: the drafted language when there is some, else the position itself. A playbook imported
 * from Enterprise Brain drafts none (`starting_drafting` and `fallback_N_drafting` are empty on
 * every clause, and the published snapshot leaves them out), so drafted language alone left the
 * picker with nothing to add. A fallback keeps its own number, as `draftedWordings` does.
 */
function placeWordings(clause: Clause): PlaybookWording[] {
  const starting = clause.preferred_language.trim() || clause.preferred.trim()
  const fallbacks = clause.fallbacks.flatMap((fallback, index) => {
    const wording = fallback.language.trim() || fallback.text.trim()
    return wording ? [{ label: `Fallback ${String(index + 1)}`, position: 'fallback' as const, wording }] : []
  })
  return [...(starting ? [{ label: 'Starting position', position: 'preferred' as const, wording: starting }] : []), ...fallbacks]
}

/**
 * The clause's drafted contract language (`starting_drafting`, then `fallback_N_drafting`), in
 * the order the position picker offers it. A fallback keeps its own number, so "Fallback 3"
 * stays 3 when 2 has no drafting.
 */
function draftedWordings(clause: Clause): PlaybookWording[] {
  const starting = clause.preferred_language.trim()
  const fallbacks = clause.fallbacks.flatMap((fallback, index) => {
    const wording = fallback.language.trim()
    return wording ? [{ label: `Fallback ${String(index + 1)}`, position: 'fallback' as const, wording }] : []
  })
  return [...(starting ? [{ label: 'Starting position', position: 'preferred' as const, wording: starting }] : []), ...fallbacks]
}

export const clauseTitleKey = (title: string) => title.trim().toLowerCase()

/**
 * The playbook clause an analysed one was graded against: by the review row's
 * `playbook_clause` key when it has one, else by title.
 */
export function matchPlaybookClause(
  clauses: PlaybookClause[],
  clause: { playbookClauseKey?: string; title?: string },
): PlaybookClause | undefined {
  const key = clause.playbookClauseKey?.trim()
  return (key ? clauses.find((candidate) => candidate.id === key) : undefined) ?? findPlaybookClause(clauses, clause.title)
}

/** The playbook's own clause for an analysed one, matched by title (case and spaces ignored). */
export function findPlaybookClause(clauses: PlaybookClause[], title: string | undefined): PlaybookClause | undefined {
  if (!title) return undefined
  const wanted = clauseTitleKey(title)
  return clauses.find((clause) => clauseTitleKey(clause.title) === wanted)
}
