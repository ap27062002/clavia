import { describe, expect, it } from 'vitest'
import { assigneeRows, ruleSuggestion } from '@/clavia/intake/assigneeRows'

const legal = [
  { id: 'm-zoe', name: 'Zoe Park' },
  { id: 'm-ana', name: 'Ana Ruiz' },
  { id: 'm-me', name: 'Marcus Lee' },
]

describe('assigneeRows (LB-126)', () => {
  it('puts the signed-in person first, marked You, then everyone by name', () => {
    const rows = assigneeRows(legal, { meId: 'm-me' })
    expect(rows.map((r) => [r.name, r.you])).toEqual([
      ['Marcus Lee', true],
      ['Ana Ruiz', false],
      ['Zoe Park', false],
    ])
  })

  it('leads with the suggested owner and rules off the row after it', () => {
    const rows = assigneeRows(legal, { meId: 'm-me', suggestion: { id: 'm-zoe', why: 'The “nda-ours” rule' } })
    expect(rows[0]).toMatchObject({ name: 'Zoe Park', why: 'Suggested · The “nda-ours” rule' })
    expect(rows[1]).toMatchObject({ name: 'Marcus Lee', you: true, after: true })
  })

  it('suggests nobody once someone has it, and ticks who does', () => {
    const rows = assigneeRows(legal, { assigneeId: 'm-ana', suggestion: { id: 'm-zoe', why: 'x' } })
    expect(rows.find((r) => r.why)).toBeUndefined()
    expect(rows.find((r) => r.on)?.name).toBe('Ana Ruiz')
  })
})

describe('ruleSuggestion', () => {
  const rules = [{ name: 'nda-ours', assign_to: 'm-zoe' }, { name: 'no-owner' }]

  it("names the matched rule's owner", () => {
    expect(ruleSuggestion({ rule_name: 'nda-ours' }, rules, legal)).toEqual({ id: 'm-zoe', why: 'The “nda-ours” rule' })
  })

  it('finds a rule with no name by the key the request keeps instead', () => {
    expect(ruleSuggestion({ rule_name: 'deal-desk' }, [{ rule_key: 'deal-desk', assign_to: 'm-ana' }], legal)).toEqual({
      id: 'm-ana',
      why: 'The “deal-desk” rule',
    })
  })

  it('offers nothing when assigned, unmatched, ownerless, or the owner is not in legal', () => {
    expect(ruleSuggestion({ rule_name: 'nda-ours', assignee: 'm-ana' }, rules, legal)).toBeNull()
    expect(ruleSuggestion({}, rules, legal)).toBeNull()
    expect(ruleSuggestion({ rule_name: 'no-owner' }, rules, legal)).toBeNull()
    expect(ruleSuggestion({ rule_name: 'nda-ours' }, [{ name: 'nda-ours', assign_to: 'm-gone' }], legal)).toBeNull()
  })
})
