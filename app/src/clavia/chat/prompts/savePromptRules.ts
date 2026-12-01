// Save as prompt on the first-turn bar (proto:chat-input-v1/chat-input.html "Save as prompt"): the
// pure part, kept apart from the button so it can be tested on its own.
//
// The prototype draws the button only once the box holds 20 characters or more, hides it again
// when those words are already a prompt in the library, and never draws it on the docked bar.
// The 20 is the prototype's own number. The PM never named one (prototype/chat-input-v1/README.md).
import { searchParam } from '@/data/prompts'

/** The fewest characters the box must hold, after trimming, before the button shows. */
export const SAVE_AS_PROMPT_MIN_CHARS = 20

/** The button's label and tooltip, word for word from the prototype. */
export const SAVE_AS_PROMPT_LABEL = 'Save as prompt'

/** How long after the button first shows its tooltip shows by itself, and for how long. */
export const TIP_DELAY_MS = 250
export const TIP_SHOW_MS = 2000

/** Whether these words are already the body of a prompt in the library, compared trimmed. */
export function inLibrary(text: string, prompts: readonly { body: string }[]): boolean {
  const t = text.trim()
  return !!t && prompts.some((p) => p.body.trim() === t)
}

/** How long the box's words must rest before the library is searched for them. */
export const SAVE_AS_PROMPT_SEARCH_MS = 300

/**
 * Whether the "already a prompt" check is still running: the library was not yet searched for the
 * box's words as they are now (the same trimmed, 200-character search the server is sent), or that
 * search has not answered. The whole library is searched, not its first page
 * (chat-thread.use-the-prompt-library.r.save-as-prompt-shows-once-the-box-holds-enough-words).
 */
export function libraryCheckPending(o: { text: string; searched: string; loading?: boolean; stale?: boolean }): boolean {
  return searchParam(o.text) !== searchParam(o.searched) || !!o.loading || !!o.stale
}

/**
 * Whether the bar draws the button now. While the library check is pending (the person is typing,
 * or the search has not answered), the button keeps the state it had: once shown it stays while
 * the person types, and it only appears or hides once the typing rests and the check answers
 * (Harshal Kotti, 2026-12-01: "once it becomes visible, it should remain visible"). Fewer than 20
 * characters, the docked bar or no access hide it at once.
 */
export function saveAsPromptShown(o: {
  text: string
  docked: boolean
  allowed: boolean
  known: boolean
  pending: boolean
  /** whether the button was shown on the last draw */
  was?: boolean
}): boolean {
  if (!o.allowed || o.docked || o.text.trim().length < SAVE_AS_PROMPT_MIN_CHARS) return false
  if (o.pending) return !!o.was
  return !o.known
}

/**
 * The tooltip's one show by itself. It shows the first time the button appears. It does not show
 * again until the box is emptied, and then it may show once more.
 * Answers whether to show it now, and the remembered "already shown" flag to keep.
 */
export function tipStep(o: { flashed: boolean; was: boolean; on: boolean; text: string }): { flash: boolean; flashed: boolean } {
  const flash = o.on && !o.was && !o.flashed
  return { flash, flashed: o.text.trim() ? o.flashed || flash : false }
}
