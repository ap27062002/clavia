import { describe, expect, it } from 'vitest'
import { editorFileBehind } from '@/data/intakeRecords'
import { WORD_BEHIND_BAND, wordIsBehind, wordSessionKey } from './wordBehind'

describe('wordIsBehind (LB-514)', () => {
  const none = new Set<string>()

  it('shows nothing with no live Word session, whatever was learned', () => {
    expect(wordIsBehind({ id: 'd1' }, new Set(['d1:0']))).toBe(false)
  })

  it('shows the band when editorFile.behind is true', () => {
    expect(wordIsBehind({ id: 'd1', editor: { behind: true } }, none)).toBe(true)
    expect(wordIsBehind({ id: 'd1', editor: { behind: false } }, none)).toBe(false)
    expect(wordIsBehind({ id: 'd1', editor: {} }, none)).toBe(false)
  })

  it('shows the band for the session Open in Word answered behind, or a save landed in', () => {
    const known = new Set([wordSessionKey({ id: 'd1', wordClosedAt: 1000 })])
    expect(wordIsBehind({ id: 'd1', editor: {}, wordClosedAt: 1000 }, known)).toBe(true)
    // another document
    expect(wordIsBehind({ id: 'd2', editor: {}, wordClosedAt: 1000 }, known)).toBe(false)
  })

  it('forgets it once that session closes and a new one starts (that open makes the file again)', () => {
    const known = new Set([wordSessionKey({ id: 'd1', wordClosedAt: 1000 })])
    expect(wordIsBehind({ id: 'd1', editor: {}, wordClosedAt: 2000 }, known)).toBe(false)
  })

  it('keys a document never closed in Word as 0', () => {
    expect(wordSessionKey({ id: 'd1' })).toBe('d1:0:0')
  })

  it('forgets it after a rebuild, whose fresh editorFile has no reclaimedAt (hp code.3)', () => {
    // first session: never closed, never rebuilt; a save on the page learned it behind
    const known = new Set([wordSessionKey({ id: 'd1' })])
    // it closed, and the next open made the file again: reclaimedAt is gone, rebuiltAt is new
    expect(wordIsBehind({ id: 'd1', editor: {}, wordRebuiltAt: 5000 }, known)).toBe(false)
  })

  it('says the PM’s words', () => {
    expect(WORD_BEHIND_BAND).toBe('Changes made here reach Word after everyone closes it.')
  })
})

describe('editorFileBehind', () => {
  it('reads the stored flag as true or "true"', () => {
    expect(editorFileBehind({ behind: true })).toBe(true)
    expect(editorFileBehind({ behind: 'true' as unknown as boolean })).toBe(true)
    expect(editorFileBehind({ behind: false })).toBe(false)
    expect(editorFileBehind({})).toBe(false)
    expect(editorFileBehind(undefined)).toBe(false)
  })
})
