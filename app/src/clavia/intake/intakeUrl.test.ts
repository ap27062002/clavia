import { describe, expect, it } from 'vitest'
import { readListSort, readListUrl, readRequestUrl, writeListSort, writeListUrl, writeRequestUrl } from '@/clavia/intake/intakeUrl'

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

describe('the Intake list keeps its sort in the address (LB-898)', () => {
  const KEYS = ['id', 'title', 'due', 'created'] as const

  it('reads no sort as the default, newest first', () => {
    expect(readListSort(new URLSearchParams('view=mine'), KEYS)).toBeNull()
  })

  it('reads a column A to Z, and turned round with a minus', () => {
    expect(readListSort(new URLSearchParams('sort=due'), KEYS)).toEqual({ key: 'due', dir: 1 })
    expect(readListSort(new URLSearchParams('sort=-title'), KEYS)).toEqual({ key: 'title', dir: -1 })
  })

  it('ignores a column it does not sort by', () => {
    expect(readListSort(new URLSearchParams('sort=-nope'), KEYS)).toBeNull()
    expect(readListSort(new URLSearchParams('sort=-'), KEYS)).toBeNull()
  })

  it('writes the sort and keeps the view, filters and search; no sort takes it out', () => {
    const base = new URLSearchParams('view=mine&due=none&q=acme&page=2')
    const written = writeListSort(base, { key: 'due', dir: -1 })
    expect(written.toString()).toBe('view=mine&due=none&q=acme&sort=-due')
    expect(readListSort(written, KEYS)).toEqual({ key: 'due', dir: -1 })
    expect(writeListSort(written, null).toString()).toBe('view=mine&due=none&q=acme')
  })

  it('a filter change keeps the sort', () => {
    const withSort = new URLSearchParams('sort=title')
    const state = { view: 'open' as const, picked: { ...none, statuses: ['new'] }, q: '' }
    expect(writeListUrl(withSort, state, 'open').toString()).toBe('sort=title&status=new')
  })
})
