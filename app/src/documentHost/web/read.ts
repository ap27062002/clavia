// The read side of the web document host (LB-546, part of LB-541): a request's document, read
// through `Legal Document | Doc API` the way the Documents tab's editor reads it
// (clavia/intake/LiveDocEditor.tsx). The writes follow in LB-547 to LB-549.
//
// The text is the outline's blocks, in order, one per line. The blocks themselves (ids and
// hashes) come back beside it, because every later edit names the block and its hash as they
// were read (data/liveDoc.ts: a replace with no guard is refused).

import type { LegalDocumentDocApiInput } from '@/data/automationTypes'
import { readOutline, type LiveBlock } from '@/data/liveDoc'

import type { DocumentSource, HostResult } from '../types'

/** One call to the Doc API, as `useDocApi().callDoc` makes it. */
export type CallDoc = (input: LegalDocumentDocApiInput) => Promise<Record<string, unknown>>

/** The request document a review or a chat is about. */
export interface WebDocument {
  /** the `legal_document` id */
  id: string
  title: string
  /** the request it belongs to (`RQ-…`) */
  requestId: string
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

/**
 * The document's plain text from its outline. A document with no editable doc behind it (only
 * the uploaded .docx) cannot be read here, and says so rather than reviewing nothing.
 */
export async function readWebText(callDoc: CallDoc, doc: Pick<WebDocument, 'artifactId'>): Promise<HostResult> {
  if (!doc.artifactId) return { ok: false, error: UNREADABLE, data: null }
  let body: Record<string, unknown>
  try {
    body = await callDoc({ method: 'GET', path: `/api/doc/${doc.artifactId}/outline` })
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : UNREADABLE, data: null }
  }
  const outline = readOutline(body)
  if (!outline) return { ok: false, error: UNREADABLE, data: null }
  const data: WebText = {
    text: outline.blocks.map((b) => b.text).join('\n'),
    revision: outline.revision,
    blocks: outline.blocks,
  }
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
    version: doc.version,
  }
}
