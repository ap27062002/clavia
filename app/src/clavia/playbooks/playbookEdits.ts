// What the sheet's save sends to `LB | playbook.edit`, worked out from the draft.
//
// The sheet edits a draft (usePlaybookEditor). A save compares it with what the records hold
// and sends the differences as the automation's ops, ONE AT A TIME, each the smallest that
// says the change: a clause's changed words only, a section renamed once rather than each of
// its clauses, a delete of several clauses in one call. After each op lands, `applyEditOp`
// lays it on the saved copy, so a refusal half way leaves the saved copy saying exactly what
// was written, and the next save sends only the rest (nothing is sent twice: the automation
// would refuse a second add of the same key, or a rename of a section that is gone).
//
// The automation numbers `section_order` and `clause_order` itself, the browser's way
// (desiredClauseRows): a section's place by first appearance, a clause's place in the whole
// playbook. `place` below is its add placement, copied, so the save can tell whether a
// `reorder` is still needed once the adds are in.
import type { Clause, Playbook } from '@/clavia/data/playbooks'
import { desiredClauseRows } from '@/clavia/playbooks/playbookModel'

/** The clause words the automation writes; nothing else of a clause is sent as `fields`. */
export const CLAUSE_WORDS = [
  'title',
  'covers',
  'starting_position',
  'starting_drafting',
  'not_acceptable',
  'not_acceptable_drafting',
  'fallback_1',
  'fallback_1_drafting',
  'fallback_2',
  'fallback_2_drafting',
  'fallback_3',
  'fallback_3_drafting',
  'fallback_4',
  'fallback_4_drafting',
] as const

export type ClauseWords = Partial<Record<(typeof CLAUSE_WORDS)[number], string>>

export type EditOp =
  | { op: 'remove_clauses'; clauseKeys: string[] }
  | { op: 'rename_section'; from: string; to: string }
  | { op: 'add_clause'; clauseKey: string; section: string; afterKey: string; fields: ClauseWords }
  | { op: 'edit_clause'; clauseKey: string; fields: ClauseWords }
  | { op: 'reorder'; order: Array<{ clause_key: string; section: string }> }
  | { op: 'rename'; name: string }
  | { op: 'set_description'; description: string }

const sectionOf = (c: Pick<Clause, 'section'>) => c.section || 'General'

/** A clause's words, as the stored row names them. */
export function clauseWords(c: Clause): ClauseWords {
  const row = desiredClauseRows('', [c])[0]! as Record<string, unknown>
  return Object.fromEntries(CLAUSE_WORDS.map((k) => [k, typeof row[k] === 'string' ? (row[k] as string) : '']))
}

/** The words of `now` that differ from `was`. */
function wordsChanged(was: Clause, now: Clause): ClauseWords {
  const a = clauseWords(was)
  const b = clauseWords(now)
  return Object.fromEntries(CLAUSE_WORDS.filter((k) => a[k] !== b[k]).map((k) => [k, b[k] ?? '']))
}

type Slot = { key: string; section: string }

/**
 * Where `LB | playbook.edit` puts an added clause: `"^"` first in its section (first of all
 * when the section is new), `""` last in its section (last of all when new), else just after
 * the named clause.
 */
export function place(list: Slot[], section: string, afterKey: string): number {
  if (afterKey === '^') {
    const at = list.findIndex((s) => s.section === section)
    return at < 0 ? 0 : at
  }
  if (afterKey) return list.findIndex((s) => s.key === afterKey) + 1
  let last = -1
  list.forEach((s, i) => {
    if (s.section === section) last = i
  })
  return last < 0 ? list.length : last + 1
}

const slots = (clauses: Clause[]): Slot[] => clauses.map((c) => ({ key: c.id, section: sectionOf(c) }))
const sameOrder = (a: Slot[], b: Slot[]) => a.length === b.length && a.every((s, i) => s.key === b[i]!.key && s.section === b[i]!.section)

/**
 * The next op that brings `saved` (what the records hold) closer to `draft`, or null when
 * they agree. In this order: deletes, section renames, adds, word edits, the order, the
 * description, the name — so an add can name a clause that is already there, and the order
 * is sent only when the adds did not already put every clause in place.
 *
 * `stored` is every clause key the records are known to hold. A clause in the draft but not
 * in `saved` that is stored all the same (written by another tab, not read in yet) has its
 * words edited rather than added a second time. `others` are stored clauses this tab never
 * read in: a reorder must name every clause once, so they keep their place at the end.
 */
export function nextEditOp(
  saved: Playbook,
  draft: Playbook,
  stored: ReadonlySet<string> = new Set(),
  others: Slot[] = [],
): EditOp | null {
  const draftKeys = new Set(draft.clauses.map((c) => c.id))
  const savedKeys = new Set(saved.clauses.map((c) => c.id))

  const gone = saved.clauses.filter((c) => !draftKeys.has(c.id)).map((c) => c.id)
  if (gone.length) return { op: 'remove_clauses', clauseKeys: gone }

  // a section renamed: every clause of it now sits under one name no saved section has
  const savedSections = [...new Set(saved.clauses.map(sectionOf))]
  const draftById = new Map(draft.clauses.map((c) => [c.id, c]))
  for (const from of savedSections) {
    const now = new Set(saved.clauses.filter((c) => sectionOf(c) === from).map((c) => sectionOf(draftById.get(c.id)!)))
    const to = now.size === 1 ? [...now][0]! : undefined
    if (to && to !== from && to.trim() && !savedSections.includes(to)) return { op: 'rename_section', from, to }
  }

  for (let i = 0; i < draft.clauses.length; i++) {
    const c = draft.clauses[i]!
    if (savedKeys.has(c.id)) continue
    if (stored.has(c.id)) return { op: 'edit_clause', clauseKey: c.id, fields: clauseWords(c) }
    const section = sectionOf(c)
    const before = draft.clauses[i - 1]
    const afterKey =
      before && sectionOf(before) === section
        ? before.id
        : saved.clauses.some((x) => sectionOf(x) === section)
          ? '^'
          : ''
    return { op: 'add_clause', clauseKey: c.id, section, afterKey, fields: clauseWords(c) }
  }

  const savedById = new Map(saved.clauses.map((c) => [c.id, c]))
  for (const c of draft.clauses) {
    const was = savedById.get(c.id)
    if (!was) continue
    const fields = wordsChanged(was, c)
    if (Object.keys(fields).length) return { op: 'edit_clause', clauseKey: c.id, fields }
  }

  const want = slots(draft.clauses)
  if (!sameOrder(slots(saved.clauses), want)) {
    const extra = others.filter((o) => !draftKeys.has(o.key))
    return { op: 'reorder', order: [...want, ...extra].map((s) => ({ clause_key: s.key, section: s.section })) }
  }

  if (draft.description !== saved.description) return { op: 'set_description', description: draft.description }
  // last: an emptied name is refused (the old name is kept), and nothing else waits behind it
  if (draft.name !== saved.name) return { op: 'rename', name: draft.name }
  return null
}

/** `saved` with one op that landed laid on it — what the records hold now. */
export function applyEditOp(saved: Playbook, op: EditOp, draft: Playbook): Playbook {
  const next: Playbook = { ...saved, clauses: saved.clauses.map((c) => ({ ...c })) }
  const fromDraft = (key: string) => draft.clauses.find((c) => c.id === key)
  switch (op.op) {
    case 'remove_clauses':
      next.clauses = next.clauses.filter((c) => !op.clauseKeys.includes(c.id))
      break
    case 'rename_section':
      next.clauses.forEach((c) => {
        if (sectionOf(c) === op.from) c.section = op.to
      })
      break
    case 'add_clause': {
      const c = fromDraft(op.clauseKey)
      if (!c) break
      next.clauses.splice(place(slots(next.clauses), op.section, op.afterKey), 0, { ...structuredClone(c), section: op.section })
      break
    }
    case 'edit_clause': {
      const c = fromDraft(op.clauseKey)
      const at = next.clauses.findIndex((x) => x.id === op.clauseKey)
      if (!c) break
      // the words only: where the clause sits is the order's business
      if (at < 0) next.clauses.push(structuredClone(c))
      else next.clauses[at] = { ...structuredClone(c), section: next.clauses[at]!.section }
      break
    }
    case 'reorder': {
      const byId = new Map(next.clauses.map((c) => [c.id, c]))
      next.clauses = op.order.flatMap((o) => {
        const c = byId.get(o.clause_key)
        return c ? [{ ...c, section: o.section }] : []
      })
      break
    }
    case 'rename':
      next.name = op.name
      break
    case 'set_description':
      next.description = op.description
      break
  }
  return next
}

/**
 * Every op that takes `saved` to `draft`, in the order a save sends them. For tests and for
 * reading; the save itself asks `nextEditOp` again after each op lands.
 */
export function editOps(saved: Playbook, draft: Playbook, stored?: ReadonlySet<string>, others?: Slot[]): EditOp[] {
  const ops: EditOp[] = []
  let at = saved
  for (let guard = 0; guard < draft.clauses.length * 3 + saved.clauses.length + 10; guard++) {
    const op = nextEditOp(at, draft, stored, others)
    if (!op) return ops
    ops.push(op)
    at = applyEditOp(at, op, draft)
  }
  throw new Error('The playbook save did not settle.')
}

/** An op as the automation takes it: every input a string, lists and objects as JSON. */
export function editOpInput(playbookKey: string, op: EditOp) {
  switch (op.op) {
    case 'remove_clauses':
      return { playbook_key: playbookKey, op: op.op, clause_keys: JSON.stringify(op.clauseKeys) }
    case 'rename_section':
      return { playbook_key: playbookKey, op: op.op, from: op.from, to: op.to }
    case 'add_clause':
      return {
        playbook_key: playbookKey,
        op: op.op,
        clause_key: op.clauseKey,
        section: op.section,
        after_key: op.afterKey,
        fields: JSON.stringify(op.fields),
      }
    case 'edit_clause':
      return { playbook_key: playbookKey, op: op.op, clause_key: op.clauseKey, fields: JSON.stringify(op.fields) }
    case 'reorder':
      return { playbook_key: playbookKey, op: op.op, order: JSON.stringify(op.order) }
    case 'rename':
      return { playbook_key: playbookKey, op: op.op, name: op.name }
    case 'set_description':
      return { playbook_key: playbookKey, op: op.op, description: op.description }
  }
}
