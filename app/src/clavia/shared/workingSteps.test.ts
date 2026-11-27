import { describe, expect, it } from 'vitest'
import {
  FINISH_FADE_MS,
  FINISH_GONE_MS,
  FINISH_HOLD_MS,
  SLOW_AFTER_MS,
  dummyCount,
  failRun,
  finishRun,
  pacedStep,
  plural,
  retryRun,
  runAt,
  runWork,
  sizeSaid,
  startRun,
  stepMeta,
  stepNote,
  stepStates,
  type WorkRun,
} from './workingSteps'

describe('a step the app is told about (hold)', () => {
  it('stays on its step however long it runs, and never ticks by time', () => {
    expect(runAt(startRun(0, 0, true), 60000, 3, 900)).toBe(0)
  })
  it('fails on that step, and Try again holds there again', () => {
    const failed = failRun(startRun(0, 0, true), 5000, 3, 900, 'no')
    expect(failed.from).toBe(0)
    expect(runAt(retryRun(failed, 9000), 90000, 3, 900)).toBe(0)
  })
  it('moves on when the call says it reached the next step, and paces from there', async () => {
    const seen: WorkRun[] = []
    let t = 0
    await runWork(
      async (reached) => {
        t = 5000
        reached(1)
      },
      (r) => seen.push(r),
      { count: 3, beatMs: 900, hold: true, why: () => 'no', now: () => t },
    )
    expect(seen[0]!.hold).toBe(true)
    expect(seen[1]).toEqual({ startedAt: 5000, from: 1 })
  })
  it('a call that fails before it reached anything is red on the first step', async () => {
    let t = 0
    const end = await runWork(
      async () => {
        t = 5000
        throw new Error('no')
      },
      () => {},
      { count: 3, beatMs: 800, hold: true, why: () => 'no', now: () => t },
    )
    expect(end.from).toBe(0)
    expect(end.failed).toBe('no')
  })
})

describe('stepStates', () => {
  it('ticks the steps before the running one and leaves the rest pending', () => {
    expect(stepStates(4, 0)).toEqual(['active', 'pending', 'pending', 'pending'])
    expect(stepStates(4, 2)).toEqual(['done', 'done', 'active', 'pending'])
    expect(stepStates(4, 3)).toEqual(['done', 'done', 'done', 'active'])
  })

  it('turns only the running step red on a failure, keeping the ticks before it', () => {
    expect(stepStates(3, 1, true)).toEqual(['done', 'failed', 'pending'])
  })
})

describe('stepMeta', () => {
  it('shows the result only once the step is done', () => {
    const s = { label: 'Reading MSA v1', meta: 'Draft' }
    expect(stepMeta(s, 'done')).toBe('Draft')
    expect(stepMeta(s, 'active')).toBeNull()
    expect(stepMeta(s, 'pending')).toBeNull()
    expect(stepMeta(s, 'failed')).toBeNull()
  })

  it('shows nothing when a done step has no result', () => {
    expect(stepMeta({ label: 'Lining up the clauses' }, 'done')).toBeNull()
  })
})

describe('pacedStep', () => {
  it('moves one step a beat and holds on the last until the answer comes', () => {
    expect(pacedStep(0, 4, 1100)).toBe(0)
    expect(pacedStep(1099, 4, 1100)).toBe(0)
    expect(pacedStep(1100, 4, 1100)).toBe(1)
    expect(pacedStep(3300, 4, 1100)).toBe(3)
    expect(pacedStep(60_000, 4, 1100)).toBe(3)
    expect(pacedStep(-5, 4, 1100)).toBe(0)
  })
})

// LB-559: the PM's answers on LB-559 — a red step with Try again on a failure, and the
// "Still working." line after 8 s
describe('runAt', () => {
  it('runs from the step the app knows, one more a beat, holding on the last', () => {
    const run = startRun(1000, 1)
    expect(runAt(run, 1000, 3, 950)).toBe(1)
    expect(runAt(run, 1000 + 950, 3, 950)).toBe(2)
    expect(runAt(run, 1000 + 60_000, 3, 950)).toBe(2)
  })
  it('ticks every step once done', () => {
    expect(runAt(finishRun(startRun(0)), 0, 3, 900)).toBe(3)
    expect(stepStates(3, 3)).toEqual(['done', 'done', 'done'])
  })
})

describe('a failure', () => {
  it('turns the step the run had reached red, keeping the ticks before it, and stops there', () => {
    const failed = failRun(startRun(0), 2000, 4, 1100, 'Legal Document | Compare did not finish.')
    expect(failed).toMatchObject({ from: 1, failed: 'Legal Document | Compare did not finish.' })
    expect(runAt(failed, 99_000, 4, 1100)).toBe(1)
    expect(stepStates(4, runAt(failed, 99_000, 4, 1100), true)).toEqual(['done', 'failed', 'pending', 'pending'])
  })
  it('Try again runs again from the red step, the ticks before it kept', () => {
    const failed = failRun(startRun(0), 2000, 4, 1100, 'no')
    const again = retryRun(failed, 5000)
    expect(again).toEqual({ startedAt: 5000, from: 1 })
    expect(runAt(again, 5000, 4, 1100)).toBe(1)
    expect(runAt(again, 6100, 4, 1100)).toBe(2)
  })
  it('says why on the red step, and a reason even when the failure gave none', () => {
    expect(stepNote('failed', 0, 'Long contracts can take up to a minute.', 'These versions could not be compared')).toBe('These versions could not be compared')
    expect(stepNote('failed', 0, undefined, '')).toBe('Something went wrong.')
  })
})

describe('the slow line', () => {
  const slow = 'Long contracts can take up to a minute.'
  it('shows under the running step after 8 s on it, and not before', () => {
    expect(SLOW_AFTER_MS).toBe(8000)
    expect(stepNote('active', 7999, slow, undefined)).toBeNull()
    expect(stepNote('active', 8000, slow, undefined)).toBe('Still working. Long contracts can take up to a minute.')
  })
  it('never shows on a done, pending or red step, nor on a wait with no slow line', () => {
    expect(stepNote('done', 20_000, slow, undefined)).toBeNull()
    expect(stepNote('pending', 20_000, slow, undefined)).toBeNull()
    expect(stepNote('failed', 20_000, slow, 'no')).toBe('no')
    expect(stepNote('active', 20_000, undefined, undefined)).toBeNull()
  })
})

describe('runWork', () => {
  it('answers done when the call answers, so the card goes', async () => {
    const seen: WorkRun[] = []
    const end = await runWork(async () => {}, (r) => seen.push(r), { count: 3, beatMs: 1000, why: () => 'x', now: () => 0 })
    expect(end.done).toBe(true)
    expect(seen.at(-1)?.done).toBe(true)
  })
  it('answers failed, never turning, when the call throws, with the call’s reason', async () => {
    let t = 0
    const end = await runWork(
      async () => {
        t = 2500
        throw new Error('Sending for signature is not connected in this app yet.')
      },
      () => {},
      { count: 3, beatMs: 1000, why: (e) => (e as Error).message, now: () => t },
    )
    expect(end).toMatchObject({ from: 2, failed: 'Sending for signature is not connected in this app yet.' })
    expect(end.done).toBeFalsy()
  })
  it('moves on to a step the call says it reached', async () => {
    const seen: WorkRun[] = []
    await runWork(async (reached) => reached(2), (r) => seen.push(r), { count: 3, beatMs: 800, why: () => 'x', now: () => 0 })
    expect(seen.map((r) => r.from)).toEqual([0, 2, 2])
  })
})


describe('words', () => {
  it('counts as the prototype does', () => {
    expect(plural(1, 'clause')).toBe('1 clause')
    expect(plural(3, 'change')).toBe('3 changes')
    expect(sizeSaid(420)).toBe('1 KB')
    expect(sizeSaid(48_000)).toBe('48 KB')
    expect(sizeSaid(2_400_000)).toBe('2.4 MB')
  })
})

describe('a finished card goes as the prototype’s leave() does', () => {
  it('holds 400 ms, fades 250 ms, and is gone at 650 ms', () => {
    expect(FINISH_HOLD_MS).toBe(400)
    expect(FINISH_FADE_MS).toBe(250)
    expect(FINISH_GONE_MS).toBe(650)
  })
})

describe('dummyCount', () => {
  it('is the same for the same seed, and inside its range', () => {
    expect(dummyCount('a:0:a:2:clauses', 8, 24)).toBe(dummyCount('a:0:a:2:clauses', 8, 24))
    for (const seed of ['x', 'y', 'doc-1:0:doc-1:1', '']) {
      const n = dummyCount(seed, 1, 12)
      expect(n).toBeGreaterThanOrEqual(1)
      expect(n).toBeLessThanOrEqual(12)
    }
  })
})
