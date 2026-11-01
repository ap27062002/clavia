import { UNTITLED_DOCUMENT } from '@/word/office'

/** What the review automation is told about the open document, beside its text. */
export interface DocumentIdentity {
  document_title: string
  /** '' for a document Office gives no url for. */
  document_url: string
  document_hash: string
}

/** SHA-256 of the text, as 64 lower-case hex characters (Web Crypto). */
export async function sha256Hex(text: string): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text))
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, '0')).join('')
}

/**
 * The open document's title, url and hash.
 *
 * WHY THE HASH: the automation keeps ONE review row (OBJ_lb_contract, source 'word') per
 * document, per playbook and per reader, found by this hash, so running the playbook again on
 * the same document updates that row instead of adding another. So the hash has to name the
 * DOCUMENT, not what it says today: it is the url's when Office has one, which stays put while
 * the text is edited between runs. Only a document with no url (never saved, or outside Word)
 * falls back to its text, which is the best name it has.
 */
export async function documentIdentity(
  documentText: string,
  document: { url?: string; title?: string },
): Promise<DocumentIdentity> {
  const url = document.url?.trim() ?? ''
  return {
    document_title: document.title?.trim() || UNTITLED_DOCUMENT,
    document_url: url,
    document_hash: await sha256Hex(url || documentText),
  }
}
