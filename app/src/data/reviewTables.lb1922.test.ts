// The store's rules LB-1922 rests on (app/src/data/reviewTables.ts), each against the book row that
// decides it:
//   - legal-review-answer.unverify.r.clicking-verified-sets-not-yet-verified: the state goes back to
//     Not yet verified, who verified it and when are emptied, and its value, reasoning and citation stay;
//   - legal-review-answer.unverify.r.verification-removed-undo-history-removed-verification: History gets
//     the line "removed the verification";
//   - legal-review-answer.unverify.r.undo-verifies-it-again: Undo verifies it again, by the person and on
//     the date it had before;
//   - legal-review-answer.unverify.r.the-needs-review-mark-after-an-unverify: the mark does not come back;
//   - legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer (the .k.who-may and
//     .k.server-check cases of this page): a View person's call is refused and changes nothing.
import { beforeEach, describe, expect, it } from 'vitest'
import {
  acceptRerun,
  flagAnswer,
  listAnswers,
  rerunAnswer,
  resetReviewTables,
  setAnswer,
  setReviewTablesLatency,
  verifyAnswer,
  verifyColumn,
  reviewTablesStore,
} from './reviewTables'
import { needsReview } from '@/clavia/reviewTables/reviewTable'

beforeEach(() => {
  resetReviewTables()
  setReviewTablesLatency(0)
})

const answerOf = async (tableId: string, answerId: string) =>
  (await listAnswers(tableId)).find((a) => a.id === answerId)

describe('taking the verification off an answer (LB-1922)', () => {
  it('sets Not yet verified, empties who verified it and when, and keeps the value and its reasoning', async () => {
    const before = (await answerOf('rt-northwind', 'ans-1'))!
    expect(before.verified).toBe(true)
    const after = await verifyAnswer('rt-northwind', 'ans-1', false)
    expect(after?.verified).toBe(false)
    expect(after?.verifiedBy).toBeUndefined()
    expect(after?.verifiedOn).toBeUndefined()
    expect(after?.value).toBe(before.value)
    expect(after?.reasoning).toBe(before.reasoning)
    expect(after?.citation).toBe(before.citation)
  })

  it('writes one History line "removed the verification" on the table', async () => {
    const said = reviewTablesStore().history.length
    await verifyAnswer('rt-northwind', 'ans-1', false)
    const rows = reviewTablesStore().history
    expect(rows.length).toBe(said + 1)
    expect(rows[rows.length - 1]!.what).toBe('removed the verification')
    expect(rows[rows.length - 1]!.actorId).toBe(reviewTablesStore().meId)
  })

  it('Undo verifies it again, by the person and on the date it had before', async () => {
    const on = '2026-10-26T09:00:00.000Z'
    await verifyAnswer('rt-northwind', 'ans-1', false)
    const after = await verifyAnswer('rt-northwind', 'ans-1', true, { by: 'Grace Coleman', on })
    expect(after?.verified).toBe(true)
    expect(after?.verifiedBy).toBe('Grace Coleman')
    expect(after?.verifiedOn).toBe(on)
  })

  it('does not bring a Needs review mark back', async () => {
    const before = (await answerOf('rt-northwind', 'ans-2'))!
    expect(before.needsReview).toBe(true)
    await verifyAnswer('rt-northwind', 'ans-2', true)
    const after = await verifyAnswer('rt-northwind', 'ans-2', false)
    expect(after?.needsReview).toBe(false)
    expect(needsReview(after)).toBe(false)
  })

  it('leaves the flag as it is, so a flagged answer keeps its flag', async () => {
    const before = (await answerOf('rt-supplier', 'ans-18'))!
    expect(before.flagged).toBe(true)
    const after = await verifyAnswer('rt-supplier', 'ans-18', false)
    expect(after?.flagged).toBe(true)
    expect(after?.flaggedBy).toBe(before.flaggedBy)
  })

  it('refuses a View person, leaving the answer and its review state as they were (k.server-check)', async () => {
    const store = reviewTablesStore()
    const before = store.answers.find((a) => a.id === 'ans-1')!
    // Grace given View on rt-northwind and made the signed-in person, as a script could
    store.meId = 'grace'
    store.people = store.people.map((p) => (p.id === 'grace' ? { ...p, legalAdmin: false } : p))
    store.roles.push({ tableId: 'rt-northwind', personId: 'grace', role: 'view' })
    const historyBefore = store.history.length

    const refused = await verifyAnswer('rt-northwind', 'ans-1', false)

    expect(refused).toBeNull()
    const after = reviewTablesStore().answers.find((a) => a.id === 'ans-1')!
    expect(after.verified).toBe(before.verified)
    expect(after.verifiedBy).toBe(before.verifiedBy)
    expect(after.verifiedOn).toBe(before.verifiedOn)
    expect(reviewTablesStore().history.length).toBe(historyBefore)
  })

  it('refuses a Review person on a row not assigned to them, and every other act on it too (k.server-check)', async () => {
    const store = reviewTablesStore()
    const before = store.answers.find((a) => a.id === 'ans-1')!
    // Matt given Review on rt-northwind, whose row 1 is Roger's (legal-review-row.f.assignee)
    store.meId = 'matt'
    store.roles.push({ tableId: 'rt-northwind', personId: 'matt', role: 'review' })
    const historyBefore = store.history.length

    expect(await verifyAnswer('rt-northwind', 'ans-1', false)).toBeNull()
    expect(await verifyAnswer('rt-northwind', 'ans-1', true)).toBeNull()
    expect(await flagAnswer('rt-northwind', 'ans-1', true)).toBeNull()
    expect(await setAnswer('rt-northwind', 'row-1', 'col-1', 'Seller')).toBeNull()
    expect(await rerunAnswer('rt-northwind', 'ans-1')).toBeNull()
    expect(await acceptRerun('rt-northwind', 'ans-1', 'Seller')).toBeNull()

    const after = reviewTablesStore().answers.find((a) => a.id === 'ans-1')!
    expect(after.verified).toBe(before.verified)
    expect(after.verifiedBy).toBe(before.verifiedBy)
    expect(after.value).toBe(before.value)
    expect(after.flagged).toBe(before.flagged)
    expect(reviewTablesStore().history.length).toBe(historyBefore)
  })
})

describe("an Undo writes the line of what it put back (LB-1922)", () => {
  it("adds History's own words, verified it, when it verifies an answer again", async () => {
    const before = reviewTablesStore().answers.find((a) => a.id === 'ans-1')!
    await verifyAnswer('rt-northwind', 'ans-1', false)
    await verifyAnswer('rt-northwind', 'ans-1', true, { by: before.verifiedBy, on: before.verifiedOn })
    const rows = reviewTablesStore().history
    // kind.legal-review-answer-event.verified is "verified it", not the store's own wording
    expect(rows[rows.length - 1]!.what).toBe('verified it')
  })
})

describe('a verification is dated wherever it is written (LB-1922)', () => {
  it('Verify writes when it was verified, with who verified it', async () => {
    const after = await verifyAnswer('rt-northwind', 'ans-9', true)
    expect(after?.verifiedBy).toBe('Roger Bennett')
    expect(typeof after?.verifiedOn).toBe('string')
  })

  it('a saved edit writes when it was verified', async () => {
    const after = await setAnswer('rt-northwind', 'row-3', 'col-5', 'No')
    expect(after?.verified).toBe(true)
    expect(typeof after?.verifiedOn).toBe('string')
  })

  it('Verify all in this column writes when each answer it took was verified', async () => {
    const wasLeft = (await listAnswers('rt-northwind')).filter((a) => a.columnId === 'col-3' && !a.verified)
    expect(wasLeft.length).toBeGreaterThan(0)
    const n = await verifyColumn('rt-northwind', 'col-3')
    expect(n.verified).toBe(wasLeft.length)
    const after = await listAnswers('rt-northwind')
    for (const a of wasLeft) {
      const now = after.find((x) => x.id === a.id)!
      expect(now.verified).toBe(true)
      expect(now.verifiedBy).toBe('Roger Bennett')
      expect(typeof now.verifiedOn).toBe('string')
    }
  })
})
