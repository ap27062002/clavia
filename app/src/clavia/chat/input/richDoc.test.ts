// The chat input's doc edits (prototype/chat-input-v1, LB-1562): plain-text offsets where a pill
// counts as its `@<label>`, ranges that never cut a pill, the @ and / triggers, and the wire form.
import { describe, expect, it } from 'vitest'

import {
  atTrigger,
  deleteBackward,
  editPlain,
  expandRange,
  fromPlain,
  insertMentionAt,
  insertMentionsAt,
  isEmpty,
  lengthOf,
  mentionsOf,
  normalize,
  parseWire,
  pillBefore,
  plainText,
  replaceRange,
  sendText,
  slashTrigger,
  wireText,
} from './richDoc'
import type { Doc, Mention } from './types'

const grace: Mention = { kind: 'person', id: 'u1', label: 'Grace Hopper' }
const nda: Mention = { kind: 'playbook', id: 'pb1', label: 'NDA' }
const t = (v: string) => ({ t: 'text' as const, v })
const p = (m: Mention) => ({ t: 'mention' as const, m })

describe('normalize, isEmpty, fromPlain, lengthOf', () => {
  it('drops empty runs and joins text runs', () => {
    expect(normalize([t(''), t('a'), t('b'), p(nda), t(''), t('c')])).toEqual([t('ab'), p(nda), t('c')])
  })
  it('is empty with only whitespace or zero-width characters, never with a pill', () => {
    expect(isEmpty([])).toBe(true)
    expect(isEmpty([t(' \n\u200B ')])).toBe(true)
    expect(isEmpty([t('a')])).toBe(false)
    expect(isEmpty([p(nda)])).toBe(false)
  })
  it('reads plain text as one run', () => {
    expect(fromPlain('')).toEqual([])
    expect(fromPlain('hi')).toEqual([t('hi')])
  })
  it('counts a pill as its @label', () => {
    expect(lengthOf(t('abc'))).toBe(3)
    expect(lengthOf(p(nda))).toBe(4)
  })
})

describe('plainText and mentionsOf', () => {
  const doc: Doc = [t('ask '), p(grace), t(' about '), p(nda), t(' and '), p(nda)]
  it('writes a pill as @label, as the prototype ser() does', () => {
    expect(plainText(doc)).toBe('ask @Grace Hopper about @NDA and @NDA')
  })
  it('lists each pill once, in order', () => {
    expect(mentionsOf(doc)).toEqual([grace, nda])
  })
})

describe('editPlain', () => {
  const tpl: Mention = { kind: 'template', id: 't1', label: 'NDA' }
  it('keeps the pills an edit of the words did not touch, by place', () => {
    const doc: Doc = [t('use '), p(nda), t(' now')]
    expect(editPlain(doc, 'please use @NDA now')).toEqual([t('please use '), p(nda), t(' now')])
    expect(editPlain(doc, 'use @NDA right now')).toEqual([t('use '), p(nda), t(' right now')])
    expect(editPlain(doc, 'use @NDA ')).toEqual([t('use '), p(nda), t(' ')])
  })
  it('hands back the same doc when the words are the same', () => {
    const doc: Doc = [p(nda)]
    expect(editPlain(doc, '@NDA')).toBe(doc)
  })
  it('keeps two items of one name as two pills', () => {
    const doc: Doc = [p(nda), t(' and '), p(tpl)]
    expect(editPlain(doc, '@NDA or @NDA')).toEqual([p(nda), t(' or '), p(tpl)])
    expect(mentionsOf(editPlain(doc, 'see @NDA and @NDA'))).toEqual([nda, tpl])
  })
  it('never makes a pill from @label words, even of a pill in the box', () => {
    const doc: Doc = [p(nda), t(' x')]
    expect(editPlain(doc, '@NDA x @NDA')).toEqual([p(nda), t(' x @NDA')])
    expect(editPlain([], 'see @NDA')).toEqual([t('see @NDA')])
  })
  it('turns a pill the edit reaches into back into its words', () => {
    const doc: Doc = [t('a '), p(nda), t(' b')]
    expect(editPlain(doc, 'a @NDb b')).toEqual([t('a @NDb b')])
    expect(editPlain(doc, 'a  b')).toEqual([t('a  b')])
  })
  it('reads with no pills as plain text, as a textarea', () => {
    expect(editPlain(fromPlain('hello'), 'help')).toEqual([t('help')])
    expect(editPlain(fromPlain('x'), '')).toEqual([])
  })
})

describe('replaceRange', () => {
  const doc: Doc = [t('ab'), p(nda), t('cd')] // "ab@NDAcd": pill at [2,6)
  it('replaces inside text', () => {
    expect(replaceRange(doc, 0, 1, fromPlain('X'))).toEqual([t('Xb'), p(nda), t('cd')])
  })
  it('inserts at a pill edge without touching it', () => {
    expect(replaceRange(doc, 6, 6, fromPlain('!'))).toEqual([t('ab'), p(nda), t('!cd')])
  })
  it('takes the whole pill when the range starts inside it', () => {
    expect(expandRange(doc, 4, 7)).toEqual([2, 7])
    expect(replaceRange(doc, 4, 7, [])).toEqual([t('abd')])
  })
  it('takes the whole pill when the range ends inside it', () => {
    expect(replaceRange(doc, 1, 3, [])).toEqual([t('acd')])
  })
  it('clamps and orders the range', () => {
    expect(expandRange(doc, 99, -3)).toEqual([0, 8])
  })
})

describe('insertMentionAt', () => {
  it('puts the pill and one space where the @query was, caret after the space', () => {
    const doc = fromPlain('ask @gr')
    const r = insertMentionAt(doc, 4, 7, grace)
    expect(r.doc).toEqual([t('ask '), p(grace), t(' ')])
    expect(r.caret).toBe(4 + 13 + 1)
  })
  it('adds a space before when it would touch a word, and never leaves two after', () => {
    const r = insertMentionAt(fromPlain('see  next'), 3, 3, nda)
    expect(plainText(r.doc)).toBe('see @NDA next')
    expect(r.caret).toBe(9)
  })
  it('keeps a newline after the caret', () => {
    expect(plainText(insertMentionAt(fromPlain('@n\nmore'), 0, 2, nda).doc)).toBe('@NDA \nmore')
  })
})

describe('insertMentionsAt', () => {
  const tpl: Mention = { kind: 'template', id: 't1', label: 'NDA' }
  it('puts each pill with its own space, two of one name as two pills', () => {
    const r = insertMentionsAt(fromPlain('see'), 3, 3, [nda, tpl])
    expect(r.doc).toEqual([t('see '), p(nda), t(' '), p(tpl), t(' ')])
    expect(r.caret).toBe(4 + 5 + 5)
  })
  it('leaves the doc alone with no pills', () => {
    const doc = fromPlain('a b')
    expect(insertMentionsAt(doc, 1, 1, [])).toEqual({ doc, caret: 1 })
  })
})

describe('deleteBackward and pillBefore', () => {
  const doc: Doc = [t('a '), p(nda), t(' b')] // "a @NDA b"
  it('takes a pill just before the caret whole', () => {
    expect(pillBefore(doc, 6)).toEqual({ from: 2, to: 6 })
    expect(deleteBackward(doc, 6)).toEqual({ doc: [t('a  b')], caret: 2 })
  })
  it('takes the pill with its space when the caret sits after that space, as the prototype does', () => {
    expect(deleteBackward(doc, 7)).toEqual({ doc: [t('a b')], caret: 2 })
  })
  it('takes one character elsewhere', () => {
    expect(pillBefore(doc, 8)).toBeNull()
    expect(deleteBackward(doc, 8)).toEqual({ doc: [t('a '), p(nda), t(' ')], caret: 7 })
    expect(deleteBackward(fromPlain('x😀'), 3)).toEqual({ doc: [t('x')], caret: 1 })
  })
  it('does nothing at the start', () => {
    expect(deleteBackward(doc, 0)).toEqual({ doc, caret: 0 })
  })
})

describe('the @ and / triggers', () => {
  it('finds @ at the start of a word, with single spaces in the query (LB-1631)', () => {
    expect(atTrigger(fromPlain('hi @gra'), 7)).toEqual({ from: 3, to: 7, query: 'gra' })
    expect(atTrigger(fromPlain('@grace hop'), 10)).toEqual({ from: 0, to: 10, query: 'grace hop' })
    expect(atTrigger(fromPlain('@'), 1)).toEqual({ from: 0, to: 1, query: '' })
    const name = 'see @chat-composer - 13'
    expect(atTrigger(fromPlain(name), name.length)).toEqual({ from: 4, to: name.length, query: 'chat-composer - 13' })
    expect(atTrigger(fromPlain('@a b '), 5)).toEqual({ from: 0, to: 5, query: 'a b ' })
  })
  it('ignores @ inside a word, two spaces in a row, a newline, and a long query', () => {
    expect(atTrigger(fromPlain('me@x'), 4)).toBeNull()
    expect(atTrigger(fromPlain('@a b  '), 6)).toBeNull()
    expect(atTrigger(fromPlain('@a  b'), 5)).toBeNull()
    expect(atTrigger(fromPlain('@a\nb'), 4)).toBeNull()
    expect(atTrigger(fromPlain('@' + 'x'.repeat(60)), 61)).toEqual({ from: 0, to: 61, query: 'x'.repeat(60) })
    expect(atTrigger(fromPlain('@' + 'x'.repeat(61)), 62)).toBeNull()
  })
  it('never reads a pill as a trigger', () => {
    const doc: Doc = [t('x '), p(nda)]
    expect(atTrigger(doc, 6)).toBeNull()
    expect(atTrigger([t('@a'), p(nda)], 6)).toBeNull()
  })
  it('finds / at a word start, no spaces, up to 24 characters', () => {
    expect(slashTrigger(fromPlain('go /sum'), 7)).toEqual({ from: 3, to: 7, query: 'sum' })
    expect(slashTrigger(fromPlain('a/b'), 3)).toBeNull()
    expect(slashTrigger(fromPlain('/a b'), 4)).toBeNull()
    expect(slashTrigger(fromPlain('/' + 'x'.repeat(25)), 26)).toBeNull()
  })
})

describe('the wire form', () => {
  it('writes a pill as @[label](kind:id) and reads it back', () => {
    const doc: Doc = [t('ask '), p(grace), t(' re '), p(nda)]
    const w = wireText(doc)
    expect(w).toBe('ask @[Grace Hopper](person:u1) re @[NDA](playbook:pb1)')
    expect(parseWire(w)).toEqual(doc)
  })
  it('escapes ], ) and \\ in labels and ids', () => {
    const odd: Mention = { kind: 'artifact', id: 'a)1\\', label: 'Q[1]) draft \\ v2' }
    const w = wireText([p(odd)])
    expect(w).toBe('@[Q[1\\]\\) draft \\\\ v2](artifact:a\\)1\\\\)')
    expect(parseWire(w)).toEqual([p(odd)])
  })
  it('keeps text that looks like a token as text', () => {
    for (const s of ['see @[x](person:1) here', 'path C:\\@[x](person:1)', 'ends \\']) {
      expect(parseWire(wireText(fromPlain(s)))).toEqual(fromPlain(s))
    }
    const doc: Doc = [t('dir\\'), p(nda)]
    expect(parseWire(wireText(doc))).toEqual(doc)
  })
  it('reads an unknown kind as text', () => {
    expect(parseWire('hi @[Bot](agent:9)')).toEqual([t('hi @Bot')])
  })
  it('reads a token outside the allowed list as text, and takes an allowed one whole', () => {
    const withSub: Mention = { ...nda, sub: 'Standard NDA' }
    expect(parseWire('@[NDA](playbook:pb1) @[Grace Hopper](person:u1)', [withSub])).toEqual([p(withSub), t(' @Grace Hopper')])
  })
  it('reads a broken token as text', () => {
    expect(parseWire('@[NDA](playbook:pb1')).toEqual([t('@[NDA](playbook:pb1')])
  })
})

// chat-thread.tag-in-an-ask.r.a-sent-tag-stays-one-pill: a pill typed right after a word sent
// "laybook@QA test only - …", which the sent turn could not draw as one tag
describe('sendText', () => {
  const pb: Mention = { kind: 'playbook', id: 'pb5', label: 'QA test only - part-2-playbooks-screens - 5' }
  const tpl: Mention = { kind: 'template', id: 'tp1', label: 'MSA v2' }
  it('puts a space before a pill that touches the word before it', () => {
    expect(sendText([t('Give me sumary of this laybook'), p(pb)])).toBe('Give me sumary of this laybook @QA test only - part-2-playbooks-screens - 5')
  })
  it('keeps the words as they are where a space is already there', () => {
    const doc: Doc = [t('see '), p(pb), t(' now')]
    expect(sendText(doc)).toBe(plainText(doc))
  })
  it('puts a space after a pill a letter or digit follows, never before punctuation', () => {
    expect(sendText([p(nda), t('and more')])).toBe('@NDA and more')
    expect(sendText([p(nda), t(', and '), p(tpl), t('.')])).toBe('@NDA, and @MSA v2.')
  })
  it('two pills side by side go apart', () => {
    expect(sendText([t('compare'), p(nda), p(tpl)])).toBe('compare @NDA @MSA v2')
  })
  it('a pill first or after a new line needs no space', () => {
    expect(sendText([p(nda), t(' x\n'), p(tpl)])).toBe('@NDA x\n@MSA v2')
  })
})
