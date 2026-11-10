import { describe, expect, it } from 'vitest'
import { readListUrl, readRequestUrl, writeListUrl, writeRequestUrl } from '@/clavia/intake/intakeUrl'

const VIEWS = ['open', 'unassigned', 'mine', 'following', 'all'] as const
const none = { statuses: [], assignees: [], submitters: [], sources: [], due: [] }

describe('the Intake list in the address (LB-176)', () => {
  it('reads a plain /intake as the default view, no filters', () => {
    expect(readListUrl(new URLSearchParams(''), VIEWS, 'open')).toEqual({ view: 'open', picked: none, q: '' })
  })

  it('reads view, filters and search, and ignores an old page', () => {
    const s = readListUrl(new URLSearchParams('view=following&status=new,waiting&source=slack&q=acme&page=3'), VIEWS, 'open')
    expect(s).toEqual({ view: 'following', picked: { ...none, statuses: ['new', 'waiting'], sources: ['slack'] }, q: 'acme' })
  })

  it('ignores a view it does not know', () => {
    expect(readListUrl(new URLSearchParams('view=nope&page=-4'), VIEWS, 'open')).toMatchObject({ view: 'open' })
  })

  it('writes only what differs from the default, and round-trips', () => {
    const state = { view: 'mine' as const, picked: { ...none, assignees: ['u1', 'u2'] }, q: '' }
    const written = writeListUrl(new URLSearchParams(''), state, 'open')
    expect(written.toString()).toBe('view=mine&assignee=u1%2Cu2')
    expect(readListUrl(written, VIEWS, 'open')).toEqual(state)
    expect(writeListUrl(new URLSearchParams(''), { view: 'open', picked: none, q: '  ' }, 'open').toString()).toBe('')
  })
})

describe('a request page in the address (LB-176)', () => {
  const TABS = ['summary', 'docs', 'details', 'team', 'activity'] as const

  it('reads tab, document and version', () => {
    expect(readRequestUrl(new URLSearchParams('tab=docs&doc=e_1&v=2'), TABS, 'summary')).toEqual({ tab: 'docs', doc: 'e_1', v: 2 })
  })

  it('falls back to the default tab and the latest version', () => {
    expect(readRequestUrl(new URLSearchParams('tab=zzz&v=0'), TABS, 'summary')).toEqual({ tab: 'summary', doc: undefined, v: undefined })
  })

  it('sends a removed tab to the one that took its place (LB-540: ?tab=sign opens Documents)', () => {
    expect(readRequestUrl(new URLSearchParams('tab=sign&doc=e_1'), TABS, 'summary', { sign: 'docs' })).toEqual({ tab: 'docs', doc: 'e_1', v: undefined })
    expect(readRequestUrl(new URLSearchParams('tab=sign'), TABS, 'summary')).toEqual({ tab: 'summary', doc: undefined, v: undefined })
    expect(readRequestUrl(new URLSearchParams('tab=toString'), TABS, 'summary', { sign: 'docs' }).tab).toBe('summary')
  })

  it('writes the default tab as nothing', () => {
    expect(writeRequestUrl(new URLSearchParams(''), { tab: 'summary' }, 'summary').toString()).toBe('')
    expect(writeRequestUrl(new URLSearchParams(''), { tab: 'docs', doc: 'e_1', v: 3 }, 'summary').toString()).toBe('tab=docs&doc=e_1&v=3')
  })
})
