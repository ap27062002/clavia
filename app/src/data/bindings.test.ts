// A row's platform stamps: who made it and who changed it last ride along on the flat
// record, and come back off before a write.
import { describe, expect, it } from 'vitest'

import { extractRecords, toPayload } from '@/data/bindings'

const wire = {
  response: {
    objects: [
      {
        id: 'playbook-a',
        ownerUserId: 116306,
        lastModifiedBy: 109625,
        createdTime: 1,
        modifiedTime: 2,
        properties: { playbook_key: 'playbook-a', status: 'draft' },
      },
    ],
  },
}

describe('platform stamps on a row', () => {
  it('carries ownerUserId and lastModifiedBy as strings', () => {
    const [row] = extractRecords<Record<string, unknown>>(wire)
    expect(row).toMatchObject({ ownerUserId: '116306', lastModifiedBy: '109625', playbook_key: 'playbook-a' })
  })

  it('takes them off again, so an update never sends them', () => {
    const [row] = extractRecords<Record<string, unknown>>(wire)
    expect(toPayload(row!)).toEqual({ playbook_key: 'playbook-a', status: 'draft' })
  })
})
