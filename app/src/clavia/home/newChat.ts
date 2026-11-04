// Which copilot New Chat's screen mounts, so New Chat always opens an empty chat (LB-485).
//
// The copilot reads its conversation once, when it mounts, so a fresh chat is a fresh mount: a
// new React key. Two things used to keep the old one on screen. A conversation started from New
// Chat stayed at `/`, so pressing New Chat (also `/`) changed nothing and the first message was
// still there. And pressing it on an empty New Chat kept the words typed in its box.
//
// Now the conversation New Chat starts moves to its own address, `/chat/c/<case>`, as History
// opens it, and keeps the mount it was born in (a remount would drop the reply streaming in).
// Leaving it for `/`, and every press of New Chat, gives a new key.
import { create } from 'zustand'

/** Counts the presses of New Chat (the rail's entry and the wordmark). */
export const useNewChat = create<{ presses: number; press: () => void }>((set) => ({
  presses: 0,
  press: () => set((s) => ({ presses: s.presses + 1 })),
}))

/**
 * The key of the copilot on the home chat.
 *
 * `caseId` is the conversation in the address (none at `/`); `born` the one the copilot mounted
 * at `/` has started, once it has; `fresh` moves on every arrival at `/` from a conversation and
 * on every press of New Chat.
 */
export function homeChatKey({ caseId, born, fresh }: { caseId?: string; born?: string; fresh: string }): string {
  // the conversation this mount started, now at its own address: the same mount
  if (caseId && caseId === born) return `new:${fresh}`
  return caseId ?? `new:${fresh}`
}
