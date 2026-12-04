// The sample store's rules LB-1945 rests on (app/src/data/reviewTables.ts):
//   - legal-review-answer.verify.r.off-on-two-possible-answers: an answer that holds two possible
//     answers (legal-review-answer.f.two-answers) refuses a verify call and stays Not yet verified
//     with Needs review, both readings kept;
//   - legal-review-answer.verify.r.undo-puts-back-only-answer-never: Undo puts back only that answer
//     as it was just before — review state, flag and who set it, Needs review mark, empty who verified
//     it and when — and no other answer in the row changes.
import { beforeEach, describe, expect, it } from 'vitest'
import {
  holdsTwoAnswers,
  listAnswers,
  resetReviewTables,
  setReviewTablesLatency,
  flagAnswer,
  undoVerify,
  verifyAnswer,
  verifyColumn,
} from './reviewTables'

beforeEach(() => {
  resetReviewTables()
  setReviewTablesLatency(0)
})

const answerOf = async (tableId: string, answerId: string) =>
  (await listAnswers(tableId)).find((a) => a.id === answerId)

/** The sample's two-answers answer: rt-supplier row-7 Notice period (60 days / 90 days). */
const twoAnswersId = async () => {
  const a = (await listAnswers('rt-supplier')).find((x) => holdsTwoAnswers(x))!
  return a.id
}

describe('Verify is off on two possible answers (LB-1945)', () => {
  it('the sample holds an answer with two readings, each with its clause and page', async () => {
    const a = (await listAnswers('rt-supplier')).find((x) => holdsTwoAnswers(x))!
    expect(a.twoAnswers?.map((r) => r.value)).toEqual(['60 days', '90 days'])
    expect(a.twoAnswers?.[0]?.clause).toBe('clause 9.1')
    expect(a.twoAnswers?.[1]?.page).toBe('page 18')
    expect(a.verified).toBe(false)
    expect(a.needsReview).toBe(true)
  })

  it('refuses a verify call for such an answer, leaving it Not yet verified with Needs review and both choices', async () => {
    const id = await twoAnswersId()
    const before = (await answerOf('rt-supplier', id))!
    const refused = await verifyAnswer('rt-supplier', id)
    expect(refused).toBeNull()
    const after = (await answerOf('rt-supplier', id))!
    expect(after).toEqual(before)
    expect(after.verified).toBe(false)
    expect(after.needsReview).toBe(true)
    expect(after.twoAnswers).toHaveLength(2)
    expect(after.verifiedBy).toBeUndefined()
  })

  it('Verify all in the column leaves a two-answers answer alone, and counts it for the message', async () => {
    const id = await twoAnswersId()
    // legal-review-answer.verify-all-in-a-column.t.two-possible-answers-pick-first: the message says
    // how many were left for a person to pick
    const done = await verifyColumn('rt-supplier', 'col-9')
    expect(done.verified).toBe(0)
    expect(done.twoAnswers).toBe(1)
    const after = (await answerOf('rt-supplier', id))!
    expect(after.verified).toBe(false)
    expect(after.twoAnswers).toHaveLength(2)
  })

  it('verifies an answer that holds no two readings as before', async () => {
    const done = await verifyAnswer('rt-northwind', 'ans-2')
    expect(done?.verified).toBe(true)
    expect(done?.verifiedBy).toBe('Roger Bennett')
    expect(done?.verifiedOn).toBeTruthy()
  })
})

describe('Undo puts back only that answer (LB-1945)', () => {
  it('puts back the review state, the flag and who set it, the Needs review mark and empties who verified it', async () => {
    // a flagged answer: rt-northwind row-3 Liability cap (flagged by Matt, Not yet verified)
    const before = (await answerOf('rt-northwind', 'ans-12'))!
    expect(before.flagged).toBe(true)
    expect(before.verified).toBe(false)

    const done = (await verifyAnswer('rt-northwind', 'ans-12'))!
    expect(done.kind).toBe('verify')
    const verified = (await answerOf('rt-northwind', 'ans-12'))!
    expect(verified.verified).toBe(true)
    expect(verified.flagged).toBe(false)
    expect(verified.flaggedBy).toBeUndefined()

    expect(await undoVerify(done)).toBe(true)
    const after = (await answerOf('rt-northwind', 'ans-12'))!
    expect(after).toEqual(before)
    expect(after.verified).toBe(false)
    expect(after.verifiedBy).toBeUndefined()
    expect(after.verifiedOn).toBeUndefined()
    expect(after.flagged).toBe(true)
    expect(after.flaggedBy).toBe('Matt Rivera')
  })

  it('leaves every other answer of the row as it was', async () => {
    const beforeRow = (await listAnswers('rt-northwind')).filter((a) => a.rowId === 'row-3')
    const done = (await verifyAnswer('rt-northwind', 'ans-12'))!
    await undoVerify(done)
    const afterRow = (await listAnswers('rt-northwind')).filter((a) => a.rowId === 'row-3')
    expect(afterRow).toEqual(beforeRow)
  })

  it('leaves a flag set during the message standing, since the later act wins', async () => {
    // Verify, then Flag on the same answer while the Verified message shows: the flag stands
    // (legal-review-answer.r.two-review-acts-at-once), so Undo must not put it back
    const done = (await verifyAnswer('rt-northwind', 'ans-2'))!
    const flagged = (await flagAnswer('rt-northwind', 'ans-2'))!
    expect(flagged.flagged).toBe(true)

    await undoVerify(done)
    const after = (await answerOf('rt-northwind', 'ans-2'))!
    expect(after.flagged).toBe(true)
    expect(after.flaggedBy).toBe('Roger Bennett')
  })

  it('a second Undo changes nothing, and an answer that is gone is a no-op', async () => {
    const done = (await verifyAnswer('rt-northwind', 'ans-2'))!
    await undoVerify(done)
    const afterFirst = (await answerOf('rt-northwind', 'ans-2'))!
    await undoVerify(done)
    expect(await answerOf('rt-northwind', 'ans-2')).toEqual(afterFirst)
    expect(await undoVerify({ ...done, id: 'ans-gone' })).toBe(false)
  })

  it('puts back a Needs review mark the verify ended', async () => {
    const before = (await answerOf('rt-northwind', 'ans-2'))!
    expect(before.needsReview).toBe(true)
    const done = (await verifyAnswer('rt-northwind', 'ans-2'))!
    expect((await answerOf('rt-northwind', 'ans-2'))!.needsReview).toBe(false)
    await undoVerify(done)
    expect((await answerOf('rt-northwind', 'ans-2'))!.needsReview).toBe(true)
  })
})
