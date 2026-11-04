import { describe, expect, it } from 'vitest'
import { editBlockedBy, isConflict, readOutline } from '@/data/liveDoc'

// The outline as orbit UAT answered it on 2026-11-03 (run 6ae9cd171c0b6c07bfda7a07), cut down.
const OUTLINE = {
  revision: 2,
  blocks: [
    { id: 'blk_p', type: 'paragraph', text: 'Vinay check', hash: 'baf23e87df5205f0', tabId: 't1' },
    { id: 'blk_h', type: 'heading', level: 2, text: 'Where does it come from?', hash: '040b0b8256663495', tabId: 't1' },
    { id: 'blk_t', type: 'table', text: '| | |', hash: '39234671fc9cb5fa', tabId: 't1' },
  ],
}

describe('readOutline', () => {
  it('reads blocks with their hash, type and level', () => {
    const doc = readOutline(OUTLINE)!
    expect(doc.revision).toBe(2)
    expect(doc.blocks.map((b) => [b.id, b.type, b.level])).toEqual([
      ['blk_p', 'paragraph', undefined],
      ['blk_h', 'heading', 2],
      ['blk_t', 'table', undefined],
    ])
  })
  it('is null for an answer that is not an outline', () => {
    expect(readOutline({})).toBeNull()
    expect(readOutline({ revision: 1 })).toBeNull()
    expect(readOutline(null)).toBeNull()
  })
  it('drops a block with no id', () => {
    expect(readOutline({ revision: 1, blocks: [{ text: 'x' }] })!.blocks).toEqual([])
  })
})

describe('isConflict', () => {
  it('reads a stale guard as someone else changing the block first', () => {
    expect(isConflict('guard_mismatch')).toBe(true)
    expect(isConflict('missing_guard')).toBe(true)
    expect(isConflict('no_answer')).toBe(false)
  })
})

describe('editBlockedBy', () => {
  const ok = { legal: true, latest: true, artifactId: 'e_1' }
  it('lets legal edit the latest version of a document with a live doc', () => {
    expect(editBlockedBy(ok)).toBeNull()
  })
  it('says why, one reason at a time', () => {
    expect(editBlockedBy({ ...ok, legal: false })).toBe('Only the legal team edits this document.')
    expect(editBlockedBy({ ...ok, latest: false })).toMatch(/older version/)
    expect(editBlockedBy({ ...ok, locked: true })).toMatch(/signature/)
    expect(editBlockedBy({ ...ok, comparison: true })).toMatch(/comparison/)
    expect(editBlockedBy({ ...ok, redlineLatest: true })).toBe('The newest version is a comparison. Upload a new version to edit the document again.')
    // an older version says so first, even when the newest is a comparison
    expect(editBlockedBy({ ...ok, latest: false, redlineLatest: true })).toMatch(/older version/)
    expect(editBlockedBy({ ...ok, inWord: ['Asha'] })).toBe('Open in Word by Asha. Edit it there, or wait until it comes back.')
    expect(editBlockedBy({ ...ok, artifactId: undefined })).toMatch(/added before editing was ready/)
  })
  it('names who they are before what the document is', () => {
    expect(editBlockedBy({ legal: false, latest: false, locked: true })).toBe('Only the legal team edits this document.')
  })
})
