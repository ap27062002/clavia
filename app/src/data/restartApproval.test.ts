import { describe, expect, it } from 'vitest'
import {
  KEEP_MS,
  keptRestarts,
  namesLine,
  restartCalls,
  restartHalfDone,
  restartKey,
  restartPlan,
  restartQuestion,
  shouldAskRestart,
  sortKept,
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

describe('questions kept for the next visit (the tab was closed after editing)', () => {
  const now = 10 * KEEP_MS
  it('are kept per person, document and version, with when the words were saved', () => {
    const k = restartKey('106758', { docId: 'e_6ab.x', version: 3 })
    expect(k).toBe('clavia.restartApproval.106758.e_6ab.x.3')
    expect(
      keptRestarts(
        [
          [k, '2000'],
          [restartKey('999', { docId: 'd', version: 1 }), '1'],
          ['clavia.liveDoc.trackChanges', 'on'],
          ['clavia.restartApproval.106758.bad', '1'],
        ],
        '106758',
      ),
    ).toEqual([{ docId: 'e_6ab.x', version: 3, editedAt: 2000 }])
  })
  it('waits while the versions are not read yet, and decides nothing', () => {
    const e = { docId: 'd1', version: 3, editedAt: now - 1000 }
    expect(sortKept([e], now, () => 'unknown', true)).toEqual({ forget: [], wait: true })
  })
  it('asks the first that still waits, and leaves another request’s alone', () => {
    const mine = { docId: 'd1', version: 3, editedAt: now - 1000 }
    const elsewhere = { docId: 'd9', version: 1, editedAt: now - 1000 }
    expect(sortKept([elsewhere, mine], now, (e) => (e.docId === 'd9' ? 'other' : { ...pending, asked: now - 5000 }), true)).toEqual({
      ask: { e: mine, pending: { ...pending, asked: now - 5000 } },
      forget: [],
      wait: false,
    })
  })
  it('forgets ones with nothing waiting, covered by a later ask, or older than 30 days', () => {
    const none = { docId: 'd1', version: 1, editedAt: now - 1000 }
    const covered = { docId: 'd1', version: 2, editedAt: now - 1000 }
    const old = { docId: 'd9', version: 1, editedAt: now - KEEP_MS - 1 }
    const out = sortKept([none, covered, old], now, (e) => (e.version === 1 ? null : { ...pending, asked: now }), true)
    expect(out).toEqual({ forget: [none, covered, old], wait: false })
  })
})
