// What the Submit with AI chat shares with the request card beside it.
//
// The card is drawn by the Shell's artifact panel, outside the copilot's provider, so it cannot
// call the copilot's hooks itself. AssistantScreen writes here: which conversation is open,
// whether the agent is answering, and a counter that moves each time the agent finishes a reply, so the card reads the
// draft again.
import { create } from 'zustand'

interface AssistantBridge {
  /** the open conversation, once the first message has made it */
  caseId: string | undefined
  /** true while the agent is answering */
  busy: boolean
  /** moves each time a reply ends */
  replies: number
  set: (p: Partial<Pick<AssistantBridge, 'caseId' | 'busy'>>) => void
  replied: () => void
}

export const useAssistantBridge = create<AssistantBridge>((set) => ({
  caseId: undefined,
  busy: false,
  replies: 0,
  set: (p) => set(p),
  replied: () => set((s) => ({ replies: s.replies + 1 })),
}))
