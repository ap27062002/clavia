// Where a sent message is drawn, for the save offer to sit under it: the copilot's own message list
// (`[data-message-type="user"]`) or ours (`.msg-user`).
const USER_MESSAGES = '[data-message-type="user"], .msg-user'

const squash = (s: string) => s.replace(/\s+/g, ' ').trim()

/** The last message element in the page whose words hold `text`'s start. */
export function findSentMessage(root: ParentNode, text: string): Element | null {
  const want = squash(text).slice(0, 60)
  if (!want) return null
  const all = [...root.querySelectorAll(USER_MESSAGES)]
  for (let i = all.length - 1; i >= 0; i--) {
    const el = all[i]!
    // the copilot nests a message's bubble inside its row; the outer row is the one to sit under
    if (el.parentElement?.closest(USER_MESSAGES)) continue
    if (squash(el.textContent ?? '').includes(want)) return el
  }
  return null
}

