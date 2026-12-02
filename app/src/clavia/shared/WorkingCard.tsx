// One working card for every wait (LB-559, LB-520), as the prototype's working-card.js draws
// it: the quill, what Clavia is doing, the inputs under it, and the steps, each pending, then
// turning, then ticked with its result. It opens where the result will appear; the caller
// decides which step runs and takes the card away when the work answers.
import { useEffect, useRef, useState, type ReactElement } from 'react'
import { ClaviaQuill } from '@/clavia/Quill'
import type { Work } from '@/clavia/shared/waitCards'
import {
  FINISH_GONE_MS,
  FINISH_HOLD_MS,
  SLOW_AFTER_MS,
  runAt,
  stepMeta,
  stepNote,
  stepStates,
  type StepState,
  type WorkRun,
  type WorkStep,
} from '@/clavia/shared/workingSteps'

// the four step marks, drawn small: green tick, turning ring, dashed circle, red cross
export const MARK: Record<StepState, ReactElement> = {
  done: (
    <svg className="wc-ic" viewBox="0 0 18 18" aria-hidden="true">
      <circle cx="9" cy="9" r="8" fill="currentColor" />
      <path
        d="M5.4 9.2l2.4 2.3 4.6-4.8"
        fill="none"
        stroke="var(--surface)"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  active: (
    <svg className="wc-ic wc-spin" viewBox="0 0 18 18" aria-hidden="true">
      <circle cx="9" cy="9" r="7" fill="none" stroke="var(--line)" strokeWidth="1.8" />
      <path d="M9 2a7 7 0 0 1 7 7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  ),
  pending: (
    <svg className="wc-ic" viewBox="0 0 18 18" aria-hidden="true">
      <circle cx="9" cy="9" r="7" fill="none" stroke="currentColor" strokeWidth="1.4" strokeDasharray="2.2 2.4" />
    </svg>
  ),
  failed: (
    <svg className="wc-ic" viewBox="0 0 18 18" aria-hidden="true">
      <circle cx="9" cy="9" r="8" fill="currentColor" />
      <path d="M6.3 6.3l5.4 5.4M11.7 6.3l-5.4 5.4" stroke="var(--surface)" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  ),
}

/** The step running for one WorkRun: the known step, then one a beat, holding on the last; it
 *  stops on a failure and once done. Read from the run's own times, so a card drawn again (a
 *  pane closed and opened) picks up where it was. */
export function useRunAt(run: WorkRun, count: number, beatMs: number) {
  const [now, setNow] = useState(() => Date.now())
  const at = runAt(run, Math.max(now, run.startedAt), count, beatMs)
  const still = run.done || run.failed != null || at >= count - 1
  useEffect(() => {
    if (still) return
    const gone = Math.max(0, Date.now() - run.startedAt)
    const t = setTimeout(() => setNow(Date.now()), beatMs - (gone % beatMs) + 5)
    return () => clearTimeout(t)
  }, [now, run.startedAt, beatMs, still])
  return at
}

/** The working card for one WorkRun: its steps paced, red with Try again on a failure. */
export function RunCard({
  work,
  run,
  beatMs,
  slow,
  onRetry,
  onClose,
  actionsEnd,
}: {
  work: Work
  run: WorkRun
  beatMs: number
  slow?: string
  onRetry?: () => void
  onClose?: () => void
  actionsEnd?: boolean
}) {
  const at = useRunAt(run, work.steps.length, beatMs)
  return <WorkingCard title={work.title} sub={work.sub} steps={work.steps} at={at} slow={slow} failed={run.failed} onRetry={onRetry} onClose={onClose} actionsEnd={actionsEnd} />
}

export function WorkingCard({
  title,
  sub,
  steps,
  at,
  slow,
  slowAfterMs = SLOW_AFTER_MS,
  failed,
  onRetry,
  onClose,
  actionsEnd,
}: {
  /** what Clavia is doing, with real names */
  title: string
  /** the inputs, in full */
  sub?: string
  steps: WorkStep[]
  /** the step running now; those before it are ticked */
  at: number
  /** the line under a step that runs long, after "Still working." */
  slow?: string
  slowAfterMs?: number
  /** the failure message: the running step turns red and says it */
  failed?: string
  /** Try again, shown on a failure when given */
  onRetry?: () => void
  /** Close, shown on a failure when given: the card leaves as the prototype's leave() does
   *  (quill done, held FINISH_HOLD_MS, faded FINISH_FADE_MS), then this runs */
  onClose?: () => void
  /** a failure's buttons sit at the right as a dialog footer's do, Close then Try again (LB-631) */
  actionsEnd?: boolean
}) {
  const states = stepStates(steps.length, at, failed != null)
  // the slow line belongs to the step running now: its clock starts over when the next one
  // starts, and on Try again
  const key = `${at}:${failed ?? ''}`
  const since = useRef({ key, t: Date.now() })
  if (since.current.key !== key) since.current = { key, t: Date.now() }
  const [, wake] = useState(0)
  useEffect(() => {
    if (!slow || failed != null) return
    const t = setTimeout(() => wake((n) => n + 1), Math.max(0, slowAfterMs - (Date.now() - since.current.t)) + 5)
    return () => clearTimeout(t)
  }, [key, slow, slowAfterMs, failed])
  const onStep = Date.now() - since.current.t
  // every step ticked: the quill says done, and after the hold the card fades (wc-leaving), as
  // the prototype's leave() does; the caller takes it away at FINISH_GONE_MS
  const finished = steps.length > 0 && at >= steps.length && failed == null
  const [leaving, setLeaving] = useState(false)
  // Close pressed on a failure: the prototype's Close calls leave() too, so the card says done,
  // holds, fades, and only then goes
  const [closing, setClosing] = useState(false)
  const close = useRef(onClose)
  close.current = onClose
  useEffect(() => {
    if (!finished && !closing) {
      setLeaving(false)
      return
    }
    const t = setTimeout(() => setLeaving(true), FINISH_HOLD_MS)
    const gone = closing ? setTimeout(() => close.current?.(), FINISH_GONE_MS) : undefined
    return () => {
      clearTimeout(t)
      clearTimeout(gone)
    }
  }, [finished, closing])
  // a new failure (Try again failed again) offers Close afresh
  useEffect(() => setClosing(false), [failed])

  return (
    <div className={leaving ? 'wc-card wc-leaving' : 'wc-card'} role="status" aria-live="polite">
      <div className="wc-head">
        <ClaviaQuill tone="paper" state={finished || closing ? 'done' : 'work'} className="wc-mark" />
        <div className="wc-title">{title}</div>
        {sub && <div className="wc-sub">{sub}</div>}
      </div>
      <ol className="wc-steps">
        {steps.map((s, i) => {
          const meta = stepMeta(s, states[i])
          const note = stepNote(states[i], onStep, slow, failed, slowAfterMs)
          return (
            <li key={i} className={`wc-step is-${states[i]}`}>
              <span className="wc-ic-slot">{MARK[states[i]]}</span>
              <span className="wc-lbl">
                {s.label}
                {meta && <span className="wc-m"> · {meta}</span>}
              </span>
              {note && <span className={`wc-note${states[i] === 'failed' ? ' is-bad' : ''}`}>{note}</span>}
            </li>
          )
        })}
      </ol>
      {failed != null && (onRetry || onClose) && (
        // still there while a Closed card fades, as the prototype's; Try again then Close on the
        // left as the prototype draws them, or at the right as a dialog footer's (actionsEnd)
        <div className={actionsEnd ? 'wc-actions wc-actions--end' : 'wc-actions'}>
          {/* at the right, Close comes first in the page too, so Tab meets them in the order they show */}
          {actionsEnd && onClose && (
            <button type="button" className="pb-btn wc-btn" onClick={() => setClosing(true)}>
              Close
            </button>
          )}
          {onRetry && (
            <button type="button" className="pb-btn pb-btn--primary wc-btn" onClick={() => !closing && onRetry()}>
              Try again
            </button>
          )}
          {!actionsEnd && onClose && (
            <button type="button" className="pb-btn wc-btn" onClick={() => setClosing(true)}>
              Close
            </button>
          )}
        </div>
      )}
    </div>
  )
}
