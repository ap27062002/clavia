// Upload details (legal-repository-import.r.the-failed-files-summary-words, legal-repository-import.retry),
// drawn as the prototype's rpUpDetails (proto:src/repository.js "function rpUpDetails(b) {"): a
// centred dialog over a dimmed page, the subtitle, one folded section per failure reason with each
// failed file greyed out, a retry icon on each file that may be retried and a Retry on its reason,
// then Close and Retry all. It closes only through Close or Retry all: Escape and a click outside
// do nothing (r.upload-details-closes-only-by-close-or-retry-all), where the prototype closes.
import { useState } from 'react'
import ClaviaDialog from '@/clavia/shared/ClaviaDialog'
import { Tile } from '@/clavia/shared/cells'
import { MARK } from '@/clavia/shared/WorkingCard'
import { fileView, finishedOf, retryAllNames, sectionRetryNames, type DetailsSection } from '@/data/repositoryImport'
import type { UploadBatch, UploadsApi } from './uploadsContext'

const Chev = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4.5 6.5 8 10l3.5-3.5" />
  </svg>
)
const RetryIc = () => (
  <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 11a8 8 0 1 0-2.3 5.7" />
    <path d="M20 4v7h-7" />
  </svg>
)

const extOf = (name: string) => {
  const e = /\.(pdf|docx?)$/i.exec(name)?.[1]?.toLowerCase()
  return e === 'docx' ? 'doc' : e || 'pdf'
}

export function UploadDetailsDialog({ b, api, onClosed }: { b: UploadBatch; api: UploadsApi; onClosed: (how: 'close' | 'retry-all') => void }) {
  const [open, setOpen] = useState<Record<string, boolean>>({})
  const fin = finishedOf(b.status, b.local, b.n)
  const pending = new Set(b.pending)
  const all = b.status?.retryAll ? retryAllNames(fin.sections, pending) : []
  return (
    <ClaviaDialog label="Upload details" className="rp-ud" onClose={() => onClosed('close')} onEscape={() => {}} backdrop={false} dimClassName="pb-dim--center">
      {(close) => (
        <>
          <header className="rp-ud-head">
            <h2 className="pb-dlg-t">Upload details</h2>
            <p className="rp-ud-sub" aria-live="polite">
              {fin.subtitle}
            </p>
          </header>
          <div className="rp-ud-body">
            {fin.sections.map((g, i) => (
              <Section
                key={`${g.reason}:${g.label}`}
                g={g}
                first={i === 0}
                isOpen={!!open[g.label]}
                pending={pending}
                onToggle={() => setOpen((o) => ({ ...o, [g.label]: !o[g.label] }))}
                onRetry={(names) => {
                  // a reason's Retry opens its list too (retry.r.a-reason-retry)
                  setOpen((o) => ({ ...o, [g.label]: true }))
                  api.retry(b.key, names)
                }}
              />
            ))}
          </div>
          <footer className="pb-src-foot">
            <button className="btn btn-quiet" type="button" onClick={close}>
              Close
            </button>
            {/* every retryable file left, as a new run in the corner; never a file not signed by all parties */}
            <button
              className="btn btn--primary"
              type="button"
              disabled={!all.length}
              onClick={() => {
                api.retryAll(b.key, all)
                onClosed('retry-all')
              }}
            >
              Retry all
            </button>
          </footer>
        </>
      )}
    </ClaviaDialog>
  )
}

function Section({
  g,
  first,
  isOpen,
  pending,
  onToggle,
  onRetry,
}: {
  g: DetailsSection
  first: boolean
  isOpen: boolean
  pending: ReadonlySet<string>
  onToggle: () => void
  onRetry: (names: string[]) => void
}) {
  const left = sectionRetryNames(g, pending)
  const id = `rp-ud-${g.label.replace(/\W+/g, '-')}`
  return (
    <div className="rp-ud-grp">
      <div className="rp-ud-h">
        <button className="rp-ud-tog" type="button" aria-expanded={isOpen} aria-controls={id} autoFocus={first} onClick={onToggle}>
          <span>{g.heading}</span>
          <span className="rp-ud-chev">
            <Chev />
          </span>
        </button>
        {/* only a reason that may be retried, on while a file of it is left (retry.r.a-second-press-starts-nothing) */}
        {g.retry && (
          <button type="button" className="pb-btn rp-up-btn" disabled={!left.length} onClick={() => onRetry(left)}>
            Retry
          </button>
        )}
      </div>
      {isOpen && (
        <ul className="rp-ud-list" id={id}>
          {g.files.map((f, i) => {
            const v = fileView(f, pending)
            return (
              <li key={`${f.fileName}:${i}`} className="rp-ud-row">
                <Tile kind="file" ext={extOf(f.fileName)} />
                <span className="rp-ud-n" title={f.fileName}>
                  {f.fileName}
                </span>
                {v === 'retry' && (
                  <button type="button" className="pbv-icon rp-ud-retry" aria-label={`Retry ${f.fileName}`} title="Retry" onClick={() => onRetry([f.fileName])}>
                    <RetryIc />
                  </button>
                )}
                {v === 'busy' && (
                  <span className="rp-ud-st" role="img" aria-label="Retrying">
                    {MARK.active}
                  </span>
                )}
                {v === 'added' && (
                  <span className="rp-ud-st is-ok" role="img" aria-label="Added" title="Added">
                    {MARK.done}
                  </span>
                )}
                {v === 'failed' && (
                  <span className="rp-ud-st is-bad" role="img" aria-label="Failed again" title="Failed again">
                    {MARK.failed}
                  </span>
                )}
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
