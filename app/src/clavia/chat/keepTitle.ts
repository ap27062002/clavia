// The browser tab keeps the app's title while a chat is open (PB-21).
//
// The copilot draws its cards with the platform's page renderer, and that renderer's
// DocumentTitle sets `document.title` to the page it draws: "Homepage", the enterprise
// chat's page. Nothing in the copilot's props turns it off, so the tab read "Homepage" from
// the first reply on. The app sets no title of its own, so the one to keep is the one the
// document had when the app started: read here, when this module is first evaluated, which
// is before any copilot has drawn (ThreadScreen imports it, and App imports ThreadScreen
// eagerly).
import { useEffect } from 'react'

const APP_TITLE = typeof document === 'undefined' ? '' : document.title

/**
 * Puts `title` back whenever something else writes the tab's title, until `stop` is called.
 * Setting the same value again is what ends the loop: the guard skips it.
 */
export function keepTitle(doc: Document, title: string): () => void {
  if (!title) return () => {}
  const restore = () => {
    if (doc.title !== title) doc.title = title
  }
  restore()
  const watch = new MutationObserver(restore)
  // `document.title = …` rewrites the <title> element's text, or adds the element when the
  // head has none: the whole head is watched so either is caught
  watch.observe(doc.head, { childList: true, subtree: true, characterData: true })
  return () => watch.disconnect()
}

/** Keeps the app's title on the tab while the calling screen is mounted. */
export function useKeepAppTitle() {
  useEffect(() => keepTitle(document, APP_TITLE), [])
}
