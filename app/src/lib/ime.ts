// An Enter that belongs to the input method, not to the box (LB-133).
//
// Typing Japanese, Chinese or Korean builds a word in an input method, and Enter there picks the
// word: it is not a send. `isComposing` says so in Chrome and Firefox, but Safari ends the
// composition BEFORE it fires the Enter keydown, so that keydown reads `isComposing: false` and
// only its `keyCode` of 229 ("the input method has this key") gives it away. A box that sends on
// Enter tests both, or a Safari user posts a half-written message every time they pick a word.

/** The parts of a keyboard event this needs; a React KeyboardEvent fits as it is. */
type KeyLike = { keyCode?: number; nativeEvent?: { isComposing?: boolean; keyCode?: number } }

/** True when this key press is the input method's own (picking a word), never the box's. */
export function isImeKey(e: KeyLike): boolean {
  return e.nativeEvent?.isComposing === true || e.keyCode === 229 || e.nativeEvent?.keyCode === 229
}
