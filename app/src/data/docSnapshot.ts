// A version's words as they stood after people typed into it in place, before the next version
// was uploaded (LB-459). `Legal Document | Add` keeps them as a snapshot of the live doc, read
// with `GET /api/doc/<id>/snapshot?entityVersion=<n>`. The answer is read the way the live doc
// is (`readFullDoc`), and a few other plain shapes besides, so a small difference in how the
// service wraps it does not leave the page empty. The words are tenant data: they are drawn with
// `blockToHtml`, which escapes everything it does not turn into one of its few tags.

import { blockToHtml, readFullDoc } from '@/data/liveDocMd'

const rec = (v: unknown): Record<string, unknown> => (v && typeof v === 'object' && !Array.isArray(v) ? (v as Record<string, unknown>) : {})

/** The snapshot's blocks, in order, or null when the answer is not a document. */
export function readSnapshot(body: unknown): { id: string; md: string }[] | null {
  const tryDoc = (x: unknown): { id: string; md: string }[] | null => {
    const r = rec(x)
    if (Array.isArray(r.tabs)) return readFullDoc({ doc: r })
    if (Array.isArray(r.blocks)) return readFullDoc({ doc: { tabs: [{ blocks: r.blocks }] } })
    return readFullDoc(x)
  }
  const b = rec(body)
  const found = tryDoc(body) ?? tryDoc(b.snapshot) ?? tryDoc(rec(b.snapshot).doc) ?? tryDoc(b.data) ?? tryDoc(b.result)
  if (found) return found
  // the whole document as one markdown string: its blocks are its paragraphs
  const md = typeof b.markdown === 'string' ? b.markdown : typeof b.content === 'string' ? b.content : null
  if (md === null) return null
  return md
    .replace(/\r\n/g, '\n')
    .split(/\n{2,}/)
    .map((part, i) => ({ id: `s${i}`, md: part }))
    .filter((p) => p.md.trim())
}

/** The snapshot as page markup: every block escaped as the live doc's are. */
export const snapshotHtml = (blocks: { id: string; md: string }[]) => blocks.map((b) => blockToHtml(b.id, b.md)).join('') || '<p><br></p>'
