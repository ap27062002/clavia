import { describe, expect, it } from 'vitest'

import { ownDocCall } from '@/data/intakeActions'

import { makesOwnDocOnOpen } from './documentPane'
import { needsOwnDoc, ownDocKey, ownDocLine, ownDocRunner, storedPlace, type OwnDocState } from './ownVersionDoc'
import { versionLocked } from './versionDoc'

// PM ruling 2 of 2026-11-09 (PR #496): every version is editable, the versions stored before every
// version was editable included. Before the first edit or open for editing of a version with no doc
// of its own, `Legal Document | Add` `op: "ownDoc"` makes it one (idempotent), then that version's own
// doc is opened; while it is made the page says so, and when it cannot be, why, staying read only.

// v1 stored before every version was editable (no doc), v2 the last stored before (kept the live
// doc), v3 added since
const nda = {
  id: 'DOC-1',
  artifactId: 'art_v3',
  versions: [
    { n: 1, position: 1 },
    { n: 2, position: 2, artifactId: 'art_live' },
    { n: 3, position: 3, artifactId: 'art_v3' },
  ],
}

describe('the ownDoc call', () => {
  it('sends op ownDoc with the document and the version’s stored place, nothing else', () => {
    expect(ownDocCall('DOC-1', 1)).toEqual({ op: 'ownDoc', documentId: 'DOC-1', version: 1 })
    expect(storedPlace(nda, 0)).toBe(1)
    expect(storedPlace({ versions: [{}, {}] }, 1)).toBe(2)
  })
})

describe('which version the page makes its own doc', () => {
  it('a version stored before, opened by legal', () => {
    expect(needsOwnDoc(nda, 0, { legal: true })).toBe(true)
  })
  it('not one that has its own doc, nor for anyone outside legal', () => {
    expect(needsOwnDoc(nda, 1, { legal: true })).toBe(false)
    expect(needsOwnDoc(nda, 2, { legal: true })).toBe(false)
    expect(needsOwnDoc(nda, 0, { legal: false })).toBe(false)
  })
  it('not the version sent for signature: it stays read only (PM ruling 5)', () => {
    const sent = { ...nda, versions: nda.versions.map((v) => ({ ...v, locked: v.n === 1 })) }
    expect(needsOwnDoc(sent, 0, { legal: true })).toBe(false)
  })
  // LB-862 (legal-document.r.a-draft-under-a-signed-document-says-it-is-not-the-signed-one): once
  // the document is signed, a draft under it is never typed into, so none is made editable on
  // open — even a draft whose own reading says it was not the version sent
  it('not any version of a signed document, a draft under it included', () => {
    const signed = { ...nda, signing: 'signed', versions: nda.versions.map((v) => ({ ...v, locked: v.n === 3 })) }
    expect(needsOwnDoc(signed, 0, { legal: true })).toBe(false)
    expect(makesOwnDocOnOpen(needsOwnDoc(signed, 0, { legal: true }), true)).toBe(false)
    expect(versionLocked(signed, 0)).toBe(true)
    expect(versionLocked(signed, 1)).toBe(true)
    // out for signature, only the version sent is locked (PM ruling 5): v1 stays editable
    const out = { ...signed, signing: 'out' }
    expect(versionLocked(out, 0)).toBe(false)
    expect(makesOwnDocOnOpen(needsOwnDoc(out, 0, { legal: true }), true)).toBe(true)
  })
  it('not again once tried: Try again asks again', () => {
    expect(needsOwnDoc(nda, 0, { legal: true, state: { error: 'no words' } })).toBe(false)
    expect(needsOwnDoc(nda, 0, { legal: true, state: { making: true } })).toBe(false)
  })
})

describe('what the page says meanwhile', () => {
  it('a loading line while it is made, and the reason when it could not be', () => {
    expect(ownDocLine({ making: true }, 'v1')).toBe('Making v1 editable…')
    expect(ownDocLine({ error: 'v1 is a PDF, so it has no words to edit.' }, 'v1')).toBe('v1 could not be made editable: v1 is a PDF, so it has no words to edit.')
    expect(ownDocLine({ artifactId: 'art_v1' }, 'v1')).toBeNull()
    expect(ownDocLine(undefined, 'v1')).toBeNull()
  })
})

describe('making it', () => {
  const runner = (make: (input: { documentId: string; version: number }) => Promise<string>) => {
    const states: Record<string, OwnDocState[]> = {}
    const calls: { documentId: string; version: number }[] = []
    let made = 0
    const ensure = ownDocRunner({
      make: (input) => {
        calls.push(input)
        return make(input)
      },
      onState: (key, s) => (states[key] ??= []).push(s),
      onMade: () => made++,
    })
    return { ensure, states, calls, made: () => made }
  }

  it('calls ownDoc once for a version with no doc, then answers its doc and reads the row again', async () => {
    const r = runner(async () => 'art_v1')
    const [a, b] = await Promise.all([r.ensure(nda, 0), r.ensure(nda, 0)])
    expect(a).toBe('art_v1')
    expect(b).toBe('art_v1')
    expect(r.calls).toEqual([{ documentId: 'DOC-1', version: 1 }])
    expect(r.states[ownDocKey('DOC-1', 1)]).toEqual([{ making: true }, { artifactId: 'art_v1' }])
    expect(r.made()).toBe(1)
  })

  it('never calls it for a version that has its own doc', async () => {
    const r = runner(async () => 'never')
    expect(await r.ensure(nda, 1)).toBe('art_live')
    expect(await r.ensure(nda, 2)).toBe('art_v3')
    expect(r.calls).toEqual([])
  })

  it('keeps the reason when it fails, and asks again on the next try', async () => {
    let fail = true
    const r = runner(async () => {
      if (fail) throw new Error('v1 of Northwind NDA was kept only as a file or a list of changes, so it has no words to make an editable doc from.')
      return 'art_v1'
    })
    await expect(r.ensure(nda, 0)).rejects.toThrow(/no words/)
    expect(r.states[ownDocKey('DOC-1', 1)].at(-1)).toEqual({ error: expect.stringMatching(/no words/) })
    expect(r.made()).toBe(0)
    fail = false
    expect(await r.ensure(nda, 0)).toBe('art_v1')
    expect(r.calls).toHaveLength(2)
  })

  it("shows the platform's reason, not the network layer's raw line, when the call never landed", async () => {
    const raw = Object.assign(new Error('[UAFetchError] forbidden datasource: not found http://localhost:5231/api/workflow/execute/node : [3409ac53]'), {
      payload: { message: 'forbidden datasource: not found', rootCauseMessage: 'forbidden datasource: not found' },
    })
    const r = runner(async () => {
      throw raw
    })
    await expect(r.ensure(nda, 0)).rejects.toBe(raw)
    expect(r.states[ownDocKey('DOC-1', 1)].at(-1)).toEqual({ error: 'forbidden datasource: not found' })
  })

  it('falls back to its own sentence when a failure carries no words', async () => {
    const r = runner(async () => {
      throw new Error('')
    })
    await expect(r.ensure(nda, 0)).rejects.toThrow()
    expect(r.states[ownDocKey('DOC-1', 1)].at(-1)).toEqual({ error: 'Its editable copy could not be made.' })
  })
})
