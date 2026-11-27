// Ask Clavia's document tools on the open Google Doc (LB-1077): the request document's tools
// (documentHost/web/askTools.ts, the same names and inputs word.js registers for Word), reading the
// Google Doc through the sidebar's transport instead of the Doc API.
//
// Read-only, as on a request document: `propose_doc_edits` only checks each proposal against the
// document and hands it back as a card; nothing is written until the person presses Apply, and
// Apply goes through the Google host's apply (googleDocsHost.ts), which writes a Google suggestion
// in their name, as the playbook review's Apply does.

import type { DocumentHost } from '@/documentHost/types'
import { ASK_TOOLS, type AskTool } from '@/documentHost/web/askTools'
import type { WebDoc } from '@/documentHost/web/read'

import type { DocsTransport } from '../bridge/transport'
import { INLINE } from '../engine/apply'
import type { DocsDocument } from '../engine/docsApi'
import { readModel } from '../engine/model/readModel'
import type { GoogleComment, GoogleTurnSnapshot } from './googleTurnContext'
import { GOOGLE_VERIFY_DOC, type ModelAccess } from './googleVerifyDoc'
import { googleWebDoc } from './googleWebDoc'

export const NOT_CONNECTED = "Can't read the Google Doc: the sidebar is not connected to Google Docs. Ask the person to reopen Clavia from the Extensions menu."

/** The propose tool's description, said for Google Docs: Apply writes a suggestion, not a tracked change. */
const PROPOSE_ON_GOOGLE =
  "Stage language changes for the person to review BEFORE the Google Doc changes. Each proposed diff is shown as its own card with Apply and Dismiss; nothing is written until they press Apply, and Apply writes a Google Docs suggestion in their name. In Google Docs this is the ONLY way to change the words: there is no edit_doc_text or execute_office_js. Each old_text must appear exactly once in the document (validated now; failing edits come back in invalid_edits to re-propose). Keep old_text to the words that change plus enough context to be unique. Use alternatives on one edit when there are several phrasings."

/** The selection tool's description, said for the Google Doc beside the sidebar. */
const SELECTION_ON_GOOGLE =
  'READ. What the person has selected in the Google Doc right now, and the paragraphs it is in. Use it to resolve "this paragraph", "the selected text", "here" or "this clause". An empty selection is an answer: nothing is selected.'

/** The request document's tools, with the two descriptions that name the surface said for Google Docs, and verify_doc. */
export const GOOGLE_ASK_TOOLS: AskTool[] = [
  ...ASK_TOOLS.map((tool) => {
    if (tool.name === 'propose_doc_edits') return { ...tool, description: PROPOSE_ON_GOOGLE }
    if (tool.name === 'get_doc_selection') return { ...tool, description: SELECTION_ON_GOOGLE }
    return tool
  }),
  // the one more read-only tool of word.js's that Google can answer; the direct-edit ones stay out
  GOOGLE_VERIFY_DOC,
]

/**
 * The open Google Doc as the Ask tools read it. Each read is a fresh SUGGESTIONS_INLINE `get`, so
 * the tools see the other side's suggestions. The selection is the host's polled one (Google
 * sends no event when it moves), followed while the access lives; `stop` lets it go.
 */
export function googleAskDocAccess(
  docs: DocsTransport | undefined,
  host: Pick<DocumentHost, 'onSelection' | 'source'>,
): ModelAccess & { snapshot: () => Promise<GoogleTurnSnapshot>; stop: () => void } {
  let selected = ''
  let title = host.source().title || 'Google Doc'
  const stop = host.onSelection((text) => {
    selected = text
  })
  const fetch = async (): Promise<DocsDocument> => {
    // thrown, not null: null is the request page's "no editable copy", which is not this
    if (!docs) throw new Error(NOT_CONNECTED)
    // a read Google failed is asked once more before the tool answers it as a failure
    // (google-docs-add-on.ask-clavia.r.a-document-tool-that-fails-or-stalls)
    const document = await docs.get(INLINE).catch(() => docs.get(INLINE))
    if (document.title) title = document.title
    return document
  }
  return {
    title: () => title,
    read: async (): Promise<WebDoc> => googleWebDoc(readModel(await fetch())),
    model: async () => readModel(await fetch()),
    /** One read for a turn's context blocks (./googleTurnContext.ts): the document, and its comments when Google sent them. */
    snapshot: async (): Promise<GoogleTurnSnapshot> => {
      const document = await fetch()
      return { title, doc: googleWebDoc(readModel(document)), comments: commentsOf(document) }
    },
    selection: () => selected,
    stop,
  }
}

/** The comments a read listed, by author; undefined when it listed none at all (Google's Docs read leaves them out). */
function commentsOf(document: DocsDocument): GoogleComment[] | undefined {
  if (!document.comments) return undefined
  return document.comments.map((thread) => ({
    author: thread.headPost?.author?.displayName ?? '',
    text: thread.headPost?.content ?? '',
  }))
}
