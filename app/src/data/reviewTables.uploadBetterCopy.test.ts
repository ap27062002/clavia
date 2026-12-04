// Upload a better copy (LB-1874, legal-review-row.upload-a-better-copy): the store's one write, each
// branch against the book row that decides it.
import { beforeEach, describe, expect, it } from 'vitest'
import {
  archiveReviewTable,
  fileKindOf,
  resetReviewTables,
  reviewTablesStore,
  setReviewTablesLatency,
  uploadBetterCopy,
} from './reviewTables'

/** The Unreadable sample row: Orbis — Services agreement.pdf, row 6 of Northwind. */
const unreadableRow = () => reviewTablesStore().rows.find((r) => r.unreadable)!

beforeEach(() => {
  resetReviewTables()
  setReviewTablesLatency(0)
})

describe('fileKindOf', () => {
  it('takes PDF, DOC and DOCX in either case and nothing else', () => {
    expect(fileKindOf('Amendment 2 clean.docx')).toBe('docx')
    expect(fileKindOf('Old lease.PDF')).toBe('pdf')
    expect(fileKindOf('typed.doc')).toBe('doc')
    expect(fileKindOf('page1.png')).toBeUndefined()
    expect(fileKindOf('Rates.xlsx')).toBeUndefined()
  })
})

describe('uploadBetterCopy', () => {
  it('replaces the row’s file, keeps its name, place and assignee, and reads every column again (…r.upload-better-copy-file-no-text)', async () => {
    const row = unreadableRow()
    const before = reviewTablesStore()
    const at = before.rows.indexOf(row)
    const assignee = row.assigneeId
    const columns = before.columns.filter((c) => c.tableId === row.tableId).length

    const done = await uploadBetterCopy(row.tableId, row.id, 'Amendment 2 clean.docx')

    expect(done?.outcome).toBe('done')
    expect(done?.stillUnreadable).toBe(false)
    // the row keeps its name (its document is not renamed), its place and its assignee
    expect(done?.name).toBe('Orbis — Services agreement.pdf')
    const after = reviewTablesStore()
    const kept = after.rows[after.rows.indexOf(after.rows.find((r) => r.id === row.id)!)]
    expect(after.rows.indexOf(kept)).toBe(at)
    expect(kept.assigneeId).toBe(assignee)
    expect(after.documents.find((d) => d.id === row.documentId)?.name).toBe('Orbis — Services agreement.pdf')
    // the file and its kind are the better copy's, the Unreadable mark has cleared, and every column of
    // the row holds an answer, Not yet verified
    expect(kept.file).toBe('Amendment 2 clean.docx')
    expect(kept.fileKind).toBe('docx')
    expect(kept.unreadable).toBeUndefined()
    const answers = after.answers.filter((a) => a.rowId === row.id)
    expect(answers.length).toBe(columns)
    expect(answers.every((a) => !a.verified && !a.flagged && a.value.length > 0)).toBe(true)
  })

  it('refuses a file that is not PDF, DOC or DOCX and leaves the row as it was (…r.another-type-is-refused)', async () => {
    const row = unreadableRow()
    const done = await uploadBetterCopy(row.tableId, row.id, 'page1.png')
    expect(done?.outcome).toBe('refused-kind')
    const after = reviewTablesStore().rows.find((r) => r.id === row.id)!
    expect(after.unreadable).toBe(true)
    expect(after.file).toBe('Orbis — Services agreement.pdf')
    expect(reviewTablesStore().answers.filter((a) => a.rowId === row.id)).toHaveLength(0)
  })

  it('keeps the row Unreadable when the better copy still gives no text (…r.a-copy-still-with-no-text-stays-unreadable)', async () => {
    const row = unreadableRow()
    const done = await uploadBetterCopy(row.tableId, row.id, 'Old lease scan.pdf')
    expect(done?.outcome).toBe('done')
    expect(done?.stillUnreadable).toBe(true)
    const after = reviewTablesStore().rows.find((r) => r.id === row.id)!
    expect(after.unreadable).toBe(true)
    expect(after.file).toBe('Old lease scan.pdf')
    expect(reviewTablesStore().answers.filter((a) => a.rowId === row.id)).toHaveLength(0)
  })

  it('refuses a person who may not add documents, and an archived table (…r.only-who-may-add-documents-uploads)', async () => {
    const row = unreadableRow()
    // priya has no role on Northwind: neither owner, Edit nor Legal Admin
    const denied = await uploadBetterCopy(row.tableId, row.id, 'Amendment 2 clean.docx', 'priya')
    expect(denied?.outcome).toBe('not-allowed')
    expect(reviewTablesStore().rows.find((r) => r.id === row.id)!.unreadable).toBe(true)
    expect(reviewTablesStore().rows.find((r) => r.id === row.id)!.file).toBe('Orbis — Services agreement.pdf')

    // an archived table takes no better copy either, even from its owner
    await archiveReviewTable(row.tableId)
    const archived = await uploadBetterCopy(row.tableId, row.id, 'Amendment 2 clean.docx')
    expect(archived?.outcome).toBe('not-allowed')
    expect(reviewTablesStore().rows.find((r) => r.id === row.id)!.unreadable).toBe(true)
  })

  it('keeps a Repository row’s better copy in the table only (…r.a-better-copy-of-a-repository-or-folder-document)', async () => {
    const row = unreadableRow()
    const tableDocuments = reviewTablesStore().documents.length
    const repositoryBefore = JSON.stringify(
      reviewTablesStore().documents.filter((d) => d.source === 'Repository').map((d) => d.name),
    )
    await uploadBetterCopy(row.tableId, row.id, 'Orbis typed.docx')
    // nothing new was written to the table's documents, and no Repository document changed
    expect(reviewTablesStore().documents.length).toBe(tableDocuments)
    expect(
      JSON.stringify(reviewTablesStore().documents.filter((d) => d.source === 'Repository').map((d) => d.name)),
    ).toBe(repositoryBefore)
  })
})
