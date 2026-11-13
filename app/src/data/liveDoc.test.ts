import { describe, expect, it } from 'vitest'
import { versionDocOf, versionLocked } from '@/clavia/intake/versionDoc'
import { editBlockedBy, isConflict, readOutline, snapshotDocOf, type EditGate } from '@/data/liveDoc'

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
  const ok = { legal: true, artifactId: 'e_1' }
  it('lets legal edit a version with a live doc', () => {
    expect(editBlockedBy(ok)).toBeNull()
  })
  it('says why, one reason at a time', () => {
    expect(editBlockedBy({ ...ok, legal: false })).toBe('Only the legal team edits this document.')
    expect(editBlockedBy({ ...ok, locked: true })).toMatch(/signature/)
    expect(editBlockedBy({ ...ok, artifactId: undefined })).toMatch(/added before editing was ready/)
  })
  it('names who they are before what the version is', () => {
    expect(editBlockedBy({ legal: false, locked: true })).toBe('Only the legal team edits this document.')
  })
})

// LB-561 and the PM's 9 Nov rulings (PR #496): every version is typed into, the versions stored
// before included (ruling 2: no older-version line); only the version sent for signature is locked (ruling 5)
// the gate as the request page asks it, for the version at `i` (RequestPage.tsx `editWhy`)
const gateFor = (d: { artifactId?: string; locked?: boolean; versions: { artifactId?: string; locked?: boolean }[] }, i: number, legal: boolean): EditGate => ({
  legal,
  artifactId: versionDocOf(d, i),
  locked: versionLocked(d, i),
})

describe('the gate, per version', () => {
  // a document stored before every version was editable (v1, v2 share the row's doc), then v3 and
  // v4 added since: v2, the last stored before, kept the old live doc as its own
  const doc = {
    artifactId: 'doc_v4',
    locked: false,
    versions: [{}, { artifactId: 'doc_old' }, { artifactId: 'doc_v3' }, { artifactId: 'doc_v4' }],
  }
  it('reads each version its own doc, and none for one stored before the last', () => {
    expect([0, 1, 2, 3].map((i) => versionDocOf(doc, i))).toEqual([undefined, 'doc_old', 'doc_v3', 'doc_v4'])
    expect(versionDocOf(doc, 9)).toBeUndefined()
  })
  it('lets legal type into an older version that has its own doc', () => {
    expect(editBlockedBy(gateFor(doc, 2, true))).toBeNull()
    expect(editBlockedBy(gateFor(doc, 1, true))).toBeNull()
    expect(gateFor(doc, 2, true).artifactId).toBe('doc_v3')
  })
  it('never says the older-version line: a version stored before waits for its own doc (ruling 2)', () => {
    for (const i of [0, 1, 2, 3]) expect(editBlockedBy(gateFor(doc, i, true)) ?? '').not.toMatch(/older version/)
    // until `op: "ownDoc"` made one, the page shows its own making line instead of this
    expect(editBlockedBy(gateFor(doc, 0, true))).toMatch(/added before editing was ready/)
    // once made, it is typed into like any other
    expect(editBlockedBy({ legal: true, artifactId: 'doc_v1_made', locked: false })).toBeNull()
  })
  it('locks only the version sent for signature (ruling 5)', () => {
    const sentV3 = { ...doc, versions: doc.versions.map((v, i) => ({ ...v, locked: i === 2 })) }
    expect(editBlockedBy(gateFor(sentV3, 2, true))).toBe('Out for signature or signed, so it is read only.')
    for (const i of [1, 3]) expect(editBlockedBy(gateFor(sentV3, i, true))).toBeNull()
  })
  it('falls back to every version under a document lock with no per-version reading', () => {
    const locked = { ...doc, locked: true }
    for (const i of [1, 2, 3]) expect(editBlockedBy(gateFor(locked, i, true))).toBe('Out for signature or signed, so it is read only.')
  })
  it('keeps the newest stored before on the row doc until a version comes on top', () => {
    const before = { artifactId: 'doc_old', versions: [{}, {}] }
    expect(versionDocOf(before, 1)).toBe('doc_old')
    expect(editBlockedBy(gateFor(before, 1, true))).toBeNull()
  })
  it('names who they are first on every version', () => {
    expect(editBlockedBy(gateFor(doc, 2, false))).toBe('Only the legal team edits this document.')
  })
  it('reads a snapshot from the doc every version stored before shared', () => {
    expect(snapshotDocOf(doc)).toBe('doc_old')
    expect(snapshotDocOf({ artifactId: 'doc_row', versions: [{}, {}] })).toBe('doc_row')
  })
})
