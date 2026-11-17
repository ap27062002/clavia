import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import type { ClauseRecord } from '@/word/engine/types'
import type { ReviewClause } from '../../logic/reviewClauses'
import { NOTHING_JUDGED, NO_CLAUSES_FOUND, POLL_INTERVAL_MS, RUN_TIMED_OUT, RUN_TIMEOUT_MS, isLostAnswer, runPlaybook } from '../run'
import {
  MAX_SESSIONS,
  beginSessionRun,
  finishSessionRun,
  claimSession,
  getSession,
  resetSessions,
  sessionKeys,
  setSessionDismissed,
  settleSessionRecords,
} from '../store'

const watch = { playbookId: 'pb_1', startedAt: 0 }
const clause = (title: string): ReviewClause => ({
  id: `clause-${title.toLowerCase()}`,
  title,
  position: 'unacceptable',
  options: [{ id: 'option-0', position: 'preferred', wording: 'Two years.' }],
  optionId: 'option-0',
  hideSuggestion: false,
})
const term = clause('Term')
const titles = () => getSession('k').reviews.pb_1?.map((held) => held.title)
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
    finishSessionRun('k', 'pb_1', [term])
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
  const steps = (analyse: () => Promise<ReviewClause[]>) => ({ analyse, findWritten: () => Promise.resolve(undefined) })

  it('fills the review from the record the reply named, and ends', async () => {
    await runPlaybook('k', watch, steps(() => Promise.resolve([term])), () => 'failed')

    const session = getSession('k')
    expect(titles()).toEqual(['Term'])
    expect(session.watched).toBeUndefined()
    expect(session.failedPlaybookId).toBeUndefined()
  })

  it('fails at once, with its reason in words, on a refusal or a real error, and keeps it until the next run', async () => {
    const findWritten = vi.fn()
    await runPlaybook(
      'k',
      watch,
      { analyse: () => Promise.reject(new Error('Playbook analysis is not set up on this workspace yet.')), findWritten },
      (error) => (error as Error).message,
    )

    expect(getSession('k')).toMatchObject({
      failedPlaybookId: 'pb_1',
      failedMessage: 'Playbook analysis is not set up on this workspace yet.',
    })
    expect(getSession('k').watched).toBeUndefined()
    expect(findWritten).not.toHaveBeenCalled()

    beginSessionRun('k', watch)
    expect(getSession('k').failedPlaybookId).toBeUndefined()
  })

  it('says so when the record holds no clause at all', async () => {
    await runPlaybook('k', watch, steps(() => Promise.resolve([])), () => 'failed')
    expect(getSession('k').failedMessage).toBe(NO_CLAUSES_FOUND)
  })

  // what the automation writes when it cannot read the model's answer
  it('fails when the record judged no clause at all', async () => {
    await runPlaybook('k', watch, steps(() => Promise.resolve([{ ...term, position: 'unscored' }])), () => 'failed')
    expect(getSession('k').failedMessage).toBe(NOTHING_JUDGED)
    expect(getSession('k').reviews.pb_1).toEqual([])
  })

  it('lets a newer run win over an older one that answers late', async () => {
    let answerOld: (value: ReviewClause[]) => void = () => {}
    const old = runPlaybook('k', watch, steps(() => new Promise((resolve) => { answerOld = resolve })), () => 'failed')
    await runPlaybook('k', watch, steps(() => Promise.resolve([clause('Venue')])), () => 'failed')
    answerOld([term])
    await old

    expect(titles()).toEqual(['Venue'])
  })
})

describe('a run whose answer is lost', () => {
  const cut = () => Promise.reject(new TypeError('Failed to fetch'))

  beforeEach(() => {
    vi.useFakeTimers()
    vi.setSystemTime(0)
  })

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

  // LB-897: QA's gateway answers a long run with a 504 and its own HTML page
  it('takes a gateway answer as lost whatever its body, never as the run failing', () => {
    const page = '<html><head><title>504 Gateway Time-out</title></head><body><center><h1>504 Gateway Time-out</h1></center></body></html>'
    expect(isLostAnswer({ status: 504, payload: page })).toBe(true)
    expect(isLostAnswer({ status: 502, payload: { message: 'Bad gateway' } })).toBe(true)
    expect(isLostAnswer({ status: 503, payload: page })).toBe(true)
    expect(isLostAnswer(new Error(page))).toBe(true)
    expect(isLostAnswer({ payload: page })).toBe(true)
    // a page that is not a gateway's, or a refusal in words, is still a failure
    expect(isLostAnswer({ status: 500, payload: '<html><body>Internal error</body></html>' })).toBe(false)
  })

  // yoda-dev, 17 Nov: the platform stopped waiting at about 4 minutes while the run went on
  it('takes the platform giving up on the call as lost, never as the run failing', () => {
    const words = 'rpc call to service WorkflowService and method executeWorkflowNode timedout'
    expect(isLostAnswer({ status: 500, payload: { message: words } })).toBe(true)
    expect(isLostAnswer({ status: 500, payload: { errorMessage: words } })).toBe(true)
    expect(isLostAnswer({ payload: { rootCauseMessage: words } })).toBe(true)
    expect(isLostAnswer({ status: 500, payload: words })).toBe(true)
    expect(isLostAnswer(new Error(words))).toBe(true)
    expect(isLostAnswer({ status: 504, payload: { message: 'DEADLINE_EXCEEDED' } })).toBe(true)
    // a run that failed for another reason, even one that names a time, is still a failure
    expect(isLostAnswer({ status: 500, payload: { message: 'Workflow execution failed' } })).toBe(false)
    expect(isLostAnswer({ status: 400, payload: { message: 'The clause timed out of review scope' } })).toBe(false)
  })

  it('keeps the clauses shown and looks for the review after the platform gives up on the call', async () => {
    const words = 'rpc call to service WorkflowService and method executeWorkflowNode timedout'
    const timeout = () => Promise.reject(Object.assign(new Error(words), { status: 500, payload: { message: words } }))
    const findWritten = vi.fn<() => Promise<ReviewClause[] | undefined>>().mockResolvedValue([term])
    const failed = vi.fn(() => 'failed')
    const run = runPlaybook('k', watch, { analyse: timeout, findWritten }, failed)
    await vi.advanceTimersByTimeAsync(POLL_INTERVAL_MS)
    await run
    expect(failed).not.toHaveBeenCalled()
    expect(titles()).toEqual(['Term'])
  })

  it('keeps the clauses shown and looks for the review after a gateway 504 with its HTML page', async () => {
    const page = '<html><head><title>504 Gateway Time-out</title></head></html>'
    const gateway = () => Promise.reject(Object.assign(new Error(page), { status: 504, payload: page }))
    const findWritten = vi.fn<() => Promise<ReviewClause[] | undefined>>().mockResolvedValue([term])
    const failed = vi.fn(() => 'failed')
    const run = runPlaybook('k', watch, { analyse: gateway, findWritten }, failed)
    await vi.advanceTimersByTimeAsync(POLL_INTERVAL_MS)
    await run
    expect(failed).not.toHaveBeenCalled()
    expect(titles()).toEqual(['Term'])
  })

  it('stays open and looks for the row every few seconds, then fills the review from it', async () => {
    const findWritten = vi.fn<() => Promise<ReviewClause[] | undefined>>().mockResolvedValue(undefined)
    const run = runPlaybook('k', watch, { analyse: cut, findWritten }, () => 'failed')
    await vi.advanceTimersByTimeAsync(0)
    expect(getSession('k').watched).toEqual(watch)
    expect(findWritten).not.toHaveBeenCalled()

    await vi.advanceTimersByTimeAsync(POLL_INTERVAL_MS)
    expect(findWritten).toHaveBeenCalledTimes(1)
    expect(getSession('k').watched).toEqual(watch)

    findWritten.mockResolvedValue([term, clause('Venue')])
    await vi.advanceTimersByTimeAsync(POLL_INTERVAL_MS)
    await run

    expect(findWritten).toHaveBeenCalledTimes(2)
    expect(titles()).toEqual(['Term', 'Venue'])
    expect(getSession('k').watched).toBeUndefined()
    expect(getSession('k').failedPlaybookId).toBeUndefined()
  })

  it('keeps looking when one look fails', async () => {
    const findWritten = vi
      .fn<() => Promise<ReviewClause[] | undefined>>()
      .mockRejectedValueOnce(new TypeError('Failed to fetch'))
      .mockResolvedValue([term])
    const run = runPlaybook('k', watch, { analyse: cut, findWritten }, () => 'failed')
    await vi.advanceTimersByTimeAsync(POLL_INTERVAL_MS * 2)
    await run

    expect(titles()).toEqual(['Term'])
  })

  it('gives up with the failure placeholder once the run is past its time', async () => {
    const findWritten = vi.fn<() => Promise<ReviewClause[] | undefined>>().mockResolvedValue(undefined)
    const run = runPlaybook('k', watch, { analyse: cut, findWritten }, () => 'failed')
    await vi.advanceTimersByTimeAsync(RUN_TIMEOUT_MS)
    await run

    expect(getSession('k')).toMatchObject({ failedPlaybookId: 'pb_1', failedMessage: RUN_TIMED_OUT })
    expect(getSession('k').watched).toBeUndefined()
    expect(findWritten).toHaveBeenCalledTimes(RUN_TIMEOUT_MS / POLL_INTERVAL_MS)
  })

  it('stops looking once a newer run starts', async () => {
    const findWritten = vi.fn<() => Promise<ReviewClause[] | undefined>>().mockResolvedValue([clause('Stale')])
    const run = runPlaybook('k', watch, { analyse: cut, findWritten }, () => 'failed')
    await vi.advanceTimersByTimeAsync(0)
    beginSessionRun('k', { ...watch, startedAt: 1 })
    await vi.advanceTimersByTimeAsync(POLL_INTERVAL_MS)
    await run

    expect(findWritten).not.toHaveBeenCalled()
    expect(getSession('k').reviews.pb_1).toEqual([])
  })
})
