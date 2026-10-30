// Putting clauses and sections in order (LB-188). Pure, so where a carried
// clause or section lands, and that a section move is only a re-order of its
// clauses, are testable without a pointer.
import { describe, expect, it } from 'vitest'

import type { Clause } from '@/clavia/data/playbooks'
import { blankClause, desiredClauseRows } from '@/clavia/playbooks/playbookModel'
import { clausesOf, groupsOf, orderKey, placeClause, placeSection } from '@/clavia/playbooks/playbookOrder'

const cl = (id: string, section: string): Clause => blankClause(id, section)
const pb = [cl('a', 'One'), cl('b', 'One'), cl('c', 'Two'), cl('d', 'Two'), cl('e', 'Three')]
const ids = (clauses: Clause[]) => clauses.map((c) => `${c.section}:${c.id}`).join(' ')

describe('placeClause', () => {
  it('puts the clause just before the clause the pointer is above, in its section', () => {
    const order = placeClause(groupsOf(pb), 'a', { clause: 'd' }, pb[0]!)
    expect(ids(clausesOf(order))).toBe('One:b Two:c Two:a Two:d Three:e')
  })
  it('above a heading means the end of the section before it', () => {
    const order = placeClause(groupsOf(pb), 'e', { sec: 'Two' }, pb[4]!)
    expect(ids(clausesOf(order))).toBe('One:a One:b One:e Two:c Two:d')
  })
  it('above the first heading means the start of the first section', () => {
    const order = placeClause(groupsOf(pb), 'd', { sec: 'One' }, pb[3]!)
    expect(ids(clausesOf(order))).toBe('One:d One:a One:b Two:c Three:e')
  })
  it('past the last row means the end of the last section', () => {
    const order = placeClause(groupsOf(pb), 'a', null, pb[0]!)
    expect(ids(clausesOf(order))).toBe('One:b Two:c Two:d Three:e Three:a')
  })
  it('keeps a section emptied for the moment, so the clause can come back', () => {
    const order = placeClause(groupsOf(pb), 'e', { clause: 'a' }, pb[4]!)
    expect(order.map((g) => g.name)).toEqual(['One', 'Two', 'Three'])
    expect(order[2]!.clauses).toEqual([])
  })
})

describe('placeSection', () => {
  it('moves a whole section, its clauses in the order they were in', () => {
    const order = placeSection(groupsOf(pb), 'Three', 'One')
    expect(ids(clausesOf(order))).toBe('Three:e One:a One:b Two:c Two:d')
  })
  it('goes to the end when there is no section after it', () => {
    const order = placeSection(groupsOf(pb), 'One', null)
    expect(ids(clausesOf(order))).toBe('Two:c Two:d Three:e One:a One:b')
  })
  it('is stored only as a new order: section_order and clause_order follow it', () => {
    const rows = desiredClauseRows('pb', clausesOf(placeSection(groupsOf(pb), 'Two', 'One')))
    expect(rows.map((r) => [r.clause_key, r.section_order, r.clause_order])).toEqual([
      ['c', 1, 1],
      ['d', 1, 2],
      ['a', 2, 3],
      ['b', 2, 4],
      ['e', 3, 5],
    ])
  })
})

describe('orderKey', () => {
  it('tells a changed order from the same one', () => {
    expect(orderKey(clausesOf(groupsOf(pb)))).toBe(orderKey(pb))
    expect(orderKey(clausesOf(placeSection(groupsOf(pb), 'One', 'One')))).toBe(orderKey(pb))
    expect(orderKey(clausesOf(placeSection(groupsOf(pb), 'Two', 'One')))).not.toBe(orderKey(pb))
  })
})
