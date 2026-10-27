// Conversations: the seeded ones and the ones started this session, newest
// first, as History lists them. A turn plays out on the reference's pace
// (app.js PACE, botTurn): each step goes out, runs, lands, and only then does
// the answer arrive and the working fold away.
import { create } from 'zustand'
import { SEED_THREADS } from '@/clavia/chat/sessions'
import { planTurn, titleFor } from '@/clavia/chat/planner'
import type { BotMessage, Message, Thread } from '@/clavia/chat/types'
import { usePlaybookStore } from '@/clavia/data/playbookStore'
import { useArtifactStore } from '@/clavia/artifact/artifactStore'
import { PB_MISS, pbChangeFor, pbIdOfThread, pbSuggest, pbSummary, pbThreadId } from '@/clavia/playbooks/playbookChat'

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
  /** Adds a conversation made elsewhere (a project's chat, a draft from a template) unless it is there; returns its id. */
  seed: (thread: Thread) => string
  /** The conversation a playbook is edited in, made the first time it is asked for; returns its id. */
  playbookThread: (pbId: string) => string | null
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

  /* In a playbook's own conversation a turn is a change to that playbook:
     one step, quick, and a new version when it is understood (playbookTurn). */
  const playbookTurn = (threadId: string, pbId: string, index: number, prompt: string) => {
    const pb = usePlaybookStore.getState().playbooks.find((p) => p.id === pbId)
    if (!pb) return
    const spec = pbChangeFor(pb, prompt)
    const step = { source: 'playbook' as const, query: spec ? spec.name : 'Read the request against each clause', count: spec ? 'new version' : 'no change' }
    setTimeout(() => patchBot(threadId, index, (m) => ({ ...m, steps: [{ ...step, running: true }] })), 320)
    setTimeout(() => patchBot(threadId, index, (m) => ({ ...m, steps: [{ ...step, running: false }] })), 1200)
    setTimeout(() => {
      if (!spec) {
        patchBot(threadId, index, (m) => ({ ...m, thinking: false, text: PB_MISS, suggest: pbSuggest(pb) }))
        return
      }
      const n = usePlaybookStore.getState().bump(pbId, spec.name, spec.change)
      useArtifactStore.getState().setFlash(spec.clauseId)
      useArtifactStore.getState().setVersion(null)
      patchBot(threadId, index, (m) => ({
        ...m,
        thinking: false,
        steps: [{ ...step, count: `Version ${n}` }],
        text: spec.say,
        artifact: { kind: 'playbook', name: pb.name, sub: `Playbook · Version ${n}`, href: `/playbooks/${pbId}` },
      }))
    }, 1700)
  }

  const run = (threadId: string, prompt: string) => {
    const t = get().threads.find((x) => x.id === threadId)
    if (!t) return
    const index = t.messages.length
    const thinking: BotMessage = { role: 'bot', steps: [], text: '', thinking: true }
    set((s) => ({ threads: s.threads.map((x) => (x.id === threadId ? { ...x, messages: [...x.messages, thinking] } : x)) }))

    const pbId = pbIdOfThread(threadId)
    if (pbId) return playbookTurn(threadId, pbId, index, prompt)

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
    seed: (thread) => {
      if (!get().threads.some((t) => t.id === thread.id)) set((s) => ({ threads: [thread, ...s.threads] }))
      return thread.id
    },
    playbookThread: (pbId) => {
      const id = pbThreadId(pbId)
      if (get().threads.some((t) => t.id === id)) return id
      const pb = usePlaybookStore.getState().playbooks.find((p) => p.id === pbId)
      if (!pb) return null
      const thread: Thread = {
        id,
        title: pb.name || 'Untitled playbook',
        meta: 'now',
        messages: [
          { role: 'user', text: `Let's work on the ${pb.name || 'untitled'} playbook.` },
          {
            role: 'bot',
            steps: [{ source: 'playbook', query: `Read ${pb.name || 'the playbook'}`, count: `${pb.clauses.length} clauses` }],
            text: pbSummary(pb),
            artifact: { kind: 'playbook', name: pb.name, sub: `Playbook · Version ${pb.versions?.length ?? pb.version}`, href: `/playbooks/${pbId}` },
            suggest: pbSuggest(pb),
          },
        ],
      }
      set((s) => ({ threads: [thread, ...s.threads] }))
      return id
    },
    rename: (threadId, title) => set((s) => ({ threads: s.threads.map((t) => (t.id === threadId ? { ...t, title } : t)) })),
    remove: (threadId) => set((s) => ({ threads: s.threads.filter((t) => t.id !== threadId) })),
  }
})
