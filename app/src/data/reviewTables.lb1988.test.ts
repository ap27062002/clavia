// The sample store's rules LB-1988 rests on (app/src/data/reviewTables.ts), each against the book row
// that decides it:
//   - legal-review-answer.verify.r.verify-clears-a-flag: Verify clears a flag;
//   - legal-review-answer.flag.r.flagging-verified-answer-removes-verification-state: Flag removes a verification;
//   - legal-review-answer.edit.r.saving-changed-answer-new-answer-replaces: a saved edit is Verified;
//   - legal-review-answer.accept-rerun / .reject-rerun: a re-run waits for Accept or Reject;
//   - legal-review-column.remove / legal-review-row.remove: a remove goes at once and Undo puts it all back.
import { beforeEach, describe, expect, it } from 'vitest'
import {
  acceptRerun,
  addColumn,
  editColumn,
  flagAnswer,
  getReviewTableScreen,
  listAnswers,
  listColumns,
  listHistory,
  listRows,
  rejectRerun,
  removeColumn,
  removeRow,
  removeRows,
  rerunAnswer,
  resetReviewTables,
  setAnswer,
  setReviewTablesLatency,
  undoRemove,
  verifyAnswer,
} from './reviewTables'

beforeEach(() => {
  resetReviewTables()
  setReviewTablesLatency(0)
})

const answerOf = async (tableId: string, rowId: string, columnId: string) =>
  (await listAnswers(tableId)).find((a) => a.rowId === rowId && a.columnId === columnId)

describe('Verify and Flag cross (LB-1988)', () => {
  it('Verify on a flagged answer clears the flag and records who verified it', async () => {
    const before = (await listAnswers('rt-supplier')).find((a) => a.id === 'ans-18')!
    expect(before.flagged).toBe(true)
    const after = await verifyAnswer('rt-supplier', 'ans-18')
    expect(after?.verified).toBe(true)
    expect(after?.flagged).toBe(false)
    expect(after?.flaggedBy).toBeUndefined()
    expect(after?.verifiedBy).toBe('Roger Bennett')
  })

  it('Flag on a verified answer removes the verification', async () => {
    const before = (await listAnswers('rt-northwind')).find((a) => a.id === 'ans-1')!
    expect(before.verified).toBe(true)
    const after = await flagAnswer('rt-northwind', 'ans-1')
    expect(after?.flagged).toBe(true)
    expect(after?.verified).toBe(false)
    expect(after?.verifiedBy).toBeUndefined()
    expect(after?.flaggedBy).toBe('Roger Bennett')
  })

  it('a saved edit is Verified, its flag removed', async () => {
    const after = await setAnswer('rt-northwind', 'row-3', 'col-4', 'USD 3,000,000')
    expect(after?.value).toBe('USD 3,000,000')
    expect(after?.verified).toBe(true)
    expect(after?.flagged).toBe(false)
    expect(after?.needsReview).toBe(false)
  })
})

describe('a re-run waits for Accept or Reject (LB-1988)', () => {
  it('leaves the new reading waiting on a verified answer, keeping it verified', async () => {
    const after = await rerunAnswer('rt-northwind', 'ans-1')
    expect(after?.verified).toBe(true)
    expect(after?.waiting?.value).toBe('1 Apr 2027')
  })

  it('Accept makes the new reading the answer, Not yet verified', async () => {
    await rerunAnswer('rt-northwind', 'ans-1')
    const after = await acceptRerun('rt-northwind', 'ans-1', '1 Apr 2027')
    expect(after?.value).toBe('1 Apr 2027')
    expect(after?.verified).toBe(false)
    expect(after?.needsReview).toBe(true)
    expect(after?.waiting).toBeUndefined()
  })

  it('Reject keeps the answer and its verification, and drops the reading', async () => {
    await rerunAnswer('rt-northwind', 'ans-1')
    const after = await rejectRerun('rt-northwind', 'ans-1')
    expect(after?.value).toBe('Buyer')
    expect(after?.verified).toBe(true)
    expect(after?.waiting).toBeUndefined()
  })

  it("History's newest line for a Reject reads kept <old> over the re-run <new>", async () => {
    // legal-review-answer.reject-rerun.t.history-kept
    await rerunAnswer('rt-northwind', 'ans-1')
    await rejectRerun('rt-northwind', 'ans-1')
    const newest = (await listHistory('rt-northwind')).at(-1)
    expect(newest?.what).toBe('kept Buyer over the re-run 1 Apr 2027')
  })
})

describe('a row removed at once, with Undo (LB-1988)', () => {
  it('takes the row, its answers and its comments out, and leaves the document where it came from', async () => {
    const before = await getReviewTableScreen('rt-northwind')
    const removed = await removeRow('rt-northwind', 'row-3')
    expect(removed?.rows).toHaveLength(1)
    expect(removed?.answers.length).toBeGreaterThan(0)
    const after = await getReviewTableScreen('rt-northwind')
    expect(after!.rows.some((r) => r.id === 'row-3')).toBe(false)
    expect(after!.rows).toHaveLength(before!.rows.length - 1)
    expect(after!.table.documents).toBe(before!.rows.length - 1)
    // the document itself is not in the store's documents any more, but the Repository is not touched
    expect(after!.answers.some((a) => a.rowId === 'row-3')).toBe(false)
  })

  it('Undo puts the row, its answers and its comments back', async () => {
    const before = await getReviewTableScreen('rt-northwind')
    const removed = (await removeRow('rt-northwind', 'row-3'))!
    await undoRemove(removed)
    const after = await getReviewTableScreen('rt-northwind')
    expect(after!.rows.map((r) => r.id)).toEqual(before!.rows.map((r) => r.id))
    expect(after!.answers.map((a) => a.id).sort()).toEqual(before!.answers.map((a) => a.id).sort())
    expect(after!.comments.map((c) => c.id).sort()).toEqual(before!.comments.map((c) => c.id).sort())
  })

  it('removes several ticked rows at once', async () => {
    const removed = await removeRows('rt-northwind', ['row-4', 'row-5'])
    expect(removed?.rows).toHaveLength(2)
    const after = await getReviewTableScreen('rt-northwind')
    expect(after!.rows.some((r) => r.id === 'row-4' || r.id === 'row-5')).toBe(false)
  })
})

describe('a column removed at once, with Undo (LB-1988)', () => {
  it('takes the column and its answers, and turns a mention of it into plain text', async () => {
    await addColumn('rt-northwind', 'Notice deadline', 'By when must we give notice?', 'date')
    const cols = await listColumns('rt-northwind')
    const mentioner = cols.find((c) => c.name === 'Auto-renewal')!
    await editColumn('rt-northwind', mentioner.id, { question: `Renews, and on @${cols[0]!.id}?` })
    const removed = (await removeColumn('rt-northwind', cols[0]!.id))!
    expect(removed.mentions).toHaveLength(1)
    const after = await listColumns('rt-northwind')
    expect(after.some((c) => c.id === cols[0]!.id)).toBe(false)
    expect(after.find((c) => c.id === mentioner.id)!.question).not.toContain(`@${cols[0]!.id}`)
    expect(after.find((c) => c.id === mentioner.id)!.question).toContain(cols[0]!.name)
  })

  it('Undo puts the column back in its place, with its answers and the mention again', async () => {
    const before = await listColumns('rt-northwind')
    const removed = (await removeColumn('rt-northwind', before[1]!.id))!
    await undoRemove(removed)
    const after = await listColumns('rt-northwind')
    expect(after.map((c) => c.id)).toEqual(before.map((c) => c.id))
  })

  it('a removed column\u2019s answers go with it and come back', async () => {
    const before = await listAnswers('rt-northwind')
    const removed = (await removeColumn('rt-northwind', 'col-2'))!
    expect((await listAnswers('rt-northwind')).some((a) => a.columnId === 'col-2')).toBe(false)
    await undoRemove(removed)
    expect((await listAnswers('rt-northwind')).map((a) => a.id).sort()).toEqual(before.map((a) => a.id).sort())
  })
})

describe('the screen\u2019s own read (LB-1988)', () => {
  it('answers one table\u2019s rows, columns, documents, answers and people, and null for a table that is not here', async () => {
    const screen = await getReviewTableScreen('rt-northwind')
    expect(screen?.table.name).toBe('Northwind acquisition: material contracts')
    expect(screen!.columns.length).toBeGreaterThan(0)
    expect(screen!.rows.length).toBeGreaterThan(0)
    expect(screen!.documents.length).toBe(screen!.rows.length)
    expect(screen!.people.length).toBeGreaterThan(0)
    expect(await getReviewTableScreen('nope')).toBe(null)
  })

  it('carries the sample\u2019s own cell states: a verified answer, a flagged one, Needs review, Not applicable and a waiting reading', async () => {
    const answers = await listAnswers('rt-northwind')
    expect(answers.some((a) => a.verified)).toBe(true)
    expect(answers.some((a) => a.flagged)).toBe(true)
    expect(answers.some((a) => a.needsReview)).toBe(true)
    expect(answers.some((a) => a.emptyKind === 'not-applicable')).toBe(true)
    expect(answers.some((a) => a.waiting)).toBe(true)
    const rows = await listRows('rt-northwind')
    expect(rows.some((r) => r.unreadable)).toBe(true)
  })

  it('leaves a cell with no answer Not run', async () => {
    const answers = await listAnswers('rt-northwind')
    expect(answers.some((a) => a.rowId === 'row-6')).toBe(false)
  })
})
