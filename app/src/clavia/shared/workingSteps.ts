// The working card's words and states (LB-559, LB-520): one card for every wait, as the
// prototype's working-card.js draws it. A step is pending, then active, then done with its
// result after a middle dot; a failed step turns red. The card is WorkingCard.tsx.

export interface WorkStep {
  label: string
  /** the step's result, shown after a middle dot once it is done */
  meta?: string
}

export type StepState = 'pending' | 'active' | 'done' | 'failed'

/** Every step's state while step `at` runs: those before it done, those after it pending.
 *  A failure turns the running step red and leaves the rest as they were. */
export function stepStates(count: number, at: number, failed = false): StepState[] {
  return Array.from({ length: count }, (_, i) => (i < at ? 'done' : i > at ? 'pending' : failed ? 'failed' : 'active'))
}

/** A step's result, shown after its label with a middle dot: only once the step is done. */
export const stepMeta = (s: WorkStep, state: StepState) => (state === 'done' && s.meta ? s.meta : null)

/** The step running after `elapsedMs`, for work that answers once with no word on how far it
 *  got: one step every `beatMs`, then the last stays running until the answer comes, so no
 *  tick says a step is done that may not be. */
export const pacedStep = (elapsedMs: number, count: number, beatMs: number) =>
  Math.max(0, Math.min(Math.floor(elapsedMs / beatMs), count - 1))

/** The line under a step that runs long (LB-559): after this long on one step, "Still working."
 *  and the wait's own words. The PM's answer on LB-559 (question 4) took the prototype's 8 s. */
export const SLOW_AFTER_MS = 8000

/** What the card says under a step, or null: the failure on the red step, the slow line on the
 *  running step once it has run `slowAfterMs`, nothing on the rest. */
export function stepNote(state: StepState, msOnStep: number, slow: string | undefined, failed: string | undefined, slowAfterMs = SLOW_AFTER_MS) {
  if (state === 'failed') return failed || 'Something went wrong.'
  if (state === 'active' && slow && msOnStep >= slowAfterMs) return `Still working. ${slow}`
  return null
}

/** One wait, from its start to its answer (LB-559). `from` is the step the app knows is running
 *  (an upload done, the next call begun); the steps after it are paced from `startedAt`. A
 *  failure keeps the step it reached, red; `done` ticks every step for the moment before the
 *  card goes. */
export interface WorkRun {
  startedAt: number
  from: number
  failed?: string
  done?: boolean
  /** the app will be told when this step ends, so it stays until then and never ticks by time */
  hold?: boolean
}

export const startRun = (now: number, from = 0, hold = false): WorkRun => ({ startedAt: now, from, ...(hold ? { hold } : {}) })

/** The step running at `now`: every step done once the run is, the red one on a failure, else
 *  the known step and one more each beat after it, holding on the last until the answer. */
export function runAt(run: WorkRun, now: number, count: number, beatMs: number) {
  if (run.done) return count
  const from = Math.max(0, Math.min(run.from, count - 1))
  if (run.failed != null || run.hold) return from
  return from + pacedStep(now - run.startedAt, count - from, beatMs)
}

/** The run failed at `now`: the step it had reached turns red and says why. */
export const failRun = (run: WorkRun, now: number, count: number, beatMs: number, message: string): WorkRun => ({
  startedAt: now,
  from: runAt({ ...run, failed: undefined, done: false }, now, count, beatMs),
  failed: message,
  ...(run.hold ? { hold: true } : {}),
})

/** Try again: the same call again, from the red step, the ticks before it kept. */
export const retryRun = (run: WorkRun, now: number): WorkRun => startRun(now, run.from, run.hold)

/** The answer came: every step ticked, held a moment (FINISH_HOLD_MS), then faded (FINISH_FADE_MS) before the card goes. */
export const finishRun = (run: WorkRun): WorkRun => ({ ...run, failed: undefined, done: true })

/** How long a finished card stays, every step ticked, before it fades: the prototype's 400 ms. */
export const FINISH_HOLD_MS = 400

/** How long the finished card's fade runs (`.wc-leaving`): the prototype's 250 ms. */
export const FINISH_FADE_MS = 250

/** When a finished card is taken away: held, then faded, as the prototype's leave() does (650 ms). */
export const FINISH_GONE_MS = FINISH_HOLD_MS + FINISH_FADE_MS

/** A count the backend does not send (LB-559, question 3: "dummy for all"): the same number
 *  every time for the same seed, between `min` and `max`. It is not a real count. */
export function dummyCount(seed: string, min: number, max: number) {
  let h = 2166136261
  for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619)
  return min + ((h >>> 0) % (max - min + 1))
}

/** "1 clause", "3 clauses": the prototype's mxPlural. */
export const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`

/** A file's size as the prototype's working card says it: KB, or MB with one decimal. */
export const sizeSaid = (bytes: number) => (bytes > 1e6 ? `${(bytes / 1e6).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1e3))} KB`)

/** Run one call behind a working card (LB-559): `show` gets each state of the run — begun (or
 *  begun again from the red step, on Try again), each step the call says it reached, then
 *  done or failed with the call's own reason. It never throws, so no card is left turning: the
 *  run it answers is done or failed. */
export async function runWork(
  call: (reached: (step: number) => void) => Promise<unknown>,
  show: (run: WorkRun) => void,
  o: { count: number; beatMs: number; after?: WorkRun; hold?: boolean; why: (e: unknown) => string; now?: () => number },
): Promise<WorkRun> {
  const now = o.now ?? Date.now
  let run = o.after ? retryRun(o.after, now()) : startRun(now(), 0, o.hold)
  show(run)
  try {
    await call((step) => {
      run = startRun(now(), Math.max(run.from, step))
      show(run)
    })
    run = finishRun(run)
  } catch (e) {
    run = failRun(run, now(), o.count, o.beatMs, o.why(e))
  }
  show(run)
  return run
}
