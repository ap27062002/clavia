// One working card for every wait (LB-559, LB-520), as the prototype's working-card.js draws
// it: the quill, what Clavia is doing, the inputs under it, and the steps, each pending, then
// turning, then ticked with its result. It opens where the result will appear; the caller
// decides which step runs and takes the card away when the work answers.
import { useEffect, useState, type ReactElement } from 'react'
import { ClaviaQuill } from '@/clavia/Quill'
import { pacedStep, stepMeta, stepStates, type StepState, type WorkStep } from '@/clavia/shared/workingSteps'

// the four step marks, drawn small: green tick, turning ring, dashed circle, red cross
const MARK: Record<StepState, ReactElement> = {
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

/** The step running for work that answers once: one step a beat from `startedAt`, then the
 *  last until the caller takes the card away. Paced from the start, so a card drawn again
 *  picks up where it was. */
export function usePacedStep(startedAt: number, count: number, beatMs: number) {
  const [now, setNow] = useState(() => Date.now())
  const at = pacedStep(now - startedAt, count, beatMs)
  const last = at >= count - 1
  useEffect(() => {
    if (last) return
    const t = setTimeout(() => setNow(Date.now()), beatMs - ((now - startedAt) % beatMs))
    return () => clearTimeout(t)
  }, [now, startedAt, beatMs, last])
  return at
}

export function WorkingCard({
  title,
  sub,
  steps,
  at,
  slow,
  slowAfterMs = 8000,
  failed,
  onRetry,
  onClose,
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
  /** Close, shown on a failure when given */
  onClose?: () => void
}) {
  const states = stepStates(steps.length, at, failed != null)
  // the slow line belongs to the step running now: it starts over when the next one starts
  const [slowAt, setSlowAt] = useState(-1)
  useEffect(() => {
    if (!slow || failed != null) return
    const t = setTimeout(() => setSlowAt(at), slowAfterMs)
    return () => {
      clearTimeout(t)
      setSlowAt(-1)
    }
  }, [at, slow, slowAfterMs, failed])

  return (
    <div className="wc-card" role="status" aria-live="polite">
      <div className="wc-head">
        <ClaviaQuill tone="paper" state="work" className="wc-mark" />
        <div className="wc-title">{title}</div>
        {sub && <div className="wc-sub">{sub}</div>}
      </div>
      <ol className="wc-steps">
        {steps.map((s, i) => {
          const meta = stepMeta(s, states[i])
          return (
            <li key={i} className={`wc-step is-${states[i]}`}>
              <span className="wc-ic-slot">{MARK[states[i]]}</span>
              <span className="wc-lbl">
                {s.label}
                {meta && <span className="wc-m"> · {meta}</span>}
              </span>
              {states[i] === 'active' && slow && slowAt === i && <span className="wc-note">Still working. {slow}</span>}
              {states[i] === 'failed' && <span className="wc-note is-bad">{failed || 'Something went wrong.'}</span>}
            </li>
          )
        })}
      </ol>
      {failed != null && (onRetry || onClose) && (
        <div className="wc-actions">
          {onRetry && (
            <button type="button" className="pb-btn pb-btn--primary wc-btn" onClick={onRetry}>
              Try again
            </button>
          )}
          {onClose && (
            <button type="button" className="pb-btn wc-btn" onClick={onClose}>
              Close
            </button>
          )}
        </div>
      )}
    </div>
  )
}
