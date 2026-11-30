import { describe, expect, it } from 'vitest'
import { improveSources, improveVerdict } from './improvePrompt'

describe('improveVerdict (chat-thread.improve-an-ask.r.improve-prompt-is-never-dead-and-says-why)', () => {
  it('lands a rewrite', () => {
    expect(improveVerdict({ success: true, outcome: 'rewritten', text: ' Five parts. ' }, 'rough')).toEqual({ kind: 'rewrite', text: 'Five parts.' })
  })
  it('reads already_clear, no_change and cannot as their own answers', () => {
    expect(improveVerdict({ outcome: 'already_clear', text: '' }, 'x')).toEqual({ kind: 'already' })
    expect(improveVerdict({ outcome: 'no_change', text: '' }, 'x')).toEqual({ kind: 'same' })
    expect(improveVerdict({ outcome: 'cannot', text: '' }, 'x')).toEqual({ kind: 'cannot' })
  })
  it('a rewrite equal to what was there changes nothing', () => {
    expect(improveVerdict({ outcome: 'rewritten', text: 'same words' }, ' same words\n')).toEqual({ kind: 'same' })
  })
  it('carries a rewrite that holds pill tokens, and the echo when the automation sends it', () => {
    const text = 'Review @[NDA playbook](playbook:pb_1) against the attached Acme MSA.docx.'
    expect(
      improveVerdict(
        { outcome: 'rewritten', text, mentions: [{ kind: 'playbook', id: 'pb_1', label: 'NDA playbook' }], attachmentRefs: ['up_1', 7 as unknown as string] },
        'check @[NDA playbook](playbook:pb_1)',
      ),
    ).toEqual({ kind: 'rewrite', text, mentions: [{ kind: 'playbook', id: 'pb_1', label: 'NDA playbook' }], attachmentRefs: ['up_1'] })
    expect(improveVerdict({ outcome: 'rewritten', text }, 'x')).toEqual({ kind: 'rewrite', text })
  })
  it('a rewrite whose tokens and words are what was sent changes nothing', () => {
    expect(improveVerdict({ outcome: 'rewritten', text: 'see @[A](web:web)' }, 'see @[A](web:web) ')).toEqual({ kind: 'same' })
  })
  it('throws for an empty rewrite or an outcome it does not know, so the box is never emptied', () => {
    expect(() => improveVerdict({ outcome: 'rewritten', text: '  ' }, 'x')).toThrow()
    expect(() => improveVerdict({ outcome: 'translated', text: 'y' }, 'x')).toThrow()
    expect(() => improveVerdict({}, 'x')).toThrow()
  })
})

describe('improveSources (dec.2026-11-29.a-rewrite-keeps-the-persons-own-ask)', () => {
  it('sends tag and source chips as {kind, id, label}, and nothing else', () => {
    expect(
      improveSources([
        { kind: 'tag', label: 'NDA playbook', tagId: 'playbook:pb_1' },
        { kind: 'tag', label: 'Odd', tagId: 'x:y:z' },
        { kind: 'src', label: 'Web search', key: 'web' },
        { kind: 'skill', label: '/review' },
        { kind: 'who', label: 'Grace' },
      ]),
    ).toEqual([
      { kind: 'playbook', id: 'pb_1', label: 'NDA playbook' },
      { kind: 'x', id: 'y:z', label: 'Odd' },
      { kind: 'web', id: 'web', label: 'Web search' },
    ])
  })
})
