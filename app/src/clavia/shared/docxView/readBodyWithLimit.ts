// Ported from the platform's DocViewer (unify-apps/www, packages/carbon/src/components/DocViewer/utils/readBodyWithLimit.ts).

export const OVER_LIMIT_MESSAGE = 'exceeds max bytes'

/**
 * Reads a response body but stops as soon as it passes `maxBytes`.
 *
 * The content-length header is not a ceiling we can trust: with gzip it carries the COMPRESSED
 * length, and plenty of servers omit it entirely. A 12MB compressed log is 400MB of text, and
 * `res.arrayBuffer()` would allocate every byte of it before anyone got to object — the check
 * that used to follow the read could only report the problem, not avoid it. Pulling the body in
 * chunks lets the count be checked while it still costs a chunk to be wrong.
 */
export async function readBodyWithLimit(res: Response, maxBytes: number): Promise<ArrayBuffer> {
  // jsdom and older runtimes hand back a Response with no stream. Nothing to pull, so read it
  // whole and fall back to checking afterwards.
  if (!res.body) {
    const buffer = await res.arrayBuffer()
    if (buffer.byteLength > maxBytes) throw new Error(OVER_LIMIT_MESSAGE)
    return buffer
  }

  const reader = res.body.getReader()
  const chunks: Uint8Array[] = []
  let total = 0

  try {
    let result = await reader.read()
    while (!result.done) {
      total += result.value.byteLength
      if (total > maxBytes) throw new Error(OVER_LIMIT_MESSAGE)
      chunks.push(result.value)
      // chunks arrive one at a time and stopping between two of them is the whole point, so
      // there is no set of promises here to run in parallel
      // oxlint-disable-next-line no-await-in-loop
      result = await reader.read()
    }
  } finally {
    // releases the connection on the bail-out path; a no-op once the stream ended on its own
    await reader.cancel().catch(() => undefined)
  }

  const merged = new Uint8Array(total)
  let offset = 0
  for (const chunk of chunks) {
    merged.set(chunk, offset)
    offset += chunk.byteLength
  }
  return merged.buffer
}
