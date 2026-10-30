// Conversations: the seeded ones and the ones started this session, newest
// first, as History lists them. A turn plays out on the reference's pace
// (app.js PACE, botTurn): each step goes out, runs, lands, and only then does
// the answer arrive and the working fold away.
import { create } from 'zustand'
import { SEED_THREADS } from '@/clavia/chat/sessions'
import { planTurn, titleFor } from '@/clavia/chat/planner'
import type { BotMessage, Message, Thread } from '@/clavia/chat/types'
import type { Playbook } from '@/clavia/data/playbooks'
import { useArtifactStore } from '@/clavia/artifact/artifactStore'
import { livePlaybookEditor } from '@/clavia/playbooks/livePlaybookEditor'
import {
  PB_CLOSED,
  PB_MISS,
  PB_SAVED,
  pbChangeFor,
  pbIdOfThread,
  pbLatestVersion,
  pbSaveFailed,
  pbSuggest,
  pbSummary,
  pbThreadId,
} from '@/clavia/playbooks/playbookChat'
import { draftIdOfThread, useDraftStore } from '@/clavia/intake/draftStore'
import { STARTS, templateIdFor, answer as rqAnswer, lookUp, makeRequest, makeSelfServe, next as rqNext, nextId, question, readInto, ready, selfSay, selfServe, tell } from '@/clavia/intake/requestDraft'
import { useIntakeStore } from '@/clavia/data/intakeStore'
import { useTemplateStore } from '@/clavia/data/templateStore'
import type { TraceStep } from '@/clavia/chat/types'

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
  /** Starts Submit with Clavia: a chat with the request beside it. Returns the thread id. */
  requestThread: () => string
  /**
   * The conversation a playbook is edited in, made the first time it is asked for;
   * returns its id. Takes the playbook the editor is holding, not its key: the
   * opening message describes the REAL clauses, and reading it from anywhere else
   * is what made this silently do nothing for every playbook this app creates.
   */
  playbookThread: (pb: Playbook) => string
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

  /* In a playbook's own conversation a turn is a change to that playbook: one
     step, quick, written through the open editor's own save path — the stored
     clause rows, diffed, not an in-memory copy (livePlaybookEditor). */
  const playbookTurn = (threadId: string, pbKey: string, index: number, prompt: string) => {
    const land = (patch: Partial<BotMessage>, ms: number) =>
      setTimeout(() => patchBot(threadId, index, (m) => ({ ...m, thinking: false, ...patch })), ms)

    const editor = livePlaybookEditor(pbKey)
    const pb = editor?.get()
    // nothing to write to, so say that rather than go quiet
    if (!editor || !pb) return land({ text: PB_CLOSED }, 420)

    const spec = pbChangeFor(pb, prompt, editor.newClause)
    const step = { source: 'playbook' as const, query: spec ? spec.name : 'Read the request against each clause', count: spec ? 'changing' : 'no change' }
    setTimeout(() => patchBot(threadId, index, (m) => ({ ...m, steps: [{ ...step, running: true }] })), 320)
    if (!spec) {
      setTimeout(() => patchBot(threadId, index, (m) => ({ ...m, steps: [{ ...step, running: false }] })), 1200)
      return land({ text: PB_MISS, suggest: pbSuggest(pb) }, 1700)
    }

    const card = { kind: 'playbook' as const, name: pb.name, href: `/playbooks/${pbKey}` }
    editor.change(spec.change)
    useArtifactStore.getState().setFlash(spec.clauseId)
    // a change belongs to the latest version, so an older one on screen gets out of the way
    useArtifactStore.getState().setVersion(null)
    // the answer waits for the records: claiming the change before the write
    // lands would be the same lie in a different place. The floor keeps the
    // reference's pace when the write is quicker than it is readable.
    void Promise.all([editor.flush(), new Promise((r) => setTimeout(r, 1380))]).then(([failure]) =>
      patchBot(threadId, index, (m) => ({
        ...m,
        thinking: false,
        steps: [{ ...step, running: false, count: failure ? 'not saved' : 'saved' }],
        text: failure ? pbSaveFailed(failure) : `${spec.say}\n\n${PB_SAVED}`,
        artifact: { ...card, sub: failure ? 'Playbook · not saved' : `Playbook · changed since v${pbLatestVersion(pb)}` },
      })),
    )
  }

  /* In a request's conversation a turn reads what was said into the draft,
     looks the company up, and asks the next thing (intake-ai.js requestTurn). */
  const requestTurn = (threadId: string, draftId: string, index: number, prompt: string) => {
    const store = useDraftStore.getState()
    const st = store.drafts[draftId]
    if (!st) return
    const t = prompt.trim()
    const land = (patch: Partial<BotMessage>, ms: number) => setTimeout(() => patchBot(threadId, index, (m) => ({ ...m, thinking: false, ...patch })), ms)
    const play = (steps: TraceStep[], gap = 700, run = 550) =>
      steps.forEach((step, i) => {
        setTimeout(() => patchBot(threadId, index, (m) => ({ ...m, steps: [...m.steps, { ...step, rows: [], running: true }] })), 300 + i * gap)
        setTimeout(() => patchBot(threadId, index, (m) => ({ ...m, steps: m.steps.map((x, j) => (j === i ? { ...step, running: false } : x)) })), 300 + i * gap + run)
      })
    const card = (title: string) => ({ kind: 'request' as const, name: title, sub: 'Request', href: `/chat/${threadId}` })
    if (st.done) return land({ text: `This one is already with legal as **${st.done}**. To ask for something else, start a new request from Intake.`, suggest: [`Open ${st.done}`] }, 500)

    /* sending it: the request is made, the chat says so, the panel shows it */
    const submit = () => {
      const d = st.d
      if (!ready(d)) {
        return land(
          !d.type
            ? { text: 'Tell me what you need first, and I will put the request together.' }
            : { text: `Attach ${d.counterparty ? `${d.counterparty}’s` : 'their'} draft first — it is the one thing legal needs before it can start.` },
          400,
        )
      }
      const id = nextId(useIntakeStore.getState().requests.map((r) => r.id))
      play([{ source: 'request', query: 'Created the request', count: id }])
      setTimeout(() => {
        const tplId = templateIdFor(d)
        const tpl = tplId ? useTemplateStore.getState().templates.find((x) => x.id === tplId) : undefined
        useIntakeStore.getState().add(makeRequest(d, id, tpl))
        useDraftStore.getState().patch(draftId, (x) => ((x.done = id), (x.q = null)))
        land({ text: `Submitted. **${id}** is with legal now${tpl ? `, with a first draft from our ${tpl.name} template attached` : ''}. You can follow it in Intake, and anything legal asks will come back to you there.`, artifact: card(d.title ?? 'New request'), suggest: [`Open ${id}`] }, 0)
      }, 1100)
    }
    if (/^submit/i.test(t)) return submit()
    if (/^send for signature/i.test(t)) {
      const d = st.d
      const tpl = useTemplateStore.getState().templates.find((x) => x.id === 'mutual-nda')
      if (!selfServe(d) || !tpl) return submit()
      const who = d.contact?.name ?? 'their contact'
      const steps: TraceStep[] = [
        { source: 'doc', query: 'Filled in the Mutual NDA template', count: 'no blanks' },
        { source: 'playbook', query: 'Checked it against the NDA playbook', count: 'standard' },
        { source: 'request', query: `Sent it for signature to ${who} and you`, count: '2 signers' },
      ]
      play(steps, 900, 700)
      setTimeout(() => {
        const id = nextId(useIntakeStore.getState().requests.map((r) => r.id))
        useIntakeStore.getState().add(makeSelfServe(d, id, tpl))
        useDraftStore.getState().patch(draftId, (x) => ((x.done = id), (x.self = true), (x.q = null)))
        land({ text: `Sent. **${id}** is out for signature with ${who} and you, on our Mutual NDA template with nothing changed. Legal can see it in Intake as resolved by Clavia, and it closes itself once you have both signed.`, artifact: card(d.title ?? 'New request'), suggest: [`Open ${id}`] }, 0)
      }, 300 + steps.length * 900 + 300)
      return
    }
    if (/^attach a file$/i.test(t)) return land({ text: 'Attaching files to a request comes with file storage, in a later phase. You can still submit it, and legal will ask for the document.', suggest: ['Submit the request'] }, 400)

    let steps: TraceStep[] = []
    let lead = ''
    store.patch(draftId, (x) => {
      const d = x.d
      if (x.q) {
        rqAnswer(d, x.q, t)
        if (x.q === 'who') {
          steps = lookUp(d)
          lead = d.co ? tell(d) : ''
        }
      } else {
        readInto(d, t)
        steps = [{ source: 'request', query: 'what you need from legal', count: d.type ?? 'read' }, ...lookUp(d)]
        lead = tell(d)
      }
      x.q = null
    })
    play(steps)
    setTimeout(() => {
      let k: string | null = null
      useDraftStore.getState().patch(draftId, (x) => {
        k = rqNext(x.d)
        x.q = k
        if (k) x.d.asked[k] = true
      })
      const d = useDraftStore.getState().drafts[draftId]!.d
      const can = ready(d) ? ' You can submit it whenever you like.' : ''
      const first = !get().threads.find((x) => x.id === threadId)?.messages.some((m) => m.role === 'bot' && m.artifact)
      let patch: Partial<BotMessage>
      if (k) {
        const qq = question(k, d)
        patch = { text: `${lead ? `${lead} ` : ''}${qq.ask}${k !== 'file' ? can : ''}`, suggest: ready(d) && k !== 'file' ? [...qq.chips, 'Submit the request'] : qq.chips }
      } else if (selfServe(d)) patch = { text: `${lead ? `${lead} ` : ''}${selfSay(d)}`, suggest: ['Send for signature', 'Submit to legal instead'] }
      else patch = { text: `${lead ? `${lead} ` : ''}That is everything. The request is beside this chat — change anything in it, then submit it when you are ready.`, suggest: ['Submit the request'] }
      if (first) patch.artifact = card(d.title ?? 'New request')
      land(patch, 0)
      if (d.title) set((s) => ({ threads: s.threads.map((x) => (x.id === threadId ? { ...x, title: d.title! } : x)) }))
    }, 300 + steps.length * 700 + 300)
  }

  const run = (threadId: string, prompt: string) => {
    const t = get().threads.find((x) => x.id === threadId)
    if (!t) return
    const index = t.messages.length
    const thinking: BotMessage = { role: 'bot', steps: [], text: '', thinking: true }
    set((s) => ({ threads: s.threads.map((x) => (x.id === threadId ? { ...x, messages: [...x.messages, thinking] } : x)) }))

    const pbId = pbIdOfThread(threadId)
    if (pbId) return playbookTurn(threadId, pbId, index, prompt)
    const draftId = draftIdOfThread(threadId)
    if (draftId) return requestTurn(threadId, draftId, index, prompt)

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
    requestThread: () => {
      const draftId = useDraftStore.getState().create()
      const id = `rq-ses-${draftId}`
      const thread: Thread = {
        id,
        title: 'New request',
        meta: 'now',
        messages: [
          {
            role: 'bot',
            steps: [],
            text: 'Tell me what you need from legal, in your own words. I will look up the counterparty and the deal, ask for anything that is missing, and build the request beside this chat before anything is sent.',
            suggest: STARTS,
          },
        ],
      }
      set((s) => ({ threads: [thread, ...s.threads] }))
      return id
    },
    seed: (thread) => {
      if (!get().threads.some((t) => t.id === thread.id)) set((s) => ({ threads: [thread, ...s.threads] }))
      return thread.id
    },
    playbookThread: (pb) => {
      const id = pbThreadId(pb.id)
      if (get().threads.some((t) => t.id === id)) return id
      const thread: Thread = {
        id,
        title: pb.name || 'Untitled playbook',
        meta: 'now',
        messages: [
          { role: 'user', text: `Let's work on the ${pb.name || 'untitled'} playbook.` },
          {
            role: 'bot',
            steps: [{ source: 'playbook', query: `Read ${pb.name || 'the playbook'}`, count: `${pb.clauses.length} ${pb.clauses.length === 1 ? 'clause' : 'clauses'}` }],
            text: pbSummary(pb),
            artifact: { kind: 'playbook', name: pb.name, sub: `Playbook · v${pbLatestVersion(pb)}`, href: `/playbooks/${pb.id}` },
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
