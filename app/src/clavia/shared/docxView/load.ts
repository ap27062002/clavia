// Fetching a .docx for the viewer, with the platform's size limits (unify-apps/www,
// DocViewer/registry.ts and hooks/useDocSource.ts): the file size is checked from content-length
// before the body is read, the body is read with a hard ceiling, and the markup is weighed before
// docx-preview parses it, because the render cost follows the markup, not the file size.
import type JSZip from 'jszip'
import { docxMarkupBytes } from './docxMarkupBytes'
import { OVER_LIMIT_MESSAGE, readBodyWithLimit } from './readBodyWithLimit'

const MB = 1024 * 1024
/** The platform's DOCX_MAX: a memory ceiling (bytes once, ~1.33x again as base64 in the frame). */
export const DOCX_MAX = 50 * MB
/** The platform's DOCX_MARKUP_MAX: uncompressed xml, what docx-preview's work follows. */
export const DOCX_MARKUP_MAX = 50 * MB

/**
 * Every part of the file once inflated: what the frame holds (the markup parsed, the media as
 * base64). Not a platform number: the declared sizes in the zip can lie, so the real bytes are
 * measured while unzipping (review of PR #478, 2026-11-13).
 */
export const DOCX_INFLATED_MAX = 100 * MB

/** Why a file cannot be shown, as the viewer says it. */
export type LoadRefusal = 'too-large' | 'empty-file' | 'gone'

export class DocxLoadError extends Error {
  readonly reason: LoadRefusal
  constructor(reason: LoadRefusal, message: string) {
    super(message)
    this.reason = reason
  }
}

// A file is stored either as a path on this platform (`/api/file/…`) or as a full tenant URL
// (`https://<tenant>/auth/file/asset/download/…`, on seeded rows). The platform's own file paths
// are fetched from THIS origin, which is the tenant when deployed and the proxy in dev; any other
// address is fetched without the session's cookies, so they never go to another host.
export function fileRequest(url: string): [string, RequestInit] {
  const own = /^\/(api|auth)\//
  if (own.test(url)) return [url, { credentials: 'include' }]
  try {
    const u = new URL(url)
    if (own.test(u.pathname)) return [u.pathname + u.search, { credentials: 'include' }]
  } catch {
    // not a URL at all: let fetch report it
  }
  return [url, { credentials: 'omit' }]
}

// `Number('')` and `Number(null)` are both 0: a missing header and an empty file are told apart
function contentLength(header: string | null): number | undefined {
  if (header === null || header.trim() === '') return undefined
  const size = Number(header)
  return Number.isFinite(size) && size >= 0 ? size : undefined
}

/** The weighed bytes of the .docx at `url`, or a DocxLoadError saying why it will not be shown. */
export async function loadDocx(url: string, signal?: AbortSignal): Promise<ArrayBuffer> {
  const [address, init] = fileRequest(url)
  const res = await fetch(address, { ...init, signal })
  // a deleted or moved file: Try again cannot bring it back
  if (res.status === 404 || res.status === 410) throw new DocxLoadError('gone', 'The file for this version is no longer available.')
  if (!res.ok) throw new Error(`the file answered ${res.status}`)
  const size = contentLength(res.headers.get('content-length'))
  if (size !== undefined && size > DOCX_MAX) throw new DocxLoadError('too-large', 'This document is over 50 MB, too large to show here.')
  if (size === 0) throw new DocxLoadError('empty-file', 'This file is empty.')
  let buffer: ArrayBuffer
  try {
    buffer = await readBodyWithLimit(res, DOCX_MAX)
  } catch (failure) {
    if ((failure as Error).message === OVER_LIMIT_MESSAGE) throw new DocxLoadError('too-large', 'This document is over 50 MB, too large to show here.')
    throw failure
  }
  if (buffer.byteLength === 0) throw new DocxLoadError('empty-file', 'This file is empty.')
  // an archive the reader cannot make sense of is left to docx-preview, which reports it as unreadable
  if ((docxMarkupBytes(buffer) ?? 0) > DOCX_MARKUP_MAX) throw new DocxLoadError('too-large', TOO_MUCH)
  // the declared sizes are only a quick first look: what the parts really inflate to is measured
  await inflatedBytes(buffer, { all: DOCX_INFLATED_MAX, markup: DOCX_MARKUP_MAX })
  return buffer
}

const TOO_MUCH = 'This document has too much in it to show here.'

interface InflateStream {
  on(event: 'data', f: (chunk: Uint8Array) => void): InflateStream
  on(event: 'error', f: (e: unknown) => void): InflateStream
  on(event: 'end', f: () => void): InflateStream
  pause(): InflateStream
  resume(): InflateStream
}
interface Streamable {
  internalStream(type: 'uint8array'): InflateStream
}

/**
 * What every part of a .docx really inflates to (`all`), and its xml parts alone (`markup`),
 * measured chunk by chunk while unzipping. It stops, with a DocxLoadError, the moment either passes
 * its limit, so a part that inflates far past what it declares is never inflated whole. Undefined
 * when the bytes are not a zip it can read.
 */
export async function inflatedBytes(buffer: ArrayBuffer, limits: { all: number; markup: number }): Promise<{ all: number; markup: number } | undefined> {
  // loaded on use: the zip reader stays out of the app's first download
  const { default: Zip } = await import('jszip')
  let zip: JSZip
  try {
    zip = await Zip.loadAsync(buffer)
  } catch {
    // not a zip it can read: left to docx-preview, which says it cannot read the file
    return undefined
  }
  const seen = { all: 0, markup: 0 }
  for (const entry of Object.values(zip.files)) {
    if (entry.dir) continue
    // every xml-like part is parsed: .xml in any case, and the .rels relationship parts
    const markup = /\.(xml|rels)$/i.test(entry.name)
    await new Promise<void>((resolve, reject) => {
      // JSZip's chunked inflate; its typings leave it out
      const stream = (entry as unknown as Streamable).internalStream('uint8array')
      stream
        .on('data', (chunk: Uint8Array) => {
          seen.all += chunk.length
          if (markup) seen.markup += chunk.length
          if (seen.all > limits.all || seen.markup > limits.markup) {
            stream.pause()
            reject(new DocxLoadError('too-large', TOO_MUCH))
          }
        })
        .on('error', reject)
        .on('end', () => resolve())
        .resume()
    })
  }
  return seen
}
