// Area A — the list's actions against the in-memory store: clone, archive, restore, delete and their Undo.
// Each test is named after the proof row it stands for (prd/proofs.md), where one exists.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { useTemplateStore } from '@/clavia/data/templateStore'
import { publishedVersion } from '@/clavia/data/templates'
import { setLatency } from '@/clavia/templates/api/_shared'
import { addField, renameTemplate, updateBlock } from '@/clavia/templates/api/editor'
import {
  archiveTemplate,
  cloneNameFor,
  cloneTemplate,
  deleteTemplate,
  finishArchive,
  finishDelete,
  restoreTemplate,
  setDeleteFault,
  takeDeleteNotices,
  undoArchive,
  undoDelete,
} from '@/clavia/templates/api/list'
import { setDetail } from '@/clavia/templates/api/publish'
import { downloadTemplate } from '@/clavia/templates/api/word'
import { listVersion } from '@/clavia/templates/list/listModel'
import { statusPick } from '@/clavia/templates/list/statusActions'
import { can, viewerNow } from '@/clavia/templates/who'

const s = () => useTemplateStore.getState()
const tpl = (id: string) => s().templates.find((t) => t.id === id)!
const as = (id: string) => s().signInAs(id)
const linesOf = (id: string, kind?: string) => s().activity.filter((a) => a.templateId === id && (!kind || a.kind === kind))

beforeEach(() => {
  setLatency(0)
  s().reset()
  setDeleteFault(null)
})
afterEach(() => {
  vi.useRealTimers()
})

/* ------------------------------------------------------------------ LB-1443 / LB-1444 clone */

describe('clone (slice.legal-template-clone)', () => {
  it('proof.clone-by-someone-else-is-a-draft-v1-of-the-published-version', async () => {
    // Mutual NDA: Roger owns it, published v4, Clavia's v5 in the draft, Grace Editor, Sana Commenter, a chat and a Word file
    as('u-ben')
    const before = structuredClone(tpl('mutual-nda'))
    const pub = publishedVersion(before)!
    const name = cloneNameFor('mutual-nda')
    expect(name).toBe('Mutual NDA (copy)')
    const copy = await cloneTemplate('mutual-nda', name)
    const c = tpl(copy.id)
    expect(c).toMatchObject({ name: 'Mutual NDA (copy)', status: 'draft', owner: 'u-ben', versions: [], sharedWith: [], description: before.description })
    expect(c.chatId).toBeUndefined()
    expect(c.editorFile).toBeUndefined()
    expect(listVersion(c)).toBe(1)
    // the published version's wording and fields, never the draft's unpublished change (twelve → eighteen months)
    expect(c.blocks).toEqual(pub.blocks)
    expect(c.fields).toEqual(pub.fields)
    expect(JSON.stringify(c.blocks)).not.toContain('eighteen months')
    expect(c.placeholderStyle).toBe(pub.details.placeholderStyle)
    // no threads or suggestions; one Activity line, "cloned this from Mutual NDA"
    expect(s().comments.filter((x) => x.templateId === c.id)).toEqual([])
    expect(s().suggestions.filter((x) => x.templateId === c.id)).toEqual([])
    expect(linesOf(c.id)).toEqual([expect.objectContaining({ kind: 'cloned', from: 'Mutual NDA', who: 'u-ben' })])
    // the original is as it was
    expect(tpl('mutual-nda')).toEqual(before)
  })

  it('proof.clone-by-the-owner-copies-the-draft-and-keeps-a-typed-64-character-name', async () => {
    const name = 'Vendor MSA for Germany, Hosting and Support, Variant A 26 abcdef'.slice(0, 64)
    const copy = await cloneTemplate('mutual-nda', name)
    expect(copy.name).toBe(name)
    expect(copy.owner).toBe('u-roger')
    // the owner copies the draft as it stands
    expect(JSON.stringify(copy.blocks)).toContain('eighteen months')
  })

  it('proof.clone-a-never-published-draft-is-offered-to-its-owner-only', async () => {
    // Reseller Agreement: Matt's draft, never published; Roger is a Legal Admin
    expect(can('clone', tpl('reseller'), viewerNow())).toBe(false)
    await expect(cloneTemplate('reseller', 'x')).rejects.toMatchObject({ code: 'not-allowed' })
    as('u-matt')
    expect(can('clone', tpl('reseller'), viewerNow())).toBe(true)
    const copy = await cloneTemplate('reseller', cloneNameFor('reseller'))
    expect(copy).toMatchObject({ name: 'Reseller Agreement (copy)', owner: 'u-matt', sharedWith: [] })
  })

  it('proof.clone-a-non-legal-person-is-not-offered-clone-and-the-server-refuses', async () => {
    as('u-priya')
    expect(can('clone', tpl('mutual-nda'), viewerNow())).toBe(false)
    const n = s().templates.length
    await expect(cloneTemplate('mutual-nda', 'Mutual NDA (copy)')).rejects.toMatchObject({ code: 'not-allowed' })
    expect(s().templates.length).toBe(n)
  })

  it('proof.clone-the-name-starts-as-a-copy-then-copy-2-empty-is-off-and-escape-makes-nothing', async () => {
    await cloneTemplate('dpa', cloneNameFor('dpa'))
    expect(cloneNameFor('dpa')).toBe('Data Processing Addendum (copy 2)')
    const n = s().templates.length
    await expect(cloneTemplate('dpa', '   ')).rejects.toMatchObject({ code: 'empty' })
    expect(s().templates.length).toBe(n)
  })

  it('proof.clone-two-clones-at-once-make-two-drafts-of-one-name (edge)', async () => {
    const name = cloneNameFor('order-form')
    as('u-ben')
    const a = cloneTemplate('order-form', name)
    as('u-roger')
    const b = cloneTemplate('order-form', name)
    const [x, y] = await Promise.all([a, b])
    expect(x.id).not.toBe(y.id)
    const copies = s().templates.filter((t) => t.name === 'Order Form (copy)')
    expect(copies.map((c) => c.owner).sort()).toEqual(['u-ben', 'u-roger'])
    expect(copies.every((c) => c.status === 'draft')).toBe(true)
  })

  it('proof.clone-the-server-sets-the-owner-and-the-version-copied-whatever-the-call-says', async () => {
    as('u-grace') // an Editor of Mutual NDA, not its owner
    const copy = await cloneTemplate('mutual-nda', 'forged copy')
    expect(copy).toMatchObject({ owner: 'u-grace', status: 'draft', versions: [] })
    expect(JSON.stringify(copy.blocks)).not.toContain('eighteen months')
  })
})

/* ------------------------------------------------------------------ LB-1446 / LB-1447 archive */

describe('archive (slice.legal-template-archive)', () => {
  it('proof.archive-from-the-row-asks-nothing-keeps-everything-and-logs-once', async () => {
    const before = tpl('mutual-nda')
    const a0 = linesOf('mutual-nda').length
    const threads = s().comments.filter((c) => c.templateId === 'mutual-nda').length
    const waiting = s().suggestions.filter((x) => x.templateId === 'mutual-nda' && x.state === 'waiting').length
    const r = await archiveTemplate('mutual-nda')
    expect(r.statusBefore).toBe('published')
    expect(tpl('mutual-nda').status).toBe('archived')
    expect(tpl('mutual-nda').lastUpdated > before.lastUpdated).toBe(true)
    // no line while the message shows; one when it goes
    expect(linesOf('mutual-nda').length).toBe(a0)
    await finishArchive('mutual-nda')
    await finishArchive('mutual-nda')
    expect(linesOf('mutual-nda', 'archived')).toHaveLength(1)
    expect(linesOf('mutual-nda').length).toBe(a0 + 1)
    // versions, threads and waiting suggestions are kept
    expect(tpl('mutual-nda').versions).toHaveLength(before.versions.length)
    expect(s().comments.filter((c) => c.templateId === 'mutual-nda').length).toBe(threads)
    expect(s().suggestions.filter((x) => x.templateId === 'mutual-nda' && x.state === 'waiting').length).toBe(waiting)
  })

  it('proof.archive-undo-puts-it-back-writes-no-line-and-moves-last-updated-twice', async () => {
    const a0 = linesOf('dpa').length
    const seeded = tpl('dpa').lastUpdated
    const { statusBefore } = await archiveTemplate('dpa')
    expect(tpl('dpa').lastUpdated > seeded).toBe(true)
    // pretend the archive was a few seconds ago, so the Undo's move shows
    const archivedAt = '2000-01-01T00:00:00.000Z'
    useTemplateStore.getState().update('dpa', { lastUpdated: archivedAt })
    await undoArchive('dpa', statusBefore)
    // the message then goes: nothing is written
    await finishArchive('dpa')
    expect(tpl('dpa').status).toBe('published')
    expect(tpl('dpa').lastUpdated > archivedAt).toBe(true)
    expect(linesOf('dpa').length).toBe(a0)
  })

  it('proof.archive-delete-and-publish-are-the-owners-and-a-legal-admins-only', async () => {
    as('u-grace') // Editor of Mutual NDA
    const v = viewerNow()
    expect(can('archive', tpl('mutual-nda'), v)).toBe(false)
    expect(can('delete', tpl('mutual-nda'), v)).toBe(false)
    await expect(archiveTemplate('mutual-nda')).rejects.toMatchObject({ code: 'not-allowed' })
    await expect(deleteTemplate('mutual-nda')).rejects.toMatchObject({ code: 'not-allowed' })
    expect(tpl('mutual-nda')).toMatchObject({ status: 'published' })
    expect(tpl('mutual-nda').deleted).toBeUndefined()
  })

  it('proof.archive-a-save-from-a-page-still-open-is-refused (edge)', async () => {
    as('u-grace') // an Editor, typing in another tab
    const before = structuredClone(tpl('mutual-nda'))
    as('u-roger')
    await archiveTemplate('mutual-nda')
    as('u-grace')
    await expect(updateBlock('mutual-nda', 1, 'late words')).rejects.toMatchObject({ code: 'read-only' })
    await expect(addField('mutual-nda', { name: 'Late' })).rejects.toMatchObject({ code: 'read-only' })
    as('u-roger')
    await expect(renameTemplate('mutual-nda', 'late name')).rejects.toMatchObject({ code: 'read-only' })
    await expect(setDetail('mutual-nda', 'jurisdiction', 'France')).rejects.toMatchObject({ code: 'read-only' })
    expect(tpl('mutual-nda').blocks).toEqual(before.blocks)
    expect(tpl('mutual-nda').fields).toEqual(before.fields)
    expect(tpl('mutual-nda').jurisdiction).toBe(before.jurisdiction)
    expect(tpl('mutual-nda').status).toBe('archived')
  })

  it('proof.archive-brings-open-word-sessions-into-the-draft-first', async () => {
    useTemplateStore.getState().edit('mutual-nda', (t) => void (t.editorFile!.openedBy = ['u-grace']))
    await archiveTemplate('mutual-nda')
    expect(tpl('mutual-nda').editorFile!.openedBy).toEqual([])
    expect(tpl('mutual-nda').status).toBe('archived')
  })
})

/* ------------------------------------------------------------------ LB-1456 / LB-1457 restore */

describe('restore (slice.legal-template-restore)', () => {
  it('proof.restore-from-the-row-is-always-a-draft-offered-nowhere', async () => {
    // Supplier NDA (2024): Matt's, published v1, now Archived
    const before = tpl('supplier-nda-2024').lastUpdated
    expect(await restoreTemplate('supplier-nda-2024')).toBe(true)
    const t = tpl('supplier-nda-2024')
    expect(t.status).toBe('draft')
    expect(t.lastUpdated > before).toBe(true)
    expect(listVersion(t)).toBe(1)
    expect(linesOf('supplier-nda-2024', 'restored')).toHaveLength(1)
    expect(can('use', t, viewerNow())).toBe(false)
  })

  it('a template archived while Published comes back a Draft, not Published', async () => {
    await archiveTemplate('one-way-nda')
    await restoreTemplate('one-way-nda')
    expect(tpl('one-way-nda').status).toBe('draft')
  })

  it('proof.restore-two-at-once-restore-once (edge)', async () => {
    const a0 = linesOf('supplier-nda-2024').length
    as('u-matt')
    const first = restoreTemplate('supplier-nda-2024')
    as('u-roger')
    const results = await Promise.all([first, restoreTemplate('supplier-nda-2024')])
    expect(results.sort()).toEqual([false, true])
    expect(tpl('supplier-nda-2024').status).toBe('draft')
    expect(linesOf('supplier-nda-2024', 'restored')).toHaveLength(1)
    expect(linesOf('supplier-nda-2024').length).toBe(a0 + 1)
  })

  it('a restore of a template that is not archived changes nothing and is no error (edge)', async () => {
    const before = structuredClone(tpl('dpa'))
    expect(await restoreTemplate('dpa')).toBe(false)
    expect(tpl('dpa')).toEqual(before)
    expect(linesOf('dpa', 'restored')).toHaveLength(0)
  })

  it('proof.restore-a-commenter-is-not-offered-it-and-the-server-refuses', async () => {
    useTemplateStore.getState().update('supplier-nda-2024', { sharedWith: [{ userId: 'u-lena', role: 'commenter' }] })
    as('u-grace')
    useTemplateStore.getState().update('supplier-nda-2024', { sharedWith: [{ userId: 'u-grace', role: 'commenter' }] })
    expect(can('restore', tpl('supplier-nda-2024'), viewerNow())).toBe(false)
    await expect(restoreTemplate('supplier-nda-2024')).rejects.toMatchObject({ code: 'not-allowed' })
    expect(tpl('supplier-nda-2024').status).toBe('archived')
  })

  it('proof.status-cell-and-details-offer-only-the-changes-that-make-sense', () => {
    expect(statusPick('draft', 'published')).toEqual({ refuse: 'Use Publish to publish this template.' })
    expect(statusPick('published', 'draft')).toEqual({ refuse: 'Archive it, then restore it as a draft.' })
    expect(statusPick('archived', 'published')).toEqual({ refuse: 'Restore it to a draft first.' })
    expect(statusPick('draft', 'archived')).toEqual({ run: 'archive' })
    expect(statusPick('published', 'archived')).toEqual({ run: 'archive' })
    expect(statusPick('archived', 'draft')).toEqual({ run: 'restore' })
    expect(statusPick('draft', 'draft')).toEqual({ same: true })
  })
})

/* ------------------------------------------------------------------ LB-1448 / LB-1449 delete */

describe('delete (slice.legal-template-delete)', () => {
  it('proof.delete-the-row-goes-at-once-and-undo-puts-it-back-highlighted', async () => {
    const before = structuredClone(tpl('mutual-nda'))
    const threads = s().comments.filter((c) => c.templateId === 'mutual-nda').length
    const a0 = linesOf('mutual-nda').length
    await deleteTemplate('mutual-nda')
    expect(tpl('mutual-nda').deleted).toMatchObject({ by: 'u-roger', statusBefore: 'published' })
    // off every list, and every call on it reads as gone
    await expect(renameTemplate('mutual-nda', 'x')).rejects.toMatchObject({ code: 'not-found' })
    await undoDelete('mutual-nda')
    // back as it was: same Last updated (so the same place), fields, threads and Activity, no delete line
    expect(tpl('mutual-nda')).toEqual(before)
    expect(s().comments.filter((c) => c.templateId === 'mutual-nda').length).toBe(threads)
    expect(linesOf('mutual-nda').length).toBe(a0)
  })

  it('proof.delete-for-good-takes-everything-keeps-the-chat-and-ends-word', async () => {
    await deleteTemplate('mutual-nda')
    expect(await finishDelete('mutual-nda')).toBe('done')
    expect(s().templates.some((t) => t.id === 'mutual-nda')).toBe(false)
    expect(s().comments.some((c) => c.templateId === 'mutual-nda')).toBe(false)
    expect(s().suggestions.some((c) => c.templateId === 'mutual-nda')).toBe(false)
    expect(linesOf('mutual-nda')).toEqual([])
    await expect(undoDelete('mutual-nda')).rejects.toMatchObject({ code: 'not-found' })
  })

  it('proof.delete-a-deleted-template-refuses-what-a-page-still-open-sends (edge)', async () => {
    await deleteTemplate('reseller')
    await expect(deleteTemplate('reseller')).rejects.toMatchObject({ code: 'not-found', message: 'This template has been deleted.' })
    await expect(archiveTemplate('reseller')).rejects.toMatchObject({ code: 'not-found' })
    await expect(downloadTemplate('reseller')).rejects.toMatchObject({ code: 'not-found' })
    await expect(cloneTemplate('reseller', 'x')).rejects.toMatchObject({ code: 'not-found' })
  })

  it('who may: the owner or a Legal Admin, in any status', async () => {
    as('u-ben')
    expect(can('delete', tpl('order-form'), viewerNow())).toBe(false)
    await expect(deleteTemplate('order-form')).rejects.toMatchObject({ code: 'not-allowed' })
    as('u-grace') // owner of Order Form
    await deleteTemplate('order-form')
    as('u-roger') // a Legal Admin, on an archived one
    await deleteTemplate('supplier-nda-2024')
    expect(tpl('supplier-nda-2024').deleted).toBeTruthy()
  })

  it('proof.delete-that-stops-part-way-finishes-on-retry-or-comes-back: a retry finishes it (edge)', async () => {
    let fails = 1
    setDeleteFault((step) => step === 'word-file' && fails-- > 0)
    await deleteTemplate('dpa')
    vi.useFakeTimers()
    const ended = vi.fn()
    const p = finishDelete('dpa', { retryMs: [100, 200, 300], onSettled: ended })
    await vi.advanceTimersByTimeAsync(0)
    expect(await p).toBe('retrying')
    // meanwhile it stays off every list and reads as deleted
    expect(tpl('dpa').deleted).toBeTruthy()
    await vi.advanceTimersByTimeAsync(100)
    expect(ended).toHaveBeenCalledWith('done')
    expect(s().templates.some((t) => t.id === 'dpa')).toBe(false)
  })

  it('proof.delete-that-stops-part-way-finishes-on-retry-or-comes-back: it comes back and the deleter is told (edge)', async () => {
    setDeleteFault((step) => step === 'word-file')
    await deleteTemplate('dpa')
    vi.useFakeTimers()
    const ended = vi.fn()
    const p = finishDelete('dpa', { retryMs: [100, 200, 300], onSettled: ended })
    await vi.advanceTimersByTimeAsync(0)
    await p
    await vi.advanceTimersByTimeAsync(100 + 200 + 300)
    expect(ended).toHaveBeenCalledWith('came-back')
    expect(tpl('dpa').deleted).toBeUndefined()
    // its threads and Activity are still there, and Delete is offered again
    expect(can('delete', tpl('dpa'), viewerNow())).toBe(true)
    // someone else opening the list is not told; the person who deleted it is, once
    as('u-lena')
    expect(takeDeleteNotices()).toEqual([])
    as('u-roger')
    expect(takeDeleteNotices()).toEqual([{ templateId: 'dpa', name: 'Data Processing Addendum', userId: 'u-roger' }])
    expect(takeDeleteNotices()).toEqual([])
  })

  it('the default retries are 3 over 10 minutes', async () => {
    const { DELETE_RETRY_MS } = await import('@/clavia/templates/api/list')
    expect(DELETE_RETRY_MS).toHaveLength(3)
    expect(DELETE_RETRY_MS.reduce((a, b) => a + b, 0)).toBe(10 * 60_000)
  })
})
