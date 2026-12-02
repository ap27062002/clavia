import { describe, expect, it } from 'vitest'

import { fromImproveText, toImproveInput } from './improveWire'
import { mentionsOf } from './richDoc'
import type { Doc, Mention } from './types'

const nda: Mention = { kind: 'playbook', id: 'pb_1', label: 'NDA playbook', sub: 'Mutual NDAs' }
const grace: Mention = { kind: 'person', id: 'u_7', label: 'Grace' }
const odd: Mention = { kind: 'template', id: 'tp_2', label: 'Odd ] name) \\ here' }

const doc: Doc = [
  { t: 'text', v: 'Check ' },
  { t: 'mention', m: nda },
  { t: 'text', v: ' and tell ' },
  { t: 'mention', m: grace },
  { t: 'text', v: ', again ' },
  { t: 'mention', m: nda },
]

describe('toImproveInput (improve-contract.md, request)', () => {
  it('sends the tokens, every pill once, the files, and the older sources and hasAttachments', () => {
    const input = toImproveInput(doc, [{ id: 'up_1', name: 'Acme MSA.docx', mime: 'application/msword' }], {
      mode: 'improve',
      surface: 'thread',
      sources: [{ kind: 'web', id: 'web', label: 'Web search' }],
    })
    expect(input.text).toBe('Check @[NDA playbook](playbook:pb_1) and tell @[Grace](person:u_7), again @[NDA playbook](playbook:pb_1)')
    expect(input.mentions).toEqual([
      { kind: 'playbook', id: 'pb_1', label: 'NDA playbook' },
      { kind: 'person', id: 'u_7', label: 'Grace' },
    ])
    expect(input.sources).toEqual([{ kind: 'web', id: 'web', label: 'Web search' }, ...input.mentions!])
    expect(input.attachments).toEqual([{ id: 'up_1', name: 'Acme MSA.docx', mime: 'application/msword' }])
    expect(input.hasAttachments).toBe(true)
    expect(input).toMatchObject({ mode: 'improve', surface: 'thread' })
  })
  it('a box with no pills and no files sends empty lists and hasAttachments false', () => {
    const input = toImproveInput([{ t: 'text', v: 'plain ask' }], [], { mode: 'improve' })
    expect(input).toMatchObject({ text: 'plain ask', mentions: [], attachments: [], sources: [], hasAttachments: false })
  })
  it('a source chip already naming a pill is not sent twice', () => {
    const input = toImproveInput(doc, [], { mode: 'improve', sources: [{ kind: 'playbook', id: 'pb_1', label: 'NDA playbook' }] })
    expect(input.sources).toHaveLength(2)
  })
})

describe('fromImproveText (improve-contract.md, front-end rules)', () => {
  const sent = mentionsOf(doc)

  it('keeps every sent pill where the rewrite moved it, as the person\'s own mention', () => {
    const { doc: out, dropped } = fromImproveText('Ask @[Grace](person:u_7) to review it against @[NDA playbook](playbook:pb_1).', sent)
    expect(dropped).toEqual([])
    expect(out).toEqual([
      { t: 'text', v: 'Ask ' },
      { t: 'mention', m: grace },
      { t: 'text', v: ' to review it against ' },
      { t: 'mention', m: nda },
      { t: 'text', v: '.' },
    ])
  })

  it('an invented token, or one whose label changed, is plain text', () => {
    const { doc: out } = fromImproveText(
      'Use @[Other book](playbook:pb_9) and @[NDA Playbook](playbook:pb_1) with @[Grace](person:u_7)',
      [nda, grace],
    )
    expect(out).toEqual([
      { t: 'text', v: 'Use @Other book and @NDA Playbook with ' },
      { t: 'mention', m: grace },
    ])
  })

  it('the rewrite lands as it came back: a pill it left out stays out, named in dropped', () => {
    const { doc: out, dropped } = fromImproveText('Please review the agreement.', [nda, grace])
    expect(dropped).toEqual([nda, grace])
    expect(out).toEqual([{ t: 'text', v: 'Please review the agreement.' }])
  })

  it('a label with ] ) and \\ goes out and comes back as the same pill', () => {
    const input = toImproveInput([{ t: 'text', v: 'Fill ' }, { t: 'mention', m: odd }], [], { mode: 'improve' })
    const { doc: out, dropped } = fromImproveText(`Please fill ${input.text.slice('Fill '.length)} for me.`, [odd])
    expect(dropped).toEqual([])
    expect(out).toEqual([{ t: 'text', v: 'Please fill ' }, { t: 'mention', m: odd }, { t: 'text', v: ' for me.' }])
  })

  it('two sent items of one name come back as two pills, and plain @label words stay words', () => {
    const tpl: Mention = { kind: 'template', id: 'tp_9', label: 'NDA playbook' }
    const { doc: out, dropped } = fromImproveText('Compare @[NDA playbook](playbook:pb_1) with @[NDA playbook](template:tp_9), not @NDA playbook.', [nda, tpl])
    expect(dropped).toEqual([])
    expect(out).toEqual([
      { t: 'text', v: 'Compare ' },
      { t: 'mention', m: nda },
      { t: 'text', v: ' with ' },
      { t: 'mention', m: tpl },
      { t: 'text', v: ', not @NDA playbook.' },
    ])
    expect(mentionsOf(out)).toEqual([nda, tpl])
  })

  it('with nothing sent, every token is plain text', () => {
    expect(fromImproveText('See @[NDA playbook](playbook:pb_1)', []).doc).toEqual([{ t: 'text', v: 'See @NDA playbook' }])
  })
})
