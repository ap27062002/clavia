// The Word pane's Ask tab: the platform copilot, talking to the add-in's agent, with the Word
// tools in reach.
//
// The Word tools are not wired here. The word.js bundle (loaded by index.html) registers its 16
// tools with any copilot in the same window, through the `clientTools:*` events the SDK copilot
// already listens for. So mounting the copilot is enough for the agent to read and edit the
// document.
//
// Every setting of the old no-code copilot (inline thoughts, named citations, the dotted avatar,
// reply actions, the selection reference) is in ./copilotSettings.ts; the model picker and skills
// buttons are left off, as ChargePoint's one-row composer has neither. They
// need SDK 0.9.0 (unify-apps/www#34336). The 0.8.0 provider took only its own 13 props and dropped
// `composer`, `addOns`, `slots` and `onCaseCreated` without a word, so none of these settings
// reached the copilot (LB-236).

import { type ReactNode, useEffect, useMemo, useRef, useState } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import {
  CopilotChat,
  CopilotHistory,
  CopilotProvider,
  useCopilotActions,
  useCopilotStatus,
} from '@unifyapps/app-builder-sdk/copilot'
import '@unifyapps/app-builder-sdk/copilot.css'

import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { WORD_ASK_TEXT, useWordAskSettings } from '@/data/wordAsk'
import { useDocumentHost } from '@/documentHost/context'
import { startClientToolWatchdog } from '@/word/bridge/clientToolWatchdog'
import { openDocument, whenOfficeReady } from '@/word/office'
import { WORD_CHAT_KEY, keepOnlyThisDocumentsChat, readSavedChatId, realChatId, saveChatId } from './savedChat'
import AskClauseCards from './clauseCard/AskClauseCards'
import { clearProposalCards } from './clauseCard/proposalCards'
import { WordGreeting } from './WordGreeting'
import { watchClauseCitations } from './clauseCitations'
import { watchSkillTooltipKeyboard } from './skillTooltipKeyboard'
import './clauseCitations.css'
import { ClockIcon, MessagePlusSquareIcon, XCloseIcon } from './icons'
import { WORD_COPILOT_SETTINGS, wordCopilotAddOns } from './copilotSettings'
import { refreshCopilotHistory } from './historyRefresh'
import wordSystemPrompt from './wordSystemPrompt.txt?raw'
import { RingWords } from '@/clavia/shared/Ring'

/** The old add-in's tag, so its history drawer lists the same conversations. */
const CHAT_SOURCE = 'EXTENSION'

/** `dd-MM-yyyy`, the format the old page's `todayDate` binding gave the prompt. */
function today(): string {
  const now = new Date()
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${pad(now.getDate())}-${pad(now.getMonth() + 1)}-${now.getFullYear()}`
}

/**
 * Where the Ask screen runs. The Word pane's comes from the open document (wordPlace): one kept
 * chat, for the document it was had in, so a reload keeps it and another document starts a new one
 * (LB-759). A request document's side pane (LB-553) gives its own: a tag per
 * document, so its chats reopen only in that document's Ask tab and stay out of the app's History
 * (legal-document.ask-in-pane.r.where-the-chat-is-kept), and the context its agent is given
 * instead of the Word prompt.
 */
export interface AskPlace {
  /** the conversations' tag (`chatSource`): what the history drawer lists */
  chatSource: string
  /** where this tab keeps its open conversation for a reload or a tab switch */
  chatIdKey: string
  /** the Word pane's open document (its url, or '' for one never saved): the kept chat is this one's only */
  chatFor?: string
  /** the context a NEW chat starts with */
  context: () => string
  /** the message box's hint; the Word pane's own when absent */
  placeholder?: string
}

/** The Word pane's place, for the document at `url`. */
function wordPlace(url: string | undefined): AskPlace {
  return {
    chatSource: CHAT_SOURCE,
    chatIdKey: WORD_CHAT_KEY,
    chatFor: url?.trim() ?? '',
    context: () => wordSystemPrompt.replace(/\{\{[^}]*todayDate[^}]*\}\}/, today()),
  }
}

/**
 * The Word pane's place once Office says which document is open (its url is only there after
 * Office is ready). A chat kept for another document is dropped then, so it never reopens here.
 */
function useWordPlace(enabled: boolean): AskPlace | null {
  const [place, setPlace] = useState<AskPlace | null>(null)
  useEffect(() => {
    if (!enabled) return
    let live = true
    void whenOfficeReady().then(() => {
      if (!live) return
      const next = wordPlace(openDocument().url)
      keepOnlyThisDocumentsChat(next.chatIdKey, next.chatFor ?? '')
      setPlace(next)
    })
    return () => {
      live = false
    }
  }, [enabled])
  return place
}

export default function AskScreen({ place }: { place?: AskPlace }) {
  const fromWord = useWordPlace(!place)
  const where = place ?? fromWord
  if (!where) return <Loading />
  return <AskChat place={where} />
}

function Loading() {
  return (
    <div className="flex h-full items-center justify-center">
      <RingWords size="md" label="Loading…" />
    </div>
  )
}

function AskChat({ place }: { place: AskPlace }) {
  const settings = useWordAskSettings()
  const selection = useWordSelection()
  // read once: the copilot takes `chatId` only when it mounts
  const [startChatId] = useState(() => readSavedChatId(place.chatIdKey, place.chatFor))
  const [hasChat, setHasChat] = useState(Boolean(startChatId))
  // A new chat's real id, from onCaseCreated, for the clause cards. Held here, beside the
  // copilot rather than in its props, so setting it re-renders the cards and not the copilot.
  const [createdChatId, setCreatedChatId] = useState<string>()

  // The Word prompt goes with a NEW chat only, as on the old page. A chat that already
  // exists has it from its first message.
  const runtimeContext = useMemo(() => (hasChat ? undefined : place.context()), [hasChat, place])

  // LB-820: a client tool (get_doc_overview, search_doc_text, read_doc_section, ...) that word.js
  // or the web doc bridge never answers once left the turn spinning for 5+ minutes. The watchdog
  // retries an unanswered call once, then answers it as a failure itself, so the copilot can always
  // move on. One per mounted chat; it is inert while every tool answers normally.
  useEffect(() => startClientToolWatchdog(), [])

  if (settings.loading) return <Loading />

  return (
    <CopilotProvider
      agentId={settings.agentId}
      chatId={startChatId}
      chatSource={place.chatSource}
      size="sm"
      colorScheme="light"
      placeholder={place.placeholder ?? WORD_ASK_TEXT.placeholder}
      runtimeContext={runtimeContext}
      allowAttachments
      showFollowUpPrompts
      showMessageActions
      {...WORD_COPILOT_SETTINGS}
      addOns={wordCopilotAddOns(selection)}
      slots={GREETING_SLOTS}
      // a new chat's id arrives here: the copilot's own `chatId` stays "new" after the first
      // message, so without this a reload or a tab switch lost the chat. Only saved, not put in
      // state: a prop change now would rebuild the copilot in the middle of its reply.
      onCaseCreated={({ caseId }) => {
        saveChatId(caseId, place.chatIdKey, place.chatFor)
        setCreatedChatId(caseId)
      }}
      className="word-copilot flex h-full min-h-0 flex-col"
    >
      <AskLayout
        place={place}
        agentId={settings.agentId}
        createdChatId={createdChatId}
        onChatChange={setHasChat}
        onNewChat={() => setCreatedChatId(undefined)}
      />
    </CopilotProvider>
  )
}

function AskLayout({
  place,
  agentId,
  createdChatId,
  onChatChange,
  onNewChat,
}: {
  place: AskPlace
  agentId: string
  /** The id onCaseCreated gave a chat started here, which the copilot itself keeps calling "new". */
  createdChatId: string | undefined
  onChatChange: (hasChat: boolean) => void
  onNewChat: () => void
}) {
  const { chatId: rawChatId, isGenerating } = useCopilotStatus()
  const chatId = realChatId(rawChatId)
  // the conversation the clause cards are read from: the copilot's own id when it reports one (a
  // restored or a switched-to chat), else the id of the chat that was started here
  const cardChatId = chatId ?? createdChatId
  const chatRoot = useRef<HTMLDivElement>(null)
  const host = useDocumentHost()
  const { newChat } = useCopilotActions()
  const [historyOpen, setHistoryOpen] = useState(false)
  // bumped on each open, so the history list mounts again: it starts at the top, where the
  // newest chat is, and reads the list again if what it holds is old (LB-415)
  const [historyMount, setHistoryMount] = useState(0)
  const queryClient = useQueryClient()

  const openHistory = () => {
    // the list was read when the pane opened and is never read again on its own; ask for it
    // now so the chat just had is in it (see ./historyRefresh.ts)
    refreshCopilotHistory(queryClient, agentId, place.chatSource)
    setHistoryMount((n) => n + 1)
    setHistoryOpen(true)
  }

  // a clause Clavia names in a reply is a chip; clicking it selects the clause (LB-530)
  useEffect(() => {
    const root = chatRoot.current
    if (!root) return
    // strict: a chip whose clause is gone selects nothing, never a paragraph that only shares words (B5.5)
    return watchClauseCitations(root, (text) => host.goto(text, { strict: true }), () => host.available)
  }, [host])

  // the "/" menu's description card shows for the row ↑/↓ highlights, not only on hover (LB-840)
  useEffect(() => watchSkillTooltipKeyboard(), [])

  useEffect(() => {
    saveChatId(chatId, place.chatIdKey, place.chatFor)
    onChatChange(Boolean(chatId))
    // picking a chat in the history drawer switches to it; the drawer's job is then done
    setHistoryOpen(false)
  }, [chatId, onChatChange, place.chatIdKey, place.chatFor])

  const startNewChat = () => {
    newChat()
    saveChatId(undefined, place.chatIdKey, place.chatFor)
    // the last chat's proposal cards (the Google sidebar's, LB-1077) are not this one's
    clearProposalCards()
    onNewChat()
    setHistoryOpen(false)
  }

  return (
    <>
      {/* the old page's header (b_7iSHB): a title slot, then History and New Chat. The old page's
          title read a data source that never filled it, so it was always blank; this keeps the
          blank slot so the buttons sit where they did. */}
      <header className="word-ask-header">
        <p className="word-ask-title" />
        <div className="word-ask-header-buttons">
          <SoftIconButton label="Chat History" onClick={openHistory}>
            <ClockIcon />
          </SoftIconButton>
          <SoftIconButton label="New Chat" onClick={startNewChat}>
            <MessagePlusSquareIcon />
          </SoftIconButton>
        </div>
      </header>

      <div className="relative min-h-0 flex-1" ref={chatRoot}>
        <CopilotChat />
      </div>
      {/* Ask Clavia's clause cards, which the copilot leaves an empty row for (see the file) */}
      <AskClauseCards
        agentId={agentId}
        canWrite={host.available && !host.writeBlocked?.()}
        cannotWriteWhy={(host.available && host.writeBlocked?.()) || undefined}
        caseId={cardChatId}
        isGenerating={isGenerating}
        root={chatRoot}
      />

      {/* the old page's history drawer (b_3gxVl): the whole pane, from the right */}
      <div className="word-history" data-open={historyOpen} aria-hidden={!historyOpen} inert={!historyOpen}>
        <div className="word-history-bar">
          <div className="word-history-heading">
            <ClockIcon className="word-history-heading-icon" />
            <span>Chat History</span>
          </div>
          <div className="word-history-buttons">
            <SoftIconButton label="New Chat" size="md" onClick={startNewChat}>
              <MessagePlusSquareIcon />
            </SoftIconButton>
            <SoftIconButton label="Close" size="md" onClick={() => setHistoryOpen(false)}>
              <XCloseIcon />
            </SoftIconButton>
          </div>
        </div>
        <div className="word-history-list">
          <CopilotHistory key={historyMount} className="h-full" />
        </div>
      </div>
    </>
  )
}

/** The platform's soft icon button as the old page used it: 24px in the header, 28px in the drawer. */
function SoftIconButton({
  label,
  size = 'sm',
  onClick,
  children,
}: {
  label: string
  size?: 'sm' | 'md'
  onClick: () => void
  children: ReactNode
}) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button type="button" className="word-soft-button" data-size={size} onClick={onClick} aria-label={label}>
          {children}
        </button>
      </TooltipTrigger>
      <TooltipContent side="bottom">{label}</TooltipContent>
    </Tooltip>
  )
}

/** Built once: the copilot rebuilds its page whenever `slots` is a new object. */
const GREETING_SLOTS = { agentDetails: <WordGreeting /> }

/**
 * The text selected in Word. It rides on the next message as the copilot's reference chip,
 * the way the old page's `reference` add-on showed it; the agent can also read it itself
 * through the `get_doc_selection` tool.
 */
function useWordSelection(): string {
  const { onSelection } = useDocumentHost()
  const [text, setText] = useState('')
  useEffect(() => onSelection(setText), [onSelection])
  return text
}
