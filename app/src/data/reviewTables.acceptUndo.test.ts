// The sample store's rule LB-1829 rests on (app/src/data/reviewTables.ts):
//   - legal-review-answer.accept-rerun.r.undo-goes-back-to-the-old-answer: Undo after an Accept puts
//     back only that answer as it was before the Accept, verified or edited as it was, with the new
//     reading waiting under it again with Accept and Reject, and writes History's line for the undid
//     re-run (legal-review-answer.reread.t.history-undid-rerun).
import { beforeEach, describe, expect, it } from 'vitest'
import {
  acceptRerun,
  listAnswers,
  listHistory,
  rerunAnswer,
  resetReviewTables,
  setAnswer,
  setReviewTablesLatency,
  undoAccept,
} from './reviewTables'

beforeEach(() => {
  resetReviewTables()
  setReviewTablesLatency(0)
})

const answerOf = async (tableId: string, answerId: string) =>
  (await listAnswers(tableId)).find((a) => a.id === answerId)

describe('Undo after an Accept (LB-1829)', () => {
  it('puts back the verified answer as it was, with the reading waiting under it again', async () => {
    await rerunAnswer('rt-northwind', 'ans-1')
    const beforeAccept = (await answerOf('rt-northwind', 'ans-1'))!
    expect(beforeAccept.verified).toBe(true)
    expect(beforeAccept.verifiedBy).toBe('Roger Bennett')
    expect(beforeAccept.waiting?.value).toBe('1 Apr 2027')

    const accepted = (await acceptRerun('rt-northwind', 'ans-1', '1 Apr 2027'))!
    expect((await answerOf('rt-northwind', 'ans-1'))!.value).toBe('1 Apr 2027')

    expect(await undoAccept(accepted)).toBe(true)
    const after = (await answerOf('rt-northwind', 'ans-1'))!
    expect(after.value).toBe(beforeAccept.value)
    expect(after.verified).toBe(true)
    expect(after.verifiedBy).toBe('Roger Bennett')
    expect(after.needsReview).toBe(beforeAccept.needsReview)
    expect(after.waiting).toEqual(beforeAccept.waiting)
  })

  it('puts back an answer edited by hand, verified as it was', async () => {
    await setAnswer('rt-northwind', 'row-3', 'col-2', '1 Mar 2027')
    const edited = (await listAnswers('rt-northwind')).find((a) => a.rowId === 'row-3' && a.columnId === 'col-2')!
    const accepted = (await acceptRerun('rt-northwind', edited.id, '1 Apr 2027'))!
    await undoAccept(accepted)
    const after = (await answerOf('rt-northwind', edited.id))!
    expect(after.value).toBe('1 Mar 2027')
    expect(after.verified).toBe(true)
  })

  it('writes History\u2019s line for the undid re-run, naming the old answer', async () => {
    await rerunAnswer('rt-northwind', 'ans-1')
    const old = (await answerOf('rt-northwind', 'ans-1'))!.value
    const accepted = (await acceptRerun('rt-northwind', 'ans-1', '1 Apr 2027'))!
    await undoAccept(accepted)
    const newest = (await listHistory('rt-northwind')).at(-1)!
    expect(newest.what).toBe(`undid the re-run and went back to ${old}`)
  })

  it('changes nothing for an answer that is gone, and Undo twice is a no-op', async () => {
    await rerunAnswer('rt-northwind', 'ans-1')
    const accepted = (await acceptRerun('rt-northwind', 'ans-1', '1 Apr 2027'))!
    await undoAccept(accepted)
    const afterFirst = (await answerOf('rt-northwind', 'ans-1'))!
    await undoAccept(accepted)
    expect(await answerOf('rt-northwind', 'ans-1')).toEqual(afterFirst)
    expect(await undoAccept({ ...accepted, id: 'ans-gone' })).toBe(false)
  })

  it('an Accept over an unverified answer also goes back', async () => {
    const unverified = (await listAnswers('rt-northwind')).find((a) => !a.verified && !a.flagged)!
    const accepted = (await acceptRerun('rt-northwind', unverified.id, 'Yes'))!
    await undoAccept(accepted)
    const after = (await answerOf('rt-northwind', unverified.id))!
    expect(after.value).toBe(unverified.value)
    expect(after.verified).toBe(unverified.verified)
    expect(after.needsReview).toBe(unverified.needsReview)
  })
})
