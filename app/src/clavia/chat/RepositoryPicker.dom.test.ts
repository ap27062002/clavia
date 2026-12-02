// @vitest-environment happy-dom
// The composer's Add from Repository window, drawn as the prototype draws it
// (proto:chat-input-v1/chat-input.html "Add from Repository"): the filter chips and their menus,
// the count line, the rows' grey line, the no-match state and the confirm. Only the reads are
// mocked; what each read is asked is recorded.
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import type { GroupsAsk, GroupsPage, GroupsRead, PickerDoc } from '@/data/repositoryPicker'

const asks: GroupsAsk[] = []
let page: GroupsPage
const doc = (id: string, name: string, cp: string, owner: string, format: string): PickerDoc => ({
  id,
  name,
  counterparty: cp,
  counterparties: cp ? [cp] : [],
  type: 'msa',
  typeLabel: 'MSA',
  owner,
  format,
  modifiedAt: new Date(2026, 10, 28).getTime(),
})

vi.mock('@/data/repositoryPicker', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/data/repositoryPicker')>()
  return {
    ...actual,
    useRepositoryGroups: (ask: GroupsAsk): GroupsRead => {
      asks.push(ask)
      return {
        available: true,
        loading: false,
        refreshing: false,
        error: '',
        data: page,
        hasMore: false,
        loadingMore: false,
        moreError: '',
        loadMore: () => {},
        refetch: () => {},
      }
    },
    useRepositoryLink: () => ({ loading: false, result: undefined }),
  }
})
vi.mock('@/data/users', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/data/users')>()
  const names = new Map([
    ['u1', 'Roger Bennett'],
    ['u2', 'Grace Coleman'],
  ])
  return { ...actual, useUserNames: () => ({ names, emails: new Map(), loading: false, error: null, lookup: { names, loading: false } }) }
})

const { default: RepositoryPicker } = await import('./RepositoryPicker')

let root: Root
let host: HTMLElement
const confirmed: string[][] = []
beforeEach(() => {
  asks.length = 0
  confirmed.length = 0
  page = {
    totals: { all: 3, counterparty: 2, type: 1, matched: 3 },
    groups: [],
    items: [doc('a', 'Brightwell MSA (v4)', 'Brightwell Systems', 'u1', 'DOC'), doc('b', 'Vantage DPA', 'Vantage GmbH', 'u2', 'PDF'), doc('c', 'Harbor MSA', '', 'u1', 'PDF')],
    cursor: '',
    facets: {
      counterparty: [
        { value: 'Brightwell Systems', label: 'Brightwell Systems', count: 1 },
        { value: 'Vantage GmbH', label: 'Vantage GmbH', count: 1 },
        { value: '', label: 'No counterparty', count: 0 },
      ],
      type: [{ value: 'msa', label: 'MSA', count: 3 }],
      format: [
        { value: 'PDF', label: 'PDF', count: 2 },
        { value: 'DOC', label: 'DOC', count: 1 },
      ],
      owner: [
        { value: 'u1', label: 'u1', count: 2 },
        { value: 'u2', label: 'u2', count: 1 },
      ],
    },
  }
  host = document.createElement('div')
  document.body.append(host)
  root = createRoot(host)
  act(() => root.render(createElement(RepositoryPicker, { onConfirm: (ids: string[]) => void confirmed.push(ids), onClose: () => {} })))
})
afterEach(() => {
  act(() => root.unmount())
  document.body.innerHTML = ''
})

const q = <T extends Element = HTMLElement>(sel: string) => document.querySelector(sel) as T | null
const all = (sel: string) => [...document.querySelectorAll<HTMLElement>(sel)]
const chip = (key: string) => q(`[data-f="${key}"]`)!
const click = (el: Element) => act(() => void (el as HTMLElement).click())
const lastAsk = () => asks[asks.length - 1] as Extract<GroupsAsk, { kind: 'list' }>

describe('Add from Repository, as the prototype draws it', () => {
  it('opens on the title, the search, the five chips in order, the count line and the flat list', () => {
    expect(q('.rpk-ttl')!.textContent).toBe('Add from Repository')
    expect(q<HTMLInputElement>('.rpk-s input')!.placeholder).toBe('Search by name, counterparty or type, or paste a link')
    expect(all('.rpk-chip').map((c) => c.textContent)).toEqual(['Counterparty', 'Type', 'Format', 'Owner', 'Modified'])
    expect(q('.rpk-c')!.textContent).toBe('3 documents · most recent first')
    expect(all('.rpk-dr .rpk-dt').map((r) => r.textContent)).toEqual(['Brightwell MSA (v4)', 'Vantage DPA', 'Harbor MSA'])
    expect(all('.rpk-dr small')[0]!.textContent).toBe('Brightwell Systems · MSA · Roger · 28 Nov')
    expect(lastAsk()).toMatchObject({ kind: 'list', q: '' })
    // the first row is the arrows' row from the start
    expect(all('.rpk-dr')[0]!.classList.contains('is-at')).toBe(true)
    expect(q('.rpk-clr')).toBeNull()
  })

  it("a chip's menu lists its values with counts, a 0 dimmed; picking one asks the server and names it on the chip", () => {
    click(chip('owner'))
    const rows = all('.rpk-menu .rpk-mrow')
    expect(rows.map((r) => r.querySelector('.rpk-mt')!.textContent)).toEqual(['Roger Bennett', 'Grace Coleman'])
    expect(rows.map((r) => r.querySelector('.rpk-mn')!.textContent)).toEqual(['2', '1'])
    click(rows[0]!)
    expect(lastAsk().filters.owner).toEqual(['u1'])
    expect(chip('owner').textContent).toBe('Roger Bennett')
    expect(chip('owner').classList.contains('is-on')).toBe(true)
    expect(q('.rpk-clr')!.textContent).toBe('Clear filters')
    // the menu stays open for a second pick
    click(all('.rpk-menu .rpk-mrow')[1]!)
    expect(chip('owner').textContent).toBe('Owner · 2')

    click(chip('counterparty'))
    const dim = all('.rpk-menu .rpk-mrow').find((r) => r.textContent!.includes('No counterparty'))!
    expect(dim.classList.contains('is-dim')).toBe(true)
  })

  it('Modified is one choice and closes on pick; a chip ✕ clears it alone; Clear filters clears every one', () => {
    click(chip('modified'))
    expect(all('.rpk-menu .rpk-mt').map((r) => r.textContent)).toEqual(['Any time', 'Last 7 days', 'Last 30 days', 'Last 12 months'])
    click(all('.rpk-menu .rpk-mrow')[2]!)
    expect(q('.rpk-menu')).toBeNull()
    expect(lastAsk().filters.modifiedDays).toBe(30)
    expect(chip('modified').textContent).toBe('Last 30 days')

    click(chip('format'))
    click(all('.rpk-menu .rpk-mrow')[0]!)
    expect(lastAsk().filters.format).toEqual(['PDF'])
    click(chip('format').querySelector('.rpk-xx')!)
    expect(lastAsk().filters.format).toEqual([])
    expect(lastAsk().filters.modifiedDays).toBe(30)
    click(q('.rpk-clr')!)
    expect(lastAsk().filters).toEqual({ counterparty: [], type: [], format: [], owner: [], modifiedDays: 0 })
  })

  it('a narrowed list drops "most recent first"; nothing found says so and offers Clear filters', () => {
    click(chip('type'))
    click(all('.rpk-menu .rpk-mrow')[0]!)
    expect(q('.rpk-c')!.textContent).toBe('3 documents')
    page = { ...page, items: [], totals: { ...page.totals, matched: 0 } }
    click(chip('format'))
    click(all('.rpk-menu .rpk-mrow')[1]!)
    expect(q('.rpk-em')!.textContent).toContain('Nothing matches with these filters.')
    click(q('.rpk-em .rpk-lnk')!)
    expect(lastAsk().filters.type).toEqual([])
  })

  it('rows tick on click; the confirm names the count and hands over the ids', () => {
    const add = () => all('.rpk-foot button').find((b) => /to chat$/.test(b.textContent!)) as HTMLButtonElement
    expect(add().disabled).toBe(true)
    click(all('.rpk-dr')[0]!)
    click(all('.rpk-dr')[1]!)
    expect(q('.rpk-sum')!.textContent).toBe('2 selected')
    expect(add().textContent).toBe('Add 2 to chat')
    click(add())
    expect(confirmed).toEqual([['a', 'b']])
  })
})
