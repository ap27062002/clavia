// Conversations: the seeded ones and the ones started this session, newest
// first, as History lists them. A turn plays out on the reference's pace
// (app.js PACE, botTurn): each step goes out, runs, lands, and only then does
// the answer arrive and the working fold away.
import { create } from 'zustand'
import { SEED_THREADS } from '@/clavia/chat/sessions'
import { planTurn, titleFor } from '@/clavia/chat/planner'
import type { BotMessage, Message, Thread } from '@/clavia/chat/types'

/* One dial for how fast a turn plays out. There is no model behind this, so
   the pace is a design decision: a run you cannot read is not a trace. */
const PACE = {
  lead: 1400, // before the first call goes out
  working: 2800, // a call is out and waiting
  settle: 1500, // a beat to read what came back
  answer: 1200, // after the last call, before the reply
}

interface ChatStore {
  threads: Thread[]
  /** Starts a conversation from New Chat and returns its id. */
  start: (text: string) => string
  /** Adds the person's message to a thread and runs the assistant's turn. */
  ask: (threadId: string, text: string) => void
  rename: (threadId: string, title: string) => void
  remove: (threadId: string) => void
}

let liveN = 0

export const useChatStore = create<ChatStore>((set, get) => {
  const patchBot = (threadId: string, index: number, patch: (m: BotMessage) => BotMessage) =>
    set((s) => ({
      threads: s.threads.map((t) =>
        t.id !== threadId
          ? t
          : { ...t, messages: t.messages.map((m, i) => (i === index && m.role === 'bot' ? patch(m) : m)) },
      ),
    }))

  const run = (threadId: string, prompt: string) => {
    const t = get().threads.find((x) => x.id === threadId)
    if (!t) return
    const index = t.messages.length
    const thinking: BotMessage = { role: 'bot', steps: [], text: '', thinking: true }
    set((s) => ({ threads: s.threads.map((x) => (x.id === threadId ? { ...x, messages: [...x.messages, thinking] } : x)) }))

    const turn = planTurn(prompt)
    let at = PACE.lead
    turn.steps.forEach((step, i) => {
      setTimeout(() => patchBot(threadId, index, (m) => ({ ...m, steps: [...m.steps, { ...step, rows: [], running: true }] })), at)
      at += PACE.working
      setTimeout(
        () => patchBot(threadId, index, (m) => ({ ...m, steps: m.steps.map((s, j) => (j === i ? { ...step, running: false } : s)) })),
        at,
      )
      at += PACE.settle
    })
    at += PACE.answer
    setTimeout(
      () =>
        patchBot(threadId, index, (m) => ({
          ...m,
          thinking: false,
          text: turn.text,
          cites: turn.cites,
          artifact: turn.artifact,
          suggest: turn.suggest,
        })),
      at,
    )
  }

  const append = (threadId: string, m: Message) =>
    set((s) => ({ threads: s.threads.map((t) => (t.id === threadId ? { ...t, messages: [...t.messages, m] } : t)) }))

  return {
    threads: SEED_THREADS,
    start: (text) => {
      const id = `live-${++liveN}`
      // started this session, so History offers it back, newest first
      set((s) => ({ threads: [{ id, title: titleFor(text), meta: 'now', messages: [{ role: 'user', text }] }, ...s.threads] }))
      run(id, text)
      return id
    },
    ask: (threadId, text) => {
      append(threadId, { role: 'user', text })
      run(threadId, text)
    },
    rename: (threadId, title) => set((s) => ({ threads: s.threads.map((t) => (t.id === threadId ? { ...t, title } : t)) })),
    remove: (threadId) => set((s) => ({ threads: s.threads.filter((t) => t.id !== threadId) })),
  }
})
