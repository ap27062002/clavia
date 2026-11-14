// A version of a request's document, VIEW ONLY: the Word file `docxChoice` picks, drawn as Word
// draws it (DocxView). Shared by the request page's document pane and the request-document panel
// beside a chat (LB-512), so both show the same file. When the file on show lacks words the app
// has, a line says so; its button makes a Word file with them, on the click only. When the file
// cannot be fetched or drawn, the viewer says why and `fallback` (the version's words) shows under
// it (LB-580: words when the Word preview fails).
import { useState, type ReactNode } from 'react'
import type { IntakeDocument } from '@/clavia/data/intake'
import type { LiveVersion } from '@/clavia/intake/requestDocuments'
import { docxChoice, liveDocOf, paneBody, useVersionDocx, type DocxChoice } from '@/clavia/intake/versionDocx'
import { DocxView, isDocxFailure, type DocxViewState } from '@/clavia/shared/docxView/DocxView'

export default function VersionDocxView({
  doc,
  ver,
  latest,
  label,
  userId,
  withEdits = false,
  again,
  title,
  fallback,
  onState,
  choice: picked,
}: {
  /** the file the page already picked for this version (`viewPane`), so it is not picked twice */
  choice?: DocxChoice
  doc: IntakeDocument
  ver: LiveVersion
  latest: boolean
  /** how the page names the version: "v3" */
  label: string
  /** the signed-in person: a made file carries only the threads they may read, so it is kept per person */
  userId: string | undefined
  withEdits?: boolean
  /** changes when the documents are read again, so the newest version is looked at again */
  again?: unknown
  title?: string
  /** what is shown when the version has no Word file, none made yet, or the file cannot be drawn (its stored text, or why there is none) */
  fallback: ReactNode
  onState?: (state: DocxViewState['k']) => void
}) {
  const choice = picked ?? docxChoice({ doc, ver, latest, withEdits })
  const view = useVersionDocx(choice, { documentId: doc.id, artifactId: liveDocOf({ doc, ver, latest }), userId, label, again })
  // the file whose drawing failed: its words show under the viewer's line (LB-580)
  const [failedUrl, setFailedUrl] = useState<string | null>(null)
  if (choice.k === 'none') return <>{fallback}</>
  return (
    <>
      {view.buildError ? (
        <div className="rqp-live-bar is-failed docx-view-behind" role="alert">
          <span>{view.buildError}</span>
          <button className="mx-link" type="button" disabled={view.building} onClick={view.build}>
            Try again
          </button>
        </div>
      ) : (
        view.behind && (
          <div className="rqp-live-bar is-ro docx-view-behind" role="note">
            <span>{view.behind.line}</span>
            <button className="mx-link" type="button" disabled={view.building} onClick={view.build}>
              {view.building ? 'Making the Word file…' : view.behind.action}
            </button>
          </div>
        )
      )}
      {paneBody(view) === 'file' && view.url ? (
        <>
          <DocxView
            key={view.url}
            url={view.url}
            title={title}
            from={view.from}
            onState={(k) => {
              setFailedUrl(isDocxFailure(k) ? (view.url ?? null) : null)
              onState?.(k)
            }}
          />
          {failedUrl === view.url && fallback}
        </>
      ) : paneBody(view) === 'text' ? (
        // no Word file yet: the version's stored text, read only, until one is made
        fallback
      ) : (
        <div className="docx-view docx-view--note" data-state="loading">
          <p className="docx-preview-note">Opening the document…</p>
        </div>
      )}
    </>
  )
}
