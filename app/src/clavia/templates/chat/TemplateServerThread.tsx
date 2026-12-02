// Area F, LB-1556 — a Templates flow's chat with Clavia on the server (/chat/tpl-ses-<flow>, /chat/tpl-ses-edit-<key>):
// the platform's copilot draws the conversation, its question cards included (Describe's questions are Clavia's
// clarifications, conv.template-drafting), as every Clavia chat does; this file owns only what the copilot cannot know.
// The contract is CONTRACT.md beside this file.
//
//   * WHICH FLOW. The runtime context names it (`templateChat: upload | extract | describe`) or the template a chat
//     edits (`templateKey`): Clavia then loads its template skill first (serverChat.ts runtimeContextOf).
//   * THE FIRST MESSAGE. A dialog or the Create New Template page lands here with it in the route's state: its files go
//     up as the chat's own attachments (Read File checks a file is one of this chat's), then it is sent once, as the
//     person, the moment the composer is on screen.
//   * THE CARDS. `Legal Template | Card` posts the grouping and placeholders cards as chat messages the copilot cannot
//     draw as ours. When a reply ends the conversation is read back (the copilot does not hand its messages out) and
//     the card that waits is drawn over the box with the components the canned flow drew (GroupingCard, BlanksCard).
//     Build these and Use it are the person's answers, sent as messages (screen.template-grouping-card); Apply calls
//     Change `apply-placeholders` itself, as the backend's contract has it, and the card folds.
//   * BESIDE THE CHAT. The template a card names, or Apply made, opens beside the chat on its Draft
//     (CanvasType.Template, by its key: PageShell reads it from the server).
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { toast } from 'sonner'
import { CopilotChat, CopilotProvider, useCopilotActions, useCopilotStatus } from '@unifyapps/app-builder-sdk/copilot'
import '@unifyapps/app-builder-sdk/copilot.css'
import { useUppy } from '@unifyapps/app-builder-sdk/hooks/upload'
import { useArtifactStore } from '@/clavia/artifact/artifactStore'
import { templateArtifact } from '@/clavia/artifact/getArtifactState'
import { CLAVIA_AGENT_ID, CLAVIA_COPILOT, CLAVIA_REPLY_ACTIONS } from '@/clavia/assistant/agent'
import CaseChatHeader from '@/clavia/chat/CaseChatHeader'
import ClaviaAvatars from '@/clavia/chat/ClaviaAvatars'
import CopilotDock from '@/clavia/chat/CopilotDock'
import { CONVERSATION_PLACEHOLDER } from '@/clavia/chat/chatStart'
import { useGeneratingChange } from '@/clavia/chat/generatingChange'
import PageLoader from '@/clavia/shared/PageLoader'
import type { BlanksGroup } from '@/clavia/templates/api/chat'
import BlanksCard from '@/clavia/templates/chat/BlanksCard'
import GroupingCard from '@/clavia/templates/chat/GroupingCard'
import { applyPlaceholders, chatOfRoute, openedFromServer, runtimeContextOf, saveTemplateChat, type FirstMessage } from '@/clavia/templates/chat/serverChat'
import { appliedLine, blanksGroupOf, groupingAnswer, groupingCardOf, readAgainIn, serverCardsOf, waitingOf, type ReadMessage } from '@/clavia/templates/chat/serverCards'
import { ATTACHMENT_SCOPE, MAX_FILE_MB, MAX_FILES, toAttachment, type MessageAttachment } from '@/data/composerAttachments'
import { useReadConversation } from '@/data/copilotCase'
import { useTemplateCalls } from '@/data/templateCall'
import '@/clavia/templates/chat/chat.css'

const real = (chatId: string | null | undefined) => (chatId && chatId !== 'new' ? chatId : undefined)

/** The first messages already sent from this tab, by the navigation that carried them: a reload must not send again. */
const SENT = 'lb.tplFirstSent'
function wasSent(key: string): boolean {
  try {
    return (JSON.parse(sessionStorage.getItem(SENT) || '[]') as string[]).includes(key)
  } catch {
    return false
  }
}
function markSent(key: string) {
  try {
    const keys = (JSON.parse(sessionStorage.getItem(SENT) || '[]') as string[]).filter((k) => k !== key)
    sessionStorage.setItem(SENT, JSON.stringify([...keys, key].slice(-20)))
  } catch {
    // no storage: a reload may send it again
  }
}

/** The words a failed upload says, as the composer's own uploads say them. */
export const UPLOAD_FAILED = 'Upload failed, please try again'

export default function TemplateServerThread({ threadId }: { threadId: string }) {
  const route = chatOfRoute(threadId)
  const navigate = useNavigate()
  const { pathname, state, key: navKey } = useLocation()
  const [params] = useSearchParams()
  const asked = params.get('case') ?? undefined
  // the Templates calls (Apply) go through this app's provider, as on the Templates screen
  useTemplateCalls()
  const first = useMemo(() => (wasSent(navKey) ? undefined : (state as { first?: FirstMessage } | null)?.first), [navKey, state])

  // The conversation the copilot is mounted on: it reads `chatId` once, so another one is a fresh mount. The id a new
  // conversation gets is written to the address too, and that must not remount it (the reply streaming in would go).
  const [mounted, setMounted] = useState(asked)
  const live = useRef(asked)
  useEffect(() => {
    if (asked && asked !== live.current) {
      live.current = asked
      setMounted(asked)
    }
  }, [asked])
  const editKey = route && 'templateKey' in route ? route.templateKey : undefined
  // a template opened in a chat it did not keep yet keeps this one, so its next Edit with Chat opens it again
  // (Change save-chat-id); not shown when it fails: the chat itself is fine
  const keepsChat = useRef(!!editKey && !asked)
  const onChat = useCallback(
    (id: string) => {
      live.current = id
      if (editKey && keepsChat.current) {
        keepsChat.current = false
        void saveTemplateChat(editKey, id).catch(() => undefined)
      }
      if (params.get('case') !== id) navigate(`${pathname}?case=${id}`, { replace: true, state: null })
    },
    [editKey, params, pathname, navigate],
  )

  // the template a chat edits sits beside it from the start
  const openArtifact = useArtifactStore((s) => s.openArtifact)
  const besideKey = useRef<string>(undefined)
  const openBeside = useCallback(
    (key: string) => {
      if (!key || besideKey.current === key) return
      besideKey.current = key
      openedFromServer(key)
      openArtifact(templateArtifact(key), { route: pathname })
    },
    [openArtifact, pathname],
  )
  useEffect(() => {
    if (editKey) openBeside(editKey)
  }, [editKey, openBeside])

  if (!route)
    return (
      <div className="view-inner">
        <p className="muted">No conversation here. It may have been deleted.</p>
      </div>
    )
  return <ServerCopilot key={mounted ?? 'new'} chatId={mounted} runtimeContext={runtimeContextOf(route, first)} first={first} firstKey={navKey} onChat={onChat} onMade={openBeside} />
}

function ServerCopilot({
  chatId,
  runtimeContext,
  first,
  firstKey,
  onChat,
  onMade,
}: {
  chatId: string | undefined
  runtimeContext: Record<string, unknown>
  first: FirstMessage | undefined
  firstKey: string
  onChat: (chatId: string) => void
  onMade: (templateKey: string) => void
}) {
  const navigate = useNavigate()
  // the context the conversation was opened with: the route's state goes once the chat has its id, and its
  // Repository documents must not drop out of the context then
  const [context] = useState(runtimeContext)
  const [canSend, setCanSend] = useState(true)
  // the chat stays hidden while its access is checked (CaseChatHeader, chat-thread.r.only-the-starter-may-read-it)
  const [hiding, setHiding] = useState(!!chatId)
  const [generating, setGenerating] = useState(false)
  const onGeneratingChange = useGeneratingChange(setGenerating)
  const host = useRef<HTMLDivElement>(null)
  return (
    <div className="flex h-full min-h-0 flex-col">
      <CopilotProvider
        agentId={CLAVIA_AGENT_ID}
        chatId={chatId}
        {...CLAVIA_COPILOT}
        size="sm"
        showMessageActions
        addOns={CLAVIA_REPLY_ACTIONS}
        placeholder={CONVERSATION_PLACEHOLDER}
        runtimeContext={context}
        className="cv-copilot flex h-full min-h-0 flex-col"
      >
        <CaseChatHeader resumeId={chatId} onCanSend={setCanSend} onHide={setHiding} onGone={() => navigate('/templates')} />
        {hiding && <PageLoader label="Opening this chat…" />}
        <div ref={host} className="cv-copilot-chat relative min-h-0 flex-1" data-can-send={String(canSend)} data-own-composer="true" hidden={hiding}>
          <ClaviaAvatars root={host} />
          <CopilotChat onGeneratingResponseChange={onGeneratingChange} />
        </div>
        {!hiding && <ServerCards mountedOn={chatId} generating={generating} canSend={canSend} onMade={onMade} />}
        <CopilotDock placeholder={CONVERSATION_PLACEHOLDER} hidden={!canSend || hiding} />
        {first && canSend ? <SendFirst sentKey={firstKey} first={first} host={host} /> : null}
        <Report onChat={onChat} />
      </CopilotProvider>
    </div>
  )
}

/**
 * The card that waits, over the box: read from the conversation each time a reply ends. Hidden while Clavia answers,
 * and for a person who may only read the chat.
 */
function ServerCards({ mountedOn, generating, canSend, onMade }: { mountedOn: string | undefined; generating: boolean; canSend: boolean; onMade: (templateKey: string) => void }) {
  const { chatId: status, isGenerating } = useCopilotStatus()
  const chatId = real(status) ?? real(mountedOn)
  // answering, as either signal says: the chat's own callback or the copilot's status
  const busy = generating || isGenerating
  const { sendMessage } = useCopilotActions()
  const read = useReadConversation()
  const [messages, setMessages] = useState<ReadMessage[]>([])
  // the cards Apply used before the conversation was read again
  const [applied, setApplied] = useState<ReadonlySet<string>>(() => new Set())
  const [folded, setFolded] = useState<{ line: string; groups: BlanksGroup[] }>()
  const [applying, setApplying] = useState(false)
  // a grouping card answered here: it takes no second press while the answer goes (the reply hides it, then a read)
  const [answered, setAnswered] = useState<string>()

  // The conversation is read once the chat is known and each time a reply ends. One read is not enough: the card is
  // posted by a tool and can land after the reply's words, the chat can become known before the reply has begun, and a
  // read can answer no messages at all. So the read goes on while the conversation says Clavia answers, and a couple of
  // times more when an answer brought no new card (readAgainIn). A read that answers nothing keeps what was read before.
  const known = useRef<ReadMessage[]>([])
  known.current = messages
  useEffect(() => {
    if (!chatId || busy) return
    let alive = true
    let timer: ReturnType<typeof setTimeout> | undefined
    const cardsBefore = serverCardsOf(known.current).length
    const tries = { answering: 0, settle: 0 }
    const go = () => {
      read(chatId)
        .then((got) => {
          if (!alive || !got) return
          const page = got.messages as ReadMessage[]
          if (page.length) setMessages(page)
          const next = readAgainIn({ messages: page, generating: got.generating }, cardsBefore, tries)
          if (!next) return
          if (next.answering) tries.answering++
          else tries.settle++
          timer = setTimeout(go, next.ms)
        })
        // not shown: the conversation itself is the copilot's, and the next reply reads it again
        .catch(() => undefined)
    }
    go()
    return () => {
      alive = false
      if (timer) clearTimeout(timer)
    }
  }, [chatId, busy, read])

  const waiting = useMemo(() => waitingOf(messages, applied), [messages, applied])
  const madeKey = waiting.made?.templateKey
  useEffect(() => {
    if (madeKey) onMade(madeKey)
  }, [madeKey, onMade])
  const blanks = useMemo(() => waiting.blanks.map(blanksGroupOf), [waiting.blanks])

  if (busy || !canSend) return null

  const apply = async (groups: BlanksGroup[]) => {
    setApplying(true)
    try {
      for (const g of groups) {
        const card = waiting.blanks.find((c) => c.artifactId === g.id)
        if (!card) continue
        const made = await applyPlaceholders(card, g, chatId)
        setApplied((s) => new Set(s).add(card.artifactId))
        if (made?.key) onMade(made.key)
      }
      setFolded({ line: appliedLine(groups), groups })
    } catch (e) {
      // the server's own words; a card already applied stays applied, the rest wait for another Apply
      toast(e instanceof Error && e.message ? e.message : 'The template service did not answer.')
    } finally {
      setApplying(false)
    }
  }

  let card: React.ReactNode = null
  if (blanks.length) card = <BlanksCard key={blanks.map((g) => g.id).join('|')} groups={blanks} busy={applying} onApply={(groups) => void apply(groups)} />
  else if (waiting.grouping) {
    const g = waiting.grouping
    const shown = groupingCardOf(g)
    const say = (message: string) => {
      setAnswered(g.id)
      sendMessage({ message })
    }
    card = (
      <GroupingCard
        key={g.id}
        card={shown}
        busy={answered === g.id}
        onBuild={() => say(groupingAnswer({ build: true }))}
        onBringBack={(file) => say(groupingAnswer({ bringBack: shown.leftOut.find((x) => x.file === file)?.bringBack, file }))}
      />
    )
  } else if (folded)
    card = (
      <details className="tb tb-fold">
        <summary className="tb-fold-t">{folded.line}</summary>
        <ul className="tb-fold-rows">
          {folded.groups.flatMap((grp) =>
            grp.rows.map((r) => (
              <li key={`${grp.id}-${r.id}`} className={r.ticked ? '' : 'is-off'}>
                <span className="tb-vt">{r.value}</span>
                <span className="tb-ph">{r.name}</span>
              </li>
            )),
          )}
        </ul>
      </details>
    )
  return card ? <div className="tc-server-card">{card}</div> : null
}

/**
 * Sends the first message once, as the person, the moment the chat can take it: its files go up first, as the
 * composer's uploads do, and go with it as the message's attachments. `sendMessage` is a no-op until the copilot's
 * composer is on screen, which nothing reports; its box being there is the sign (PlaybookAgentThread's SendOnce).
 */
function SendFirst({ sentKey, first, host }: { sentKey: string; first: FirstMessage; host: React.RefObject<HTMLDivElement | null> }) {
  const { sendMessage } = useCopilotActions()
  const uppy = useUppy({ referenceId: `tpl-first-${sentKey}`, accessScope: ATTACHMENT_SCOPE, maxFileSize: MAX_FILE_MB * 1024 * 1024, maxNumberOfFiles: MAX_FILES })
  const started = useRef(wasSent(sentKey))
  const [attachments, setAttachments] = useState<MessageAttachment[] | null>(first.files?.length ? null : (first.attachments ?? []))

  useEffect(() => {
    if (started.current || !first.files?.length || !uppy.isReady) return
    started.current = true
    void uppy
      .addFiles(first.files)
      .then((done) => {
        const up = done.map(toAttachment).filter((a): a is MessageAttachment => !!a)
        if (up.length < done.length) toast.error(UPLOAD_FAILED)
        // the Repository documents (already up) go with the computer's files
        setAttachments([...(first.attachments ?? []), ...up])
      })
      .catch(() => {
        toast.error(UPLOAD_FAILED)
        setAttachments(first.attachments ?? [])
      })
  }, [first.files, first.attachments, uppy])

  const sent = useRef(wasSent(sentKey))
  useEffect(() => {
    if (sent.current || attachments === null) return
    // nothing left to send: the flow's words name files, and none went up
    if (!attachments.length && (first.files?.length || first.attachments?.length)) return
    let tries = 0
    const t = setInterval(() => {
      const ready = !!host.current?.querySelector('textarea, [contenteditable="true"]')
      if (sent.current || !ready) {
        if (++tries > 200) clearInterval(t)
        return
      }
      sent.current = true
      markSent(sentKey)
      clearInterval(t)
      sendMessage({ message: first.text, ...(attachments.length ? { attachments } : {}) } as Parameters<typeof sendMessage>[0])
    }, 30)
    return () => clearInterval(t)
  }, [attachments, first, host, sendMessage, sentKey])
  return null
}

/** The conversation's id, once the first message has made one; said once per id. */
function Report({ onChat }: { onChat: (chatId: string) => void }) {
  const { chatId } = useCopilotStatus()
  const id = real(chatId)
  const report = useRef(onChat)
  report.current = onChat
  useEffect(() => {
    if (id) report.current(id)
  }, [id])
  return null
}
