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
//
// Build with AI's chat (/chat/pb-ses-new) has no playbook yet, as the enterprise chat makes
// none until the agent builds it. When a reply carries the agent's playbook, the import
// makes ours, and the chat moves onto it (/chat/pb-ses-<key>?case=…), which docks it beside
// the conversation: the enterprise chat's canvas opening by itself on that reply. A create
// chat reopened later goes straight to the playbook it made, never importing a second.
import { FILES_ONLY_TEXT, platformOrder, sentFilesOf, shownText, type ComposerExtra, type SentFile } from '@/data/composerAttachments'
import { useEffect, useMemo, useRef, useState } from 'react'
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { toast } from 'sonner'
import { useCopilotChat, type CopilotMessage } from '@unifyapps/app-builder-sdk/hooks/copilot'
import { ENTITY, failureMessage, toPayload, useAllPlaybooks, useImportPlaybooksFromEb, usePlaybook, useRefresh, useUpdatePlaybook } from '@/data'
import { useConversationHistory, useCopilotFeedback, useReadConversation } from '@/data/copilotCase'
import { CLAVIA_AGENT_ID } from '@/clavia/assistant/agent'
import { ThreadView } from '@/clavia/chat/ThreadScreen'
import { useCaseControls } from '@/clavia/chat/caseControls'
import { NEW_PLAYBOOK, draftName, pbThreadId } from '@/clavia/playbooks/playbookChat'
import { livePlaybookEditor } from '@/clavia/playbooks/livePlaybookEditor'
import type { Playbook } from '@/clavia/data/playbooks'
import type { BotMessage, ChatArtifact, Cite, Message, Thread, TraceStep } from '@/clavia/chat/types'
import Clarifications from '@/clavia/chat/Clarifications'
import {
  CLARIFICATION_RESPONSE,
  citeMarkers,
  clarificationsIn,
  followupsOf,
  isActivity,
  isAwaitingUser,
  isClarificationResponse,
  isStreamingMessage,
  parseClarificationText,
  pendingClarifications,
} from '@/clavia/chat/agentChat'

/** The user's own messages are 'Fan' on the wire, not 'USER'. */
const isUser = (m: CopilotMessage) => m.messageType === 'Fan'
const thoughtStep = (m: CopilotMessage): TraceStep => ({
  source: 'think',
  query: String((m as { label?: unknown }).label ?? m.text ?? 'Working'),
})

/** What the thread knows beyond the messages: the person's thumbs, set here before a reload. */
export interface TurnOptions {
  reactions?: Record<string, 'like' | 'dislike' | undefined>
  /** The files sent from this page, by the text they went with, and when they left. */
  sentFiles?: ReadonlyMap<string, readonly { files: SentFile[]; at: number }[]>
}

const reactionOf = (m: CopilotMessage, over: TurnOptions['reactions']) => {
  if (over && m.messageId in over) return over[m.messageId]
  const r = (m as { feedback?: { reaction?: string } }).feedback?.reaction
  return r === 'like' || r === 'dislike' ? r : undefined
}

/** The reply's sources, as the thread's cites, numbered as the agent numbered them. */
function citesOf(m: CopilotMessage): Cite[] | undefined {
  const raw = (m as { citations?: unknown }).citations
  const list = Array.isArray(raw) ? raw : raw && typeof raw === 'object' ? Object.values(raw) : []
  const out = list
    .map((c) => c as { title?: string; name?: string; referenceUrl?: string })
    .map((c) => ({ source: 'read' as const, title: c.title || c.name || c.referenceUrl || 'Source' }))
  return out.length ? out : undefined
}

/**
 * The agent's conversation as Clavia's turns, by the platform Copilot block's rules. Its
 * thoughts become the trace of the reply they led to; a reply still coming is a turn that is
 * thinking. A message that only asks questions is not drawn — the card asks them — and the
 * answer reads back as its question and answer pairs. Follow-ups show under the last reply
 * only. Each reply that built or changed the playbook carries its card, as the enterprise
 * chat's do; a question back carries none.
 */
export function toMessages(
  all: CopilotMessage[],
  generating: boolean,
  current: string | undefined,
  card: ChatArtifact | undefined,
  opts: TurnOptions = {},
): Message[] {
  const out: Message[] = []
  let steps: TraceStep[] = []
  // the canvas rides on its own message beside the reply's text, so the card goes on the
  // last finished reply of each turn that built or changed the playbook — every such reply
  // carries its card, as each of the enterprise chat's does
  let turnBuilt = false
  let turnReply: BotMessage | undefined
  let lastFollowups: { bot: BotMessage; items: string[] } | undefined
  // the platform puts a turn's real cost on the person's message that started it; it shows
  // on the turn's last reply, and the turn's other replies cost nothing more
  let turnCost = 0
  let turnLast: BotMessage | undefined
  const taken = new Set<{ files: SentFile[]; at: number }>()
  const closeTurn = () => {
    if (card && turnBuilt && turnReply) turnReply.artifact = card
    if (turnLast) turnLast.cost = turnCost
    turnBuilt = false
    turnReply = undefined
    turnLast = undefined
    turnCost = 0
  }
  for (const m of all) {
    if (agentPlaybookOf([m])) turnBuilt = true
    if (isActivity(m)) continue
    if (isUser(m)) {
      closeTurn()
      turnCost = Number((m.additional as { llmUsageDetails?: { cost?: unknown } } | undefined)?.llmUsageDetails?.cost) || 0
      const text = shownText(m.text ?? '')
      const pairs = isClarificationResponse(m) || m.isOptimistic ? parseClarificationText(text) : undefined
      // the hook's stand-in for a message being sent carries no files, nor does the stored
      // one until the reply is done: the files sent with that text show from the moment it leaves
      const own = sentFilesOf(m as { attachments?: unknown; message?: unknown })
      // each send with this text is taken once, oldest first, by a message sent no earlier than it
      const sentWith = own.length
        ? undefined
        : opts.sentFiles?.get(m.text ?? '')?.find((s) => !taken.has(s) && (m.isOptimistic || (m.createdTime ?? 0) >= s.at - 5_000))
      if (sentWith) taken.add(sentWith)
      const files = own.length ? own : (sentWith?.files ?? [])
      out.push({ role: 'user', text, ...(m.isOptimistic ? {} : { id: m.messageId }), ...(pairs ? { pairs } : {}), ...(files.length ? { files } : {}) })
      steps = []
      lastFollowups = undefined
    } else if (m.isThought) {
      if (m.label || m.text) steps.push(thoughtStep(m))
    } else if (clarificationsIn(m).length) {
      // the card asks these; what the agent was doing on the way still shows as a turn
      if (steps.length) {
        out.push({ role: 'bot', steps, text: '' })
        steps = []
      }
    } else if (m.text) {
      const streaming = isStreamingMessage(m)
      const reaction = reactionOf(m, opts.reactions)
      const cites = citesOf(m)
      const bot: BotMessage = {
        role: 'bot',
        steps,
        text: citeMarkers(m.text),
        thinking: streaming,
        id: m.messageId,
        cost: 0,
        ...(reaction ? { reaction } : {}),
        ...(cites ? { cites } : {}),
      }
      if (!streaming) turnReply = bot
      turnLast = bot
      out.push(bot)
      steps = []
      const items = followupsOf(m)
      lastFollowups = items.length ? { bot, items } : undefined
    }
  }
  closeTurn()
  if (lastFollowups && !generating) lastFollowups.bot.suggest = lastFollowups.items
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
function forgetCase(playbookKey: string) {
  try {
    localStorage.removeItem(CASE_KEY(playbookKey))
  } catch {
    // storage blocked: nothing was kept
  }
}

export default function PlaybookAgentThread({ playbookKey }: { playbookKey: string }) {
  const navigate = useNavigate()
  const { pathname, state } = useLocation()
  const [params] = useSearchParams()
  // Build with AI's chat, before the agent has built the playbook
  const isNew = playbookKey === NEW_PLAYBOOK
  const { playbook } = usePlaybook(isNew ? undefined : playbookKey)
  const { playbooks: allPlaybooks, loading: listLoading } = useAllPlaybooks()
  const refresh = useRefresh()
  const updatePlaybook = useUpdatePlaybook()
  const { importFromEb } = useImportPlaybooksFromEb()

  // the conversation this page opened with, held still: the hook restarts on a new chatId,
  // so feeding it the address — which gains `?case=` once a new conversation has its id —
  // would drop the reply that is streaming in
  const [startCase] = useState(() => params.get('case') ?? undefined)
  const chat = useCopilotChat({ aiAgentId: CLAVIA_AGENT_ID, chatId: startCase })
  const { allMessages, isGenerating, isSending, agentState, currentThought, chatId, isConfigured, error, send, stop, chats, loadChats, openChat } = chat

  // what was said before this page opened (the hook cannot read it back; see
  // useConversationHistory), merged under the hook's live messages by id
  const history = useConversationHistory(chatId && chatId !== 'new' ? chatId : undefined)
  // an edited message: what came after it is gone, and it reads as it was rewritten
  const [edit, setEdit] = useState<{ hide: Set<string>; text: Record<string, string> }>(() => ({ hide: new Set(), text: {} }))
  const merged = useMemo(() => {
    const byId = new Map(history.messages.map((m) => [m.messageId, m]))
    for (const m of allMessages) byId.set(m.messageId, m)
    const all = [...byId.values()]
    // the hook's stand-in for a message being sent, once history holds the real one
    const said = new Set(all.filter((m) => isUser(m) && !m.isOptimistic).map((m) => m.text))
    return all
      .filter((m) => !(m.isOptimistic && said.has(m.text)) && !edit.hide.has(m.messageId))
      .map((m) => (edit.text[m.messageId] != null ? { ...m, text: edit.text[m.messageId] } : m))
      .sort((a, b) => (a.createdTime ?? 0) - (b.createdTime ?? 0))
  }, [history.messages, allMessages, edit])

  // working from the moment a message leaves until the agent answers or asks something back.
  // Waiting on the person is not working, judged as the platform's copilot judges it: past
  // the trailing thoughts, a question card or an interactive interface (the hook looks only
  // at the very last message).
  const awaiting = isAwaitingUser(merged)
  // A send that has left but whose answer has not begun is working too: the conversation
  // is read for its own status right after (see `useConversationHistory`).
  const working =
    !awaiting &&
    (isGenerating ||
      isSending ||
      history.generating ||
      agentState === 'THINKING' ||
      agentState === 'GENERATING_THOUGHTS' ||
      agentState === 'GENERATING_RESPONSE')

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
  // the files each send carried, shown on its message while the platform's copy has none
  const sentFiles = useRef(new Map<string, { files: SentFile[]; at: number }[]>())
  /** The text a send goes with: files alone go with an invisible stand-in the SDK will take. */
  const outgoing = (t: string, params: { attachments?: unknown }) => {
    const files = platformOrder(sentFilesOf({ attachments: params.attachments }))
    const text = t.trim() || !files.length ? t : FILES_ONLY_TEXT
    if (files.length) sentFiles.current.set(text, [...(sentFiles.current.get(text) ?? []), { files, at: Date.now() }])
    return text
  }
  // a create chat names no playbook: there is none yet; its intent tags the conversation
  // so the history rail can bring it back
  const extra = useMemo(
    () => ({
      messageContentType: 'MARKDOWN',
      runtimeContext: isNew ? { intent: 'create_playbook' } : { playbookId: playbookKey, playbookName: name },
    }),
    [isNew, playbookKey, name],
  )

  // Build with AI's brief: sent once, as soon as the copilot can take it
  const brief = (state as { brief?: string } | null)?.brief
  // what the Create Playbook box sent with it: its files and tools
  const briefExtra = (state as { extra?: ComposerExtra } | null)?.extra

  // opened with no conversation (from the list, a link, the history rail): this playbook's
  // latest one, found by the playbook every message names in its runtime context
  const looked = useRef(false)
  useEffect(() => {
    if (isNew || startCase || brief || looked.current || !isConfigured) return
    looked.current = true
    void loadChats().catch(() => {})
  }, [isNew, startCase, brief, isConfigured, loadChats])
  const readConversation = useReadConversation()
  const chatIdRef = useRef(chatId)
  chatIdRef.current = chatId
  const searched = useRef(false)
  useEffect(() => {
    if (isNew || startCase || brief || chatId || !chats.length || searched.current) return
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
    send(outgoing(brief, briefExtra ?? {}), { ...extra, ...briefExtra, runtimeContext: { ...extra.runtimeContext, intent: 'create_playbook' } }).catch((e: unknown) =>
      toast(failureMessage(e, 'The brief could not be sent to Clavia.')),
    )
  }, [brief, briefExtra, isConfigured, send, extra])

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
    if (chatId && chatId !== 'new' && !isNew) rememberCase(playbookKey, chatId)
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
    if (isNew || working || !agentPlaybook || !playbook) return
    const { artifactId, entityId } = agentPlaybook
    const once = sigOf(agentPlaybook)
    if (importing.current === once) return
    // what this page asked for since opening — or a playbook the agent built while nobody was
    // watching (the page was closed or reloaded mid-build): one newer than our last save,
    // so it never goes over edits made after it
    const askedHere = sentFrom.current !== null && once !== sentFrom.current
    const unseen = agentPlaybook.at > (playbook.updated_at ?? 0)
    if (!askedHere && !unseen) return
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
        const result = await importFromEb({ artifactIds: [artifactId] })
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

  // Build with AI: the agent's playbook becomes ours once its reply has landed, and the chat
  // moves onto it. A playbook already made from this record (a create chat reopened from
  // the rail, or a second reply) is followed, never imported again over edits since.
  useEffect(() => {
    if (!isNew || working || !agentPlaybook || listLoading) return
    const once = sigOf(agentPlaybook)
    if (importing.current === once) return
    importing.current = once
    const into = (key: string) =>
      navigate(`/chat/${pbThreadId(key)}${chatId && chatId !== 'new' ? `?case=${chatId}` : ''}`, { replace: true })
    const made = allPlaybooks.find((p) => p.source_eb_playbook_id === agentPlaybook.entityId)
    if (made) return void into(made.playbook_key)
    void (async () => {
      try {
        const result = await importFromEb({ artifactIds: [agentPlaybook.artifactId] })
        const landed = result?.imported?.[0]
        if (!landed) {
          toast(`Clavia's playbook could not be brought in${result?.skipped?.[0]?.reason ? ` (${result.skipped[0].reason.replace(/_/g, ' ')})` : ''}.`)
          return
        }
        await refresh(ENTITY.playbook, ENTITY.playbookClause, ENTITY.playbookVersion)
        into(landed.playbook_key)
      } catch (e) {
        toast(failureMessage(e, "Clavia's playbook could not be brought in."))
      }
    })()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isNew, working, agentPlaybook?.entityId, agentPlaybook?.at, listLoading])

  useEffect(() => {
    if (error) toast(failureMessage(error, 'Clavia could not answer just now.'))
  }, [error])

  // no card before there is a playbook of ours to open
  const card: ChatArtifact | undefined = isNew
    ? undefined
    : { kind: 'playbook', name, sub: `Playbook · Version ${playbook?.version ?? 1}`, href: `/playbooks/${playbookKey}` }
  // the person's thumbs, ahead of the next read; a failed call takes them back
  const [reactions, setReactions] = useState<Record<string, 'like' | 'dislike' | undefined>>({})
  const messages = toMessages(merged, working || (!!brief && !chatId), currentThought, card, { reactions, sentFiles: sentFiles.current })
  // a create chat is named from what was asked, as the conversation is
  const firstAsk = shownText(merged.find((m) => isUser(m))?.text ?? brief ?? '')
  const title = isNew ? draftName(firstAsk) || 'New playbook' : name
  const thread: Thread = { id: pbThreadId(playbookKey), title, meta: 'now', messages }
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
  /** Sends; resolves false when it did not go, so the composer puts the draft back. */
  const say = (t: string, params: Record<string, unknown> = {}) => {
    markSent()
    return withPlaybook()
      .then((x) => send(outgoing(t, params), { ...x, ...params }))
      .then(() => {
        // the conversation's own status, once the send has reached it
        setTimeout(() => void history.reload().catch(() => {}), 1500)
        return true
      })
      .catch((e: unknown) => {
        toast(failureMessage(e, 'That message could not be sent.'))
        return false
      })
  }
  const ask = (t: string, more: ComposerExtra = {}) => say(t, { ...more })

  // the agent's questions take the composer's place until answered or closed — never while
  // it is still answering, and not again once closed
  const asked = pendingClarifications(merged)
  const [dismissed, setDismissed] = useState<string>()
  const questions = asked && !working && asked.messageId !== dismissed ? asked : undefined

  const older = useMemo(() => ({ has: history.hasOlder, load: history.loadOlder }), [history.hasOlder, history.loadOlder])

  const feedback = useCopilotFeedback()
  const onFeedback = (messageId: string, reaction: 'like' | 'dislike' | 'reset') => {
    const was = reactions[messageId]
    setReactions((r) => ({ ...r, [messageId]: reaction === 'reset' ? undefined : reaction }))
    feedback(messageId, reaction).then(
      () => {
        if (reaction !== 'reset') toast('Thanks for the feedback!')
      },
      (e: unknown) => {
        setReactions((r) => ({ ...r, [messageId]: was }))
        toast(failureMessage(e, 'That feedback could not be sent.'))
      },
    )
  }

  // the header's Pin, Rename, Archive and Delete act on this conversation's case; once it is
  // archived or deleted the playbook is still there, so that is where the person goes
  const chatCase = useCaseControls(chatId && chatId !== 'new' ? chatId : undefined, {
    busy: working,
    onGone: () => {
      if (isNew) return navigate('/playbooks')
      forgetCase(playbookKey)
      navigate(`/playbooks/${playbookKey}`)
    },
  })

  // the platform's edit: the message is sent again under its own id, and the conversation
  // carries on from there — what followed it goes
  const onEdit = (messageId: string, text: string) => {
    const at = merged.find((m) => m.messageId === messageId)?.createdTime ?? 0
    const after = merged.filter((m) => m.messageId !== messageId && (m.createdTime ?? 0) >= at).map((m) => m.messageId)
    const before = edit
    setEdit((e) => ({ hide: new Set([...e.hide, ...after]), text: { ...e.text, [messageId]: text } }))
    void say(text, { messageId }).then((ok) => {
      if (!ok) setEdit(before)
    })
  }

  return (
    <ThreadView
      thread={thread}
      busy={working}
      chatCase={chatCase}
      onAsk={ask}
      onSend={ask}
      agent={{
        agentId: CLAVIA_AGENT_ID,
        generating: working,
        onStop: () =>
          void stop()
            .then(() => history.reload())
            .catch((e: unknown) => toast(failureMessage(e, 'Clavia could not be stopped.'))),
        dock: questions ? (
          <Clarifications
            key={questions.messageId}
            questions={questions.questions}
            onClose={() => setDismissed(questions.messageId)}
            onSubmit={(text) => {
              setDismissed(questions.messageId)
              void say(text, { internalMessageType: CLARIFICATION_RESPONSE }).then((ok) => {
                if (!ok) setDismissed(undefined)
              })
            }}
          />
        ) : undefined,
        onFeedback,
        onEdit,
        older,
      }}
    />
  )
}
