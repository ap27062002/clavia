// A version's stored text, drawn AS TEXT (a document's content is tenant data): a saved comparison
// from its marks, otherwise its paragraphs, otherwise why there are none. One component for both
// settings of the DOCUMENT_EDITING switch: on, the paragraphs are plain, as on main; off (view only),
// their tracked changes are always shown, red and green (TrackedLine, 2026-11-12).
import type { Ref } from 'react'
import type { RedlineRow } from './redlineMarks'
import type { LiveVersion } from './requestDocuments'
import { TrackedLine } from './TrackedLine'
import OpeningNote from '@/clavia/shared/OpeningNote'

/** One paragraph of a saved comparison, as the reference paints it (`paintComparison`): a
 *  heading stays a heading, and `rqp-rl` gives the struck and new words their tint. */
export function RedlineLine({ row }: { row: RedlineRow }) {
  // screen readers do not announce <del>/<ins>: `.rqp-rl` gives each a hidden spoken label in CSS,
  // which stays out of the page's text (a comment's quote, a selection)
  const marks = row.spans.map((sp, j) => (sp.k === 'del' ? <del key={j}>{sp.s}</del> : sp.k === 'ins' ? <ins key={j}>{sp.s}</ins> : sp.s))
  // the document's headings sit under the page's own h1, so they are drawn one level down
  if (row.t === 'h1') return <h2 className="doc-h1 rqp-rl">{marks}</h2>
  if (row.t === 'h2' || row.t === 'h3') return <h3 className="doc-h2 rqp-rl">{marks}</h3>
  return <p className="doc-p rqp-rl">{marks}</p>
}

export function VersionText({
  ver,
  blocks,
  loading,
  tracked,
  pageRef,
}: {
  ver: LiveVersion
  /** the version's paragraphs: sent with the documents list, or read when its Word file failed (LB-580) */
  blocks: { v: string }[] | undefined
  /** those words are being read */
  loading: boolean
  /** tracked changes drawn as marks (view only), or the stored text as it is (the editor's setting) */
  tracked: boolean
  pageRef?: Ref<HTMLDivElement>
}) {
  const redline = ver.redline
  return (
    <div className="doc-page rqp-page" ref={pageRef}>
      {/* a saved comparison: only its <del>/<ins> marks are read, the words stay text */}
      {redline?.map((row, i) => (
        <RedlineLine key={`r${i}`} row={row} />
      ))}
      {/* stored text, rendered AS TEXT; with the switch off its tracked changes are shown: only the
          <ins>/<del> marks are read (TrackedLine) */}
      {!redline?.length &&
        (blocks ?? []).map((b, i) =>
          tracked ? (
            <TrackedLine key={i} v={b.v} />
          ) : (
            <p key={i} className="doc-p">
              {b.v}
            </p>
          ),
        )}
      {!blocks?.length && !redline?.length &&
        (loading ? (
          <OpeningNote text="Reading the words of this version…" />
        ) : (
          <p className="doc-p">
            {ver.note ?? (ver.file ? `This version is the file “${ver.file}”. Download it to read it.` : 'This version has no text to show.')}
          </p>
        ))}
    </div>
  )
}
