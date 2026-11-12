// "v<n> with edits" (LB-459): what a version said after people typed into it in place, before
// the next version was uploaded. `Legal Document | Add` keeps it as a snapshot of the live doc;
// this reads that snapshot (`GET /api/doc/<id>/snapshot?entityVersion=<n>`) and draws it read
// only: nothing is saved, the live doc itself is not read, and the tracked marks are drawn as
// they were stored (people's and Clavia's). The only control is the clean copy, which reads it
// as if every mark were accepted. Compare does not offer it (LB-459 leaves that out).
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { LoaderCircle } from 'lucide-react'
import { useDocApi } from '@/data'
import { failureMessage } from '@/data/callable'
import { readSnapshot, snapshotHtml } from '@/data/docSnapshot'

const EMPTY = 'The edited words came back empty.'

/** Snapshot reads under way or done, by `<artifactId>:<docVersion>`: a snapshot never changes, so one read serves the page. */
const asked = new Map<string, Promise<Record<string, unknown>>>()

export default function SnapshotView({
  artifactId,
  docVersion,
  peoplePlain = false,
  notice = null,
}: {
  artifactId: string
  docVersion: number
  /** the requester side: people's tracked edits are not drawn (Clavia's are), as in their live view; no clean-copy toggle */
  peoplePlain?: boolean
  /** the version's line, drawn under the toolbar rather than over it */
  notice?: ReactNode
}) {
  const { callDoc } = useDocApi()
  const [load, setLoad] = useState<{ k: 'loading' } | { k: 'ready'; html: string } | { k: 'failed'; why: string }>({ k: 'loading' })
  const [clean, setClean] = useState(false)
  const page = useRef<HTMLDivElement | null>(null)

  // the Doc API hook's function changes from render to render: read it from a ref, so the read
  // below runs once per snapshot, not on every render
  const doc = useRef(callDoc)
  doc.current = callDoc
  const read = useCallback(
    async (again = false) => {
      setLoad({ k: 'loading' })
      const key = `${artifactId}:${docVersion}`
      // one read per snapshot, shared by every mount (StrictMode mounts twice); Try again reads anew
      if (again) asked.delete(key)
      let got = asked.get(key)
      if (!got) {
        got = doc.current({ method: 'GET', path: `/api/doc/${artifactId}/snapshot?entityVersion=${docVersion}` })
        asked.set(key, got)
        // a failed read is not kept: the next open reads again
        got.catch(() => asked.delete(key))
      }
      try {
        const body = await got
        const blocks = readSnapshot(body)
        // never a blank page: an answer with no words, or one that is not a document, says so
        if (!blocks?.length) throw new Error(EMPTY)
        setLoad({ k: 'ready', html: snapshotHtml(blocks) })
      } catch (failure) {
        setLoad({ k: 'failed', why: failureMessage(failure, 'The edited words could not be read.') })
      }
    },
    [artifactId, docVersion],
  )

  useEffect(() => {
    void read()
  }, [read])

  // drawn once read: escaped markup from `snapshotHtml`, never the answer as it came
  useEffect(() => {
    if (page.current && load.k === 'ready') page.current.innerHTML = load.html
  }, [load])

  // the version's line shows while the words load and when they cannot, so Show as uploaded is always there
  if (load.k === 'failed')
    return (
      <>
        {notice}
        <div className="rqp-live-bar is-failed" role="alert">
          <span>{load.why === EMPTY ? EMPTY : `The edited words could not be opened: ${load.why}`}</span>
          <button className="mx-link" type="button" onClick={() => void read(true)}>
            Try again
          </button>
        </div>
      </>
    )
  if (load.k === 'loading')
    return (
      <>
        {notice}
        <div className="rqp-live-loading" role="status">
          <LoaderCircle className="rqp-live-spin" size={22} aria-hidden="true" />
          <span>Opening the edited words…</span>
        </div>
      </>
    )
  return (
    <div className="rqp-live-wrap">
      {!peoplePlain && (
        <div className="rqp-tb" role="toolbar" aria-label="Edited words">
          <span className="rqp-tb-grow" />
          <div className="rqp-tb-side">
            <button className="rqp-tb-btn is-wide" type="button" aria-pressed={clean} onClick={() => setClean((v) => !v)}>
              {clean ? 'Show all markup' : 'Show clean copy'}
            </button>
          </div>
        </div>
      )}
      {notice}
      <div className="rqp-live-body">
        <div
          className={`doc-page rqp-page rqp-live${clean ? ' is-clean' : ''}${peoplePlain ? ' is-people-plain' : ''}`}
          ref={page}
          role="document"
          aria-label="Edited words, read only"
        />
      </div>
    </div>
  )
}
