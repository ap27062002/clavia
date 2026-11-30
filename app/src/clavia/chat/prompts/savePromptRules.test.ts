import { describe, expect, it } from 'vitest'
import { SAVE_AS_PROMPT_LABEL, SAVE_AS_PROMPT_MIN_CHARS, inLibrary, saveAsPromptShown, tipStep } from './savePromptRules'

// proto:chat-input-v1/chat-input.html "const on=v.length>=SVMIN&&!PR.some(p=>p.b===v)"
const LONG = 'Review the attached NDA for us'
const show = (o: Partial<Parameters<typeof saveAsPromptShown>[0]> = {}) =>
  saveAsPromptShown({ text: LONG, docked: false, allowed: true, known: false, ...o })

describe('Save as prompt on the bar', () => {
  it('reads Save as prompt and waits for 20 characters', () => {
    expect(SAVE_AS_PROMPT_LABEL).toBe('Save as prompt')
    expect(SAVE_AS_PROMPT_MIN_CHARS).toBe(20)
  })
  it('shows from 20 characters, counted after trimming', () => {
    expect(show({ text: 'a'.repeat(19) })).toBe(false)
    expect(show({ text: 'a'.repeat(20) })).toBe(true)
    expect(show({ text: `   ${'a'.repeat(19)}    ` })).toBe(false)
  })
  it('never shows on the docked bar, to someone off the legal side, or for words already a prompt', () => {
    expect(show({ docked: true })).toBe(false)
    expect(show({ allowed: false })).toBe(false)
    expect(show({ known: true })).toBe(false)
  })
})

describe('inLibrary', () => {
  it('matches a prompt body with the same words, trimmed', () => {
    expect(inLibrary(`  ${LONG} `, [{ body: 'Other' }, { body: `${LONG}\n` }])).toBe(true)
    expect(inLibrary(LONG, [{ body: `${LONG}.` }])).toBe(false)
    expect(inLibrary('   ', [{ body: '' }])).toBe(false)
  })
})

describe('tipStep: the tooltip shows by itself once', () => {
  it('shows the first time the button appears, and not on the next', () => {
    const a = tipStep({ flashed: false, was: false, on: true, text: LONG })
    expect(a).toEqual({ flash: true, flashed: true })
    // hidden (the words went under 20), then back: no second show while the box is not emptied
    const b = tipStep({ flashed: a.flashed, was: false, on: true, text: LONG })
    expect(b.flash).toBe(false)
  })
  it('may show again once the box is emptied', () => {
    const cleared = tipStep({ flashed: true, was: false, on: false, text: '' })
    expect(cleared.flashed).toBe(false)
    expect(tipStep({ flashed: cleared.flashed, was: false, on: true, text: LONG }).flash).toBe(true)
  })
  it('does not show while it is already showing the button', () => {
    expect(tipStep({ flashed: false, was: true, on: true, text: LONG }).flash).toBe(false)
  })
})
