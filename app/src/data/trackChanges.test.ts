import { describe, expect, it } from 'vitest'
import { authorLabel, claviaOnly, decide, peopleOnly, listChanges, resolveMarks, whenShort } from '@/data/trackChanges'
import { elementToMd } from '@/data/liveDocMd'

// A tiny DOM that can change, for accepting and rejecting without a browser (vitest runs in node).
class N {
  parent: N | null = null
  childNodes: N[] = []
  constructor(
    public nodeType: number,
    public nodeName: string,
    private text = '',
    private attrs: Record<string, string> = {},
  ) {}
  get textContent(): string {
    return this.nodeType === 3 ? this.text : this.childNodes.map((c) => c.textContent).join('')
  }
  getAttribute = (k: string) => this.attrs[k] ?? null
  get isConnected(): boolean {
    let n: N | null = this
    while (n.parent) n = n.parent
    return n.nodeName === 'ROOT'
  }
  append(...kids: N[]) {
    for (const k of kids) {
      k.parent = this
      this.childNodes.push(k)
    }
    return this
  }
  replaceWith(...nodes: N[]) {
    const p = this.parent
    if (!p) return
    const i = p.childNodes.indexOf(this)
    nodes.forEach((n) => (n.parent = p))
    p.childNodes.splice(i, 1, ...nodes)
    this.parent = null
  }
  remove() {
    this.replaceWith()
  }
}
const t = (s: string) => new N(3, '#text', s)
const el = (name: string, kids: N[], attrs: Record<string, string> = {}) => new N(1, name.toUpperCase(), '', attrs).append(...kids)
const ann = { class: 'tc', 'data-by': '1', 'data-name': 'Ann', 'data-at': '100' }
const bob = { class: 'tc', 'data-by': '2', 'data-name': 'Bob', 'data-at': '200' }
const page = (...blocks: N[]) => el('root', blocks)

describe('listChanges: every tracked change on the page, in reading order', () => {
  it('lists insertions and deletions with who made them, across paragraphs', () => {
    const root = page(el('p', [t('a '), el('ins', [t('new')], ann)]), el('p', [el('del', [t('old')], bob), t(' b')]))
    const list = listChanges(root)
    expect(list.map((c) => [c.type, c.author.name, c.added, c.removed])).toEqual([
      ['ins', 'Ann', 'new', ''],
      ['del', 'Bob', '', 'old'],
    ])
  })
  it('reads words typed over a selection (a deletion then an insertion, same person) as one replace', () => {
    const root = page(el('p', [t('Pay in '), el('del', [t('30')], ann), el('ins', [t('45')], ann), t(' days')]))
    const [c, ...rest] = listChanges(root)
    expect(rest).toEqual([])
    expect([c.type, c.removed, c.added, c.els.length]).toEqual(['replace', '30', '45', 2])
  })
  it('keeps two people’s marks, or marks with words between them, apart', () => {
    expect(listChanges(page(el('p', [el('del', [t('30')], ann), el('ins', [t('45')], bob)]))).map((c) => c.type)).toEqual(['del', 'ins'])
    expect(listChanges(page(el('p', [el('del', [t('30')], ann), t(' '), el('ins', [t('45')], ann)]))).map((c) => c.type)).toEqual(['del', 'ins'])
  })
  it('lists a deletion made inside someone else’s insertion, and ignores a comparison’s plain marks', () => {
    const root = page(el('p', [el('ins', [t('one '), el('del', [t('two')], bob)], ann), el('del', [t('cmp')])]))
    expect(listChanges(root).map((c) => [c.type, c.author.name])).toEqual([
      ['ins', 'Ann'],
      ['del', 'Bob'],
    ])
  })
  it('does not list an empty mark (one Enter copied into a new paragraph)', () => {
    const root = page(el('p', [el('ins', [t('typed')], ann)]), el('p', [el('ins', [], ann)]))
    expect(listChanges(root).map((c) => c.added)).toEqual(['typed'])
  })
  it('reads Clavia’s changes as Clavia’s', () => {
    const [c] = listChanges(page(el('p', [el('ins', [t('mutual')], { class: 'tc', 'data-kind': 'clavia' })])))
    expect(authorLabel(c.author, '1')).toBe('Clavia')
  })
})

describe('claviaOnly: Show changes lists the AI chat’s edits, not people’s', () => {
  it('keeps Clavia’s changes in page order and drops every person’s', () => {
    const cl = { class: 'tc', 'data-kind': 'clavia', 'data-at': '5' }
    const root = page(
      el('p', [el('ins', [t('mine')], ann), t(' '), el('del', [t('30')], cl), el('ins', [t('45')], cl)]),
      el('p', [el('del', [t('old')], bob), el('ins', [t('mutual')], cl)]),
    )
    expect(claviaOnly(listChanges(root)).map((c) => [c.type, c.removed, c.added])).toEqual([
      ['replace', '30', '45'],
      ['ins', '', 'mutual'],
    ])
  })
  it('peopleOnly keeps every person’s changes (not only mine) and drops Clavia’s', () => {
    const cl = { class: 'tc', 'data-kind': 'clavia' }
    const root = page(
      el('p', [
        el('ins', [t('a')], ann),
        el('del', [t('b')], bob),
        t(' '),
        el('ins', [t('c')], cl),
        el('ins', [t('d')], { class: 'tc', 'data-kind': 'person' }),
      ]),
    )
    expect(peopleOnly(listChanges(root)).map((c) => c.author.name ?? c.author.kind)).toEqual(['Ann', 'Bob', 'person'])
  })
  it('lists nothing when only people made changes', () => {
    expect(claviaOnly(listChanges(page(el('p', [el('ins', [t('typed')], ann)]))))).toEqual([])
  })
})

describe('Clavia’s insertion split by a person’s edit is one change', () => {
  const cl = { class: 'tc', 'data-kind': 'clavia', 'data-at': '5' }
  it('groups the halves (same at, only people’s marks between) and finds the person’s deletion inside', () => {
    const inside = el('del', [t('el')], { ...ann, 'data-in': '5' })
    const root = page(el('p', [t('Say '), el('ins', [t(' h')], cl), inside, el('ins', [t('lo')], cl), t(' there')]))
    const clavia = claviaOnly(listChanges(root))
    expect(clavia.map((c) => [c.type, c.added, c.els.length])).toEqual([['ins', ' hlo', 2]])
    expect(clavia[0].within).toEqual([inside])
    // the person’s deletion is still the person’s, for Accept all / Reject all tracked edits
    expect(peopleOnly(listChanges(root)).map((c) => c.removed)).toEqual(['el'])
  })
  it('finds it when only one half is left (the words struck were at its start)', () => {
    const inside = el('del', [t('h')], { ...ann, 'data-in': '5' })
    const root = page(el('p', [inside, el('ins', [t('ello')], cl)]))
    expect(claviaOnly(listChanges(root))[0].within).toEqual([inside])
  })
  it('keeps two of Clavia’s insertions apart when words stand between them or they are different changes', () => {
    expect(claviaOnly(listChanges(page(el('p', [el('ins', [t('a')], cl), t(' x '), el('ins', [t('b')], cl)])))).length).toBe(2)
    expect(claviaOnly(listChanges(page(el('p', [el('ins', [t('a')], cl), el('ins', [t('b')], { ...cl, 'data-at': '6' })])))).length).toBe(2)
  })
})

describe('accept and reject', () => {
  it('accept keeps an insertion’s words and drops a deletion’s; reject does the opposite', () => {
    expect([decide('ins', 'accept'), decide('del', 'accept'), decide('ins', 'reject'), decide('del', 'reject')]).toEqual([
      'unwrap',
      'remove',
      'remove',
      'unwrap',
    ])
  })
  const draft = () => page(el('p', [t('Pay in '), el('del', [t('30')], ann), el('ins', [t('45')], ann), t(' days')]))
  it('accepting a replace leaves the new words as plain words', () => {
    const root = draft()
    const n = resolveMarks(listChanges(root)[0].els, 'accept')
    expect(n).toBe(2)
    expect(elementToMd(root.childNodes[0])).toBe('Pay in 45 days')
    expect(listChanges(root)).toEqual([])
  })
  it('rejecting a replace puts the old words back', () => {
    const root = draft()
    resolveMarks(listChanges(root)[0].els, 'reject')
    expect(elementToMd(root.childNodes[0])).toBe('Pay in 30 days')
  })
  it('accept all and reject all do every change, an inner one after its outer one', () => {
    const make = () => page(el('p', [el('ins', [t('one '), el('del', [t('two')], bob)], ann), t(' three '), el('del', [t('four')], ann)]))
    const a = make()
    resolveMarks(
      listChanges(a).flatMap((c) => c.els),
      'accept',
      (m) => m.isConnected,
    )
    expect(elementToMd(a.childNodes[0])).toBe('one  three')
    const r = make()
    // the inner deletion went with the insertion it was in: it is not on the page to reject
    const done = resolveMarks(
      listChanges(r).flatMap((c) => c.els),
      'reject',
      (m) => m.isConnected,
    )
    expect(done).toBe(2)
    expect(elementToMd(r.childNodes[0])).toBe('three four')
  })
  it('accepting the deletion of a whole paragraph leaves it empty, so the save removes the block', () => {
    const root = page(el('p', [el('del', [t('Gone')], ann)]))
    resolveMarks(listChanges(root)[0].els, 'accept')
    expect(elementToMd(root.childNodes[0])).toBe('')
  })
})

describe('who and when, in words', () => {
  it('names you, a person, or someone', () => {
    expect(authorLabel({ by: '1', name: 'Ann' }, '1')).toBe('You')
    expect(authorLabel({ by: '2', name: 'Bob' }, '1')).toBe('Bob')
    expect(authorLabel({}, '1')).toBe('Someone')
  })
  it('says when, short', () => {
    const now = new Date(2026, 10, 4, 15, 0).getTime()
    expect(whenShort(String(now - 20_000), now)).toBe('Just now')
    expect(whenShort(String(now - 5 * 60_000), now)).toBe('5 min ago')
    expect(whenShort(String(now - 3 * 3_600_000), now)).toBe('3 h ago')
    expect(whenShort(String(new Date(2026, 10, 3, 9, 0).getTime()), now)).toBe('Yesterday')
    expect(whenShort(String(new Date(2026, 9, 28, 9, 0).getTime()), now)).toBe('28 Oct')
    expect(whenShort(undefined, now)).toBe('')
    expect(whenShort('soon', now)).toBe('')
  })
})
