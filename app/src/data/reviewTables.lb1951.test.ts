// A call that reaches a deleted review table changes nothing (LB-1951), against the book row that
// decides it: legal-review-table.delete.r.a-gone-table-refuses-what-an-open-page-sends — a second
// delete, a save from a page still open or a reading's next answer writes nothing.
import { beforeEach, describe, expect, it } from 'vitest'
import {
  addComment,
  advanceChatReading,
  deleteReviewTable,
  getReviewTableScreen,
  listAnswers,
  listDocuments,
  rerunAnswer,
  resetReviewTables,
  reviewTablesStore,
  setAnswer,
  setInstruction,
  setReviewTablesLatency,
  startChatReading,
} from './reviewTables'

beforeEach(() => {
  resetReviewTables()
  setReviewTablesLatency(0)
})

const store = () => JSON.stringify(reviewTablesStore())

describe('a call that reaches a deleted table changes nothing (LB-1951)', () => {
  it('a second delete of a table already gone writes nothing', async () => {
    expect(await deleteReviewTable('rt-northwind')).toBe(true)
    const after = store()
    expect(await deleteReviewTable('rt-northwind')).toBe(false)
    expect(store()).toBe(after)
  })

  it('a save from a page still open on a deleted table writes nothing, and its read says the table is gone', async () => {
    await deleteReviewTable('rt-northwind')
    const before = store()
    expect(await setAnswer('rt-northwind', 'row-1', 'col-1', 'Buyer')).toBe(null)
    expect(store()).toBe(before)
    // the open page's own read answers nothing, which is what draws "This review table was deleted."
    expect(await getReviewTableScreen('rt-northwind')).toBe(null)
  })

  it('a reading’s next answer on a deleted table writes nothing', async () => {
    const reading = (await startChatReading('rt-northwind'))!
    expect(reading.status).toBe('running')
    await deleteReviewTable('rt-northwind')
    const before = store()
    expect(await advanceChatReading(reading.id)).toBe(null)
    expect(store()).toBe(before)
  })

  it('a re-run that reaches a deleted table writes nothing, and leaves no reading behind', async () => {
    await deleteReviewTable('rt-northwind')
    const before = store()
    expect(await rerunAnswer('rt-northwind', 'ans-1')).toBe(null)
    expect(store()).toBe(before)
    expect(reviewTablesStore().readings.some((r) => r.tableId === 'rt-northwind')).toBe(false)
  })

  it('an instruction that reaches a deleted table writes nothing, and no history line', async () => {
    await deleteReviewTable('rt-northwind')
    const before = store()
    expect(await setInstruction('rt-northwind', 'Always quote the notice period.')).toBe(null)
    expect(store()).toBe(before)
  })

  it('a comment that reaches a deleted table writes nothing', async () => {
    await deleteReviewTable('rt-northwind')
    const before = store()
    expect(await addComment('rt-northwind', 'row-1', 'col-1', 'Check this')).toBe(null)
    expect(store()).toBe(before)
  })

  it('a delete takes the table’s own documents with it, so nothing of it is left to list', async () => {
    expect((await listDocuments('rt-northwind')).length).toBeGreaterThan(0)
    await deleteReviewTable('rt-northwind')
    expect(await listDocuments('rt-northwind')).toEqual([])
  })

  it('a delete takes the table’s readings with it, so a running one stops', async () => {
    await startChatReading('rt-northwind')
    expect(reviewTablesStore().readings.some((r) => r.tableId === 'rt-northwind')).toBe(true)
    await deleteReviewTable('rt-northwind')
    expect(reviewTablesStore().readings.some((r) => r.tableId === 'rt-northwind')).toBe(false)
  })

  it('leaves another table’s answers alone when a gone table is written to', async () => {
    await deleteReviewTable('rt-supplier')
    const other = (await listAnswers('rt-northwind')).length
    await setAnswer('rt-supplier', 'row-1', 'col-1', 'x')
    expect((await listAnswers('rt-northwind')).length).toBe(other)
  })
})
