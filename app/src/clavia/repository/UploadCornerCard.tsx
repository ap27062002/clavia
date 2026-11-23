// The upload in the Repository list's bottom-right corner (legal-repository-import.r.progress-is-one-card-per-batch,
// r.the-finished-card), drawn as the prototype's rpUpPaint (proto:src/repository.js "class: 'rp-up'").
// While the batch processes: the Clavia icon, "Uploading N files", Cancel, a round × on the card's
// top-right corner that hides it until the batch ends (r.hiding-the-card), the time left, the
// bar, and the one current step with Show progress, which opens Upload details on the files still
// in process (LB-906: no "Step n of 6"). Once it ends: "Processing completed", the summary with a
// tick or a warning mark, View details when a file failed, and Close, and no ×. The list screen
// draws it, so it shows on the list only (r.the-card-shows-on-the-list-only); hidden, it draws nothing.
import { useEffect, useRef, useState } from 'react'
import { ClaviaQuill } from '@/clavia/Quill'
import { MARK } from '@/clavia/shared/WorkingCard'
import { CHECK_STEPS, DONE_TITLE, HIDE_TIP, cardTitle, filesInProcess, finishedOf, secondsLeft, skippedNote, timeLeftOf } from '@/data/repositoryImport'
import { UploadDetailsDialog } from './UploadDetailsDialog'
import { batchN, type UploadBatch, type UploadsApi } from './uploadsContext'

/** The step the card shows before the first status read: the first, as the prototype starts. */
export function stepLine(b: UploadBatch): { label: string; n: number } {
  const n = b.status?.stepNo || 1
  return { label: b.status?.stepLabel || CHECK_STEPS[n - 1]!, n }
}

/** When this page first saw each server batch, and its bar then, so a card shown again after its ×
 *  keeps the batch's pace, and Retry all (a new batch on the same card) starts a new one. */
const firstSeen = new Map<string, { at: number; progress: number }>()

/** The time left: guessed again at each status read that moves the count or the bar, and counted
 *  down between reads, so it never stands still while the batch runs (Atlas LB-906). */
function Eta({ batch, left, progress }: { batch: string; left: number; progress: number }) {
  const [, tick] = useState(0)
  useEffect(() => {
    const t = setInterval(() => tick((n) => n + 1), 5000)
    return () => clearInterval(t)
  }, [])
  // a batch not yet answered by the server has no id: its first sight waits for one
  const seen = batch ? firstSeen.get(batch) : undefined
  if (batch && !seen) firstSeen.set(batch, { at: Date.now(), progress })
  const at = useRef<{ left: number; progress: number; deadline: number } | null>(null)
  if (!at.current || at.current.left !== left || at.current.progress !== progress) {
    const now = Date.now()
    const from = seen ?? { at: now, progress }
    const secs = secondsLeft(left, progress, (now - from.at) / 1000, from.progress)
    at.current = { left, progress, deadline: now + secs * 1000 }
  }
  return <span className="rp-up-eta">{timeLeftOf((at.current.deadline - Date.now()) / 1000)}</span>
}

/**
 * `onGone`: the finished card was closed. `onHidden`: its × hid the running card, so the list
 * sends focus to its page heading (dec.2026-11-19.focus-after-the-card-hides).
 */
export function UploadCornerCard({ api, onGone, onHidden }: { api: UploadsApi; onGone: () => void; onHidden?: () => void }) {
  const b = api.card
  // hidden with its ×: nothing until the batch ends and its notice closes (r.hiding-the-card)
  if (!b || b.hidden) return null
  // a new card (Retry all moves the same card to a new batch) starts with Upload details shut
  return <Card key={b.key} b={b} api={api} onGone={onGone} onHidden={onHidden} />
}

function Card({ b, api, onGone, onHidden }: { b: UploadBatch; api: UploadsApi; onGone: () => void; onHidden?: () => void }) {
  const [details, setDetails] = useState(false)
  // View details, or Show progress while the batch runs: focus goes back to it on Close
  const viewRef = useRef<HTMLButtonElement>(null)
  const cardRef = useRef<HTMLElement>(null)
  const skipped = b.skipped > 0 && <p className="rp-up-warn">{skippedNote(b.skipped)}</p>
  const dialog = details && (
    <UploadDetailsDialog
      key="details"
      b={b}
      api={api}
      onClosed={(how) => {
        setDetails(false)
        // focus goes back to View details or Show progress, or to the card (retry.r.focus-after-a-retry)
        requestAnimationFrame(() => (how === 'close' ? viewRef.current : cardRef.current)?.focus())
      }}
    />
  )
  const errors = [b.error, b.readError].filter(Boolean).map((e) => (
    <p key={e} className="rp-up-err" role="alert">
      {e}
    </p>
  ))

  // the running card and the finished one are the same section, and Upload details is keyed in it,
  // so a batch that ends under an open Upload details keeps that dialog, with its open reasons and
  // its View all choice, and does not play its opening again (hp.details-remounts-at-the-end); the
  // card turns to Processing completed under it, in sight, so no notice (check.k.end-under-upload-details)
  if (b.phase !== 'done') {
    // N: the files chosen while parts are still sent, then the latest read's total (batchN); a
    // resumed card has no chosen count of its own, and a busyBatch card's first read of the other
    // upload replaces the count, so the server's total says how many files it holds (Atlas LB-864). Its source, as the server holds it, names where its
    // files came from (hp.rebuilt-card-title)
    const n = batchN(b)
    const title = cardTitle(n, b.status?.source || b.source)
    const step = stepLine(b)
    const progress = b.status?.progress ?? 0
    const s = b.status
    const left = filesInProcess(s, b.local).length || Math.max(0, n - (s?.added ?? 0) - (s?.notAdded ?? 0))
    return (
      // data-sending: a file is still being sent or a part's add-files is still out (the leave
      // warning holds exactly then), so a test can tell when sending ended
      <section ref={cardRef} className="rp-up" aria-label={title} tabIndex={-1} data-sending={b.sending ? 'true' : 'false'}>
        {/* the ×: hides the card until the batch ends; it cancels nothing and sends no call */}
        <span className="rp-up-xw">
          <button
            type="button"
            className="rp-up-x"
            aria-label="Close"
            aria-describedby="rp-up-x-tip"
            disabled={b.phase === 'cancelling'}
            onClick={() => {
              api.hide(b.key)
              onHidden?.()
            }}
          >
            <svg viewBox="0 0 24 24" width="10" height="10" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
          <span id="rp-up-x-tip" className="rp-up-tip" role="tooltip">
            {HIDE_TIP}
          </span>
        </span>
        <div className="rp-up-row" role="status" aria-live="polite">
          <ClaviaQuill tone="paper" state="work" className="rp-up-mark" />
          <div className="rp-up-main">
            <div className="rp-up-top">
              <span className="rp-up-t" title={title}>
                {title}
              </span>
              {/* Cancel stops the batch; nothing of it is added (r.cancel-adds-nothing) */}
              <button type="button" className="pb-btn rp-up-btn" disabled={b.phase === 'cancelling'} onClick={() => api.cancel(b.key)}>
                Cancel
              </button>
            </div>
            <Eta batch={b.batch} left={left} progress={progress} />
            <span className="rp-up-bar" role="progressbar" aria-label="Progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress)}>
              <span className="rp-up-fill" style={{ width: `${progress}%` }} />
            </span>
            <div className="rp-up-step">
              <span className="rp-up-cur">
                <span className="rp-spin is-step" aria-hidden="true" />
                {step.label}
              </span>
              <button ref={viewRef} type="button" className="rp-up-link" onClick={() => setDetails(true)}>
                Show progress
              </button>
            </div>
            {skipped}
            {errors}
          </div>
        </div>
        {dialog}
      </section>
    )
  }

  const fin = finishedOf(b.status, b.local, b.n)
  const failed = fin.sections.length > 0
  return (
    <section ref={cardRef} className="rp-up" aria-label={DONE_TITLE} tabIndex={-1}>
      <div className="rp-up-row" role="status" aria-live="polite">
        {fin.allAdded ? (
          <span className="rp-up-ic is-ok" role="img" aria-label="All added">
            {MARK.done}
          </span>
        ) : (
          <span className="rp-up-ic is-warn" role="img" aria-label="Some failed">
            !
          </span>
        )}
        <div className="rp-up-main">
          <span className="rp-up-t">{b.status?.title || DONE_TITLE}</span>
          <span className="rp-up-sum">{fin.result}</span>
          {skipped}
          {errors}
        </div>
      </div>
      <div className="rp-up-acts">
        {/* only when at least one file failed (r.the-finished-card) */}
        {failed && (
          <button ref={viewRef} type="button" className="pb-btn rp-up-btn" onClick={() => setDetails(true)}>
            View details
          </button>
        )}
        {/* Close drops the files that failed: nothing of them is kept, so none can be retried after */}
        <button
          type="button"
          className="pb-btn rp-up-btn is-primary"
          onClick={() => {
            api.close(b.key)
            onGone()
          }}
        >
          Close
        </button>
      </div>
      {dialog}
    </section>
  )
}
