// Atlas LB-900 follow-up: Assigned to and Submitted by end with Other people
// (dec.2026-11-16.intake-people-filters-end-with-other-people). The menus offered only the app's
// users, so a request held or submitted by anyone else fitted no choice and the counts fell short.
import { describe, expect, it } from 'vitest'
import type { LeafFilter } from '@/data/bindings'
import { NOBODY_HAS_IT, OTHER_PEOPLE, SOMEONE_HAS_IT, UNASSIGNED, otherPeopleWhere, requestReadWhere } from '@/data/intakeRecords'
import { peopleChoices, togglePeople, withAppUsers } from '@/clavia/intake/peopleFilter'
import { backToList, readListUrl, writeListUrl } from '@/clavia/intake/intakeUrl'

const me = { userId: 'u1' }
const users = [
  { id: 'u2', name: 'Grace Coleman' },
  { id: 'u1', name: 'Ana Ruiz' },
  { id: 'u3', name: 'Tom Price' },
]
const ids = users.map((u) => u.id)

/** A stored request, as the few fields these filters read. */
type Req = { assignee?: string; assigneeName?: string; submitter?: string }

/** Whether a request passes one leaf, as the store applies these operators (a missing field passes NOT_IN and NOT_REGEX). */
function passes(r: Req, leaf: LeafFilter): boolean {
  const field: Record<string, string | undefined> = {
    'properties.assignee': r.assignee,
    'properties.assigneeName': r.assigneeName,
    'properties.submitter.userId': r.submitter,
  }
  if (!(leaf.property in field)) return true // the view's own leaves: every sample request is open
  const v = field[leaf.property]
  const { operator, value } = leaf.filter
  // the store looks for the pattern anywhere in the value (UAT: REGEX '\\S' kept 44 full names)
  const full = (re: string, s: string) => new RegExp(re).test(s)
  switch (operator) {
    case 'IN':
      return v !== undefined && (value as string[]).includes(v)
    case 'NOT_IN':
      return v === undefined || !(value as string[]).includes(v)
    case 'REGEX':
      return v !== undefined && full(value as string, v)
    case 'NOT_REGEX':
      return v === undefined || !full(value as string, v)
    default:
      throw new Error(`no sample for ${operator}`)
  }
}
const where = (f: Parameters<typeof requestReadWhere>[0]) => requestReadWhere(f, me, undefined)
const keeps = (r: Req, leaves: LeafFilter[]) => leaves.every((l) => passes(r, l))

const sample: Req[] = [
  { assignee: 'u1', assigneeName: 'Ana Ruiz', submitter: 'u2' },
  { assignee: 'u3', assigneeName: 'Tom Price', submitter: 'u3' },
  { assigneeName: '', submitter: 'u1' }, // Route Request found no rule
  {}, // nobody, never stored
  { assignee: '99', assigneeName: 'naman.kumar@unifyapps.com', submitter: '99' }, // a builder account
  { assignee: '98', assigneeName: 'Priya Shah', submitter: '98' }, // a sample person
  { assigneeName: 'Pranshu' }, // a name with no id, and no submitter named
  { assignee: 'u2', submitter: 'u2' }, // an app user's id with no name (UAT RQ-1391): Unassigned, like Unassigned's view
  { assignee: 'u3', assigneeName: '   ', submitter: 'u3' }, // a blank name, which the row trims to nobody
]

describe('Other people', () => {
  it('is someone holding it whose id is none of the app users, in Assigned to', () => {
    expect(otherPeopleWhere('assignee', ids)).toEqual([SOMEONE_HAS_IT, { property: 'properties.assignee', filter: { operator: 'NOT_IN', value: ids } }])
    expect(SOMEONE_HAS_IT).toEqual({ property: 'properties.assigneeName', filter: { operator: 'REGEX', value: '\\S' } })
    expect(NOBODY_HAS_IT).toEqual({ property: 'properties.assigneeName', filter: { operator: 'NOT_REGEX', value: '\\S' } })
  })

  it('is a submitter id that is none of the app users, in Submitted by', () => {
    expect(otherPeopleWhere('submitter', ids)).toEqual([{ property: 'properties.submitter.userId', filter: { operator: 'NOT_IN', value: ids } }])
  })

  it('never sends NOT_IN [] while the app users are not in: it lists nothing instead of everything', () => {
    for (const field of ['assignee', 'submitter'] as const) {
      for (const none of [undefined, [], ['', '  ']]) {
        const leaves = otherPeopleWhere(field, none)
        expect(leaves.some((l) => l.filter.operator === 'NOT_IN')).toBe(false)
        expect(leaves).toEqual([{ property: 'properties.removed', filter: { operator: 'EQUAL', value: true } }])
      }
    }
    // the whole read: the view's removed NOT_EQUAL true and this EQUAL true cannot both hold
    const read = where({ view: 'open', assignees: [OTHER_PEOPLE] })
    expect(read).toContainEqual({ property: 'properties.removed', filter: { operator: 'NOT_EQUAL', value: true } })
    expect(read).toContainEqual({ property: 'properties.removed', filter: { operator: 'EQUAL', value: true } })
  })

  it('puts every request in exactly one Assigned to choice, so the counts add up', () => {
    const choices = peopleChoices('assignees', users, 'u1', true)
    for (const r of sample) {
      const fits = choices.filter((c) => keeps(r, where(withAppUsers({ view: 'open', assignees: [c.key] }, ids))))
      expect(fits.map((c) => c.key), JSON.stringify(r)).toHaveLength(1)
    }
    const others = sample.filter((r) => keeps(r, where(withAppUsers({ view: 'open', assignees: [OTHER_PEOPLE] }, ids))))
    expect(others.map((r) => r.assigneeName)).toEqual(['naman.kumar@unifyapps.com', 'Priya Shah', 'Pranshu'])
  })

  it('puts every request in exactly one Submitted by choice, so the counts add up', () => {
    const choices = peopleChoices('submitters', users, 'u1', true)
    for (const r of sample) {
      const fits = choices.filter((c) => keeps(r, where(withAppUsers({ view: 'open', submitters: [c.key] }, ids))))
      expect(fits.map((c) => c.key), JSON.stringify(r)).toHaveLength(1)
    }
  })

  it('asks a named person to hold it by name too, so an id with no name is Unassigned only', () => {
    const read = where({ view: 'open', assignees: ['u2', 'u3'] })
    expect(read).toContainEqual(SOMEONE_HAS_IT)
    expect(read).toContainEqual({ property: 'properties.assignee', filter: { operator: 'IN', value: ['u2', 'u3'] } })
    expect(keeps({ assignee: 'u2' }, where({ view: 'open', assignees: ['u2'] }))).toBe(false)
    expect(keeps({ assignee: 'u2' }, where({ view: 'open', assignees: [UNASSIGNED] }))).toBe(true)
  })

  it('stands apart from Unassigned', () => {
    const read = where(withAppUsers({ view: 'open', assignees: [OTHER_PEOPLE] }, ids))
    expect(read).not.toContainEqual(NOBODY_HAS_IT)
    expect(read).toContainEqual(SOMEONE_HAS_IT)
  })

  it('sends the app users only when it is ticked, so no other read changes as they load', () => {
    const plain = { view: 'open' as const, assignees: ['u2'], submitters: [] }
    expect(withAppUsers(plain, ids)).toBe(plain)
    expect(withAppUsers({ view: 'open', submitters: [OTHER_PEOPLE] }, ids).appUserIds).toEqual(ids)
  })
})

describe('the people menus', () => {
  it('Assigned to: Unassigned, you, everyone else, then Other people last', () => {
    expect(peopleChoices('assignees', users, 'u1', true).map((c) => c.label)).toEqual([
      'Unassigned',
      'Ana Ruiz (You)',
      'Grace Coleman',
      'Tom Price',
      'Other people',
    ])
  })

  it('Submitted by: you, everyone else, then Other people last', () => {
    expect(peopleChoices('submitters', users, 'u1', true).map((c) => c.key)).toEqual(['u1', 'u2', 'u3', OTHER_PEOPLE])
  })

  it('offers no Other people until the app users are in', () => {
    expect(peopleChoices('assignees', users, 'u1', false).map((c) => c.key)).not.toContain(OTHER_PEOPLE)
    expect(peopleChoices('submitters', [], 'u1', true)).toEqual([])
  })

  it('keeps Unassigned and Other people each on their own, and people together', () => {
    expect(togglePeople('assignees', ['u1', 'u2'], OTHER_PEOPLE)).toEqual([OTHER_PEOPLE])
    expect(togglePeople('assignees', [OTHER_PEOPLE], UNASSIGNED)).toEqual([UNASSIGNED])
    expect(togglePeople('assignees', [UNASSIGNED], OTHER_PEOPLE)).toEqual([OTHER_PEOPLE])
    expect(togglePeople('assignees', [OTHER_PEOPLE], 'u2')).toEqual(['u2'])
    expect(togglePeople('assignees', ['u1'], 'u2')).toEqual(['u1', 'u2'])
    expect(togglePeople('assignees', [OTHER_PEOPLE], OTHER_PEOPLE)).toEqual([])
    expect(togglePeople('submitters', ['u1', 'u3'], OTHER_PEOPLE)).toEqual([OTHER_PEOPLE])
    expect(togglePeople('submitters', [OTHER_PEOPLE], 'u3')).toEqual(['u3'])
  })
})

describe('Other people in the address', () => {
  const VIEWS = ['open', 'unassigned', 'mine', 'following', 'all'] as const
  const none = { statuses: [], assignees: [], submitters: [], sources: [], due: [] }

  it('round-trips as assignee=others and submitter=others, and comes back with ← Intake', () => {
    const state = { view: 'open' as const, picked: { ...none, assignees: [OTHER_PEOPLE], submitters: [OTHER_PEOPLE] }, q: '' }
    const written = writeListUrl(new URLSearchParams(''), state, 'open')
    expect(written.toString()).toBe('assignee=others&submitter=others')
    expect(readListUrl(written, VIEWS, 'open')).toEqual(state)
    expect(backToList({ from: `?${written}` })).toBe('/intake?assignee=others&submitter=others')
  })
})
