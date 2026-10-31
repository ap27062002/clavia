import { describe, expect, it } from 'vitest'
import { readListUrl, readRequestUrl, writeListUrl, writeRequestUrl } from '@/clavia/intake/intakeUrl'

const VIEWS = ['open', 'unassigned', 'mine', 'following', 'all'] as const
const none = { statuses: [], assignees: [], submitters: [], sources: [], due: [] }

describe('the Intake list in the address (LB-176)', () => {
  it('reads a plain /intake as the default view, no filters, first page', () => {
    expect(readListUrl(new URLSearchParams(''), VIEWS, 'open')).toEqual({ view: 'open', picked: none, page: 0, q: '' })
  })

  it('reads view, filters, search and page', () => {
    const s = readListUrl(new URLSearchParams('view=following&status=new,waiting&source=slack&q=acme&page=3'), VIEWS, 'open')
    expect(s).toEqual({ view: 'following', picked: { ...none, statuses: ['new', 'waiting'], sources: ['slack'] }, page: 2, q: 'acme' })
  })

  it('ignores a view it does not know and a page that is not a page', () => {
    expect(readListUrl(new URLSearchParams('view=nope&page=-4'), VIEWS, 'open')).toMatchObject({ view: 'open', page: 0 })
  })

  it('writes only what differs from the default, and round-trips', () => {
    const state = { view: 'mine' as const, picked: { ...none, assignees: ['u1', 'u2'] }, page: 1, q: '' }
    const written = writeListUrl(new URLSearchParams(''), state, 'open')
    expect(written.toString()).toBe('view=mine&assignee=u1%2Cu2&page=2')
    expect(readListUrl(written, VIEWS, 'open')).toEqual(state)
    expect(writeListUrl(new URLSearchParams(''), { view: 'open', picked: none, page: 0, q: '  ' }, 'open').toString()).toBe('')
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

  it('writes the default tab as nothing', () => {
    expect(writeRequestUrl(new URLSearchParams(''), { tab: 'summary' }, 'summary').toString()).toBe('')
    expect(writeRequestUrl(new URLSearchParams(''), { tab: 'docs', doc: 'e_1', v: 3 }, 'summary').toString()).toBe('tab=docs&doc=e_1&v=3')
  })
})
