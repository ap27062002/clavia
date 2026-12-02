// A stored file's bytes, by its file details: POST /api/file/signed-url {fileDetails}, then the address it answers.
//
// The platform's own screens do the same (unify-apps/www, context-graphs useRecordSignedUrl: `getSignedUrlForFile`
// with `{ fileDetails }`, reading `url` off the answer). Since 2026-07 that `url` is a relative
// `/api/file/download/<id>?…` path on the platform, so it is fetched from the platform with the session, as every
// hand-rolled call in this app is (chatShare.ts `post`: VITE_ENTITY_API_BASE, the app's headers, its credentials).
//
// The answered address is resolved BEFORE it is judged, as the browser's fetch would resolve it: a string check on
// its first characters lets `/\evil.com/x` or `/<tab>/evil.com/x` through, which the URL parser reads as another host.
// Only an address on the platform's own origin, under /api/file/, gets the session and the app's headers (its
// credential included). Any other host must be https:, and is fetched with no cookies, no app headers and no
// referrer. Anything else is refused.
//
// Every failure is a TemplateError('failed') with words a person can read; the HTTP status rides along for the logs.
//
// First used by the Templates Download (LB-1552): Legal Template | Word answers `data.file`, the made .docx.
import { TemplateError } from '@/clavia/templates/api/_shared'
import { appHeaders } from './appHeaders'

const API_BASE = import.meta.env.VITE_ENTITY_API_BASE || ''
const FETCH_CREDENTIALS: RequestCredentials = API_BASE ? 'include' : 'same-origin'

/** The words when the file could not be fetched. */
export const FILE_FAILED = 'The Word file could not be fetched. Try again.'
/** The words when the session is gone or the file service says no (401, 403). */
export const FILE_NOT_ALLOWED = 'You are signed out, or may not fetch this file. Sign in again, then try again.'

/** A failed file step: the screens' 'failed', the words, and the HTTP status for the logs. */
export type FileFailure = TemplateError & { status?: number; step: 'signed-url' | 'file' }

function failure(step: FileFailure['step'], status?: number, message = FILE_FAILED): FileFailure {
  const words = status === 401 || status === 403 ? FILE_NOT_ALLOWED : message
  return Object.assign(new TemplateError('failed', words), { step, ...(status !== undefined ? { status } : {}) })
}

/** The platform address the signed-url call answers for these file details. Throws a FileFailure when there is none. */
export async function signedUrlFor(fileDetails: unknown): Promise<string> {
  let response: Response
  try {
    response = await fetch(`${API_BASE}/api/file/signed-url`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...appHeaders() },
      credentials: FETCH_CREDENTIALS,
      body: JSON.stringify({ fileDetails }),
    })
  } catch {
    throw failure('signed-url')
  }
  if (!response.ok) throw failure('signed-url', response.status)
  let answer: unknown
  try {
    const text = await response.text()
    answer = text ? JSON.parse(text) : undefined
  } catch {
    throw failure('signed-url', response.status)
  }
  const url = (answer as { url?: unknown } | null | undefined)?.url
  if (typeof url !== 'string' || !url) throw failure('signed-url', response.status)
  return url
}

/** The platform's own origins: the API base's, and this page's (the tenant when deployed, the proxy in dev). */
function platformOrigins(): string[] {
  const out: string[] = []
  if (globalThis.location?.origin) out.push(globalThis.location.origin)
  if (API_BASE) {
    try {
      out.push(new URL(API_BASE).origin)
    } catch {
      // a relative API base is this page's origin, already in the list
    }
  }
  return out
}

/**
 * How one answered address is fetched. Resolved against the platform first, then judged: the platform's own origin
 * under /api/file/ gets the session and the app's headers; another host only over https:, with no cookies, no app
 * headers and no referrer. Anything else throws.
 */
export function signedFileRequest(url: string): [string, RequestInit] {
  const base = API_BASE || globalThis.location?.origin
  let at: URL
  try {
    at = new URL(url, base)
  } catch {
    throw failure('file')
  }
  if (platformOrigins().includes(at.origin)) {
    if (!at.pathname.startsWith('/api/file/')) throw failure('file')
    return [at.href, { credentials: FETCH_CREDENTIALS, headers: appHeaders() }]
  }
  if (at.protocol !== 'https:') throw failure('file')
  return [at.href, { credentials: 'omit', referrerPolicy: 'no-referrer' }]
}

/** The bytes of a stored file, by its file details. Throws a FileFailure when the address or the file cannot be read. */
export async function signedFileBlob(fileDetails: unknown): Promise<Blob> {
  const [address, init] = signedFileRequest(await signedUrlFor(fileDetails))
  let response: Response
  try {
    response = await fetch(address, init)
  } catch {
    throw failure('file')
  }
  if (!response.ok) throw failure('file', response.status)
  try {
    return await response.blob()
  } catch {
    throw failure('file', response.status)
  }
}
