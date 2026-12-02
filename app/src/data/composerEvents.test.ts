import { describe, expect, it } from 'vitest'
import { composerEventProps } from './composerEvents'

describe('composerEventProps', () => {
  it('keeps counts, flags and short names', () => {
    expect(composerEventProps({ attachments: 2, tags: 0, hasFiles: true, surface: 'thread' })).toEqual({ attachments: 2, tags: 0, hasFiles: true, surface: 'thread' })
  })
  it('never sends words: banned keys, long strings, non-finite numbers and empty values are dropped', () => {
    expect(
      composerEventProps({ text: 'hi', Message: 'x', prompt: 'p', note: 'a'.repeat(65), n: Number.NaN, gone: undefined, none: null, ok: 1 }),
    ).toEqual({ ok: 1 })
  })
  it('keeps at most 20 keys', () => {
    const many = Object.fromEntries(Array.from({ length: 30 }, (_, i) => [`k${i}`, i]))
    expect(Object.keys(composerEventProps(many))).toHaveLength(20)
  })
})
