// A send pressed while the copilot's reply is still running, while its question card is up, or
// before its input panel is drawn: the words stay in the box and nothing goes (LB-1173, LB-1149;
// chat-thread.ask.r.one-typed-message-at-a-time). The busy press is also told why, in the same
// words the chat screen's own box uses (ThreadScreen.tsx).
export const STILL_ANSWERING = 'Clavia is still answering — send that once it lands.'

/** Why the box refuses this send, or null when it may send. */
export type SendRefusal = 'busy' | 'asking' | 'no-panel' | null

export function sendRefusal(state: { generating: boolean; asking: boolean; panel: boolean }): SendRefusal {
  if (state.generating) return 'busy'
  if (state.asking) return 'asking'
  if (!state.panel) return 'no-panel'
  return null
}
