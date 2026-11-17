// The upload in the Repository list's bottom-right corner (legal-repository-import.r.progress-is-one-card-per-batch,
// r.the-finished-card), drawn as the prototype's rpUpPaint (proto:src/repository.js "class: 'rp-up'").
// While the batch processes: the Clavia icon, "Uploading N files", Cancel, the time left, the
// bar, and the one current step with Show progress, which opens Upload details on the files still
// in process (LB-906: no "Step n of 6"). Once it ends: "Processing completed", the summary with a
// tick or a warning mark, View details when a file failed, and Close. The list screen draws it, so it
// shows on the list only (r.the-card-shows-on-the-list-only).
import { useRef, useState } from 'react'
import { ClaviaQuill } from '@/clavia/Quill'
import { MARK } from '@/clavia/shared/WorkingCard'
import { CHECK_STEPS, DONE_TITLE, cardTitle, filesInProcess, finishedOf, skippedNote, timeLeft } from '@/data/repositoryImport'
import { UploadDetailsDialog } from './UploadDetailsDialog'
import type { UploadBatch, UploadsApi } from './uploadsContext'

/** The step the card shows before the first status read: the first, as the prototype starts. */
export function stepLine(b: UploadBatch): { label: string; n: number } {
  const n = b.status?.stepNo || 1
  return { label: b.status?.stepLabel || CHECK_STEPS[n - 1]!, n }
}

export function UploadCornerCard({ api, onGone }: { api: UploadsApi; onGone: () => void }) {
  const b = api.card
  if (!b) return null
  // a new card (Retry all moves the same card to a new batch) starts with Upload details shut
  return <Card key={b.key} b={b} api={api} onGone={onGone} />
}

function Card({ b, api, onGone }: { b: UploadBatch; api: UploadsApi; onGone: () => void }) {
  const [details, setDetails] = useState(false)
  // View details, or Show progress while the batch runs: focus goes back to it on Close
  const viewRef = useRef<HTMLButtonElement>(null)
  const cardRef = useRef<HTMLElement>(null)
  const skipped = b.skipped > 0 && <p className="rp-up-warn">{skippedNote(b.skipped)}</p>
  const dialog = details && (
    <UploadDetailsDialog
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

  if (b.phase !== 'done') {
    // a resumed or busyBatch card starts with no local count of its own: the server's total,
    // once a status read lands, says truly how many files it holds (Atlas LB-864)
    const title = cardTitle(b.status?.total || b.n, b.source)
    const step = stepLine(b)
    const progress = b.status?.progress ?? 0
    const s = b.status
    const left = filesInProcess(s, b.local).length || Math.max(0, (s?.total || b.n) - (s?.added ?? 0) - (s?.notAdded ?? 0))
    return (
      <section ref={cardRef} className="rp-up" aria-label={title} tabIndex={-1}>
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
            <span className="rp-up-eta">{timeLeft(left)}</span>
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
