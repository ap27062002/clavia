import { describe, expect, it } from 'vitest'
import {
  marksToAsk,
  namesLine,
  restartCalls,
  restartHalfDone,
  restartPlan,
  restartQuestion,
  shouldAskRestart,
} from '@/data/restartApproval'

const pending = {
  days: 3,
  levels: [
    { rule: 'all' as const, who: ['Roger', 'Priya'] },
    { rule: 'any' as const, who: ['Any lawyer'] },
  ],
  waiting: ['Roger'],
  rules: ['value-over-1m'],
  asked: 1000,
  by: 'Ana Ruiz',
}

describe('shouldAskRestart: leaving a version typed into that waits for approval (LB-460)', () => {
  const edited = { docId: 'd1', version: 3, editedAt: 2000 }
  it('asks the legal side who typed into this very version after it was asked', () => {
    expect(shouldAskRestart({ legal: true, edited, docId: 'd1', version: 3, pending })).toBe(true)
  })
  it('asks nothing when the approval was asked after the words were saved (another tab restarted it, say)', () => {
    expect(shouldAskRestart({ legal: true, edited, docId: 'd1', version: 3, pending: { ...pending, asked: 3000 } })).toBe(false)
  })
  it('asks when when it was asked cannot be read', () => {
    expect(shouldAskRestart({ legal: true, edited, docId: 'd1', version: 3, pending: { ...pending, asked: undefined } })).toBe(true)
  })
  it('asks nothing when nobody typed, or typed into another version or document', () => {
    expect(shouldAskRestart({ legal: true, edited: null, docId: 'd1', version: 3, pending })).toBe(false)
    expect(shouldAskRestart({ legal: true, edited: { ...edited, version: 2 }, docId: 'd1', version: 3, pending })).toBe(false)
    expect(shouldAskRestart({ legal: true, edited: { ...edited, docId: 'd2' }, docId: 'd1', version: 3, pending })).toBe(false)
  })
  it('asks nothing when no approval waits, or of someone who cannot edit', () => {
    expect(shouldAskRestart({ legal: true, edited, docId: 'd1', version: 3, pending: undefined })).toBe(false)
    expect(shouldAskRestart({ legal: true, edited, docId: 'd1', version: 3, pending: { levels: [] } })).toBe(false)
    expect(shouldAskRestart({ legal: false, edited, docId: 'd1', version: 3, pending })).toBe(false)
  })
})

describe('restartCalls: withdraw, then ask the same people again, in the original asker’s name', () => {
  it('makes exactly these two calls, in this order', () => {
    expect(restartCalls('doc-1', 3, pending)).toEqual([
      { documentId: 'doc-1', op: 'withdraw', version: 3 },
      {
        documentId: 'doc-1',
        op: 'ask',
        version: 3,
        plan: {
          levels: [
            { rule: 'all', who: ['Roger', 'Priya'] },
            { rule: 'any', who: ['Any lawyer'] },
          ],
          days: 3,
          rules: ['value-over-1m'],
        },
        by: 'Ana Ruiz',
      },
    ])
  })
  it('asks in nobody else’s name when who asked cannot be read', () => {
    expect(restartCalls('doc-1', 2, { levels: [{ rule: 'all', who: ['Roger'] }] })[1]).toEqual({
      documentId: 'doc-1',
      op: 'ask',
      version: 2,
      plan: { levels: [{ rule: 'all', who: ['Roger'] }] },
    })
  })
  it('copies the lists, never shares them', () => {
    const p = { levels: [{ rule: 'all' as const, who: ['Roger'] }] }
    restartPlan(p).levels[0].who.push('x')
    expect(p.levels[0].who).toEqual(['Roger'])
  })
  it('says the old ask is gone when only the withdraw went through', () => {
    expect(restartHalfDone('v3', 'Roger is not a person here.')).toBe(
      'The approval of v3 was withdrawn, but it could not be asked again: Roger is not a person here. Ask for approval again on v3.',
    )
  })
})

describe('the question’s words (legal-document.edit-in-place.t.restart-approval)', () => {
  it('names who it is waiting on now', () => {
    expect(restartQuestion('v3', pending)).toEqual({ line: 'v3 is waiting for approval from Roger. You edited it.', ask: 'Restart the approval?' })
  })
  it('names everyone asked when who is waiting cannot be read', () => {
    expect(
      restartQuestion('v4', {
        levels: [
          { rule: 'all', who: ['Roger', 'Priya'] },
          { rule: 'any', who: ['Ana'] },
        ],
      }).line,
    ).toBe('v4 is waiting for approval from Roger, Priya and Ana. You edited it.')
  })
  it('says names as a person says them', () => {
    expect(namesLine(['Roger'])).toBe('Roger')
    expect(namesLine(['Roger', 'Priya'])).toBe('Roger and Priya')
    expect(namesLine(['Roger', 'Roger', 'Priya', 'Ana'])).toBe('Roger, Priya and Ana')
    expect(namesLine([])).toBe('the approvers')
  })
})

// LB-561: the mark is stored on the version entry, per person (task:page-asks-at-the-next-open-after-a-closed-tab)
describe('marks kept on the version for the next open (the tab was closed after editing)', () => {
  const now = 9000
  const v1 = { docId: 'd1', version: 1, label: 'v1', pending: { ...pending, asked: 1000 }, askRestart: ['ana'] }
  it('asks the person who typed into v1 while its approval waited, and only them', () => {
    expect(marksToAsk([v1], 'ana', true, now)).toEqual({ e: { docId: 'd1', version: 1, editedAt: now }, pending: v1.pending, label: 'v1' })
    expect(marksToAsk([v1], 'priya', true, now)).toBeNull()
  })
  it('asks on an older version as on the newest, the first one now', () => {
    const v3 = { ...v1, version: 3, label: 'v3' }
    expect(marksToAsk([v3, v1], 'ana', true, now)?.label).toBe('v3')
  })
  it('passes over a mark on a version with nothing waiting any more', () => {
    expect(marksToAsk([{ ...v1, pending: undefined }], 'ana', true, now)).toBeNull()
  })
  it('asks nothing of someone who cannot edit, or when nobody is signed in', () => {
    expect(marksToAsk([v1], 'ana', false, now)).toBeNull()
    expect(marksToAsk([v1], undefined, true, now)).toBeNull()
  })
  it('asks once its question is answered, as shouldAskRestart reads it: a mark reads as words saved now', () => {
    const e = marksToAsk([v1], 'ana', true, now)!.e
    expect(shouldAskRestart({ legal: true, edited: e, docId: 'd1', version: 1, pending: v1.pending })).toBe(true)
  })
})
