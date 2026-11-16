import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import type { ReviewClause } from '../../logic/reviewClauses'
import { PROGRESS_INTERVAL_MS, RUN_TIMED_OUT, RUN_TIMEOUT_MS, runPlaybook } from '../run'
import { getSession, resetSessions, showSessionProgress } from '../store'

// The review writes its clauses batch by batch (LB-266). While a run is going, the pane shows
// each verdict as it lands, and the run's own answer replaces them when it comes.

const watch = { playbookId: 'pb_1', startedAt: 0 }
const clause = (title: string): ReviewClause => ({
  id: `clause-${title.toLowerCase()}`,
  title,
  position: 'unacceptable',
  options: [],
  hideSuggestion: false,
})
const titles = () => getSession('k').reviews.pb_1?.map((held) => held.title)
const failNever = () => 'failed'

beforeEach(() => {
  resetSessions()
  vi.useFakeTimers()
})

afterEach(() => {
  vi.useRealTimers()
})

describe('a running review', () => {
  it('shows the clauses written so far while it waits for its answer, then the whole answer', async () => {
    let answer!: (clauses: ReviewClause[]) => void
    const findProgress = vi
      .fn()
      .mockResolvedValueOnce(undefined)
      .mockResolvedValueOnce([clause('Term')])
      .mockResolvedValue([clause('Term'), clause('Remedies')])
    const run = runPlaybook(
      'k',
      watch,
      {
        analyse: () => new Promise((resolve) => (answer = resolve)),
        findWritten: async () => undefined,
        findProgress,
      },
      failNever,
    )

    await vi.advanceTimersByTimeAsync(PROGRESS_INTERVAL_MS)
    expect(titles()).toEqual([])
    await vi.advanceTimersByTimeAsync(PROGRESS_INTERVAL_MS)
    expect(titles()).toEqual(['Term'])
    expect(getSession('k').watched).toEqual(watch)
    await vi.advanceTimersByTimeAsync(PROGRESS_INTERVAL_MS)
    expect(titles()).toEqual(['Term', 'Remedies'])

    answer([clause('Term'), clause('Remedies'), clause('Exclusions')])
    await run
    expect(titles()).toEqual(['Term', 'Remedies', 'Exclusions'])
    expect(getSession('k').watched).toBeUndefined()

    // a look that finishes after the answer changes nothing
    const calls = findProgress.mock.calls.length
    await vi.advanceTimersByTimeAsync(PROGRESS_INTERVAL_MS * 3)
    expect(findProgress.mock.calls.length).toBe(calls)
    expect(titles()).toEqual(['Term', 'Remedies', 'Exclusions'])
  })

  it('takes back the clauses shown so far when the run fails, so the failure shows', async () => {
    let refuse!: (error: Error) => void
    const run = runPlaybook(
      'k',
      watch,
      {
        analyse: () => new Promise((_, reject) => (refuse = reject)),
        findWritten: async () => undefined,
        findProgress: async () => [clause('Term')],
      },
      (error) => (error as Error).message,
    )
    await vi.advanceTimersByTimeAsync(PROGRESS_INTERVAL_MS)
    expect(titles()).toEqual(['Term'])

    refuse(new Error('Refused: the playbook is not live.'))
    await run
    expect(titles()).toEqual([])
    expect(getSession('k').failedMessage).toBe('Refused: the playbook is not live.')
  })

  it('keeps looking while a lost answer is waited for, and fails on time with nothing kept', async () => {
    const lost = new TypeError('Failed to fetch')
    const run = runPlaybook(
      'k',
      { playbookId: 'pb_1', startedAt: Date.now() },
      {
        analyse: async () => {
          throw lost
        },
        findWritten: async () => undefined,
        findProgress: async () => [clause('Term')],
      },
      failNever,
    )
    await vi.advanceTimersByTimeAsync(PROGRESS_INTERVAL_MS)
    expect(titles()).toEqual(['Term'])
    await vi.advanceTimersByTimeAsync(RUN_TIMEOUT_MS + 60 * 1000)
    await run
    expect(titles()).toEqual([])
    expect(getSession('k').failedMessage).toBe(RUN_TIMED_OUT)
  })

  it('shows nothing for a playbook whose run is not the one watched', () => {
    showSessionProgress('k', 'pb_1', [clause('Term')])
    expect(titles()).toBeUndefined()
  })
})
