// Verify for LB-1957 (slice.legal-review-table-restore-edge): a restore that arrives for a table that
// is already Active changes nothing and hands the table back as it is now
// (legal-review-table.restore.r.only-an-archived-table-is-restored).
import { beforeEach, describe, expect, it } from 'vitest'
import {
  archiveReviewTable,
  getReviewTable,
  listHistory,
  listReviewTables,
  resetReviewTables,
  restoreReviewTable,
  setReviewTablesLatency,
} from './reviewTables'

beforeEach(() => {
  resetReviewTables()
  setReviewTablesLatency(0)
})

describe('LB-1957 a restore of a table that is already Active', () => {
  it('ask: a restore that arrives for a table already Active changes nothing — no new history row and no new Last updated', async () => {
    const before = await getReviewTable('rt-northwind')
    const historyBefore = await listHistory('rt-northwind')
    expect(before?.status).toBe('active')

    await restoreReviewTable('rt-northwind')

    const after = await getReviewTable('rt-northwind')
    expect(after?.status).toBe('active')
    expect(after?.lastUpdated).toBe(before?.lastUpdated)
    expect(await listHistory('rt-northwind')).toHaveLength(historyBefore.length)
    expect(historyBefore.some((h) => h.what === 'restored the table')).toBe(false)
  })

  it('ask: that restore still hands back the table as it is now (Active), so the list the person reloads reads Active', async () => {
    const handed = await restoreReviewTable('rt-northwind')
    expect(handed?.status).toBe('active')
    const listed = await listReviewTables({ view: 'active' })
    expect(listed.rows.find((r) => r.id === 'rt-northwind')?.status).toBe('active')
  })

  it('case same-time: two restores at once — the second changes nothing', async () => {
    await archiveReviewTable('rt-northwind')
    const first = await restoreReviewTable('rt-northwind')
    const afterFirst = await getReviewTable('rt-northwind')
    const historyAfterFirst = await listHistory('rt-northwind')

    const second = await restoreReviewTable('rt-northwind')

    expect(first?.status).toBe('active')
    expect(second?.status).toBe('active')
    expect((await getReviewTable('rt-northwind'))?.lastUpdated).toBe(afterFirst?.lastUpdated)
    expect(await listHistory('rt-northwind')).toHaveLength(historyAfterFirst.length)
    expect(historyAfterFirst.filter((h) => h.what === 'restored the table')).toHaveLength(1)
  })

  it('case changed-while-open: a page that still showed it Archived restores after it is Active again — nothing changes', async () => {
    await archiveReviewTable('rt-northwind')
    // the second person's page still showed the table Archived from before the first restore
    await restoreReviewTable('rt-northwind')
    const afterFirst = await getReviewTable('rt-northwind')
    const historyAfterFirst = await listHistory('rt-northwind')

    const stale = await restoreReviewTable('rt-northwind')

    expect(stale?.status).toBe('active')
    expect((await getReviewTable('rt-northwind'))?.lastUpdated).toBe(afterFirst?.lastUpdated)
    expect(await listHistory('rt-northwind')).toHaveLength(historyAfterFirst.length)
  })

  it('the real restore of an Archived table is unchanged: Active again with one restored history row', async () => {
    await archiveReviewTable('rt-northwind')
    expect((await getReviewTable('rt-northwind'))?.status).toBe('archived')

    const restored = await restoreReviewTable('rt-northwind')

    expect(restored?.status).toBe('active')
    expect((await listHistory('rt-northwind')).filter((h) => h.what === 'restored the table')).toHaveLength(1)
    expect((await listReviewTables({ view: 'archived' })).rows.some((r) => r.id === 'rt-northwind')).toBe(false)
  })
})
