import { describe, expect, it } from 'vitest'

import { editBlockedBy } from '@/data/liveDoc'

import { webHostFrom, type WebHostOptions } from './webHost'

// LB-542 0B (Apoorva Ankit): while an older version is on show, Apply is off with the page's own
// reason, as typing is; so are a document out for signature or signed, and one added before editing.

const host = (locked: string | null, artifactId: string | null = 'art_1') =>
  webHostFrom({
    callDoc: async () => ({}),
    changeComment: async () => ({}),
    doc: { id: 'd', title: 't', requestId: 'RQ-1', artifactId: artifactId ?? undefined },
    me: () => ({}),
    page: () => null,
    locked: () => locked,
    marker: () => null,
  } as WebHostOptions)

const clause = { id: 'c', title: 'Term', diffHtml: 'lasts <del>two</del><ins>three</ins> years' }

describe('writing only to a document that can take an edit', () => {
  it('writes to the newest version of an open document', () => {
    expect(host(null).available).toBe(true)
    expect(host(null).writeBlocked?.()).toBeNull()
  })

  it('is off on an older version, with the page’s own reason, and writes nothing', async () => {
    const why = editBlockedBy({ legal: true, latest: false, artifactId: 'art_1' })
    expect(why).toBe('This is an older version. Go back to the latest to edit.')
    const h = host(why)
    // it can still be read and a playbook run on it; it cannot be written
    expect(h.available).toBe(true)
    expect(h.writeBlocked?.()).toBe(why)
    const outcome = await h.apply({ clause, records: {}, mode: 'tracked' })
    expect(outcome.code).toBe('read-only')
    expect(outcome.records.c.reason).toBe(why)
  })

  it('is off while out for signature or signed, and on a document added before editing', () => {
    expect(host(editBlockedBy({ legal: true, latest: true, artifactId: 'art_1', locked: true })).writeBlocked?.()).toBe('Out for signature or signed, so it is read only.')
    const notEditable = host(editBlockedBy({ legal: true, latest: true, artifactId: undefined }), null)
    expect(notEditable.available).toBe(false)
    expect(notEditable.writeBlocked?.()).toContain('added before editing')
  })
})
