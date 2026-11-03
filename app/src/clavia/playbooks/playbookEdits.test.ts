// What the sheet's save sends to `LB | playbook.edit` (LB-295..299, LB-302, LB-310).
//
// Pure, so the op list can be checked without the network. Each scenario is also played on a
// small copy of the automation's own write rules (`serve` below, read from the automation's
// export, 6ae9162c9be7ac5b0797fb4b_3: where an add lands, what a delete, a section rename and
// a reorder do), and the rows it ends with must be the draft. That is what "send only what
// changed" has to mean: the fewest ops, and the records end exactly as the sheet shows.
import { describe, expect, it } from 'vitest'

import type { Clause, Playbook } from '@/clavia/data/playbooks'
import { applyEditOp, editOpInput, editOps, nextEditOp, place, type EditOp } from '@/clavia/playbooks/playbookEdits'
import { blankClause } from '@/clavia/playbooks/playbookModel'

const cl = (id: string, section: string, topic = ''): Clause => ({ ...blankClause(id, section), topic })
const pb = (clauses: Clause[], over: Partial<Playbook> = {}): Playbook =>
  ({ id: 'pk', name: 'Vendor MSA', description: 'd', status: 'draft', owner: 'me', updated: '', clauses, ...over }) as Playbook
const order = (clauses: Clause[]) => clauses.map((c) => `${c.section}:${c.id}`).join(' ')

/** The automation's own rules, copied by hand from its Groovy, independent of `applyEditOp`. */
function serve(start: Playbook, ops: EditOp[]): Playbook {
  let rows = start.clauses.map((c) => ({ ...c }))
  let { name, description } = start
  for (const op of ops) {
    if (op.op === 'remove_clauses') rows = rows.filter((r) => !op.clauseKeys.includes(r.id))
    if (op.op === 'rename_section') rows.forEach((r) => r.section === op.from && (r.section = op.to.trim()))
    if (op.op === 'add_clause') {
      let at: number
      if (op.afterKey === '^') {
        at = rows.findIndex((r) => r.section === op.section)
        if (at < 0) at = 0
      } else if (op.afterKey) at = rows.findIndex((r) => r.id === op.afterKey) + 1
      else {
        at = rows.map((r) => r.section).lastIndexOf(op.section) + 1
        if (at <= 0) at = rows.length
      }
      rows.splice(at, 0, { ...blankClause(op.clauseKey, op.section), topic: op.fields.title ?? '' })
    }
    if (op.op === 'edit_clause' && op.fields.title !== undefined) rows.find((r) => r.id === op.clauseKey)!.topic = op.fields.title
    if (op.op === 'reorder') {
      expect(op.order.map((o) => o.clause_key).sort()).toEqual(rows.map((r) => r.id).sort())
      rows = op.order.map((o) => ({ ...rows.find((r) => r.id === o.clause_key)!, section: o.section }))
    }
    if (op.op === 'rename') name = op.name
    if (op.op === 'set_description') description = op.description
  }
  return { ...start, name, description, clauses: rows }
}

const saved = pb([cl('pk-a', 'General', 'A'), cl('pk-b', 'General', 'B'), cl('pk-c', 'Risk', 'C'), cl('pk-d', 'Risk', 'D')])

function lands(draft: Playbook) {
  const ops = editOps(saved, draft)
  const after = serve(saved, ops)
  expect(order(after.clauses)).toBe(order(draft.clauses))
  expect(after.clauses.map((c) => c.topic)).toEqual(draft.clauses.map((c) => c.topic))
  expect(after.name).toBe(draft.name)
  expect(after.description).toBe(draft.description)
  return ops
}

describe('nothing changed', () => {
  it('sends nothing', () => {
    expect(nextEditOp(saved, structuredClone(saved))).toBeNull()
  })
})

describe('the name and the description', () => {
  it('a rename is one op with the name alone', () => {
    expect(lands({ ...saved, name: 'Vendor MSA 2026' })).toEqual([{ op: 'rename', name: 'Vendor MSA 2026' }])
  })
  it('a description is one op, and the name is not sent with it', () => {
    expect(lands({ ...saved, description: 'Use for SaaS' })).toEqual([{ op: 'set_description', description: 'Use for SaaS' }])
  })
  it('an emptied name is still sent, last, so the automation refuses it and keeps the old one', () => {
    const ops = editOps(saved, { ...saved, name: '', description: 'x' })
    expect(ops.map((o) => o.op)).toEqual(['set_description', 'rename'])
  })
})

describe('a clause added (LB-295)', () => {
  it('after a clause: names that clause, and no reorder follows', () => {
    const draft = pb([saved.clauses[0]!, cl('pk-n', 'General', 'N'), ...saved.clauses.slice(1)])
    expect(lands(draft)).toEqual([
      { op: 'add_clause', clauseKey: 'pk-n', section: 'General', afterKey: 'pk-a', fields: expect.objectContaining({ title: 'N' }) },
    ])
  })
  it('first in its section: after_key "^"', () => {
    const draft = pb([...saved.clauses.slice(0, 2), cl('pk-n', 'Risk'), ...saved.clauses.slice(2)])
    const ops = lands(draft)
    expect(ops).toHaveLength(1)
    expect(ops[0]).toMatchObject({ op: 'add_clause', afterKey: '^', section: 'Risk' })
  })
  it('a new section at the end: after_key "", no reorder', () => {
    const draft = pb([...saved.clauses, cl('pk-n', 'New section')])
    const ops = lands(draft)
    expect(ops).toEqual([expect.objectContaining({ op: 'add_clause', afterKey: '', section: 'New section' })])
  })
  it('a new section in the middle: the add, then the order', () => {
    const draft = pb([...saved.clauses.slice(0, 2), cl('pk-n', 'Middle'), ...saved.clauses.slice(2)])
    expect(lands(draft).map((o) => o.op)).toEqual(['add_clause', 'reorder'])
  })
  it('two new clauses in a row: the second goes after the first', () => {
    const draft = pb([...saved.clauses, cl('pk-x', 'Risk'), cl('pk-y', 'Risk')])
    const ops = lands(draft)
    expect(ops.map((o) => (o.op === 'add_clause' ? o.afterKey : o.op))).toEqual(['pk-d', 'pk-x'])
  })
  it('carries every word the clause has, so an Undo puts the whole clause back', () => {
    const back = { ...cl('pk-z', 'General', 'Z'), preferred: 'start', fallbacks: [{ text: 'f1', language: 'l1' }] }
    const op = nextEditOp(saved, pb([...saved.clauses.slice(0, 2), back, ...saved.clauses.slice(2)]))
    expect(op).toMatchObject({ op: 'add_clause', fields: { title: 'Z', starting_position: 'start', fallback_1: 'f1', fallback_1_drafting: 'l1', fallback_4: '' } })
  })
  it('a clause the records hold already (written elsewhere, not read in) is edited, never added twice', () => {
    const op = nextEditOp(saved, pb([...saved.clauses, cl('pk-e', 'Risk', 'E')]), new Set(['pk-e']))
    expect(op).toMatchObject({ op: 'edit_clause', clauseKey: 'pk-e' })
  })
})

describe('a clause edited (LB-296)', () => {
  it('sends only the words that changed', () => {
    const draft = structuredClone(saved)
    draft.clauses[2]!.preferred = 'new start'
    expect(lands(draft)).toEqual([{ op: 'edit_clause', clauseKey: 'pk-c', fields: { starting_position: 'new start' } }])
  })
  it('a fourth fallback is sent as fallback_4; a fifth is never sent', () => {
    const draft = structuredClone(saved)
    draft.clauses[0]!.fallbacks = [1, 2, 3, 4, 5].map((n) => ({ text: `f${n}`, language: '' }))
    const op = nextEditOp(saved, draft) as Extract<EditOp, { op: 'edit_clause' }>
    expect(op.fields).toMatchObject({ fallback_4: 'f4' })
    expect(Object.keys(op.fields)).not.toContain('fallback_5')
  })
})

describe('clauses removed (LB-297)', () => {
  it('a clause: one remove, nothing renumbered by hand', () => {
    expect(lands(pb(saved.clauses.filter((c) => c.id !== 'pk-b')))).toEqual([{ op: 'remove_clauses', clauseKeys: ['pk-b'] }])
  })
  it('a whole section: every clause of it in one call', () => {
    expect(lands(pb(saved.clauses.filter((c) => c.section !== 'Risk')))).toEqual([{ op: 'remove_clauses', clauseKeys: ['pk-c', 'pk-d'] }])
  })
})

describe('a section renamed (LB-298)', () => {
  it('is one rename_section, not an edit per clause', () => {
    const draft = structuredClone(saved)
    draft.clauses.forEach((c) => c.section === 'Risk' && (c.section = 'Liability'))
    expect(lands(draft)).toEqual([{ op: 'rename_section', from: 'Risk', to: 'Liability' }])
  })
  it('a clause carried into another section that exists is a move, not a rename', () => {
    const draft = pb([saved.clauses[0]!, saved.clauses[1]!, { ...saved.clauses[2]!, section: 'General' }, saved.clauses[3]!])
    expect(lands(draft).map((o) => o.op)).toEqual(['reorder'])
  })
})

describe('clauses moved (LB-299)', () => {
  it('the whole order in one call, every clause once', () => {
    const draft = pb([saved.clauses[1]!, saved.clauses[0]!, ...saved.clauses.slice(2)])
    const ops = lands(draft)
    expect(ops).toEqual([
      {
        op: 'reorder',
        order: [
          { clause_key: 'pk-b', section: 'General' },
          { clause_key: 'pk-a', section: 'General' },
          { clause_key: 'pk-c', section: 'Risk' },
          { clause_key: 'pk-d', section: 'Risk' },
        ],
      },
    ])
  })
  it('a whole section moved', () => {
    lands(pb([...saved.clauses.slice(2), ...saved.clauses.slice(0, 2)]))
  })
  it('names the clauses another tab wrote that this one never read, so the order is whole', () => {
    const draft = pb([saved.clauses[1]!, saved.clauses[0]!, ...saved.clauses.slice(2)])
    const op = nextEditOp(saved, draft, new Set(), [{ key: 'pk-other', section: 'Risk' }]) as Extract<EditOp, { op: 'reorder' }>
    expect(op.order.at(-1)).toEqual({ clause_key: 'pk-other', section: 'Risk' })
  })
})

describe('many edits at once', () => {
  it('a delete, a rename, an add, an edit and a move all land', () => {
    const draft = pb([
      { ...saved.clauses[3]!, section: 'Liability', topic: 'D2' },
      cl('pk-n', 'Liability', 'N'),
      { ...saved.clauses[2]!, section: 'Liability' },
      saved.clauses[0]!,
    ], { name: 'Renamed' })
    const ops = lands(draft)
    expect(ops.map((o) => o.op)).toEqual(['remove_clauses', 'rename_section', 'add_clause', 'edit_clause', 'reorder', 'rename'])
  })
})

describe('a refusal half way', () => {
  it('what landed is on the saved copy, so the next save sends only the rest', () => {
    const draft = pb([...saved.clauses.filter((c) => c.id !== 'pk-a'), cl('pk-n', 'Risk')], { name: 'New name' })
    const first = nextEditOp(saved, draft)!
    expect(first.op).toBe('remove_clauses')
    // the remove landed; the add was then refused: the next pass starts after the remove
    const afterFirst = applyEditOp(saved, first, draft)
    expect(nextEditOp(afterFirst, draft)).toMatchObject({ op: 'add_clause', clauseKey: 'pk-n' })
    expect(editOps(afterFirst, draft).map((o) => o.op)).toEqual(['add_clause', 'rename'])
  })
})

describe('place, as the automation places an add', () => {
  const list = [
    { key: 'a', section: 'S' },
    { key: 'b', section: 'S' },
    { key: 'c', section: 'T' },
  ]
  it('"^" first in its section, or first of all for a new one', () => {
    expect(place(list, 'T', '^')).toBe(2)
    expect(place(list, 'New', '^')).toBe(0)
  })
  it('"" last in its section, or last of all for a new one', () => {
    expect(place(list, 'S', '')).toBe(2)
    expect(place(list, 'New', '')).toBe(3)
  })
  it('a key: just after it', () => {
    expect(place(list, 'S', 'a')).toBe(1)
  })
})

describe('editOpInput: every input a string, lists and objects as JSON', () => {
  it('add_clause', () => {
    expect(editOpInput('pk', { op: 'add_clause', clauseKey: 'pk-n', section: 'S', afterKey: '^', fields: { title: 'T' } })).toEqual({
      playbook_key: 'pk',
      op: 'add_clause',
      clause_key: 'pk-n',
      section: 'S',
      after_key: '^',
      fields: '{"title":"T"}',
    })
  })
  it('remove_clauses and reorder', () => {
    expect(editOpInput('pk', { op: 'remove_clauses', clauseKeys: ['a', 'b'] })).toEqual({ playbook_key: 'pk', op: 'remove_clauses', clause_keys: '["a","b"]' })
    expect(editOpInput('pk', { op: 'reorder', order: [{ clause_key: 'a', section: 'S' }] })).toEqual({
      playbook_key: 'pk',
      op: 'reorder',
      order: '[{"clause_key":"a","section":"S"}]',
    })
  })
  it('only the inputs of the op are sent', () => {
    expect(Object.keys(editOpInput('pk', { op: 'rename', name: 'N' }))).toEqual(['playbook_key', 'op', 'name'])
    expect(Object.keys(editOpInput('pk', { op: 'rename_section', from: 'a', to: 'b' }))).toEqual(['playbook_key', 'op', 'from', 'to'])
  })
})
