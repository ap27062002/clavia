import { describe, expect, it } from 'vitest'

import { blockToHtml } from '@/data/liveDocMd'

import { blockText } from './docText'
import { FIXED, NO_CHANGE, NOT_FOUND, planReplace, TWICE, writableBlock, wordsToMd, type WritableBlock } from './replace'

// LB-548: a suggestion is written into the live document as the difference, word by word, as
// tracked marks named for the person (or as a plain edit), each block as one guarded op.

const me = { by: '116448', name: 'Sujal', at: '1794310000000', kind: 'person' as const }
const tag = ' data-by="116448" data-name="Sujal" data-at="1794310000000" data-kind="person"'

const doc = (...mds: string[]): WritableBlock[] => mds.map((md, i) => writableBlock(`b${i + 1}`, md, `h${i + 1}`))
const plan = (blocks: WritableBlock[], oldText: string, newText: string, tracked = true) =>
  planReplace({ blocks, revision: 9, oldText, newText, tracked, author: me })

describe('reading a block as words', () => {
  it('leaves out struck words and markup, keeps inserted words', () => {
    const md =
      'Invoices are due within <del data-name="Priya" data-at="1" data-kind="person">thirty (30)</del><ins data-name="Priya" data-at="1" data-kind="person">sixty (60)</ins> days of **receipt**.'
    expect(blockText(md).text).toBe('Invoices are due within sixty (60) days of receipt.')
  })

  it('reads a heading, a list, a link, an escape and an entity as their words', () => {
    expect(blockText('## 1. Definitions').text).toBe('1. Definitions')
    expect(blockText('- first item').text).toBe('first item')
    expect(blockText('See [the policy](https://x.example) \\*now\\* &amp; then').text).toBe('See the policy *now* & then')
    expect(blockText('<span style="font-size:11pt">Sized words</span>').text).toBe('Sized words')
  })
})

describe('writing a suggestion into the document', () => {
  it('writes the difference as tracked marks named for the person', () => {
    const blocks = doc('Mutual NDA', 'This Agreement lasts for two (2) years from the Effective Date.')
    const result = plan(blocks, 'lasts for two (2) years', 'lasts for three (3) years')
    expect(result).toEqual({
      ok: true,
      edits: [
        {
          id: 'b2',
          before: 'This Agreement lasts for two (2) years from the Effective Date.',
          after: `This Agreement lasts for <del${tag}>two</del><ins${tag}>three</ins> (<del${tag}>2</del><ins${tag}>3</ins>) years from the Effective Date.`,
        },
      ],
      ops: [
        {
          op: 'replace',
          target: { kind: 'blocks', ids: ['b2'] },
          with: { kind: 'markdown', content: `This Agreement lasts for <del${tag}>two</del><ins${tag}>three</ins> (<del${tag}>2</del><ins${tag}>3</ins>) years from the Effective Date.` },
          ifRev: 9,
          ifHash: 'h2',
        },
      ],
    })
  })

  it('reads back as the suggestion, and the page draws it as a redline', () => {
    const blocks = doc('This Agreement lasts for two (2) years from the Effective Date.')
    const result = plan(blocks, 'two (2) years', 'three (3) years')
    if (!result.ok) throw new Error(result.reason)
    const after = result.edits[0].after
    expect(blockText(after).text).toBe('This Agreement lasts for three (3) years from the Effective Date.')
    expect(blockToHtml('b1', after)).toContain('<del class="tc" data-by="116448" data-name="Sujal"')
    expect(blockToHtml('b1', after)).toContain('<ins class="tc" data-by="116448" data-name="Sujal"')
  })

  it('changes the words outright when not tracked', () => {
    const blocks = doc('Either party may terminate this Agreement on thirty days written notice.')
    const result = plan(blocks, 'on thirty days written notice', 'on ninety days prior written notice', false)
    if (!result.ok) throw new Error(result.reason)
    expect(result.edits[0].after).toBe('Either party may terminate this Agreement on ninety days prior written notice.')
  })

  it('keeps bold and other marks around the words it changes', () => {
    const blocks = doc('This Master Services Agreement (the "**Agreement**") is entered into today.')
    const result = plan(blocks, 'is entered into today', 'is entered into on the Effective Date', false)
    if (!result.ok) throw new Error(result.reason)
    expect(result.edits[0].after).toBe('This Master Services Agreement (the "**Agreement**") is entered into on the Effective Date.')
  })

  it('puts in an added word with a space, after the word before it', () => {
    const blocks = doc('The Recipient shall protect Confidential Information with care.')
    const result = plan(blocks, 'with care', 'with reasonable care')
    if (!result.ok) throw new Error(result.reason)
    expect(result.edits[0].after).toBe(`The Recipient shall protect Confidential Information with<ins${tag}> reasonable</ins> care.`)
    expect(blockText(result.edits[0].after).text).toBe('The Recipient shall protect Confidential Information with reasonable care.')
  })

  it('puts added words that start with punctuation against the word before, with no space', () => {
    const blocks = doc('Confidential Information means anything a reasonable person would understand to be confidential.')
    const result = plan(blocks, 'understand to be confidential.', 'understand to be confidential, including technical information.', false)
    if (!result.ok) throw new Error(result.reason)
    expect(result.edits[0].after).toBe('Confidential Information means anything a reasonable person would understand to be confidential, including technical information.')
  })

  it('leaves another person’s redline alone and edits only the words that show', () => {
    const md = 'Invoices are due within <del data-name="Priya" data-at="1" data-kind="person">thirty (30)</del><ins data-name="Priya" data-at="1" data-kind="person">sixty (60)</ins> days.'
    const result = plan(doc(md), 'due within sixty (60) days', 'due within forty-five (45) days', false)
    if (!result.ok) throw new Error(result.reason)
    expect(result.edits[0].after).toContain('<del data-name="Priya" data-at="1" data-kind="person">thirty (30)</del>')
    expect(blockText(result.edits[0].after).text).toBe('Invoices are due within forty-five (45) days.')
  })

  it('edits a clause that runs over two paragraphs, each as its own guarded op', () => {
    const blocks = doc('Each party shall keep the other’s information secret.', 'This duty lasts for two years.')
    const result = plan(blocks, 'keep the other’s information secret.\nThis duty lasts for two years.', 'keep the other’s information confidential.\nThis duty lasts for five years.', false)
    if (!result.ok) throw new Error(result.reason)
    expect(result.ops.map((o) => [o.target.ids[0], o.ifHash])).toEqual([
      ['b1', 'h1'],
      ['b2', 'h2'],
    ])
    expect(result.edits.map((e) => e.after)).toEqual(['Each party shall keep the other’s information confidential.', 'This duty lasts for five years.'])
  })

  it('refuses words that are not in the document', () => {
    expect(plan(doc('This Agreement lasts for two years.'), 'The Supplier shall indemnify', 'x')).toEqual({ ok: false, reason: NOT_FOUND })
  })

  it('refuses words that are in the document twice, rather than guess', () => {
    const blocks = doc('Notice must be in writing.', 'Notice must be in writing.')
    expect(plan(blocks, 'Notice must be in writing.', 'Notice must be by email.')).toEqual({ ok: false, reason: TWICE })
  })

  it('never writes into a table', () => {
    const blocks = doc('| Fee | Amount |\n| --- | --- |\n| Setup | 100 |')
    expect(plan(blocks, 'Setup', 'Onboarding')).toEqual({ ok: false, reason: FIXED })
  })

  it('says so when the suggestion is what the document already says', () => {
    expect(plan(doc('This Agreement lasts for two years.'), 'two years', 'two  years')).toEqual({ ok: false, reason: NO_CHANGE })
  })

  it('writes the words as words: markdown in a suggestion is escaped', () => {
    expect(wordsToMd('fees *net* of tax & [VAT] <b>')).toBe('fees \\*net\\* of tax &amp; \\[VAT\\] &lt;b&gt;')
    expect(blockText(wordsToMd('fees *net* of tax & [VAT] <b>')).text).toBe('fees *net* of tax & [VAT] <b>')
  })
})
