// The read side of the web document host (LB-546, part of LB-541): a request's document, read
// through `Legal Document | Doc API` the way the Documents tab's editor reads it
// (clavia/intake/LiveDocEditor.tsx). The writes follow in LB-547 to LB-549.
//
// The text is the blocks' words, in order, one block per line. They are read from each block's
// markdown (./docText.ts), not from the outline's `text`, which keeps a tracked change's raw
// tags (LB-548). The outline gives each block's type and hash: every later edit names the block
// and its hash as they were read (data/liveDoc.ts: a replace with no guard is refused).

import type { LegalDocumentDocApiInput } from '@/data/automationTypes'
import { readOutline, type LiveBlock } from '@/data/liveDoc'
import { readFullDoc } from '@/data/liveDocMd'

import type { DocumentSource, HostResult } from '../types'
import { writableBlock, type WritableBlock } from './replace'

/** One call to the Doc API, as `useDocApi().callDoc` makes it. */
export type CallDoc = (input: LegalDocumentDocApiInput) => Promise<Record<string, unknown>>

/** The request document a review or a chat is about. */
export interface WebDocument {
  /** the `legal_document` id */
  id: string
  title: string
  /** the request it belongs to (`RQ-…`), for its address */
  requestId: string
  /** the request's record id (`legal_request`), which a playbook run is stored against */
  requestRowId?: string
  /** the version on show: its stored number */
  version?: number
  /** the editable doc behind it; absent for a document added before editing was ready */
  artifactId?: string
}

/** What `readText` hands back in `data` when it read the document. */
export interface WebText {
  text: string
  revision: number
  blocks: LiveBlock[]
}

/** The prototype's `unreadable` state, in its words. */
export const UNREADABLE = "Can't read this document."

/** The document as read for a review or an edit: one revision, every block's words and markdown. */
export interface WebDoc {
  revision: number
  blocks: (LiveBlock & WritableBlock)[]
}

/**
 * The document's blocks, read at one revision: their markdown (`GET /api/doc/<id>`) and their
 * type and hash (`…/outline`). The two reads are made together; when someone saved between
 * them, they are made once more, and a document that keeps moving answers null.
 */
export async function readWebDoc(callDoc: CallDoc, artifactId: string): Promise<WebDoc | null> {
  for (let attempt = 0; attempt < 2; attempt++) {
    const [fullBody, outlineBody] = await Promise.all([
      callDoc({ method: 'GET', path: `/api/doc/${artifactId}` }),
      callDoc({ method: 'GET', path: `/api/doc/${artifactId}/outline` }),
    ])
    const full = readFullDoc(fullBody)
    const outline = readOutline(outlineBody)
    if (!full || !outline) return null
    if (fullBody.revision !== outline.revision) continue
    const kind = new Map(outline.blocks.map((b) => [b.id, b]))
    const blocks = full.map(({ id, md }) => {
      const o = kind.get(id)
      const w = writableBlock(id, md, o?.hash ?? '')
      return { ...w, type: o?.type ?? 'paragraph', level: o?.level }
    })
    return { revision: outline.revision, blocks }
  }
  return null
}

/**
 * The document's plain text. A document with no editable doc behind it (only the uploaded
 * .docx) cannot be read here, and says so rather than reviewing nothing.
 */
export async function readWebText(callDoc: CallDoc, doc: Pick<WebDocument, 'artifactId'>): Promise<HostResult> {
  if (!doc.artifactId) return { ok: false, error: UNREADABLE, data: null }
  let read: WebDoc | null
  try {
    read = await readWebDoc(callDoc, doc.artifactId)
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : UNREADABLE, data: null }
  }
  if (!read) return { ok: false, error: UNREADABLE, data: null }
  const blocks: LiveBlock[] = read.blocks.map((b) => ({ id: b.id, type: b.type, level: b.level, text: b.text, hash: b.hash }))
  const data: WebText = { text: blocks.map((b) => b.text).join('\n'), revision: read.revision, blocks }
  return { ok: true, error: null, data }
}

/**
 * Where the document lives, as the review names it. The url is the document's own address on
 * the request page, without a version, so it stays put across versions and edits: the review
 * automation finds its one row per document, playbook and reader by the url's hash
 * (review/logic/documentHash.ts), just as it does with Word's file url.
 */
export function webSource(doc: WebDocument, origin = globalThis.location?.origin ?? ''): DocumentSource {
  const query = new URLSearchParams({ tab: 'docs', doc: doc.id })
  return {
    url: `${origin}/intake/${encodeURIComponent(doc.requestId)}?${query}`,
    title: doc.title,
    documentId: doc.id,
    requestId: doc.requestId,
    requestRowId: doc.requestRowId,
    version: doc.version,
  }
}
