import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import type { ClauseRecord } from '@/word/engine/types'
import { isLostAnswer, runPlaybook, STREAM_WAIT_MS } from '../run'
import {
  MAX_SESSIONS,
  addSessionIssues,
  beginSessionRun,
  claimSession,
  getSession,
  resetSessions,
  sessionKeys,
  setSessionDismissed,
  settleSessionRecords,
} from '../store'

const watch = { playbookId: 'pb_1', artifactId: 'art_1', expectedCount: 2 }
const term = { provision: 'Term', classification: 'redline', positions: [{ updatedClauseText: 'Two years.' }] }
const record = (code: string): ClauseRecord => ({ status: code, level: 'success', code, reason: '', diag: '' })

beforeEach(() => {
  resetSessions()
})

describe('the session store', () => {
  it(`keeps ${String(MAX_SESSIONS)} sessions and drops the one touched longest ago`, () => {
    ;['a', 'b', 'c', 'd'].forEach(claimSession)
    beginSessionRun('a', watch)
    claimSession('e')

    expect(sessionKeys()).toEqual(['c', 'd', 'a', 'e'])
    expect(getSession('b').runCount).toBe(0)
  })

  it('starts a run with the playbook emptied, and its records and dismissals gone', () => {
    addSessionIssues('k', 'pb_1', [term])
    settleSessionRecords('k', 'pb_1', {}, { 'clause-term': record('done') })
    setSessionDismissed('k', 'pb_1', new Set(['clause-term']))
    beginSessionRun('k', watch)

    const session = getSession('k')
    expect(session.reviews.pb_1).toEqual([])
    expect(session.recordsByPlaybook.pb_1).toEqual({})
    expect(session.dismissedByPlaybook.pb_1?.size).toBe(0)
    expect(session.watched).toEqual(watch)
  })

  it('folds one Word action into the records without losing another clause written meanwhile', () => {
    settleSessionRecords('k', 'pb_1', {}, { a: record('done') })
    // b started from the empty records, before a landed
    settleSessionRecords('k', 'pb_1', {}, { b: record('done') })

    expect(Object.keys(getSession('k').recordsByPlaybook.pb_1 ?? {})).toEqual(['a', 'b'])
  })

  it('writes nothing when the dismissed set did not change', () => {
    setSessionDismissed('k', 'pb_1', new Set(['x']))
    const before = getSession('k')
    setSessionDismissed('k', 'pb_1', new Set(['x']))
    expect(getSession('k')).toBe(before)
  })
})

describe('a run', () => {
  it('fills the review from the reply and ends', async () => {
    await runPlaybook('k', watch, () => Promise.resolve([term]), () => 'failed')

    const session = getSession('k')
    expect(session.reviews.pb_1?.map((clause) => clause.title)).toEqual(['Term'])
    expect(session.watched).toBeUndefined()
    expect(session.failedPlaybookId).toBeUndefined()
  })

  it('keeps the reason a run failed, in words, until the next run', async () => {
    await runPlaybook('k', watch, () => Promise.reject(new Error('Playbook analysis is not set up on this workspace yet.')), (error) => (error as Error).message)

    expect(getSession('k')).toMatchObject({
      failedPlaybookId: 'pb_1',
      failedMessage: 'Playbook analysis is not set up on this workspace yet.',
    })
    expect(getSession('k').watched).toBeUndefined()

    beginSessionRun('k', watch)
    expect(getSession('k').failedPlaybookId).toBeUndefined()
  })

  it('says so when the reply holds no clause at all', async () => {
    await runPlaybook('k', watch, () => Promise.resolve([]), () => 'failed')
    expect(getSession('k').failedMessage).toMatch(/no clauses/)
  })

  it('lets a newer run win over an older one that answers late', async () => {
    let answerOld: (value: typeof term[]) => void = () => {}
    const old = runPlaybook('k', watch, () => new Promise((resolve) => { answerOld = resolve }), () => 'failed')
    await runPlaybook('k', watch, () => Promise.resolve([{ ...term, provision: 'Venue' }]), () => 'failed')
    answerOld([term])
    await old

    expect(getSession('k').reviews.pb_1?.map((clause) => clause.title)).toEqual(['Venue'])
  })
})

describe('a run whose answer is lost', () => {
  const venue = { ...term, provision: 'Venue' }
  const cut = () => Promise.reject(new TypeError('Failed to fetch'))

  afterEach(() => {
    vi.useRealTimers()
  })

  it('tells a cut connection from a run that failed', () => {
    expect(isLostAnswer(new TypeError('Failed to fetch'))).toBe(true)
    expect(isLostAnswer({ status: 504 })).toBe(true)
    expect(isLostAnswer({ status: 500, payload: { message: 'Workflow execution failed' } })).toBe(false)
    expect(isLostAnswer({ status: 400 })).toBe(false)
    expect(isLostAnswer(new Error('Playbook analysis is not set up on this workspace yet.'))).toBe(false)
  })

  it('keeps waiting for streamed clauses, and ends once every clause is in', async () => {
    await runPlaybook('k', watch, cut, () => 'failed')
    expect(getSession('k').watched).toEqual(watch)
    expect(getSession('k').failedPlaybookId).toBeUndefined()

    addSessionIssues('k', 'pb_1', [term])
    expect(getSession('k').watched).toEqual(watch)
    addSessionIssues('k', 'pb_1', [venue])

    expect(getSession('k').reviews.pb_1?.map((clause) => clause.title)).toEqual(['Term', 'Venue'])
    expect(getSession('k').watched).toBeUndefined()
  })

  it('gives up after the wait when nothing streamed in', async () => {
    vi.useFakeTimers()
    await runPlaybook('k', watch, cut, () => 'The playbook analysis did not finish.')
    vi.advanceTimersByTime(STREAM_WAIT_MS)

    expect(getSession('k')).toMatchObject({ failedPlaybookId: 'pb_1', failedMessage: 'The playbook analysis did not finish.' })
    expect(getSession('k').watched).toBeUndefined()
  })

  it('keeps what streamed in when the wait ends early', async () => {
    vi.useFakeTimers()
    await runPlaybook('k', watch, cut, () => 'failed')
    addSessionIssues('k', 'pb_1', [term])
    vi.advanceTimersByTime(STREAM_WAIT_MS)

    expect(getSession('k').reviews.pb_1?.map((clause) => clause.title)).toEqual(['Term'])
    expect(getSession('k').failedPlaybookId).toBeUndefined()
    expect(getSession('k').watched).toBeUndefined()
  })
})
