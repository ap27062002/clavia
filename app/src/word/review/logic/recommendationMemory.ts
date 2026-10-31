// The playbook last recommended for a contract, kept in this browser so a reopened pane can show it
// at once. One slot only.

const STORAGE_KEY = 'contract-review:recommended-playbook'

interface Remembered {
  documentKey: string
  playbookName: string
}

function storage(): Storage | undefined {
  try {
    return typeof window === 'undefined' ? undefined : window.localStorage
  } catch {
    return undefined
  }
}

/** The playbook last recommended for this contract, if it is the same contract. */
export function recallRecommendation(documentText: string): string | undefined {
  const remembered = readRemembered()
  return remembered?.documentKey === toDocumentKey(documentText) ? remembered.playbookName : undefined
}

export function rememberRecommendation(documentText: string, playbookName: string) {
  const remembered: Remembered = { documentKey: toDocumentKey(documentText), playbookName }
  try {
    storage()?.setItem(STORAGE_KEY, JSON.stringify(remembered))
  } catch {
    // a full or blocked store only means the pane asks again next time
  }
}

/**
 * Which contract this is: its first non-empty line, not the whole text. An edit deep in the body
 * (including our own applies) does not make it a different contract.
 */
export function toDocumentKey(documentText: string) {
  const title = toTitleLine(documentText)
  return `${String(title.length)}:${String(hashString(title))}`
}

function toTitleLine(documentText: string) {
  for (const line of documentText.split(/\r\n|[\r\n]/)) {
    const trimmed = line.trim()
    if (trimmed) return trimmed
  }
  return ''
}

// a small 32-bit string hash; the length rides along in the key to make clashes rarer
function hashString(text: string): number {
  let hash = 0
  for (let index = 0; index < text.length; index++) {
    hash = (hash * 31 + text.charCodeAt(index)) | 0
  }
  return hash
}

function readRemembered(): Partial<Remembered> | undefined {
  try {
    const parsed: unknown = JSON.parse(storage()?.getItem(STORAGE_KEY) ?? 'null')
    return parsed && typeof parsed === 'object' ? (parsed as Partial<Remembered>) : undefined
  } catch {
    return undefined
  }
}
