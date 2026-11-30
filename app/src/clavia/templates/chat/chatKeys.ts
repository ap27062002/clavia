// Area F — the keys of a template chat's box and question card, as plain logic (tested in chatKeys.test.ts).

/**
 * Send in a template chat's box: on when the box holds words or a file, and off while Clavia's reply runs. The
 * words wait in the box until the reply ends (chat-thread.ask.r.a-template-chat-keeps-a-typed-message-in-the-box:
 * "the send button stays off until the reply ends, when it comes on again with the words still there").
 */
export const askSendOn = (text: string, files: number, busy: boolean) => !busy && (!!text.trim() || files > 0)

/** What a key does on the question card: pick an option (by index), press the main button, or nothing. */
export type CardKey = { pick: number } | { next: true } | null

/**
 * chat-turn.r.question-card-keys: "While the card is up and the person is not typing in the chat box or in
 * Something else, the system shall take the keys 1 to 4 as picking the option of that number and Enter as the
 * main button; while the person is typing, those keys type as usual and Enter does not move the card on."
 * Up and down move the marked option, wrapping, as a radio group does (standard keys: ours to decide).
 *
 * - `typing`: the key was pressed in a text box (Something else).
 * - `onButton`: it was pressed on a button that is not an option (Back, Skip, the main button), which Enter presses.
 * - `marked`: the option marked now, or null; `mayMoveOn`: the main button is on.
 */
export function questionCardKey(
  e: { key: string; typing: boolean; onButton: boolean },
  s: { options: number; marked: number | null; mayMoveOn: boolean },
): CardKey {
  if (e.typing) return null
  const n = Number(e.key)
  if (/^[1-4]$/.test(e.key) && n <= s.options) return { pick: n - 1 }
  if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && s.options > 0) {
    const down = e.key === 'ArrowDown'
    if (s.marked == null) return { pick: down ? 0 : s.options - 1 }
    return { pick: (s.marked + (down ? 1 : -1) + s.options) % s.options }
  }
  if (e.key === 'Enter' && !e.onButton && s.mayMoveOn) return { next: true }
  return null
}
