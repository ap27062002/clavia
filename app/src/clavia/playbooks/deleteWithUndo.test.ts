import { describe, expect, it } from 'vitest'

import { archivedNotDeleted } from './deleteWithUndo'

describe('archivedNotDeleted', () => {
  it('names the open contracts when some still use the playbook', () => {
    expect(archivedNotDeleted('NDA', 1)).toBe('“NDA” was archived, not deleted — 1 open contract still uses it.')
    expect(archivedNotDeleted('NDA', 3)).toBe('“NDA” was archived, not deleted — 3 open contracts still use it.')
  })

  // LB-238: a published playbook, or one only closed contracts cite, came back with
  // "0 open contracts still use it", which reads as a fault.
  it('gives the real reason when no open contract uses it', () => {
    expect(archivedNotDeleted('NDA', 0)).toBe('“NDA” was archived, not deleted — it was published, or a contract cites it.')
  })
})
