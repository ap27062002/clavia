// Saving a file to the person's downloads, from memory or from a URL. One home for the
// made-up-link download, so its name cleaning, credentials and fallback do not drift apart.

/** A file name without the characters a file name cannot hold, or `fallback` when nothing is left. */
export const safeFileName = (name: string | undefined, fallback: string) =>
  (name || '').replace(/[\\/:*?"<>|]+/g, ' ').trim() || fallback

const EXTENSIONS: [RegExp, string][] = [
  [/pdf/, '.pdf'],
  [/wordprocessingml/, '.docx'],
  [/msword/, '.doc'],
  [/^text\/plain/, '.txt'],
]

/** `name`, with the extension the content type calls for when it has none of its own. */
export const withExtension = (name: string, contentType: string) => {
  if (/\.\w{2,5}$/.test(name)) return name
  return name + (EXTENSIONS.find(([type]) => type.test(contentType))?.[1] ?? '')
}

/** Saves a blob under `name` through a made-up link; a download needs no click, unlike a tab. */
export function saveBlob(blob: Blob, name: string) {
  const a = document.createElement('a')
  a.href = URL.createObjectURL(blob)
  a.download = name
  a.rel = 'noreferrer'
  document.body.append(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(a.href), 4000)
}

/**
 * Fetches `url` and saves it under `name` — a link's own `download` name is ignored on another
 * origin, so the file is fetched first and saved from memory. One that cannot be fetched opens in
 * a new tab instead. Answers the name it was saved under, or null when it fell back to a tab.
 */
export async function saveFromUrl(url: string, name: string, credentials: RequestCredentials = 'include') {
  try {
    const res = await fetch(url, { credentials })
    if (!res.ok) throw new Error(String(res.status))
    const blob = await res.blob()
    const saved = withExtension(name, blob.type || res.headers.get('content-type') || '')
    saveBlob(blob, saved)
    return saved
  } catch {
    window.open(url, '_blank', 'noopener,noreferrer')
    return null
  }
}
