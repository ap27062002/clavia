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
//     the card that waits is drawn in its own message row, under Clavia's words, with the components the canned flow
//     drew (GroupingCard, BlanksCard). Build these and Use it are the person's answers, sent as messages
//     (screen.template-grouping-card). Apply calls Change `apply-placeholders` itself, naming the card's message, then
//     sends the person's answer "Placeholders: N applied, M kept as written" (or the typed apply words), and the card
//     folds in its message to "Applied N placeholders · M kept as written" (conv.template-drafting.r.after-apply-the-card-folds).
//   * BESIDE THE CHAT. A chat opened by Edit with Chat keeps the route's template beside it, and the cards read back
//     from its history never switch it (LB-1994, chat-thread.template-thread.r.opens-the-templates-conversation-with-it-beside).
//     A reply of this visit that made templates opens the first of them beside the chat; a flow chat reopened from
//     History opens the newest one it made (LB-1679). Each opens on its Draft (CanvasType.Template, by its key:
//     PageShell reads it from the server).
//   * THE TEMPLATE CARDS. Each template made has its card in the thread, under the reply (TemplateCards, LB-2019,
//     conv.template-drafting.r.one-card-per-template-and-the-first-opens-beside); Open puts it beside the chat again.
//   * THE HEADER. Open <the template's name> and Outputs and files bring the chat's template back beside it, as a
//     playbook's chat does (LB-1993, canvas.open-template.r.the-template-chats-header-brings-it-back); none until the
//     chat has a template.
//   * A REPLY ENDS. The template beside the chat reads its wording again and lights what changed (claviaChange.ts,
//     LB-1983, legal-template.edit-with-chat-land-the-change.r.the-template-beside-shows-the-change).
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useQueries } from '@tanstack/react-query'
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { toast } from 'sonner'
import { CopilotChat, CopilotProvider, useCopilotActions, useCopilotStatus } from '@unifyapps/app-builder-sdk/copilot'
import '@unifyapps/app-builder-sdk/copilot.css'
import { useUppy } from '@unifyapps/app-builder-sdk/hooks/upload'
import { useArtifactStore } from '@/clavia/artifact/artifactStore'
import { templateArtifact } from '@/clavia/artifact/getArtifactState'
import { CanvasType } from '@/clavia/artifact/types'
import { CLAVIA_AGENT_ID, CLAVIA_COPILOT, CLAVIA_REPLY_ACTIONS } from '@/clavia/assistant/agent'
import CaseChatHeader, { type ChatOutput, type ChatQuickLink } from '@/clavia/chat/CaseChatHeader'
import ClaviaAvatars from '@/clavia/chat/ClaviaAvatars'
import CopilotDock from '@/clavia/chat/CopilotDock'
import { CONVERSATION_PLACEHOLDER } from '@/clavia/chat/chatStart'
import { useGeneratingChange } from '@/clavia/chat/generatingChange'
import PageLoader from '@/clavia/shared/PageLoader'
import type { BlanksGroup } from '@/clavia/templates/api/chat'
import BlanksCard, { FoldedBlanks } from '@/clavia/templates/chat/BlanksCard'
import { claviaReplyEnded, claviaReplyStarted } from '@/clavia/templates/chat/claviaChange'
import { keptChatAccessOf, type KeptChatAccess } from '@/clavia/templates/chat/keptChatAccess'
import { templateOf, templateReadQuery, useTemplatePage } from '@/clavia/templates/page/pageRead'
import GroupingCard from '@/clavia/templates/chat/GroupingCard'
import { applyPlaceholders, chatOfRoute, openedFromServer, runtimeContextOf, saveTemplateChat, type FirstMessage } from '@/clavia/templates/chat/serverChat'
import {
  anchorOf,
  appliedLine,
  appliedMessage,
  blanksGroupOf,
  chatTemplatesOf,
  countsOf,
  foldsOf,
  groupingAnswer,
  groupingCardOf,
  isApplyWords,
  madeCardsOf,
  mergeMessages,
  readAgainIn,
  readOlderPages,
  serverCardsOf,
  toOpenBeside,
  waitingOf,
  type MadeCard,
  type ReadMessage,
} from '@/clavia/templates/chat/serverCards'
import TemplateCards, { useRowSlots } from '@/clavia/templates/chat/TemplateCards'
import { ATTACHMENT_SCOPE, MAX_FILE_MB, MAX_FILES, toAttachment, type MessageAttachment } from '@/data/composerAttachments'
import { PAGE, useReadConversation } from '@/data/copilotCase'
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
  // the template last put beside the chat, for the header's Open (LB-1993)
  const [beside, setBeside] = useState<string>()
  // `again`: a card pressed puts its template beside the chat even when it was there before and was closed
  const openBeside = useCallback(
    (key: string, again = false) => {
      if (!key || (!again && besideKey.current === key)) return
      besideKey.current = key
      setBeside(key)
      openedFromServer(key)
      openArtifact(templateArtifact(key), { route: pathname })
    },
    [openArtifact, pathname],
  )
  useEffect(() => {
    if (editKey) openBeside(editKey)
  }, [editKey, openBeside])
  const openCard = useCallback((key: string) => openBeside(key, true), [openBeside])
  // LB-1983: a reply started or ended with a template beside this chat: the template notes its wording at the start,
  // and at the end reads it again and lights what changed. Nothing when the panel was closed or shows something else.
  const replyTurned = useCallback(
    (on: boolean) => {
      const open = useArtifactStore.getState().open
      const key = open?.artifact.type === CanvasType.Template && open.route === pathname ? open.artifact.props.templateId : undefined
      if (key) (on ? claviaReplyStarted : claviaReplyEnded)(key)
    },
    [pathname],
  )

  if (!route)
    return (
      <div className="view-inner">
        <p className="muted">No conversation here. It may have been deleted.</p>
      </div>
    )
  const copilot = (access?: KeptChatAccess) => (
    <ServerCopilot
      key={mounted ?? 'new'}
      chatId={mounted}
      editing={!!editKey}
      runtimeContext={runtimeContextOf(route, first)}
      first={first}
      firstKey={navKey}
      onChat={onChat}
      onMade={openBeside}
      access={access}
      onOpenCard={openCard}
      editKey={editKey}
      beside={beside}
      onReplyTurned={replyTurned}
    />
  )
  // a chat opened on the template's kept chat (Edit with Chat, ?case=): the template's people are let in on its rights
  // (LB-1992); a chat started here is the person's own and needs nothing
  if (editKey && mounted) return <KeptChatGate key={mounted} templateKey={editKey} chatId={mounted} render={copilot} />
  return copilot()
}

/** How long the kept chat's gate waits before reading the template's rights again after a read that failed. */
const KEPT_CHAT_RETRY_MS = 5_000

/**
 * Reads the template's rights before its kept chat opens, so a Legal Admin, an Editor or a Commenter the chat itself is
 * not shared with is let in rather than sent Home (keptChatAccess.ts). "Opening this chat…" until they are known, a failed read read again; once
 * known the chat stays mounted while a later read of the template is loading; a later read that has answered
 * replaces the grant (a person taken off the share loses it then: q.lb-1992-removed-while-the-chat-is-open).
 */
function KeptChatGate({ templateKey, chatId, render }: { templateKey: string; chatId: string; render: (access: KeptChatAccess) => React.ReactNode }) {
  const read = useTemplatePage(templateKey)
  const now = keptChatAccessOf(read, chatId)
  const last = useRef<KeptChatAccess>(undefined)
  if (now.settled) last.current = now
  // a read that failed (a timeout) reads again on its own, every few seconds while it keeps failing, and Try again
  // reads it at once: never a grant on a failure, never Home on a guess
  const retry = read.kind === 'failed' ? read.retry : undefined
  const retryNow = useRef(retry)
  retryNow.current = retry
  const failed = !!retry
  useEffect(() => {
    if (!failed) return
    const t = setInterval(() => retryNow.current?.(), KEPT_CHAT_RETRY_MS)
    return () => clearInterval(t)
  }, [failed])
  if (!last.current)
    return (
      <>
        <PageLoader label="Opening this chat…" />
        {retry ? (
          <div className="flex justify-center">
            <button type="button" className="btn" onClick={retry}>
              Try again
            </button>
          </div>
        ) : null}
      </>
    )
  return render(last.current)
}

function ServerCopilot({
  chatId,
  editing,
  runtimeContext,
  first,
  firstKey,
  onChat,
  onMade,
  access,
  onOpenCard,
  editKey,
  beside,
  onReplyTurned,
}: {
  chatId: string | undefined
  /** opened by Edit with Chat: the route's template stays beside the chat */
  editing: boolean
  runtimeContext: Record<string, unknown>
  first: FirstMessage | undefined
  firstKey: string
  onChat: (chatId: string) => void
  onMade: (templateKey: string) => void
  /** what the template lets the person do in its kept chat (LB-1992); none for any other chat */
  access?: KeptChatAccess
  onOpenCard: (templateKey: string) => void
  /** the template an Edit with Chat chat edits */
  editKey?: string
  /** the template last put beside the chat */
  beside?: string
  /** a reply of Clavia's started (true) or ended (false) */
  onReplyTurned: (on: boolean) => void
}) {
  const navigate = useNavigate()
  // the context the conversation was opened with: the route's state goes once the chat has its id, and its
  // Repository documents must not drop out of the context then
  const [context] = useState(runtimeContext)
  const [mayWrite, setMayWrite] = useState(true)
  // a shut box (a Commenter, an archived template) takes nothing, whatever the chat's own sharing says
  const shut = access?.shut
  const canSend = mayWrite && !shut
  // the chat stays hidden while its access is checked (CaseChatHeader, chat-thread.r.only-the-starter-may-read-it)
  const [hiding, setHiding] = useState(!!chatId)
  const [generating, setGenerating] = useState(false)
  const onGeneratingChange = useGeneratingChange((on) => {
    setGenerating(on)
    onReplyTurned(on)
  })
  const host = useRef<HTMLDivElement>(null)
  // the waiting card's say over what the box sends: typed apply words apply it (conv.template-drafting.r.typed-apply-words-apply)
  const intercept = useRef<((text: string) => boolean) | undefined>(undefined)
  const onIntercept = useCallback((fn: ((text: string) => boolean) | undefined) => {
    intercept.current = fn
  }, [])
  const beforeSend = useCallback((text: string) => intercept.current?.(text) ?? false, [])
  // LB-1993: the header's way back to the chat's template once its panel is closed, as a playbook's chat has
  // (screen.template-chat.open-template, screen.template-chat.outputs): the template beside the chat, else the first
  // the chat is about; Outputs and files lists every one. Each opens beside the chat on its latest draft.
  const [made, setMade] = useState<readonly MadeCard[]>([])
  const templates = useMemo(() => chatTemplatesOf(editKey, made), [editKey, made])
  // each one read as this person, by the template page's own Read get (one key, one call, one answer); only a read
  // that answered names it: never one still loading, refused (not found, not allowed) or failed
  const names = useQueries({
    queries: templates.map((x) => templateReadQuery(x.key)),
    combine: (rs) => rs.map((r) => (r.isSuccess ? r.data : undefined)),
  })
  // the list as plain text, so the header's controls change only when a name or a template does
  const listed = JSON.stringify(templates.flatMap((x, i) => (names[i] ? [{ key: x.key, name: templateOf(names[i], x.key).name }] : [])))
  const answered = useMemo(() => JSON.parse(listed) as { key: string; name: string }[], [listed])
  const header = useMemo(() => {
    // only a template this person's own read of it answered is named (q.template-chat-header-name-for-unseen-template,
    // the safe default until the PM answers): while the read is loading, or when it is refused or fails, the template
    // gets neither control, and never its name from a reply card's title
    const seen = answered.map((x) => ({ key: x.key, name: x.name || 'Untitled template' }))
    if (!seen.length) return { quickLink: undefined, outputs: undefined }
    const one = seen.find((x) => x.key === beside) ?? seen[0]!
    const quickLink: ChatQuickLink = { name: one.name, open: () => onOpenCard(one.key) }
    const outputs: ChatOutput[] = seen.map((x) => ({ label: `${x.name} · Template`, open: () => onOpenCard(x.key) }))
    return { quickLink, outputs }
  }, [answered, beside, onOpenCard])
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
        <CaseChatHeader
          resumeId={chatId}
          grant={access?.grant}
          onCanSend={setMayWrite}
          onHide={setHiding}
          onGone={() => navigate('/templates')}
          quickLink={header.quickLink}
          outputs={header.outputs}
        />
        {hiding && <PageLoader label="Opening this chat…" />}
        <div ref={host} className="cv-copilot-chat relative min-h-0 flex-1" data-can-send={String(canSend)} data-own-composer="true" hidden={hiding}>
          <ClaviaAvatars root={host} />
          <CopilotChat onGeneratingResponseChange={onGeneratingChange} />
        </div>
        {!hiding && <ServerCards mountedOn={chatId} editing={editing} host={host} generating={generating} canSend={canSend} onMade={onMade} onOpenCard={onOpenCard} onCards={setMade} onIntercept={onIntercept} />}
        {/* a person who reads and may not send is told why in the box's place
            (legal-template.start-editing-with-chat.r.a-commenter-reads-and-cannot-send), as the playbook's chat does */}
        {shut && !hiding ? (
          <div className="thread-dock lb-copilot-dock">
            <div className="tc-shut" role="status">
              {shut}
            </div>
          </div>
        ) : (
          <CopilotDock placeholder={CONVERSATION_PLACEHOLDER} hidden={!canSend || hiding} beforeSend={beforeSend} />
        )}
        {first && canSend ? <SendFirst sentKey={firstKey} first={first} host={host} /> : null}
        <Report onChat={onChat} />
      </CopilotProvider>
    </div>
  )
}

/**
 * The card that waits, in its message: read from the conversation each time a reply ends. Hidden while Clavia answers,
 * and for a person who may only read the chat. Folded cards show to everyone who reads the chat.
 */
/** How often, and how far apart, a failed read of a chat's older pages is tried again. */
export const OLDER_TRIES = 3
export const OLDER_RETRY_MS = 10_000

function ServerCards({
  mountedOn,
  editing,
  host,
  generating,
  canSend,
  onMade,
  onOpenCard,
  onCards,
  onIntercept,
}: {
  mountedOn: string | undefined
  editing: boolean
  host: React.RefObject<HTMLDivElement | null>
  generating: boolean
  canSend: boolean
  onMade: (templateKey: string) => void
  onOpenCard: (templateKey: string) => void
  /** the template cards read back, for the chat's header (LB-1993) */
  onCards: (made: readonly MadeCard[]) => void
  /** gives the box what to do with typed words first: true when the card took them */
  onIntercept: (fn: ((text: string) => boolean) | undefined) => void
}) {
  const { chatId: status, isGenerating } = useCopilotStatus()
  const chatId = real(status) ?? real(mountedOn)
  // answering, as either signal says: the chat's own callback or the copilot's status
  const busy = generating || isGenerating
  const { sendMessage } = useCopilotActions()
  const read = useReadConversation()
  const [messages, setMessages] = useState<ReadMessage[]>([])
  // a read of the conversation has answered in this visit (with messages or none)
  const [firstRead, setFirstRead] = useState(false)
  // every message read in this visit, the older pages too, oldest first: the header's template list (LB-1993)
  const [everRead, setEverRead] = useState<ReadMessage[]>([])
  // the cards Apply used before the conversation was read again
  const [applied, setApplied] = useState<ReadonlySet<string>>(() => new Set())
  const [applying, setApplying] = useState(false)
  // a grouping card answered here: it takes no second press while the answer goes (the reply hides it, then a read)
  const [answered, setAnswered] = useState<string>()
  // a read asked for outside a reply's end (after Apply, so the template cards it posted show)
  const [again, setAgain] = useState(0)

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
          setFirstRead(true)
          if (page.length) {
            setMessages(page)
            setEverRead((had) => mergeMessages(had, page))
          }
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
  }, [chatId, busy, read, again])

  const waiting = useMemo(() => waitingOf(messages, applied), [messages, applied])
  const made = useMemo(() => madeCardsOf(messages), [messages])
  const listed = useMemo(() => madeCardsOf(everRead), [everRead])
  useEffect(() => onCards(listed), [listed, onCards])

  // The header lists every template the chat made, also those older than the latest page (LB-1993,
  // canvas.open-template.k.header-reads-50-messages): once per chat, when the first latest page is full, the pages
  // before it are read until there are no more, at most OLDER_PAGES (20 pages of PAGE, 1,000 messages) so a very long
  // chat cannot loop forever. Kept in memory only, nothing is stored. An Edit with Chat chat names only its own
  // template (chatTemplatesOf), so it reads no older page.
  const olderFor = useRef<string>(undefined)
  const alive = useRef(true)
  useEffect(() => {
    alive.current = true
    return () => {
      alive.current = false
    }
  }, [])
  // a failed older read is read again, OLDER_TRIES times at most, OLDER_RETRY_MS apart, so an older template does not
  // drop out of the header for the rest of the visit (canvas.open-template.k.header-reads-50-messages)
  const olderTries = useRef(0)
  const [olderAgain, setOlderAgain] = useState(0)
  useEffect(() => {
    if (editing || !chatId || olderFor.current === chatId || messages.length < PAGE) return
    olderFor.current = chatId
    let timer: ReturnType<typeof setTimeout> | undefined
    void readOlderPages(async (until) => (await read(chatId, until))?.messages as ReadMessage[] | undefined, messages, PAGE).then((older) => {
      if (!alive.current) return
      if (older.length) setEverRead((had) => mergeMessages(older, had))
      if (older.failed && olderTries.current < OLDER_TRIES) {
        olderTries.current += 1
        timer = setTimeout(() => {
          if (!alive.current) return
          olderFor.current = undefined
          setOlderAgain((n) => n + 1)
        }, OLDER_RETRY_MS)
      }
    })
    return () => {
      if (timer) clearTimeout(timer)
    }
  }, [editing, chatId, messages, read, olderAgain])

  // Which template goes beside the chat (LB-1994). The cards already there when the conversation is first read are its
  // history: they never open in a chat opened by Edit with Chat (its own template is beside it), and in a flow chat
  // reopened from History only the newest one does (LB-1679). A chat this screen starts has no history. After that,
  // the first template of a reply of this visit opens (toOpenBeside), once.
  const history = useRef<ReadonlySet<string> | undefined>(mountedOn ? undefined : new Set())
  const opened = useRef(new Set<string>())
  useEffect(() => {
    if (!history.current) {
      // the history is the first read that answered, even with no card or no message at all (a chat still new, or
      // loading): a card a later read brings was made in this visit, never history
      if (!firstRead) return
      history.current = new Set(made.map((c) => c.id))
      const newest = made[made.length - 1]
      if (!editing && newest) onMade(newest.templateKey)
      return
    }
    const key = toOpenBeside(messages, history.current, opened.current)
    if (!key) return
    opened.current.add(key)
    onMade(key)
  }, [messages, made, editing, onMade, firstRead])
  const blanks = useMemo(() => waiting.blanks.map(blanksGroupOf), [waiting.blanks])
  // the rows this screen applied, by doc: the folded line opens them in this visit (the server keeps them too, on the
  // card's message, once Apply named it: foldsOf reads those first)
  const [local, setLocal] = useState<ReadonlyMap<string, BlanksGroup>>(() => new Map())
  // from every message read in this visit, each the latest copy (mergeMessages): the server writes `applied` onto a card
  // after it was first read
  const folds = useMemo(() => foldsOf(mergeMessages(everRead, messages), local), [everRead, messages, local])
  // the card's rows as the person leaves them: typed apply words apply the list as it is
  const edited = useRef<BlanksGroup[]>([])
  const onEdit = useCallback((groups: BlanksGroup[]) => {
    edited.current = groups
  }, [])

  // Apply, from the button or from typed words (conv.template-drafting.r.typed-apply-words-apply). Each card is applied
  // in turn, naming its own message (`cardMessageId`) so the server keeps what was applied on it. Once every card is
  // applied, the person's answer goes: "Placeholders: N applied, M kept as written" from the button, the typed words
  // themselves when typed (conv.template-drafting.r.after-apply-the-card-folds); Clavia answers it and
  // does not apply again. A refusal sends nothing: its words show, a card already applied stays applied and folds.
  const applyingNow = useRef(false)
  const apply = async (groups: BlanksGroup[], typed?: string) => {
    if (applyingNow.current) return
    applyingNow.current = true
    setApplying(true)
    // the first template Apply makes opens beside the chat; the others are a click away on their cards
    let first = true
    try {
      for (const g of groups) {
        const card = waiting.blanks.find((c) => c.artifactId === g.id)
        if (!card) continue
        const done = await applyPlaceholders(card, g, chatId)
        setApplied((s) => new Set(s).add(card.artifactId))
        setLocal((m) => new Map(m).set(card.artifactId, g))
        if (done?.key && first) {
          first = false
          opened.current.add(done.key)
          onMade(done.key)
        }
      }
      const n = countsOf(groups)
      sendMessage({ message: typed ?? appliedMessage(n.on, n.kept) })
    } catch (e) {
      // the server's own words; a card already applied stays applied, the rest wait for another Apply
      toast(e instanceof Error && e.message ? e.message : 'The template service did not answer.')
    } finally {
      // the server posts a card for each template made and keeps what was applied on each card: read the conversation
      setAgain((n) => n + 1)
      applyingNow.current = false
      setApplying(false)
    }
  }
  // typed apply words while the card waits apply it; any other words go to Clavia (onIntercept is the box's)
  const ready = !busy && canSend && blanks.length > 0
  const applyRef = useRef(apply)
  applyRef.current = apply
  useEffect(() => {
    if (!ready) return onIntercept(undefined)
    onIntercept((text) => {
      if (!isApplyWords(text) || applyingNow.current) return false
      void applyRef.current(edited.current.length ? edited.current : blanks, text.trim())
      return true
    })
    return () => onIntercept(undefined)
  }, [ready, blanks, onIntercept])

  let card: { id: string; node: React.ReactNode } | undefined
  const lastBlank = waiting.blanks[waiting.blanks.length - 1]
  if (busy || !canSend) card = undefined
  else if (blanks.length && lastBlank)
    card = {
      id: lastBlank.id,
      node: <BlanksCard key={blanks.map((g) => g.id).join('|')} groups={blanks} busy={applying} onApply={(groups) => void apply(groups)} onEdit={onEdit} />,
    }
  else if (waiting.grouping) {
    const g = waiting.grouping
    const shown = groupingCardOf(g)
    const say = (message: string) => {
      setAnswered(g.id)
      sendMessage({ message })
    }
    card = {
      id: g.id,
      node: (
        <GroupingCard
          key={g.id}
          card={shown}
          busy={answered === g.id}
          onBuild={() => say(groupingAnswer({ build: true }))}
          onBringBack={(file) => say(groupingAnswer({ bringBack: shown.leftOut.find((x) => x.file === file)?.bringBack, file }))}
        />
      ),
    }
  }
  // each card sits in the reply that posted it, under Clavia's words (screen.template-blanks-card); the folded line
  // too, in the reply of the newest card of its Apply
  const all = mergeMessages(everRead, messages)
  const inRows = [
    ...folds.map((f) => {
      const line = appliedLine(f.on, f.kept)
      return { id: anchorOf(all, f.id), node: <FoldedBlanks key={f.id} applied={line.applied} kept={line.kept} groups={f.groups} /> }
    }),
    ...(card ? [{ ...card, id: anchorOf(all, card.id) }] : []),
  ]
  return (
    <>
      <TemplateCards root={host} cards={made} onOpen={onOpenCard} />
      <InRows root={host} items={inRows} />
    </>
  )
}

/**
 * Cards drawn in their own message rows (the copilot draws nothing for a `legal_template` canvas, TemplateCards.tsx):
 * each in a slot of ours at the end of its row. One whose row has not shown is drawn over the box, so a card is never
 * lost because the copilot changed shape or has not drawn the row yet.
 */
function InRows({ root, items }: { root: React.RefObject<HTMLDivElement | null>; items: readonly { id: string; node: React.ReactNode }[] }) {
  // a card waits for the person: drawn over the box at once, and moved into its row the moment the row shows
  const { slots, lost } = useRowSlots(
    root,
    items.map((x) => x.id),
    0,
  )
  const away = items.filter((x) => lost.includes(x.id))
  return (
    <>
      {items.map((x) => {
        const slot = slots.get(x.id)
        return slot ? createPortal(<div className="tc-card-in-row">{x.node}</div>, slot, `in-${x.id}`) : null
      })}
      {away.length ? (
        <div className="tc-server-card">
          {away.map((x) => (
            <div key={x.id}>{x.node}</div>
          ))}
        </div>
      ) : null}
    </>
  )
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
