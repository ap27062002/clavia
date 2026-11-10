// Whether a copilot chat has started, so its start screen goes the moment the first message is
// sent and does not come back (LB-485).
//
// The dock used to read "still empty" off the copilot's DOM: while the copilot drew its own empty
// state, New Chat showed Clavia's home ("How can I help you today?") over it. The copilot draws
// that empty state whenever it holds no message and is not loading (its isChatEmpty), which can be
// true again after the first send, while the conversation moves to the id the server gave it. Then
// the home, or the copilot's own landing under it, stayed over the conversation. A chat that has
// sent, or shown a message, or begun a reply has started, and stays started for this mount: New
// Chat is a fresh mount (home/newChat.ts).

export interface StartSignals {
  /** the person sent a message from this dock */
  sent?: boolean
  /** the copilot's thread shows a message */
  hasMessage?: boolean
  /** the copilot is answering */
  generating?: boolean
}

/** Started once any signal says so; never un-started. */
export function hasStarted(before: boolean, s: StartSignals): boolean {
  return before || !!s.sent || !!s.hasMessage || !!s.generating
}

/** New Chat's home shows only on New Chat, while the copilot is empty and the chat has not started. */
export function showsOpening({ home, empty, started }: { home: boolean; empty: boolean; started: boolean }): boolean {
  return home && empty && !started
}

/** What every conversation's box says (prd screen.composer.box). */
export const CONVERSATION_PLACEHOLDER = 'Write a message…'

/**
 * The dock's placeholder. New Chat's home box asks its own question ("Ask anything…"); once that
 * chat is a conversation (sent, or reopened from History) its box says what every conversation's
 * does (LB-563). Any other chat keeps the placeholder its host gave.
 */
export function dockPlaceholder({ home, opening, placeholder }: { home: boolean; opening: boolean; placeholder: string }): string {
  return home && !opening ? CONVERSATION_PLACEHOLDER : placeholder
}
