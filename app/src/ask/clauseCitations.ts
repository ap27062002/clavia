// Clause citations in Clavia's replies (LB-530): when a reply names a clause of the open document,
// it is drawn as a small blue chip ("Indemnification ↗"), and a click on it selects that clause.
//
// THE LINK. The agent writes an ordinary markdown link whose target starts `#clause`, so the
// copilot's markdown keeps it (a `#` target is a same-page link, never a blocked scheme):
//
//   [Indemnification](#clause:Each%20party%20shall%20indemnify%20the%20other)   the clause's own
//       first words, URL-encoded: found word for word, punctuation and numbers kept
//   [Indemnification](#clause-12-1-each-party-shall-indemnify-the-other)        the hyphenated
//       form first proposed on the ticket: its punctuation is gone, so it is a looser search
//
// THE CLICK. Selecting text in the document is the host's `goto` (Word: the locator, which
// finds the words and selects them; the web: the same words marked in the document view). It is
// tried with each way the link can be read, best first, and the chip says so when none is found.

/** What every clause citation's target starts with. */
export const CLAUSE_HREF = '#clause'

/** The selector for a clause citation in a rendered reply. */
export const CLAUSE_LINK = `a[href^="${CLAUSE_HREF}"]`

const squash = (text: string) => text.replace(/\s+/g, ' ').trim()

function decode(text: string): string {
  try {
    return decodeURIComponent(text)
  } catch {
    // a stray `%` the agent did not encode: use it as written
    return text
  }
}

/**
 * The words to look for in the document, best first, for a citation link: the target's own
 * words, then (for the hyphenated form) the same words without a leading clause number, then
 * the link's text, the clause heading. Empty strings and repeats are left out.
 */
export function clauseSearches(href: string, linkText: string): string[] {
  const out: string[] = []
  const add = (text: string) => {
    const words = squash(text)
    if (words && !out.some((have) => have.toLowerCase() === words.toLowerCase())) out.push(words)
  }
  if (href.startsWith(`${CLAUSE_HREF}:`)) {
    add(decode(href.slice(CLAUSE_HREF.length + 1)))
  } else if (href.startsWith(`${CLAUSE_HREF}-`)) {
    const words = decode(href.slice(CLAUSE_HREF.length + 1)).replace(/-+/g, ' ')
    add(words)
    // "12 1 each party shall…": the clause number lost its dot, so look for the words after it
    add(words.replace(/^(\d+\s+)+/, ''))
  }
  add(chipLabel(linkText).replace(/[↗→]/g, ''))
  return out
}

/**
 * A chip's label without the markdown escapes the agent copied from the document's text: a
 * paragraph that reads "1. Definitions" is escaped "\1. Definitions" so it is not taken for a list
 * (gdocs/ask/googleWebDoc.ts escapeLead), and the agent can write it into the link as it saw it,
 * which drew "\1. Definitions" on the chip (LB-1077). A backslash before punctuation or a digit
 * is an escape, never a clause's words.
 */
export function chipLabel(text: string): string {
  return text.replace(/\\(?=[!-/:-@[-`{-~0-9])/g, '')
}

/** Takes the escapes out of every clause chip's words inside `root`, in place. */
export function cleanChipLabels(root: ParentNode) {
  for (const link of root.querySelectorAll<HTMLAnchorElement>(CLAUSE_LINK)) {
    const walker = document.createTreeWalker(link, NodeFilter.SHOW_TEXT)
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const clean = chipLabel(node.nodeValue ?? '')
      // only a changed node is written, so the observer that called this is not woken for nothing
      if (clean !== node.nodeValue) node.nodeValue = clean
    }
  }
}

/** The host's `goto`, as the citations need it. */
type Goto = (text: string) => Promise<{ ok: boolean }>

/**
 * Selects the clause a citation names: each search in turn until one is found. True when the
 * clause was found and selected.
 */
export async function goToClause(goto: Goto, href: string, linkText: string): Promise<boolean> {
  for (const words of clauseSearches(href, linkText)) {
    try {
      if ((await goto(words)).ok) return true
    } catch {
      // the host refused this search: try the next way of reading the link
    }
  }
  return false
}

/**
 * Makes the clause citations inside `root` work: a click selects the clause instead of following
 * the link. Listens in the capture phase, so the copilot's own link handling never sees the click
 * (a `#` link would otherwise change the page's address). A chip whose clause is not in the
 * document is marked, and says so on hover. Returns the stop.
 */
export function watchClauseCitations(root: HTMLElement, goto: Goto, available: () => boolean): () => void {
  const click = (event: MouseEvent) => {
    const link = (event.target as Element | null)?.closest?.<HTMLAnchorElement>(CLAUSE_LINK)
    if (!link || !root.contains(link)) return
    event.preventDefault()
    event.stopPropagation()
    if (!available() || link.dataset.busy === 'true') return
    link.dataset.busy = 'true'
    void goToClause(goto, link.getAttribute('href') ?? '', link.textContent ?? '').then((found) => {
      delete link.dataset.busy
      if (found) {
        delete link.dataset.missing
        link.removeAttribute('title')
      } else {
        link.dataset.missing = 'true'
        link.title = 'This clause was not found in the document'
      }
    })
  }
  root.addEventListener('click', click, true)
  // the copilot draws each reply's words as they stream in, so the chips are cleaned as they come
  cleanChipLabels(root)
  const labels = new MutationObserver(() => {
    cleanChipLabels(root)
  })
  labels.observe(root, { childList: true, subtree: true, characterData: true })
  return () => {
    root.removeEventListener('click', click, true)
    labels.disconnect()
  }
}
