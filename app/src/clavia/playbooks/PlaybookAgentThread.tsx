// A playbook's conversation with the Clavia agent (/chat/pb-ses-<key>), drawn as Clavia's
// own thread — the same title bar, turns, trace and composer as every other chat — with the
// playbook docked on the right.
//
// The agent is reached headless, through `useCopilotChat`: the platform's chat operations
// with none of its UI, so the turns are ours to draw. Every message carries
// `runtimeContext.playbookId`, which is how the agent knows which playbook it is writing.
//
// Build with AI lands here with its brief in the route's state. It is sent once as the
// first message, and the conversation's id then replaces it in the address (`?case=`), so a
// reload reopens this conversation instead of sending the brief again.
//
// The agent saves what it builds as its own `e_playbook` record, named in its reply's canvas
// (`previewDetails.canvas.props.pageInputs.data.entityId`). `LB | playbook.import_from_eb`
// copies that record into ours, and finds the playbook to update by
// `source_eb_playbook_id`. The import takes the reply's `e_artifact_detail` id (`pageInputs.artifactId`). So this playbook is tagged with the agent's record id first, and
// the import then writes into it: the same key, the same docked editor, never a second
// playbook. An import runs only for a canvas that arrived after a message sent from this
// page, so a conversation reopened later never writes an older agent copy over edits since.
import { useEffect, useMemo, useRef, useState } from 'react'
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { toast } from 'sonner'
import { useCopilotChat, type CopilotMessage } from '@unifyapps/app-builder-sdk/hooks/copilot'
import { ENTITY, failureMessage, toPayload, useImportPlaybooksFromEb, usePlaybook, useRefresh, useUpdatePlaybook } from '@/data'
import { useConversationHistory, useReadConversation } from '@/data/copilotCase'
import { CLAVIA_AGENT_ID } from '@/clavia/assistant/agent'
import { ThreadView } from '@/clavia/chat/ThreadScreen'
import { pbThreadId } from '@/clavia/playbooks/playbookChat'
import { livePlaybookEditor } from '@/clavia/playbooks/livePlaybookEditor'
import type { Playbook } from '@/clavia/data/playbooks'
import type { BotMessage, ChatArtifact, Message, Thread, TraceStep } from '@/clavia/chat/types'

/** The user's own messages are 'Fan' on the wire, not 'USER'. */
const isUser = (m: CopilotMessage) => m.messageType === 'Fan'
const thoughtStep = (m: CopilotMessage): TraceStep => ({
  source: 'think',
  query: String((m as { label?: unknown }).label ?? m.text ?? 'Working'),
})

/**
 * The agent's conversation as Clavia's turns. Its thoughts become the trace of the reply
 * they led to; a reply still coming is a turn that is thinking. The first reply that built the
 * playbook carries its card, as the prototype's build reply does; a question back carries none.
 */
export function toMessages(all: CopilotMessage[], generating: boolean, current: string | undefined, card: ChatArtifact | undefined): Message[] {
  const out: Message[] = []
  let steps: TraceStep[] = []
  // the canvas rides on its own message beside the reply's text, so the card goes on the
  // last finished reply of the first turn that built the playbook
  let turnBuilt = false
  let turnReply: BotMessage | undefined
  let carded = false
  const closeTurn = () => {
    if (card && !carded && turnBuilt && turnReply) {
      turnReply.artifact = card
      carded = true
    }
    turnBuilt = false
    turnReply = undefined
  }
  for (const m of all) {
    if (agentPlaybookOf([m])) turnBuilt = true
    if (isUser(m)) {
      closeTurn()
      out.push({ role: 'user', text: m.text ?? '' })
      steps = []
    } else if (m.isThought) {
      steps.push(thoughtStep(m))
    } else if (m.text) {
      const bot: BotMessage = { role: 'bot', steps, text: m.text, thinking: !!m.isStreaming }
      if (!m.isStreaming) turnReply = bot
      out.push(bot)
      steps = []
    }
  }
  closeTurn()
  const last = out[out.length - 1]
  if (generating && !(last?.role === 'bot' && last.thinking)) {
    const running = current ? [...steps, { source: 'think' as const, query: current, running: true }] : steps
    out.push({ role: 'bot', steps: running.length ? running : [{ source: 'think', query: 'Thinking', running: true }], text: '', thinking: true })
  }
  return out
}

/** The agent's own playbook record in a reply's canvas, with when that reply was written. */
export function agentPlaybookOf(all: CopilotMessage[]): { artifactId: string; entityId: string; at: number } | undefined {
  for (let i = all.length - 1; i >= 0; i--) {
    const m = all[i]!
    type Canvas = { type?: string; props?: { pageInputs?: { artifactId?: string; data?: { entityType?: string; entityId?: string } } } }
    const canvas = (m as { previewDetails?: { canvas?: Canvas } }).previewDetails?.canvas
    const inputs = canvas?.props?.pageInputs
    const data = inputs?.data
    if (canvas?.type === 'playbook_viewer' && inputs?.artifactId && data?.entityType === 'e_playbook' && data.entityId)
      return { artifactId: inputs.artifactId, entityId: data.entityId, at: m.createdTime ?? 0 }
  }
  return undefined
}

/**
 * The playbook as it reads now, for the agent. It keeps its own copy of what it built, and
 * that copy never sees edits made by hand on the sheet; without this, the agent's next save
 * (and the import that follows it) would put them back the way the agent last wrote them.
 */
export function playbookForAgent(pb: Pick<Playbook, 'name' | 'clauses'>): string {
  const out: string[] = [`# ${pb.name}`]
  let section = ''
  pb.clauses.forEach((c, i) => {
    if ((c.section || 'General') !== section) {
      section = c.section || 'General'
      out.push('', `## ${section}`)
    }
    out.push('', `### ${i + 1}. ${c.topic || 'Untitled clause'}`, `Starting position: ${c.preferred}`, `Not acceptable: ${c.walkaway}`)
    c.fallbacks.forEach((f, n) => f.text && out.push(`Fallback ${n + 1}: ${f.text}`))
  })
  return out.join('\n')
}

/** The conversation a playbook was last worked in, kept per browser so a reopen reads none. */
const CASE_KEY = (playbookKey: string) => `lb.playbookCase.${playbookKey}`
function knownCase(playbookKey: string) {
  try {
    return localStorage.getItem(CASE_KEY(playbookKey)) ?? undefined
  } catch {
    return undefined
  }
}
function rememberCase(playbookKey: string, caseId: string) {
  try {
    localStorage.setItem(CASE_KEY(playbookKey), caseId)
  } catch {
    // storage blocked: the next open looks it up again
  }
}

export default function PlaybookAgentThread({ playbookKey }: { playbookKey: string }) {
  const navigate = useNavigate()
  const { pathname, state } = useLocation()
  const [params] = useSearchParams()
  const { playbook } = usePlaybook(playbookKey)
  const refresh = useRefresh()
  const updatePlaybook = useUpdatePlaybook()
  const { importFromEb } = useImportPlaybooksFromEb()

  // the conversation this page opened with, held still: the hook restarts on a new chatId,
  // so feeding it the address — which gains `?case=` once a new conversation has its id —
  // would drop the reply that is streaming in
  const [startCase] = useState(() => params.get('case') ?? undefined)
  const chat = useCopilotChat({ aiAgentId: CLAVIA_AGENT_ID, chatId: startCase })
  const { allMessages, isGenerating, isSending, agentState, currentThought, chatId, isConfigured, error, send, chats, loadChats, openChat } = chat
  // working from the moment a message leaves until the agent answers or asks something back
  const working = isGenerating || isSending || agentState === 'THINKING' || agentState === 'GENERATING_THOUGHTS' || agentState === 'GENERATING_RESPONSE'

  // what was said before this page opened (the hook cannot read it back; see
  // useConversationHistory), merged under the hook's live messages by id
  const history = useConversationHistory(chatId && chatId !== 'new' ? chatId : undefined)
  const merged = useMemo(() => {
    const byId = new Map(history.messages.map((m) => [m.messageId, m]))
    for (const m of allMessages) byId.set(m.messageId, m)
    const all = [...byId.values()]
    // the hook's stand-in for a message being sent, once history holds the real one
    const said = new Set(all.filter((m) => isUser(m) && !m.isOptimistic).map((m) => m.text))
    return all.filter((m) => !(m.isOptimistic && said.has(m.text))).sort((a, b) => (a.createdTime ?? 0) - (b.createdTime ?? 0))
  }, [history.messages, allMessages])

  const name = playbook?.name || 'Untitled playbook'

  // An import runs only for a canvas that arrived after a message sent from this page: the
  // signature of the canvas standing at that send is kept, and a different one landing is
  // what gets imported. Reopening a conversation imports nothing, so an older agent copy
  // (or an older conversation's) never goes back over what was written since.
  const sigOf = (a: ReturnType<typeof agentPlaybookOf>) => (a ? `${a.entityId}:${a.at}` : '')
  const mergedRef = useRef(merged)
  mergedRef.current = merged
  const sentFrom = useRef<string | null>(null)
  const markSent = () => {
    sentFrom.current = sigOf(agentPlaybookOf(mergedRef.current))
  }
  const extra = useMemo(
    () => ({ messageContentType: 'MARKDOWN', runtimeContext: { playbookId: playbookKey, playbookName: name } }),
    [playbookKey, name],
  )

  // Build with AI's brief: sent once, as soon as the copilot can take it
  const brief = (state as { brief?: string } | null)?.brief

  // opened with no conversation (from the list, a link, the history rail): this playbook's
  // latest one, found by the playbook every message names in its runtime context
  const looked = useRef(false)
  useEffect(() => {
    if (startCase || brief || looked.current || !isConfigured) return
    looked.current = true
    void loadChats().catch(() => {})
  }, [startCase, brief, isConfigured, loadChats])
  const readConversation = useReadConversation()
  const chatIdRef = useRef(chatId)
  chatIdRef.current = chatId
  const searched = useRef(false)
  useEffect(() => {
    if (startCase || brief || chatId || !chats.length || searched.current) return
    searched.current = true
    // remembered from the last visit, and still in the list: no conversation needs reading
    const known = knownCase(playbookKey)
    if (known && chats.some((c) => c.caseId === known)) return void openChat(known)
    let gone = false
    void (async () => {
      // the list rows do not carry the runtime context, so the newest few are read, together
      const newest = [...chats].sort((a, b) => (b.modifiedTime as number ?? b.createdTime ?? 0) - (a.modifiedTime as number ?? a.createdTime ?? 0)).slice(0, 12)
      const read = await Promise.all(newest.map((c) => readConversation(c.caseId).catch(() => undefined)))
      const i = read.findIndex((got) => got?.runtimeContext?.playbookId === playbookKey)
      // not over a conversation the user started while this was reading
      if (gone || i < 0 || sentFrom.current !== null || chatIdRef.current) return
      openChat(newest[i]!.caseId)
    })()
    return () => {
      gone = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chats, startCase, brief, playbookKey])
  const sent = useRef(false)
  useEffect(() => {
    if (!brief || sent.current || !isConfigured) return
    sent.current = true
    markSent()
    send(brief, { ...extra, runtimeContext: { ...extra.runtimeContext, intent: 'create_playbook' } }).catch((e: unknown) =>
      toast(failureMessage(e, 'The brief could not be sent to Clavia.')),
    )
  }, [brief, isConfigured, send, extra])

  // the conversation's id in the address, once there is one; the brief leaves with it
  const wrote = useRef(startCase)
  useEffect(() => {
    const asked = params.get('case')
    // another conversation of this playbook, opened from a link or the history rail
    if (asked && asked !== wrote.current && asked !== chatId) {
      wrote.current = asked
      sentFrom.current = null
      openChat(asked)
      return
    }
    if (chatId && chatId !== 'new') rememberCase(playbookKey, chatId)
    if (chatId && chatId !== 'new' && asked !== chatId) {
      wrote.current = chatId
      navigate(`${pathname}?case=${chatId}`, { replace: true, state: null })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chatId, params, pathname, navigate])

  // what the agent wrote shows in the docked editor once its reply lands; the editor only
  // re-seeds while nothing typed is unsaved, so this cannot eat an edit in progress
  const was = useRef(false)
  useEffect(() => {
    if (was.current && !working) {
      void refresh(ENTITY.playbook, ENTITY.playbookClause, ENTITY.playbookVersion)
      void history.reload().catch(() => {})
    }
    was.current = working
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [working, refresh])

  // the agent's playbook into ours, once its reply has landed
  const agentPlaybook = agentPlaybookOf(merged)
  const importing = useRef('')
  useEffect(() => {
    if (working || !agentPlaybook || !playbook) return
    const { artifactId, entityId } = agentPlaybook
    const once = sigOf(agentPlaybook)
    if (sentFrom.current === null || once === sentFrom.current || importing.current === once) return
    importing.current = once
    void (async () => {
      try {
        if (playbook.source_eb_playbook_id !== entityId) {
          // the cached row can trail a save the sheet just made, so its name and description
          // come from the editor's draft, once written
          const editor = livePlaybookEditor(playbookKey)
          if (editor) await editor.flush()
          const draft = editor?.get()
          await updatePlaybook(playbook.id, {
            ...toPayload(playbook),
            ...(draft ? { name: draft.name, description: draft.description } : {}),
            source_eb_playbook_id: entityId,
          })
        }
        const result = await importFromEb({ artifactIds: [artifactId], ownerMemberKey: playbook.owner })
        const landed = result?.imported?.[0]
        if (!landed) {
          toast(`Clavia's playbook could not be brought in${result?.skipped?.[0]?.reason ? ` (${result.skipped[0].reason.replace(/_/g, ' ')})` : ''}.`)
          return
        }
        await refresh(ENTITY.playbook, ENTITY.playbookClause, ENTITY.playbookVersion)
        // tagged elsewhere already: follow the playbook the import wrote into
        if (landed.playbook_key !== playbookKey) navigate(`/chat/${pbThreadId(landed.playbook_key)}${chatId ? `?case=${chatId}` : ''}`, { replace: true })
      } catch (e) {
        // not retried on the next refresh: the next canvas the agent sends is
        toast(failureMessage(e, "Clavia's playbook could not be brought in."))
      }
    })()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [working, agentPlaybook?.entityId, agentPlaybook?.at, playbook?.id, playbook?.updated_at])

  useEffect(() => {
    if (error) toast(failureMessage(error, 'Clavia could not answer just now.'))
  }, [error])

  const card: ChatArtifact = {
    kind: 'playbook',
    name,
    sub: `Playbook · Version ${playbook?.version ?? 1}`,
    href: `/playbooks/${playbookKey}`,
  }
  const messages = toMessages(merged, working || (!!brief && !chatId), currentThought, card)
  const thread: Thread = { id: pbThreadId(playbookKey), title: name, meta: 'now', messages }
  // what is typed on the sheet is saved first, and the agent is handed the playbook as it
  // reads now, told to work from it rather than from its own last copy
  const withPlaybook = async (more?: Record<string, unknown>) => {
    const editor = livePlaybookEditor(playbookKey)
    if (editor) await editor.flush()
    const pb = editor?.get()
    return {
      ...extra,
      runtimeContext: {
        ...extra.runtimeContext,
        ...more,
        ...(pb ? { currentPlaybook: playbookForAgent(pb), currentPlaybookNote: 'This is the playbook as it reads now, including edits made by hand. Start every change from it, keep everything you are not asked to change exactly as written here, and save the whole playbook.' } : {}),
      },
    }
  }
  const ask = (t: string) => {
    markSent()
    void withPlaybook()
      .then((x) => send(t, x))
      .catch((e: unknown) => toast(failureMessage(e, 'That message could not be sent.')))
  }
  return <ThreadView thread={thread} busy={working} onAsk={ask} onSend={ask} />
}
