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
    document_title: (document.title?.trim() || UNTITLED_DOCUMENT).slice(0, MAX_TITLE),
    document_url: webAddress(url),
    // the raw url, not the cleaned one, so a document keeps the hash its earlier reviews have
    document_hash: await sha256Hex(url || documentText),
  }
}

// the review automation refuses a longer title or url, and the whole run with it
const MAX_TITLE = 500
const MAX_URL = 2048

/**
 * The url as the review automation accepts it: an http or https address with no spaces, else ''.
 *
 * Office's url is not always one. Word on the web gives a SharePoint path with its spaces left in
 * (".../Shared Documents/NDA.docx") and desktop Word gives a local path ("/Users/ana/NDA.docx",
 * "C:\Users\ana\NDA.docx"). The automation refuses both, and the review fails before it starts
 * ("Workflow execution failed", LB-228). Spaces are escaped; a path that is not a web address is
 * left out, as for a document never saved.
 */
export function webAddress(url: string): string {
  if (!/^https?:\/\//i.test(url)) return ''
  let href: string
  try {
    href = new URL(url).href
  } catch {
    return ''
  }
  return href.length <= MAX_URL ? href : ''
}

/**
 * What a run from a request document's side pane adds to the review's input (LB-550): `request`,
 * the document, the version on show and the request's record. A Word document has none of these,
 * so its run stays the Word add-in's. A request document missing any of them is not named at
 * all rather than half-named: the automation refuses a `request` run without all three.
 */
export function runSource(document: { documentId?: string; requestRowId?: string; version?: number }) {
  const { documentId, requestRowId, version } = document
  if (!documentId || !requestRowId || !version || version < 1) return {}
  return {
    source: 'request' as const,
    document_id: documentId,
    document_version: String(Math.trunc(version)),
    request_id: requestRowId,
  }
}
