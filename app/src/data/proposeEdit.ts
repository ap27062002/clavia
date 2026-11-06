// Clavia's proposed edits to a request's document, as the chat carries them (LB-512,
// legal-document.propose-edits-by-chat). Clavia changes a request document only through its
// `propose_edit` tool (`Legal Document | Propose Edit`), which writes tracked changes into the
// document's own live doc. When it proposed something, it posts one message of its own into the
// conversation: a `legal_document` canvas whose `pageInputs` name the request and the document
// (`action: "proposed"`), and an inline card with the same `pageInputs`. The copilot has no
// viewer for that canvas, so the app reads it from the conversation, read back, and opens the
// request's own editor. A refusal posts no canvas: Clavia says why in its reply.
//
// Read the way agentPlaybook.ts reads the playbook canvas. Plain functions, tested without a browser.

/** The canvas the propose_edit tool posts. */
export const PROPOSE_EDIT_CANVAS = 'legal_document'
/** Its `pageInputs.action` when changes were written. */
export const PROPOSED = 'proposed'

export interface ProposedDocument {
  /** the legal_document row */
  documentId: string
  /** the request's number, RQ-… */
  requestNumber: string
  /** the legal_request row */
  requestId?: string
  title?: string
  /** the document's live doc */
  artifactId?: string
  version?: number
  /** how many changes were proposed */
  count?: number
}

/** A message as the conversation read gives it. */
export type ChatMessage = { messageId?: string; createdTime?: number; previewDetails?: unknown; [k: string]: unknown }

/** One proposal in a conversation, with the message that carries it. */
export interface ProposalInChat {
  messageId: string
  at: number
  doc: ProposedDocument
}

const rec = (v: unknown): Record<string, unknown> | null => (v && typeof v === 'object' && !Array.isArray(v) ? (v as Record<string, unknown>) : null)
const str = (v: unknown, max = 200) => (typeof v === 'string' ? v.trim().slice(0, max) : '')
const whole = (v: unknown) => (typeof v === 'number' && Number.isInteger(v) && v >= 0 ? v : undefined)

/** The proposal one message carries, or null: its canvas must be the tool's, say `proposed`, and name a document and a request. */
export function proposalOf(m: ChatMessage): ProposedDocument | null {
  const canvas = rec(rec(m.previewDetails)?.canvas)
  if (canvas?.type !== PROPOSE_EDIT_CANVAS) return null
  const inputs = rec(rec(canvas.props)?.pageInputs)
  if (!inputs || inputs.action !== PROPOSED) return null
  const documentId = str(inputs.documentId, 80)
  const requestNumber = str(inputs.requestNumber, 40).toUpperCase()
  if (!/^[A-Za-z0-9_-]{4,80}$/.test(documentId) || !/^RQ-\d{1,10}$/.test(requestNumber)) return null
  const requestId = str(inputs.requestId, 80)
  const title = str(inputs.title)
  const artifactId = str(inputs.artifactId, 80)
  return {
    documentId,
    requestNumber,
    ...(requestId ? { requestId } : {}),
    ...(title ? { title } : {}),
    ...(artifactId ? { artifactId } : {}),
    ...(whole(inputs.version) !== undefined ? { version: whole(inputs.version) } : {}),
    ...(whole(inputs.count) !== undefined ? { count: whole(inputs.count) } : {}),
  }
}

/**
 * The proposals in a conversation, oldest first by `createdTime` (a conversation read back comes
 * newest first, so its order in the list is not the order they were made, LB-218).
 */
export function proposalsIn(messages: ChatMessage[]): ProposalInChat[] {
  const out: ProposalInChat[] = []
  for (const m of messages) {
    const doc = m.messageId ? proposalOf(m) : null
    if (doc) out.push({ messageId: m.messageId!, at: m.createdTime ?? 0, doc })
  }
  return out.sort((a, b) => a.at - b.at)
}

/** The newest proposal, the one a reopened chat opens. */
export const latestProposal = (messages: ChatMessage[]): ProposalInChat | undefined => proposalsIn(messages).at(-1)

/** A key for one proposal, so it is acted on once. */
export const proposalKey = (p: ProposalInChat) => `${p.messageId}:${p.doc.documentId}`

/** Where "Open RQ-…" goes: the request page, this document on show. */
export const requestDocumentHref = (requestNumber: string, documentId: string) =>
  `/intake/${encodeURIComponent(requestNumber)}?doc=${encodeURIComponent(documentId)}`
