// Upload a New Version, as the prototype's version menu does it (modules-work.js, the upload
// dialog): the file is picked first, then this names it. Whose version it is is GUESSED from
// the file name and not asked — the counterparty's first name, "markup", "comments" or
// "redline" in it reads as theirs — and that guess only fills the version name, which can be
// changed. A comment, optional, is kept on the version in Activity.
//
// LB-342: the dialog stays open while the upload runs and closes only once the version is in.
// LB-559: while it runs, the working card stands in the dialog's place: Uploading v<n> ticks
// when the upload answers, then the Add's steps are paced. A failed upload or a refused Add
// turns its step red, with Try again (the same version again, with what was typed) and Close
// (back to the form, the typed name and comment still there).
import { useEffect, useRef, useState } from 'react'
import type { IntakeDocument } from '@/clavia/data/intake'
import ClaviaDialog from '@/clavia/shared/ClaviaDialog'
import { Tile } from '@/clavia/shared/cells'
import { RunCard } from '@/clavia/shared/WorkingCard'
import { WAIT, uploadVersionWork } from '@/clavia/shared/waitCards'
import { FINISH_HOLD_MS, runWork, type WorkRun } from '@/clavia/shared/workingSteps'
import { sideOf } from '@/clavia/intake/reviewRound'

const X = (
  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
)

/** Theirs when the file name says so; ours otherwise, and always ours with no counterparty. */
export function guessTheirs(fileName: string, counterparty: string | null): boolean {
  const side = sideOf(counterparty, '')
  if (!side) return false
  const word = side.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  return new RegExp(`\\b${word}\\b|comments|markup|redline`, 'i').test(fileName)
}

/** The version's steps, run (LB-559): the run answered is done or failed, never left turning.
 *  `upload` throws the reason on a failure and calls `reached(1)` once the file is up. */
export const runVersionUpload = (
  upload: (reached: (step: number) => void) => Promise<unknown>,
  show: (run: WorkRun) => void,
  after?: WorkRun,
  now?: () => number,
) =>
  runWork(upload, show, {
    count: 3,
    beatMs: WAIT.upload.beatMs,
    after,
    // the app is told when the file is up, so Uploading stays until it is
    hold: true,
    now,
    why: (e) => (e instanceof Error && e.message ? e.message : 'The version could not be added.'),
  })

export default function UploadVersionDialog({
  file,
  d,
  title,
  counterparty,
  onUpload,
  onClose,
}: {
  file: File
  d: IntakeDocument
  /** the document's name as the screens say it */
  title: string
  counterparty: string | null
  /** resolves once the version is in, calling `reached(1)` when the file is up; throws the
   *  reason on a failure, which keeps the dialog open with what was typed */
  onUpload: (v: { whose: 'ours' | 'theirs'; name: string; comment: string }, reached: (step: number) => void) => Promise<unknown>
  onClose: () => void
}) {
  const side = sideOf(counterparty, '')
  const theirs = guessTheirs(file.name, counterparty)
  const nextV = d.versions.length + 1
  const [name, setName] = useState(theirs ? `${side}’s markup` : 'Our revision')
  const [comment, setComment] = useState('')
  // the working card's run while the version goes in, or after it failed
  const [run, setRun] = useState<WorkRun | null>(null)
  const busy = run != null && run.failed == null
  // set the moment Upload is pressed, before `run` re-renders, so a double click uploads once
  const running = useRef(false)
  const hold = useRef<ReturnType<typeof setTimeout>>(undefined)
  useEffect(() => () => clearTimeout(hold.current), [])
  const kb = file.size > 1e6 ? `${(file.size / 1e6).toFixed(1)} MB` : `${Math.max(1, Math.round(file.size / 1e3))} KB`
  const ext = file.name.split('.').pop()?.toLowerCase()
  const versionName = name.trim()

  return (
    <ClaviaDialog label="Upload a new version" className="mx-rqf mx-upn" onClose={onClose} busy={busy}>
      {(close) => {
        const go = async (after?: WorkRun) => {
          if (running.current) return
          running.current = true
          const v = { whose: theirs ? ('theirs' as const) : ('ours' as const), name: versionName, comment: comment.trim() }
          const end = await runVersionUpload((reached) => onUpload(v, reached), setRun, after)
          // once the version is in, every step is ticked a moment and the dialog fades out: it
          // stays spent, so a click in the fade cannot add the version twice
          if (end.done) hold.current = setTimeout(close, FINISH_HOLD_MS)
          else running.current = false
        }
        if (run)
          return (
            <>
              <header className="mx-rqf-head">
                <h2 className="pb-dlg-t">Upload v{nextV}</h2>
                {!busy && (
                  <button className="pbv-icon mx-rqf-x" type="button" aria-label="Close" onClick={close}>
                    {X}
                  </button>
                )}
              </header>
              <div className="mx-rqf-body">
                <RunCard
                  work={uploadVersionWork(file, nextV, title, counterparty, versionName)}
                  run={run}
                  beatMs={WAIT.upload.beatMs}
                  slow={WAIT.upload.slow}
                  onRetry={() => void go(run)}
                  onClose={() => setRun(null)}
                />
              </div>
            </>
          )
        return (
          <>
            <header className="mx-rqf-head">
              <h2 className="pb-dlg-t">Upload v{nextV}</h2>
              <button className="pbv-icon mx-rqf-x" type="button" aria-label="Close" onClick={close}>
                {X}
              </button>
            </header>
            <div className="mx-rqf-body">
              <div className="mx-rqf-item">
                <Tile kind="file" ext={ext} />
                <span className="mx-rqf-pick-t">
                  <span className="mx-rqf-pick-n">{file.name}</span>
                  <span className="mx-rqf-pick-s">
                    v{nextV} of {title} · {kb}
                  </span>
                </span>
              </div>
              <label className="mx-rqf-f">
                <span className="mx-rqf-l">Version name</span>
                <span className="mx-cmp-vrow">
                  <span className="mx-cmp-v is-new mx-cmp-vno">v{nextV}</span>
                  <input
                    className="mx-rqf-in mx-cmp-in"
                    type="text"
                    aria-label="Version name"
                    value={name}
                    autoFocus
                    onFocus={(e) => e.currentTarget.select()}
                    onChange={(e) => setName(e.target.value)}
                  />
                </span>
              </label>
              <label className="mx-rqf-f">
                <span className="mx-rqf-l">
                  Comment <span className="mx-rqf-hint">Optional</span>
                </span>
                <textarea
                  className="mx-rqf-in mx-rqf-ta"
                  rows={3}
                  placeholder="What changed in this version? e.g. Took their liability cap, kept our governing law"
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
                      e.preventDefault()
                      void go()
                    }
                  }}
                />
              </label>
            </div>
            <footer className="mx-rqf-foot">
              <button className="pb-btn" type="button" onClick={close}>
                Cancel
              </button>
              <button className="pb-btn pb-btn--primary" type="button" onClick={() => void go()}>
                Upload
              </button>
            </footer>
          </>
        )
      }}
    </ClaviaDialog>
  )
}
