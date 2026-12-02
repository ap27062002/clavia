// The sample store behind Review Tables (LB-1986): every read answers from the sample, every write
// stays in memory for the session, and the who-may checks follow the book's conditions
// (legal-review-table.c.may-see, .c.may-archive-and-delete, .c.may-rename-duplicate-and-save).
import { beforeEach, describe, expect, it, vi } from 'vitest'
import {
  REVIEW_TABLES_ARE_SAMPLE_DATA,
  archiveReviewTable,
  duplicateReviewTable,
  listReviewTables,
  mayChangeDocuments,
  maySeeArchived,
  maySeeTable,
  mayUseRowItem,
  resetReviewTables,
  restoreReviewTable,
  roleOn,
  sampleCurrentUser,
  setReviewTablesFailure,
  setReviewTablesLatency,
  shareReviewTable,
  unshareReviewTable,
} from './reviewTables'
import { SAMPLE_TABLES } from './reviewTablesSample'

beforeEach(() => {
  resetReviewTables()
  setReviewTablesLatency(0)
})

describe('the sample data module (LB-1986)', () => {
  it('is marked as sample data, with no backend', () => {
    expect(REVIEW_TABLES_ARE_SAMPLE_DATA).toBe(true)
  })

  it('says in one answer that its rows are sample data', async () => {
    const list = await listReviewTables()
    expect(list.sample).toBe(true)
  })
})

describe('the list', () => {
  it('lists every table a Legal Admin may see, newest updated first', async () => {
    const { rows } = await listReviewTables()
    expect(rows).toHaveLength(SAMPLE_TABLES.length)
    const dates = rows.map((r) => r.lastUpdated)
    expect([...dates].sort().reverse()).toEqual(dates)
  })

  it('counts All status, Active and Archived', async () => {
    const { counts } = await listReviewTables()
    expect(counts.all).toBe(SAMPLE_TABLES.length)
    expect(counts.active + counts.archived).toBe(counts.all)
  })

  it('lists the owners signed-in person first, the rest A to Z, each with a count', async () => {
    const me = sampleCurrentUser()
    const { counts } = await listReviewTables()
    expect(counts.owners[0]?.id).toBe(me.id)
    const rest = counts.owners.slice(1).map((o) => o.name)
    expect(rest).toEqual([...rest].sort((a, b) => a.localeCompare(b)))
    expect(counts.owners.reduce((n, o) => n + o.count, 0)).toBe(counts.all)
  })

  it('narrows by the status view, the owners ticked, the search and the Last updated window, together', async () => {
    const archived = await listReviewTables({ view: 'archived' })
    expect(archived.rows.every((r) => r.status === 'archived')).toBe(true)

    const taken = await listReviewTables()
    const one = taken.counts.owners.find((o) => o.id !== sampleCurrentUser().id)!
    const byOwner = await listReviewTables({ ownerIds: [one.id] })
    expect(byOwner.rows.every((r) => r.ownerId === one.id)).toBe(true)
    expect(byOwner.rows).toHaveLength(one.count)

    const bySearch = await listReviewTables({ search: 'ndas' })
    expect(bySearch.rows.map((r) => r.id)).toEqual(['rt-ndas'])

    // upper and lower case the same
    const upper = await listReviewTables({ search: 'NDAS' })
    expect(upper.rows.map((r) => r.id)).toEqual(bySearch.rows.map((r) => r.id))

    // search matches the owner's name too
    const byOwnerName = await listReviewTables({ search: 'matt' })
    expect(byOwnerName.rows.every((r) => r.ownerName === 'Matt Rivera')).toBe(true)

    // nothing matches: an empty list, never a crash
    const nothing = await listReviewTables({ search: 'kestrel' })
    expect(nothing.rows).toEqual([])
  })

  it('never shows a source word the book does not name, and never Mixed', async () => {
    const { rows } = await listReviewTables()
    for (const r of rows) {
      expect(r.source).not.toMatch(/Mixed|Vault|Data room|Supplier folder/i)
    }
  })
})

describe('who may do what', () => {
  it('reads the owner first, a shared role, and a Legal Admin on every table', () => {
    const me = sampleCurrentUser()
    // the owner never changes, so it is read before the Legal Admin role
    expect(roleOn('rt-northwind', me.id)).toBe('owner')
    expect(roleOn('rt-supplier', 'matt')).toBe('owner')
    // roger is a Legal Admin on the tables he does not own, whatever else he is
    expect(roleOn('rt-ndas', me.id)).toBe('legal-admin')
    expect(roleOn('rt-ndas', 'matt')).toBe(null)
    expect(roleOn('rt-acme', 'priya')).toBe(null)
  })

  it('keeps an archived table to its owner and Legal Admins', () => {
    const me = sampleCurrentUser()
    // the owner of the table that owns an archived table, or a Legal Admin, sees it
    expect(maySeeTable('rt-dpas', me.id)).toBe(true)
    // matt owns an archived table, so he sees that one and not roger's
    expect(maySeeTable('rt-dpas', 'matt')).toBe(false)
    expect(maySeeTable('rt-leases', 'matt')).toBe(true)
    expect(maySeeTable('rt-dpas', 'priya')).toBe(false)
    expect(maySeeArchived('grace')).toBe(true)
    expect(maySeeArchived('matt')).toBe(true)
    expect(maySeeArchived('priya')).toBe(false)
    expect(maySeeArchived(me.id)).toBe(true)
  })

  it('shows Duplicate on an Active table only, and Archive or Restore by status', async () => {
    const me = sampleCurrentUser()
    expect(mayUseRowItem('rt-northwind', 'duplicate', me.id)).toBe(true)
    expect(mayUseRowItem('rt-dpas', 'duplicate', me.id)).toBe(false)
    expect(mayUseRowItem('rt-northwind', 'archive', me.id)).toBe(true)
    expect(mayUseRowItem('rt-northwind', 'restore', me.id)).toBe(false)
    expect(mayUseRowItem('rt-dpas', 'restore', me.id)).toBe(true)
    expect(mayUseRowItem('rt-dpas', 'delete', me.id)).toBe(true)
  })

  it('shows Edit with Chat to everyone but View', () => {
    expect(mayUseRowItem('rt-leases', 'edit-with-chat', 'grace')).toBe(false)
    expect(mayUseRowItem('rt-ndas', 'edit-with-chat', 'roger')).toBe(true)
  })

  it('lets the owner, Edit and a Legal Admin change documents, and never Review or View', async () => {
    const me = sampleCurrentUser()
    // the owner of the table, and a Legal Admin on any table
    expect(mayChangeDocuments('rt-northwind', me.id)).toBe(true)
    expect(mayChangeDocuments('rt-ndas', me.id)).toBe(true)
    // an Edit person, shared on the table
    await shareReviewTable('rt-acme', 'priya', 'edit')
    expect(roleOn('rt-acme', 'priya')).toBe('edit')
    expect(mayChangeDocuments('rt-acme', 'priya')).toBe(true)
    // View does not, and neither does someone not on the table at all
    expect(roleOn('rt-leases', 'grace')).toBe('view')
    expect(mayChangeDocuments('rt-leases', 'grace')).toBe(false)
    expect(roleOn('rt-ndas', 'matt')).toBe(null)
    expect(mayChangeDocuments('rt-ndas', 'matt')).toBe(false)
  })
})

describe('the writes stay in memory for the session', () => {
  it('archives a table and restores it', async () => {
    await archiveReviewTable('rt-northwind')
    expect((await listReviewTables({ view: 'archived' })).rows.some((r) => r.id === 'rt-northwind')).toBe(true)
    await restoreReviewTable('rt-northwind')
    expect((await listReviewTables({ view: 'active' })).rows.some((r) => r.id === 'rt-northwind')).toBe(true)
  })

  it('duplicates an Active table as a copy owned by who duplicated it', async () => {
    const before = (await listReviewTables()).rows.length
    const copy = await duplicateReviewTable('rt-northwind')
    expect(copy?.name).toBe('Northwind acquisition: material contracts (copy)')
    expect(copy?.ownerId).toBe(sampleCurrentUser().id)
    expect((await listReviewTables()).rows).toHaveLength(before + 1)
  })

  it('refuses to duplicate an archived table, making no copy: it is restored first', async () => {
    expect(await duplicateReviewTable('rt-dpas')).toBe(null)
    // and no copy of it is left behind
    expect((await listReviewTables()).rows.some((r) => r.id === 'rt-dpas')).toBe(true)
    expect((await listReviewTables()).rows.filter((r) => r.name.startsWith('Customer DPAs')).length).toBe(1)
  })

  it('shares and unshares a person, and never removes the owner', async () => {
    await shareReviewTable('rt-northwind', 'priya', 'edit')
    expect(roleOn('rt-northwind', 'priya')).toBe('edit')
    expect(await unshareReviewTable('rt-northwind', 'priya')).toBe(true)
    expect(roleOn('rt-northwind', 'priya')).toBe(null)
    expect(await unshareReviewTable('rt-northwind', 'roger')).toBe(false)
  })

  it('answers every call with the sample again after a reset', async () => {
    await archiveReviewTable('rt-northwind')
    expect((await listReviewTables({ view: 'active' })).rows.some((r) => r.id === 'rt-northwind')).toBe(false)
    resetReviewTables()
    expect((await listReviewTables({ view: 'active' })).rows.some((r) => r.id === 'rt-northwind')).toBe(true)
  })
})

describe('the sample answers as a store does', () => {
  it('takes at least a turn, so the list can draw its loading state', async () => {
    setReviewTablesLatency(20)
    const started = Date.now()
    await listReviewTables()
    expect(Date.now() - started).toBeGreaterThanOrEqual(15)
    setReviewTablesLatency(0)
  })

  it('can be made to fail once, for the screen that says the read did not answer', async () => {
    setReviewTablesFailure(true)
    await expect(listReviewTables()).rejects.toThrow('did not answer')
    // one failure only: the next read answers again
    await expect(listReviewTables()).resolves.toBeTruthy()
  })
})

describe('a write reaches the screen', () => {
  it('tells a watcher that something changed', async () => {
    const fn = vi.fn()
    const { subscribeReviewTables } = await import('./reviewTables')
    const off = subscribeReviewTables(fn)
    await archiveReviewTable('rt-northwind')
    expect(fn).toHaveBeenCalledTimes(1)
    off()
  })
})
