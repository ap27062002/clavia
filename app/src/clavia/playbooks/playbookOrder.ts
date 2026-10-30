// Putting a playbook's clauses in order (LB-188): the index and the sheet both
// carry a clause, or a whole section, to a new place. Both work on the same
// picture — the sections in order, each with its clauses — and both hand back a
// plain clause list, so the save is the one every other edit uses: the order
// the clauses are IN is the order stored (`desiredClauseRows` numbers
// `section_order` and `clause_order` from it). Moving a section is therefore
// only a re-order of its clauses; no field and no automation is involved.
import type { Clause } from '@/clavia/data/playbooks'

export interface Group {
  name: string
  clauses: Clause[]
}

/* sections are the distinct names, in the order they first appear */
export const groupsOf = (clauses: Clause[]): Group[] => {
  const out: Group[] = []
  for (const c of clauses) {
    const name = c.section || 'General'
    let g = out.find((x) => x.name === name)
    if (!g) out.push((g = { name, clauses: [] }))
    g.clauses.push(c)
  }
  return out
}

/**
 * Where a carried clause goes, from what the pointer is above:
 * - a clause: just before it, in that clause's section;
 * - a section's heading: the end of the section before it (or the start of
 *   the first section, when the heading is the first one);
 * - nothing (past the last row): the end of the last section.
 * A section left empty for the moment keeps its place, so the hand can bring
 * the clause back; it is gone once the order is saved.
 */
export type ClauseStop = { clause: string } | { sec: string } | null
export function placeClause(order: Group[], id: string, stop: ClauseStop, carried: Clause): Group[] {
  const next = order.map((g) => ({ ...g, clauses: g.clauses.filter((x) => x.id !== id) }))
  if (!next.length) return order
  if (stop && 'clause' in stop) {
    const g = next.find((x) => x.clauses.some((c) => c.id === stop.clause))
    if (g) {
      g.clauses.splice(g.clauses.findIndex((x) => x.id === stop.clause), 0, carried)
      return next
    }
  }
  const gi = stop && 'sec' in stop ? next.findIndex((x) => x.name === stop.sec) - 1 : next.length - 1
  const g = next[Math.max(0, gi)]!
  if (gi < 0) g.clauses.unshift(carried)
  else g.clauses.push(carried)
  return next
}

/** A whole section goes just before the named one, or to the end when there is none. */
export function placeSection(order: Group[], name: string, before: string | null): Group[] {
  const moved = order.find((g) => g.name === name)
  if (!moved || before === name) return order
  const rest = order.filter((g) => g !== moved)
  const at = before == null ? -1 : rest.findIndex((g) => g.name === before)
  rest.splice(at < 0 ? rest.length : at, 0, moved)
  return rest
}

/** The clause list an order stands for: each clause carries the section it now sits in. */
export const clausesOf = (order: Group[]): Clause[] => order.flatMap((g) => g.clauses.map((c) => ({ ...c, section: g.name })))

/** A key for "the same order": the clauses' ids and their sections, in order. */
export const orderKey = (clauses: Clause[]): string => clauses.map((c) => `${c.id}\u0000${c.section || 'General'}`).join('\u0001')
