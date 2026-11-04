import { describe, expect, it } from 'vitest'
import { pendingApproval } from '@/data/intakeRecords'
import { lostReason } from '@/clavia/intake/LiveDocEditor'

describe('lostReason: a save that can never land loses the words (pm:answers.md "lost")', () => {
  it('names the 4 MB limit', () => {
    expect(lostReason('Request body exceeds the 4 MB size limit')).toMatch(/over the 4 MB limit/)
    expect(lostReason('payload too large')).toMatch(/4 MB/)
  })
  it('names a deleted document', () => {
    expect(lostReason('This document was deleted.')).toMatch(/was deleted while you were editing/)
    expect(lostReason('The document service answered 404.')).toMatch(/deleted/)
  })
  it('never reads one paragraph refused as the document lost', () => {
    expect(lostReason('block_not_found')).toBeNull()
    expect(lostReason('invalid_payload')).toBeNull()
  })
  it('leaves any other failure to be tried again', () => {
    expect(lostReason('The document service did not answer.')).toBeNull()
    expect(lostReason('guard_mismatch')).toBeNull()
  })
})

describe('pendingApproval: the approval waiting on a version, as Legal Document | Approval keeps it (`ap`)', () => {
  it('reads who it asked, level by level', () => {
    expect(
      pendingApproval({ ap: { state: 'pending', days: 2, levels: [{ rule: 'all', who: [{ who: 'Asha' }, { who: 'Ravi' }] }, { rule: 'any', who: ['Any lawyer'] }] } }),
    ).toEqual({
      days: 2,
      levels: [
        { rule: 'all', who: ['Asha', 'Ravi'] },
        { rule: 'any', who: ['Any lawyer'] },
      ],
      waiting: ['Asha', 'Ravi'],
    })
  })
  it('reads who it is waiting on now: the first level not done, and the rules it was asked under (LB-460)', () => {
    expect(
      pendingApproval({
        ap: {
          state: 'pending',
          rules: ['value-over-1m', 3],
          levels: [
            { rule: 'all', who: [{ who: 'Asha', state: 'approved' }] },
            {
              rule: 'all',
              who: [
                { who: 'Roger', state: 'waiting' },
                { who: 'Priya', state: 'approved' },
              ],
            },
          ],
        },
      }),
    ).toEqual({
      levels: [
        { rule: 'all', who: ['Asha'] },
        { rule: 'all', who: ['Roger', 'Priya'] },
      ],
      waiting: ['Roger'],
      rules: ['value-over-1m', '3'],
    })
  })
  it('is nothing when no approval is waiting', () => {
    expect(pendingApproval({ ap: { state: 'approved', levels: [{ rule: 'all', who: ['Asha'] }] } })).toBeUndefined()
    expect(pendingApproval({})).toBeUndefined()
  })
})
