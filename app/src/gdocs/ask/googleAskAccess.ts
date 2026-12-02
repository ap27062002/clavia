// Ask Clavia's document tools on the open Google Doc (LB-1077): the request document's tools
// (documentHost/web/askTools.ts, the same names and inputs word.js registers for Word), reading the
// Google Doc through the sidebar's transport instead of the Doc API.
//
// Read-only, as on a request document: `propose_doc_edits` only checks each proposal against the
// document and hands it back as a card; nothing is written until the person presses Apply, and
// Apply goes through the Google host's apply (googleDocsHost.ts), which writes a Google suggestion
// in their name, as the playbook review's Apply does.

import { addProposalCards, droppedWordings, proposalCardsFrom } from '@/ask/clauseCard/proposalCards'
import type { DocumentHost } from '@/documentHost/types'
import { ASK_TOOLS, type AskTool, type ProposedEdit } from '@/documentHost/web/askTools'
import type { WebDoc } from '@/documentHost/web/read'

import { isDocsError, type DocsTransport } from '../bridge/transport'
import { INLINE } from '../engine/apply'
import type { DocsDocument } from '../engine/docsApi'
import { classifyFailure, errorText } from '../engine/errors'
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

/** Each `propose_doc_edits` run with no call id (a test, a direct run) gets its own key. */
let unnamedRuns = 0

/**
 * `propose_doc_edits` on the Google Doc: the request document's check, and then the edits that
 * passed kept as clause cards for the pane to draw (google-docs-add-on.ask-clavia.r.edits-come-as-
 * clause-cards; see ask/clauseCard/proposalCards.ts).
 */
function proposeOnGoogle(tool: AskTool): AskTool {
  return {
    ...tool,
    description: PROPOSE_ON_GOOGLE,
    run: async (input, doc, call) => {
      const answer = await tool.run(input, doc, call)
      if (!answer.success) return answer
      const edits = (answer.result as { edits?: (ProposedEdit & { id: string })[] }).edits ?? []
      unnamedRuns += 1
      if (edits.length) addProposalCards(proposalCardsFrom(call?.toolCallId ?? `run-${String(unnamedRuns)}`, edits))
      // a card has three places for wordings: the agent is told which edits lost some
      const dropped = edits.flatMap((edit) => (droppedWordings(edit) ? [{ id: edit.id, dropped: droppedWordings(edit) }] : []))
      if (!dropped.length) return answer
      return {
        ...answer,
        result: {
          ...(answer.result as Record<string, unknown>),
          dropped_alternatives: dropped,
          dropped_note: 'A card shows at most three wordings (new_text and the first two alternatives); the rest were not shown to the person.',
        },
      }
    },
  }
}

/** The request document's tools, with the two descriptions that name the surface said for Google Docs, and verify_doc. */
export const GOOGLE_ASK_TOOLS: AskTool[] = [
  ...ASK_TOOLS.map((tool) => {
    if (tool.name === 'propose_doc_edits') return proposeOnGoogle(tool)
    if (tool.name === 'get_doc_selection') return { ...tool, description: SELECTION_ON_GOOGLE }
    return tool
  }),
  // the one more read-only tool of word.js's that Google can answer; the direct-edit ones stay out
  GOOGLE_VERIFY_DOC,
]

/**
 * The open Google Doc as the Ask tools read it. Each read is a fresh SUGGESTIONS_INLINE `get`, so
 * the tools see the other side's suggestions, with the comments asked for too (WITH_COMMENTS).
 * The selection is the host's polled one (Google sends no event when it moves), followed while the access lives; `stop` lets it go.
 */
export function googleAskDocAccess(
  docs: DocsTransport | undefined,
  host: Pick<DocumentHost, 'onSelection' | 'source'>,
): ModelAccess & { snapshot: () => Promise<GoogleTurnSnapshot>; stop: () => void } {
  let selected = ''
  let title = host.source().title || 'Google Doc'
  let commentsRefused = false
  // the comments of the latest read, for get_doc_overview (askTools.ts comments)
  let lastComments: GoogleComment[] | undefined
  const stop = host.onSelection((text) => {
    selected = text
  })
  const fetch = async (): Promise<DocsDocument> => {
    // thrown, not null: null is the request page's "no editable copy", which is not this
    if (!docs) throw new Error(NOT_CONNECTED)
    let document: DocsDocument
    const first = commentsRefused ? INLINE : WITH_COMMENTS
    try {
      document = await docs.get(first)
    } catch (error) {
      // A read Google never answered is not asked again here: the watchdog has already asked the
      // whole call again while this one waited (clientTools.ts, clientToolWatchdog.ts). A read Google
      // refused is asked once more, without the comments, which Google may not allow on every
      // document; a second refusal is the tool's failure, in Google's own words
      // (google-docs-add-on.ask-clavia.r.a-document-tool-that-fails-or-stalls).
      if (classifyFailure(error) === 'unanswered') throw readFailed(error)
      document = await docs.get(INLINE).catch((again: unknown) => {
        throw readFailed(again)
      })
      // the plain read went where the one with comments did not: the comments are not asked for
      // again while this tab is open, so each read is one call, and <doc_state> says "not read here"
      // Only a refusal that says what Google will not do (400, 403, 404) stops the comments; a busy
      // Google (429, 5xx) or a refusal with no status is asked with them again next time
      if (first === WITH_COMMENTS && refusesComments(error)) commentsRefused = true
    }
    if (document.title) title = document.title
    lastComments = commentsOf(document)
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
    comments: () => lastComments,
    stop,
  }
}

/** A refusal of the read with comments that will not change by asking again. */
const refusesComments = (error: unknown) => isDocsError(error) && (error.status === 400 || error.status === 403 || error.status === 404)

/** Ask reads the comments too, so <doc_state> lists them (Code.gs passes the option through). */
export const WITH_COMMENTS = { ...INLINE, commentsViewMode: 'COMMENTS_VIEW_MODE_INCLUDED' } as const

/**
 * A failed read as the tool says it: Google's own reason, phrased as the Playbook tab says it
 * (review/session/useReviewSession.ts), so the agent can tell the person what Google said.
 */
export function readFailed(error: unknown): Error {
  const status = isDocsError(error) && error.status !== undefined ? ` (status ${String(error.status)})` : ''
  return new Error(`Could not read the document from Google Docs: ${errorText(error).replace(/\.$/, '')}${status}.`)
}

/** The comments a read listed, by author; undefined when it listed none at all (a read without them, or Google left them out). */
function commentsOf(document: DocsDocument): GoogleComment[] | undefined {
  if (!document.comments) return undefined
  return document.comments.map((thread) => ({
    author: thread.headPost?.author?.displayName ?? '',
    text: thread.headPost?.content ?? '',
  }))
}
