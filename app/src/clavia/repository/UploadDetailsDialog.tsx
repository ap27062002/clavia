// Upload details (legal-repository-import.r.the-failed-files-summary-words, legal-repository-import.retry),
// drawn as the prototype's rpUpDetails (proto:src/repository.js "function rpUpDetails(b) {"): a
// centred dialog of one fixed height over a dimmed page, the subtitle, one folded section per
// failure reason, headed by its mark, with each failed file greyed out and a retry icon on each
// file that may be retried; while the batch runs (Show progress, LB-906) the reasons come first,
// then the files still in process with a spinner, five of them and then View all N files, under
// the label "Uploading · N files" when a reason sits above; then Close and Retry, with a tip when
// a file failed for a missing signature (LB-906: no Retry on a reason's heading). It closes only
// through Close or Retry all: Escape and a click outside do nothing
// (r.upload-details-closes-only-by-close-or-retry-all), where the prototype closes.
import { useEffect, useState } from 'react'
import ClaviaDialog from '@/clavia/shared/ClaviaDialog'
import { MARK } from '@/clavia/shared/WorkingCard'
import {
  IN_PROCESS_SHOWN,
  NOT_SIGNED,
  SHOW_FEWER,
  SIGNING_TIP,
  failedCount,
  fileView,
  filesInProcess,
  finishedOf,
  inProcessSubtitle,
  retryAllNames,
  sectionsSoFar,
  uploadingLabel,
  viewAllLabel,
  type DetailsSection,
} from '@/data/repositoryImport'
import { ReasonMark } from './marks'
import { batchN, isProcessing, type UploadBatch, type UploadsApi } from './uploadsContext'

// the glyphs as the 16 Nov board draws them (LB-906)
const Chev = () => (
  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m6 9 6 6 6-6" />
  </svg>
)
const FileIc = () => (
  <span className="rp-ud-file" aria-hidden="true">
    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
      <path d="M14 3v5h5" />
    </svg>
  </span>
)
const RetryIc = () => (
  <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 11a8 8 0 1 0-2.3 5.7" />
    <path d="M20 4v7h-7" />
  </svg>
)


export function UploadDetailsDialog({ b, api, onClosed }: { b: UploadBatch; api: UploadsApi; onClosed: (how: 'close' | 'retry-all') => void }) {
  const [open, setOpen] = useState<Record<string, boolean>>({})
  // View all N files: held until the dialog closes (screen.repository-upload-details.view-all)
  const [viewAll, setViewAll] = useState(false)
  // a thin line under the title once the list is scrolled
  const [scrolled, setScrolled] = useState(false)
  const fin = finishedOf(b.status, b.local, b.n)
  const pending = new Set(b.pending)
  const all = b.status?.retryAll ? retryAllNames(fin.sections, pending) : []
  // Show progress opens it while the batch still runs: the files not yet added or failed
  const running = isProcessing(b)
  const queue = running ? filesInProcess(b.status, b.local) : []
  // the failures so far while it runs (the server's summary comes once the batch ends)
  const sections = running && !fin.sections.length ? sectionsSoFar(b.status, b.local) : fin.sections
  const unsigned = sections.some((g) => g.reason === 'not-signed')
  // only the heading first when the dialog opened takes focus: one that first shows during the run
  // never pulls focus off View all or Close (hp.new-reason-steals-focus)
  const [focusFirst] = useState(() => sections[0]?.label ?? '')
  // a reason is folded until its heading is clicked, except the only one, which opens with its
  // files showing (legal-repository-import.r.the-failed-files-summary-words)
  const isOpen = (label: string) => open[label] ?? sections.length === 1
  // a lone reason that opened by itself stays open when a second reason fails under it during the
  // run, rather than folding away while she reads it
  const lone = sections.length === 1 ? sections[0]!.label : ''
  useEffect(() => {
    if (lone) setOpen((o) => (lone in o ? o : { ...o, [lone]: true }))
  }, [lone])
  // five files, then the link; at five or fewer the link goes and every file shows, so N in the
  // link is always the files it would show (hp.view-all-as-the-list-shrinks)
  const capped = queue.length > IN_PROCESS_SHOWN
  const shown = capped && !viewAll ? queue.slice(0, IN_PROCESS_SHOWN) : queue
  return (
    <ClaviaDialog label="Upload details" className="rp-ud" onClose={() => onClosed('close')} onEscape={() => {}} backdrop={false} dimClassName="pb-dim--center">
      {(close) => (
        <>
          <header className={`rp-ud-head${scrolled ? ' is-scrolled' : ''}`}>
            <h2 className="pb-dlg-t">Upload details</h2>
            <p className="rp-ud-sub" aria-live="polite">
              {running
                ? inProcessSubtitle(queue.length || Math.max(0, batchN(b) - (b.status?.added ?? 0) - (b.status?.notAdded ?? 0)), failedCount(sections))
                : fin.subtitle}
            </p>
          </header>
          <div className="rp-ud-body" onScroll={(e) => setScrolled(e.currentTarget.scrollTop > 0)}>
            {/* centred while it fits, from the top once it is taller: nothing is cut off (hp.centred-body-in-a-fixed-height) */}
            <div className="rp-ud-in">
              {sections.map((g) => (
                <Section
                  key={`${g.reason}:${g.label}`}
                  g={g}
                  first={!!focusFirst && g.label === focusFirst}
                  isOpen={isOpen(g.label)}
                  pending={pending}
                  onToggle={() => setOpen((o) => ({ ...o, [g.label]: !isOpen(g.label) }))}
                  onRetry={(names) => api.retry(b.key, names)}
                />
              ))}
              {queue.length > 0 && (
                <>
                  {sections.length > 0 && <p className="rp-ud-lbl">{uploadingLabel(queue.length)}</p>}
                  <ul className="rp-ud-list" aria-label="Files in process">
                    {shown.map((name, i) => (
                      // keyed by the name and which copy of it this is, so a row keeps its key as others finish
                      <li key={`${name}:${shown.slice(0, i).filter((n) => n === name).length}`} className="rp-ud-row">
                        <FileIc />
                        <span className="rp-ud-n" title={name}>
                          {name}
                        </span>
                        <span className="rp-ud-st" role="img" aria-label="Uploading" title="Uploading">
                          <span className="rp-spin" />
                        </span>
                      </li>
                    ))}
                  </ul>
                  {capped && (
                    <button type="button" className="rp-ud-more" aria-expanded={viewAll} onClick={() => setViewAll((v) => !v)}>
                      {viewAll ? SHOW_FEWER : viewAllLabel(queue.length)}
                    </button>
                  )}
                </>
              )}
            </div>
          </div>
          <footer className="rp-ud-foot">
            <button className="rp-ud-btn" type="button" onClick={close}>
              Close
            </button>
            {/* every retryable file left, as a new run in the corner; never a file not signed by all
                parties, and off while the batch still runs */}
            <span className="rp-ud-tipw">
              <button
                className="rp-ud-btn is-primary"
                type="button"
                disabled={running || !all.length}
                aria-describedby={unsigned ? 'rp-ud-tip' : undefined}
                onClick={() => {
                  api.retryAll(b.key, all)
                  onClosed('retry-all')
                }}
              >
                Retry
              </button>
              {unsigned && (
                <span id="rp-ud-tip" className="rp-ud-tip" role="tooltip">
                  {SIGNING_TIP}
                </span>
              )}
            </span>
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
  const id = `rp-ud-${g.label.replace(/\W+/g, '-')}`
  return (
    <div className="rp-ud-grp">
      <div className="rp-ud-h">
        <button className="rp-ud-tog" type="button" aria-expanded={isOpen} aria-controls={id} autoFocus={first} onClick={onToggle}>
          {/* the Repository's red Terminated mark for Not signed by all parties, an amber ! for Could not be read */}
          <ReasonMark notSigned={g.reason === 'not-signed' || g.label === NOT_SIGNED} />
          <span>{g.heading}</span>
          <span className="rp-ud-chev">
            <Chev />
          </span>
        </button>
      </div>
      {isOpen && (
        <ul className="rp-ud-list" id={id}>
          {g.files.map((f, i) => {
            const v = fileView(f, pending)
            return (
              <li key={`${f.fileName}:${i}`} className="rp-ud-row">
                <FileIc />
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
                    <span className="rp-spin" />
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
