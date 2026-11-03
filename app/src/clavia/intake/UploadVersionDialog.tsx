// Upload a New Version, as the prototype's version menu does it (modules-work.js, the upload
// dialog): the file is picked first, then this names it. Whose version it is is GUESSED from
// the file name and not asked — the counterparty's first name, "markup", "comments" or
// "redline" in it reads as theirs — and that guess only fills the version name, which can be
// changed. A comment, optional, is kept on the version in Activity.
//
// LB-342: the dialog stays open while the upload runs and closes only once the version is in.
// A failed upload or a refused Add leaves it open with the typed name and comment.
import { useRef, useState } from 'react'
import type { IntakeDocument } from '@/clavia/data/intake'
import ClaviaDialog from '@/clavia/shared/ClaviaDialog'
import { Tile } from '@/clavia/shared/cells'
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

/**
 * Run the upload with the dialog marked busy, and close it only when the version went in
 * (LB-342). A false answer or a throw leaves it open, so what was typed is still there.
 */
export async function uploadThenClose(upload: () => Promise<boolean>, close: () => void, setBusy: (busy: boolean) => void): Promise<boolean> {
  setBusy(true)
  let done = false
  try {
    done = await upload()
  } catch {
    done = false
  } finally {
    setBusy(false)
  }
  if (done) close()
  return done
}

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
  /** resolves true once the version is in; false keeps the dialog open with what was typed */
  onUpload: (v: { whose: 'ours' | 'theirs'; name: string; comment: string }) => Promise<boolean>
  onClose: () => void
}) {
  const side = sideOf(counterparty, '')
  const theirs = guessTheirs(file.name, counterparty)
  const nextV = d.versions.length + 1
  const [name, setName] = useState(theirs ? `${side}’s markup` : 'Our revision')
  const [comment, setComment] = useState('')
  const [busy, setBusy] = useState(false)
  // set the moment Upload is pressed, before `busy` re-renders, so a double click uploads once
  const running = useRef(false)
  const kb = file.size > 1e6 ? `${(file.size / 1e6).toFixed(1)} MB` : `${Math.max(1, Math.round(file.size / 1e3))} KB`
  const ext = file.name.split('.').pop()?.toLowerCase()

  return (
    <ClaviaDialog label="Upload a new version" className="mx-rqf mx-upn" onClose={onClose} busy={busy}>
      {(close) => {
        const go = async () => {
          if (running.current) return
          running.current = true
          // once the version is in, the dialog is fading out: it stays spent, so a click in the
          // fade cannot add the version twice
          running.current = await uploadThenClose(
            () => onUpload({ whose: theirs ? 'theirs' : 'ours', name: name.trim(), comment: comment.trim() }),
            close,
            setBusy,
          )
        }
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
              <button className="pb-btn" type="button" disabled={busy} onClick={close}>
                Cancel
              </button>
              <button className="pb-btn pb-btn--primary" type="button" disabled={busy} onClick={() => void go()}>
                {busy ? 'Uploading…' : 'Upload'}
              </button>
            </footer>
          </>
        )
      }}
    </ClaviaDialog>
  )
}
