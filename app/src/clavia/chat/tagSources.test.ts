import { describe, expect, it } from 'vitest'

import type { PlaybookRow } from '@/data/playbooks'

import {
  kindName,
  listRows,
  personItem,
  playbookItem,
  sourceConfirmLabel,
  sourceList,
  tagMenu,
  type TagItem,
  type TagKindList,
} from './tagSources'

// chat-thread.tag-in-an-ask.r.a-tag-is-made-at-the-cursor-and-leaves-agents-out
const person = (id: string, label: string, sub?: string): TagItem => ({ id, kind: 'person', label, ...(sub ? { sub } : {}) })
const pb = (id: string, label: string, sub?: string): TagItem => ({ id, kind: 'playbook', label, ...(sub ? { sub } : {}) })
const tpl = (id: string, label: string): TagItem => ({ id, kind: 'template', label })

const people = [person('u1', 'Priya Shah', 'priya@acme.test'), person('u2', 'Tom Reed')]
const kinds: TagKindList[] = [
  { kind: 'playbook', label: 'Playbooks', items: [pb('p1', 'NDA review'), pb('p2', 'MSA review'), pb('p3', 'DPA review', 'privacy'), pb('p4', 'SOW review')] },
  { kind: 'template', label: 'Templates', items: [tpl('t1', 'Mutual NDA'), tpl('t2', 'Order form')] },
]

describe('tagMenu', () => {
  it('lists the people first, then two of each kind under its heading', () => {
    const menu = tagMenu(people, kinds, '')
    expect(menu.map((s) => s.label)).toEqual(['People', 'Playbooks', 'Templates'])
    expect(menu[0].items.map((i) => i.id)).toEqual(['u1', 'u2'])
    expect(menu[1].items.map((i) => i.id)).toEqual(['p1', 'p2'])
    expect(menu[2].items.map((i) => i.id)).toEqual(['t1', 't2'])
  })

  it('narrows every section by what was typed after @, any case, name or sub line', () => {
    const menu = tagMenu(people, kinds, 'PRI')
    expect(menu.map((s) => s.label)).toEqual(['People', 'Playbooks'])
    expect(menu[0].items.map((i) => i.id)).toEqual(['u1'])
    // "privacy" is DPA review's sub line
    expect(menu[1].items.map((i) => i.id)).toEqual(['p3'])
  })

  it('drops a heading with nothing left under it, and the people when none match', () => {
    const menu = tagMenu(people, kinds, 'nda')
    expect(menu.map((s) => s.label)).toEqual(['Playbooks', 'Templates'])
  })

  it('still caps a kind at two when the query matches more', () => {
    expect(tagMenu([], kinds, 'review')[0].items).toHaveLength(2)
  })

  it('is empty when nothing matches, and lists no people on a new chat', () => {
    expect(tagMenu(people, kinds, 'zzz')).toEqual([])
    expect(tagMenu([], kinds, '')[0].label).toBe('Playbooks')
  })
})

describe('sourceList', () => {
  it('All with nothing typed: three of each kind under headings', () => {
    const list = sourceList(kinds, 'all', '')
    expect(list.mode).toBe('sections')
    if (list.mode !== 'sections') return
    expect(list.sections.map((s) => [s.label, s.items.map((i) => i.id)])).toEqual([
      ['Playbooks', ['p1', 'p2', 'p3']],
      ['Templates', ['t1', 't2']],
    ])
    expect(listRows(list).map((i) => i.id)).toEqual(['p1', 'p2', 'p3', 't1', 't2'])
  })

  it('one tab: its full list, flat, with no kind on the right', () => {
    expect(sourceList(kinds, 'playbook', '')).toEqual({ mode: 'flat', items: kinds[0].items, showKind: false })
    expect(sourceList(kinds, 'web', '')).toEqual({ mode: 'flat', items: [], showKind: false })
  })

  it('a search: one flat list across every kind, the kind on the right, whatever the tab', () => {
    for (const tab of ['all', 'template'] as const) {
      const list = sourceList(kinds, tab, ' nda ')
      expect(list).toEqual({ mode: 'flat', items: [kinds[0].items[0], kinds[1].items[0]], showKind: true })
    }
  })

  it('a search matching nothing is an empty flat list', () => {
    expect(sourceList(kinds, 'all', 'zzz')).toEqual({ mode: 'flat', items: [], showKind: true })
  })

  it('All with no kinds is no sections', () => {
    expect(sourceList([], 'all', '')).toEqual({ mode: 'sections', sections: [] })
  })
})

describe('sourceConfirmLabel', () => {
  it('counts what is picked', () => {
    expect(sourceConfirmLabel(0)).toBe('Use none')
    expect(sourceConfirmLabel(1)).toBe('Use 1 source')
    expect(sourceConfirmLabel(2)).toBe('Use 2 sources')
    expect(sourceConfirmLabel(12)).toBe('Use 12 sources')
  })
})

describe('rows from the reads', () => {
  it('a person is named, else shown by email, else left out', () => {
    const names = new Map([['u1', 'Priya Shah']])
    const emails = new Map([['u1', 'priya@acme.test'], ['u2', 'tom@acme.test']])
    expect(personItem('u1', names, emails)).toEqual(person('u1', 'Priya Shah', 'priya@acme.test'))
    expect(personItem('u2', names, emails)).toEqual(person('u2', 'tom@acme.test'))
    expect(personItem('u3', names, emails)).toBeUndefined()
  })

  it('a playbook is keyed by its playbook_key, and one with no key or name is left out', () => {
    const row = (p: Partial<PlaybookRow>): PlaybookRow => ({ id: 'e_1', playbook_key: 'pb-1', ...p })
    expect(playbookItem(row({ name: ' NDA review ', description: 'Mutual' }))).toEqual(pb('pb-1', 'NDA review', 'Mutual'))
    expect(playbookItem(row({ name: 'NDA review' }))).toEqual(pb('pb-1', 'NDA review'))
    expect(playbookItem(row({ name: '' }))).toBeUndefined()
    expect(playbookItem(row({ name: 'x', playbook_key: '' }))).toBeUndefined()
  })

  it('names each kind in one word', () => {
    expect(kindName('person')).toBe('Person')
    expect(kindName('playbook')).toBe('Playbook')
    expect(kindName('review-table')).toBe('Review table')
  })
})
