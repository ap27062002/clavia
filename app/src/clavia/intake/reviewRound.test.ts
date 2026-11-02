// Review v{n} as {side}’s Changes, the part that needs no server: a round from two versions,
// what the menu offers, and the text our response carries.
import { describe, expect, it } from 'vitest'
import type { DocVersion } from '@/clavia/data/intake'
import { canReview, keepOurs, responseBlocks, responseSaid, roundFromVersions, roundSay, sideOf, textOf } from './reviewRound'

const ver = (blocks: [string, string][], extra: Partial<DocVersion> = {}): DocVersion => ({
  name: 'v',
  by: 'x',
  when: '2026-11-02',
  blocks: blocks.map(([t, v]) => ({ t: t as 'h2' | 'p', v })),
  ...extra,
})

const ours = ver([
  ['h2', '1. Fees'],
  ['p', 'Payment is due within thirty (30) days.'],
  ['h2', '2. Liability'],
  ['p', 'Liability is capped at the fees paid.'],
  ['h2', '3. Law'],
  ['p', 'English law governs.'],
])
const theirs = ver([
  ['h2', '1. Fees'],
  ['p', 'Payment is due within sixty (60) days.'],
  ['h2', '2. Liability'],
  ['p', 'Liability is capped at twice the fees paid.'],
  ['h2', '3. Law'],
  ['p', 'English law governs.'],
])

describe('canReview', () => {
  it('offers a later version that is not a comparison and has no round', () => {
    expect(canReview([ours, theirs], 1, [])).toBe(true)
  })
  it('never offers the first version: there is nothing before it', () => {
    expect(canReview([ours, theirs], 0, [])).toBe(false)
  })
  it('never offers a comparison', () => {
    expect(canReview([ours, { ...theirs, cmp: {} }], 1, [])).toBe(false)
  })
  it('does not offer a version that already has a round', () => {
    const r = roundFromVersions([ours, theirs], 2, 1)!
    expect(canReview([ours, theirs], 1, [r])).toBe(false)
  })
})

describe('roundFromVersions', () => {
  it('makes one point per changed paragraph, under its clause', () => {
    const r = roundFromVersions([ours, theirs], 2, 1)!
    expect(r.points.map((p) => p.clause)).toEqual(['1. Fees', '2. Liability'])
    expect(textOf(r.points[0]!.segs)).toBe('Payment is due within sixty (60) days.')
  })
  it('has nothing to say for a version kept only as a file', () => {
    expect(roundFromVersions([ours, { name: 'v2', by: 'x', when: '' }], 2, 1)).toBeNull()
  })
  it('puts a change before any heading under Opening', () => {
    const r = roundFromVersions([ver([['p', 'Dated 1 May.']]), ver([['p', 'Dated 2 May.']])], 2, 1)!
    expect(r.points[0]!.clause).toBe('Opening')
  })
})

describe('the response', () => {
  const r = roundFromVersions([ours, theirs], 2, 1)!
  const fees = r.points[0]!.row
  it('takes every change when nothing is kept', () => {
    const text = responseBlocks(r, {}).map((b) => b.v)
    expect(text).toContain('Payment is due within sixty (60) days.')
    expect(text.join(' ')).not.toMatch(/<del>|<ins>/)
  })
  it('puts our wording back as tracked changes where we keep ours', () => {
    const fee = responseBlocks(r, { [fees]: 'keep' }).find((b) => b.v.includes('Payment'))!
    expect(fee.v).toContain('<del>sixty (60)</del>')
    expect(fee.v).toContain('<ins>thirty (30)</ins>')
  })
  it('keep ours turns their change round', () => {
    expect(keepOurs([['t', 'a '], ['del', 'b'], ['ins', 'c']])).toEqual([['t', 'a '], ['ins', 'b'], ['del', 'c']])
  })
  it('says what the response does, and where the round stands', () => {
    expect(responseSaid(r, { [fees]: 'keep' })).toBe('1 accepted, 1 answered')
    expect(roundSay(r, {}, 'Gulf')).toBe('2 to answer')
    expect(roundSay(r, { [fees]: 'keep', [r.points[1]!.row]: 'take' }, 'Gulf')).toBe('Ready to send back')
    expect(roundSay({ ...r, answered: 3 }, {}, 'Gulf')).toBe('With Gulf')
  })
})

describe('sideOf', () => {
  it('is the counterparty’s first name', () => {
    expect(sideOf('Gulf Systems LLC')).toBe('Gulf')
    expect(sideOf(null)).toBe('Their')
  })
})

describe('entities in a version’s text', () => {
  it('reads numeric and named entities as their characters, so they are no change', () => {
    const a = ver([['p', 'The Supplier&#8217;s fee &mdash; &sect;2.']])
    const b = ver([['p', 'The Supplier’s fee — §2.']])
    expect(roundFromVersions([a, b], 2, 1)!.points).toEqual([])
  })
})
