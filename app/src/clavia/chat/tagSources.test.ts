import { describe, expect, it } from 'vitest'

import {
  appendPage,
  kindLists,
  kindName,
  listRows,
  personItem,
  problemLines,
  searchItem,
  tagMentions,
  sourceConfirmLabel,
  sourceSummary,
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
  { kind: 'playbook', label: 'Playbooks', items: [pb('p1', 'NDA review'), pb('p2', 'MSA review'), pb('p3', 'DPA review', 'privacy'), pb('p4', 'SOW review')], total: 4 },
  { kind: 'template', label: 'Templates', items: [tpl('t1', 'Mutual NDA'), tpl('t2', 'Order form')], total: 2 },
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
    expect(sourceList(kinds, 'review-table', '')).toEqual({ mode: 'flat', items: [], showKind: false })
  })

  it('a search: one flat list, the kind on the right, across every kind on All and within the open tab otherwise', () => {
    expect(sourceList(kinds, 'all', ' nda ')).toEqual({ mode: 'flat', items: [kinds[0].items[0], kinds[1].items[0]], showKind: true })
    expect(sourceList(kinds, 'template', ' nda ')).toEqual({ mode: 'flat', items: [kinds[1].items[0]], showKind: true })
  })

  it('a search matching nothing is an empty flat list', () => {
    expect(sourceList(kinds, 'all', 'zzz')).toEqual({ mode: 'flat', items: [], showKind: true })
  })

  it('All with no kinds is no sections', () => {
    expect(sourceList([], 'all', '')).toEqual({ mode: 'sections', sections: [] })
  })
})

describe('sourceConfirmLabel', () => {
  it("is the prototype's Add to chat, counting from two", () => {
    expect(sourceConfirmLabel(0)).toBe('Add to chat')
    expect(sourceConfirmLabel(1)).toBe('Add to chat')
    expect(sourceConfirmLabel(2)).toBe('Add 2 to chat')
    expect(sourceConfirmLabel(12)).toBe('Add 12 to chat')
  })
})

describe('sourceSummary', () => {
  it('says how many are picked, and nothing while none is', () => {
    expect(sourceSummary(0)).toBe('')
    expect(sourceSummary(1)).toBe('1 selected')
    expect(sourceSummary(3)).toBe('3 selected')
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

  it("a searched row keeps its id (a playbook's playbook_key) and wears the app's kind", () => {
    expect(searchItem({ id: 'pb-1', kind: 'playbook', name: 'NDA review', subtitle: 'NDA · v2' })).toEqual(pb('pb-1', 'NDA review', 'NDA · v2'))
    expect(searchItem({ id: 'r1', kind: 'review_table', name: 'Q3' })).toEqual({ id: 'r1', kind: 'review-table', label: 'Q3' })
  })

  it("the answer's groups become the kinds' lists in tab order, an empty kind kept with total 0", () => {
    const lists = kindLists({
      groups: [
        { kind: 'template', total: 6, items: [{ id: 't1', kind: 'template', name: 'Mutual NDA' }] },
        { kind: 'review_table', total: 0, items: [] },
        { kind: 'web', total: 1, items: [{ id: 'web', kind: 'web', name: 'Web search' }] },
      ],
    })
    // Web is not a listed kind (the prototype offers it only as an Add menu tool), so its group is dropped
    expect(lists.map((l) => [l.kind, l.label, l.total, l.items.length])).toEqual([
      ['template', 'Templates', 6, 1],
      ['review-table', 'Review tables', 0, 0],
    ])
  })

  it('a next page is appended to its kind, never drawing a row twice', () => {
    const next = [{ kind: 'playbook' as const, label: 'Playbooks', items: [pb('p4', 'SOW review'), pb('p5', 'DPA')], total: 5 }]
    const out = appendPage(kinds, next)
    expect(out[0]!.items.map((i) => i.id)).toEqual(['p1', 'p2', 'p3', 'p4', 'p5'])
    expect(out[0]!.total).toBe(5)
    expect(out[1]).toBe(kinds[1])
  })
})

describe('problemLines', () => {
  const failed = [
    { kind: 'artifact' as const, message: 'You cannot open this chat, so its artifacts are not listed.' },
    { kind: 'playbook' as const, message: 'Playbooks could not be read.' },
  ]
  it("says each failed kind's own reason, or only one kind's on its tab", () => {
    expect(problemLines(failed, undefined)).toEqual(failed.map((f) => f.message))
    expect(problemLines(failed, undefined, 'playbook')).toEqual(['Playbooks could not be read.'])
    expect(problemLines(failed, undefined, 'template')).toEqual([])
  })
  it('a call that failed whole says that alone', () => {
    expect(problemLines(failed, 'perKind must be from 1 to 50.')).toEqual(['perKind must be from 1 to 50.'])
    expect(problemLines([], undefined)).toEqual([])
  })
})

describe('tagMentions', () => {
  it('sends playbooks, templates and artifacts by type and id, and never people or Web', () => {
    expect(
      tagMentions([
        { tagId: 'person:u1', label: 'Priya Shah' },
        { tagId: 'playbook:nda-review', label: 'NDA review' },
        { tagId: 'template:e_6add', label: 'Mutual NDA' },
        { tagId: 'artifact:e_12', label: 'Q3 plan' },
        { tagId: 'web:web', label: 'Web search' },
        { tagId: 'review-table:r1', label: 'Q3' },
        { label: 'Deep research' },
      ]),
    ).toEqual([
      { type: 'PLAYBOOK', id: 'nda-review', metadata: { name: 'NDA review' } },
      { type: 'TEMPLATE', id: 'e_6add', metadata: { name: 'Mutual NDA' } },
      { type: 'ARTIFACT', id: 'e_12', metadata: { name: 'Q3 plan' } },
    ])
  })
  it('keeps an id with a colon in it whole, and sends a tag once', () => {
    expect(tagMentions([{ tagId: 'playbook:a:b', label: 'A' }, { tagId: 'playbook:a:b', label: 'A' }])).toEqual([
      { type: 'PLAYBOOK', id: 'a:b', metadata: { name: 'A' } },
    ])
  })

  it('names each kind in one word', () => {
    expect(kindName('person')).toBe('Person')
    expect(kindName('playbook')).toBe('Playbook')
    expect(kindName('review-table')).toBe('Review table')
  })
})
