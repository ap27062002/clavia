import { describe, expect, it } from 'vitest'
import { SAVE_AS_PROMPT_LABEL, SAVE_AS_PROMPT_MIN_CHARS, inLibrary, libraryCheckPending, saveAsPromptShown, tipStep } from './savePromptRules'

// proto:chat-input-v1/chat-input.html "const on=v.length>=SVMIN&&!PR.some(p=>p.b===v)"
const LONG = 'Review the attached NDA for us'
const show = (o: Partial<Parameters<typeof saveAsPromptShown>[0]> = {}) =>
  saveAsPromptShown({ text: LONG, docked: false, allowed: true, known: false, pending: false, ...o })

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
  it('never shows on the docked bar, to someone the library refused, or for words already a prompt', () => {
    expect(show({ docked: true })).toBe(false)
    expect(show({ allowed: false })).toBe(false)
    expect(show({ known: true })).toBe(false)
  })
  it('keeps the state it had while the library check is pending, so typing never blinks it', () => {
    expect(show({ pending: true })).toBe(false)
    expect(show({ pending: true, was: false })).toBe(false)
    expect(show({ pending: true, was: true })).toBe(true)
    // a stale answer during typing does not hide it; the settled check does
    expect(show({ pending: true, was: true, known: true })).toBe(true)
    expect(show({ pending: false, was: true, known: true })).toBe(false)
  })

  it('hides at once below 20 characters, on the docked bar or without access, even while shown', () => {
    expect(show({ pending: true, was: true, text: 'short' })).toBe(false)
    expect(show({ pending: true, was: true, docked: true })).toBe(false)
    expect(show({ pending: true, was: true, allowed: false })).toBe(false)
  })
})

describe('the library check for Save as prompt', () => {
  it('is pending until the library was searched for the words as they are now', () => {
    expect(libraryCheckPending({ text: LONG, searched: 'Review the' })).toBe(true)
    expect(libraryCheckPending({ text: `  ${LONG} `, searched: LONG })).toBe(false)
  })
  it('compares the search as the server is sent it, cut to 200 characters', () => {
    const long = 'a'.repeat(250)
    expect(libraryCheckPending({ text: long, searched: 'a'.repeat(200) })).toBe(false)
  })
  it('is pending while that search reads, or still shows the last search', () => {
    expect(libraryCheckPending({ text: LONG, searched: LONG, loading: true })).toBe(true)
    expect(libraryCheckPending({ text: LONG, searched: LONG, stale: true })).toBe(true)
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
