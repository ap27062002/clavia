// Save as prompt on the first-turn bar (proto:chat-input-v1/chat-input.html "Save as prompt"): the
// pure part, kept apart from the button so it can be tested on its own.
//
// The prototype draws the button only once the box holds 20 characters or more, hides it again
// when those words are already a prompt in the library, and never draws it on the docked bar.
// The 20 is the prototype's own number. The PM never named one (prototype/chat-input-v1/README.md).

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

/** Whether the bar draws the button now. */
export function saveAsPromptShown(o: { text: string; docked: boolean; allowed: boolean; known: boolean }): boolean {
  return o.allowed && !o.docked && !o.known && o.text.trim().length >= SAVE_AS_PROMPT_MIN_CHARS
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
