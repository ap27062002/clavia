import { describe, expect, it } from 'vitest'
import { askCore, improveOutcome, improvedPrompt } from './improvePrompt'

describe('improvedPrompt (chat-thread.improve-an-ask.r.a-rewrite-is-five-parts-as-prose)', () => {
  it('turns a rough line into five sentences of prose, the person’s own as the legal task', () => {
    const out = improvedPrompt('check the acme msa for anything bad about termination')
    expect(out).toContain('A contract we have been sent')
    expect(out).toContain('Check the acme MSA for anything bad about termination.')
    expect(out).toContain('Write it for me, in-house counsel')
    expect(out).toContain('Check it against our playbook')
    expect(out).toContain('Come back with an issue list')
    // context, task, audience, instructions, output — in that order
    const at = ['A contract', 'Check the acme', 'Write it for me', 'Check it against', 'Come back with'].map((s) => out.indexOf(s))
    expect([...at].sort((a, b) => a - b)).toEqual(at)
  })

  it('names none of the five parts as a header', () => {
    const out = improvedPrompt('compare these two ndas')
    for (const h of ['Context:', 'Legal task:', 'Audience:', 'Instructions:', 'Output format:']) expect(out).not.toContain(h)
    expect(out).not.toMatch(/\n/)
  })

  it('peels the pleasantries but keeps the verb', () => {
    expect(askCore('hey can you summarise the dpa')).toBe('summarise the dpa')
    expect(askCore('help me with the DPA')).toBe('help me with the DPA')
  })

  it('keeps the person’s own line breaks and squashes only the spaces', () => {
    expect(askCore('review the msa:\n1.  liability\n2. termination  ')).toBe('review the msa:\n1. liability\n2. termination')
  })

  it('leaves a long ask its own instructions', () => {
    const long = `review this ${'very '.repeat(60)}long thing`
    expect(improvedPrompt(long)).toContain('Follow the order I set out above')
  })
})

describe('improveOutcome (r.improve-prompt-is-never-dead-and-says-why)', () => {
  it('an empty box is told to write first', () => {
    expect(improveOutcome('   ', null)).toEqual({ kind: 'empty' })
  })
  it('a prompt it already wrote is already as clear', () => {
    const once = improvedPrompt('draft a clause for late payment')
    expect(improveOutcome(once, once)).toEqual({ kind: 'already' })
  })
  it('a rewrite that changes nothing is silent', () => {
    expect(improveOutcome('?', null)).toEqual({ kind: 'same' })
  })
  it('anything else is rewritten', () => {
    expect(improveOutcome('find our ndas with acme', null).kind).toBe('rewrite')
  })
})
