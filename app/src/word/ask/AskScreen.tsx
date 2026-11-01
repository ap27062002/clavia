// The Word pane's Ask tab: the platform copilot, talking to the add-in's agent, with the Word
// tools in reach.
//
// The Word tools are not wired here. The word.js bundle (loaded by index.html) registers its 16
// tools with any copilot in the same window, through the `clientTools:*` events the SDK copilot
// already listens for. So mounting the copilot is enough for the agent to read and edit the
// document.
//
// Every setting of the old no-code copilot (inline thoughts, named citations, the dotted avatar,
// reply actions, the selection reference, model picker, skills) is in ./copilotSettings.ts. They
// need the SDK from unify-apps/www#34336; the 0.7.0 SDK has none of those props.

import { type ReactNode, useEffect, useMemo, useRef, useState } from 'react'
import { LoaderCircle } from 'lucide-react'
import {
  CopilotChat,
  CopilotHistory,
  useCopilotActions,
  useCopilotStatus,
} from '@unifyapps/app-builder-sdk/copilot'
// NOT `CopilotProvider` itself: this wrapper adds the four props the copilot runtime reads
// and the published types omit. `copilotExtras.tsx` records the evidence for each.
import { WordCopilotProvider } from './copilotExtras'
import '@unifyapps/app-builder-sdk/copilot.css'

import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { ClaviaQuill } from '@/clavia/Quill'
import { WORD_ASK_TEXT, useWordAskSettings } from '@/data/wordAsk'
import { watchWordSelection } from '@/word/office'
import { useWordBridge } from '@/word/useWordBridge'
import AskClauseCards from './clauseCard/AskClauseCards'
import { ClockIcon, MessagePlusSquareIcon, XCloseIcon } from './icons'
import { WORD_COPILOT_SETTINGS, wordComposerActions, wordCopilotAddOns } from './copilotSettings'
import wordSystemPrompt from './wordSystemPrompt.txt?raw'

/** The old add-in's tag, so its history drawer lists the same conversations. */
const CHAT_SOURCE = 'EXTENSION'

/** The open conversation, kept for this pane so a reload or a tab switch comes back to it. */
const CHAT_ID_KEY = 'word-pane-chat-id'

/** `dd-MM-yyyy`, the format the old page's `todayDate` binding gave the prompt. */
function today(): string {
  const now = new Date()
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${pad(now.getDate())}-${pad(now.getMonth() + 1)}-${now.getFullYear()}`
}

/** The copilot reports a chat that has no message yet as `"new"`; that is no chat. */
function realChatId(chatId: string | undefined): string | undefined {
  return chatId && chatId !== 'new' ? chatId : undefined
}

function readSavedChatId(): string | undefined {
  try {
    return realChatId(window.sessionStorage.getItem(CHAT_ID_KEY) || undefined)
  } catch {
    return undefined
  }
}

function saveChatId(chatId: string | undefined) {
  try {
    if (chatId) window.sessionStorage.setItem(CHAT_ID_KEY, chatId)
    else window.sessionStorage.removeItem(CHAT_ID_KEY)
  } catch {
    // storage blocked: the chat still works, it just is not restored
  }
}

export default function AskScreen() {
  const settings = useWordAskSettings()
  const selection = useWordSelection()
  // read once: the copilot takes `chatId` only when it mounts
  const [startChatId] = useState(readSavedChatId)
  const [hasChat, setHasChat] = useState(Boolean(startChatId))
  // A new chat's real id, from onCaseCreated, for the clause cards. Held here, beside the
  // copilot rather than in its props, so setting it re-renders the cards and not the copilot.
  const [createdChatId, setCreatedChatId] = useState<string>()

  // The Word prompt goes with a NEW chat only, as on the old page. A chat that already
  // exists has it from its first message.
  const runtimeContext = useMemo(
    () => (hasChat ? undefined : wordSystemPrompt.replace(/\{\{[^}]*todayDate[^}]*\}\}/, today())),
    [hasChat],
  )

  if (settings.loading) {
    return (
      <div className="flex h-full items-center justify-center text-muted-foreground">
        <LoaderCircle className="size-5 animate-spin" aria-label="Loading" />
      </div>
    )
  }

  return (
    <WordCopilotProvider
      agentId={settings.agentId}
      chatId={startChatId}
      chatSource={CHAT_SOURCE}
      size="sm"
      colorScheme="light"
      placeholder={WORD_ASK_TEXT.placeholder}
      runtimeContext={runtimeContext}
      allowAttachments
      showFollowUpPrompts
      showMessageActions
      {...WORD_COPILOT_SETTINGS}
      addOns={wordCopilotAddOns(selection)}
      composer={{ ...WORD_COPILOT_SETTINGS.composer, actions: wordComposerActions(settings.modelSelectorEnabled, settings.models) }}
      // a new chat's id arrives here: the copilot's own `chatId` stays "new" after the first
      // message, so without this a reload or a tab switch lost the chat. Only saved, not put in
      // state: a prop change now would rebuild the copilot in the middle of its reply.
      onCaseCreated={({ caseId }) => {
        saveChatId(caseId)
        setCreatedChatId(caseId)
      }}
      className="word-copilot flex h-full min-h-0 flex-col"
    >
      <AskLayout
        agentId={settings.agentId}
        createdChatId={createdChatId}
        hadChat={Boolean(startChatId)}
        onChatChange={setHasChat}
        onNewChat={() => setCreatedChatId(undefined)}
      />
    </WordCopilotProvider>
  )
}

function AskLayout({
  agentId,
  createdChatId,
  hadChat,
  onChatChange,
  onNewChat,
}: {
  agentId: string
  /** The id onCaseCreated gave a chat started here, which the copilot itself keeps calling "new". */
  createdChatId: string | undefined
  hadChat: boolean
  onChatChange: (hasChat: boolean) => void
  onNewChat: () => void
}) {
  const { chatId: rawChatId, isGenerating } = useCopilotStatus()
  const chatId = realChatId(rawChatId)
  // the conversation the clause cards are read from: the copilot's own id when it reports one (a
  // restored or a switched-to chat), else the id of the chat that was started here
  const cardChatId = chatId ?? createdChatId
  const chatRoot = useRef<HTMLDivElement>(null)
  const word = useWordBridge()
  const { newChat } = useCopilotActions()
  const [historyOpen, setHistoryOpen] = useState(false)
  // Whether the chat has anything in it, for the greeting. Not `chatId` alone: the copilot keeps
  // reporting "new" after the first message (see onCaseCreated), so a reply starting counts too.
  const [started, setStarted] = useState(hadChat)

  useEffect(() => {
    saveChatId(chatId)
    onChatChange(Boolean(chatId))
    if (chatId) setStarted(true)
    // picking a chat in the history drawer switches to it; the drawer's job is then done
    setHistoryOpen(false)
  }, [chatId, onChatChange])

  useEffect(() => {
    if (isGenerating) setStarted(true)
  }, [isGenerating])

  const startNewChat = () => {
    newChat()
    saveChatId(undefined)
    onNewChat()
    setStarted(false)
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
          <SoftIconButton label="Chat History" onClick={() => setHistoryOpen(true)}>
            <ClockIcon />
          </SoftIconButton>
          <SoftIconButton label="New Chat" onClick={startNewChat}>
            <MessagePlusSquareIcon />
          </SoftIconButton>
        </div>
      </header>

      <div className="relative min-h-0 flex-1" ref={chatRoot}>
        <CopilotChat />
        {started ? null : <WordGreeting />}
      </div>
      {/* Ask Clavia's clause cards, which the copilot leaves an empty row for (see the file) */}
      <AskClauseCards
        agentId={agentId}
        canWrite={word.available}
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
          <CopilotHistory className="h-full" />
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

/**
 * The empty chat's welcome, as the ChargePoint add-in shows it: the Clavia quill, "Ask Clavia"
 * in the serif, and the subtitle (LB-198).
 *
 * DRAWN OVER THE COPILOT, NOT IN ITS `agentDetails` SLOT. The SDK's slot takes only a no-code
 * block id (`slots.agentDetails.blockId`, in the copilot bundle's empty-state component); a React
 * element there is ignored and the SDK draws the agent's own avatar, name and description. So
 * this layer covers the copilot's empty state, stopping above the composer, until the first
 * message. It takes no clicks, so nothing under it is blocked.
 */
function WordGreeting() {
  return (
    <div className="word-greeting" aria-live="polite">
      <ClaviaQuill tone="paper" size={56} className="word-greeting-icon" />
      <p className="word-greeting-title">{WORD_ASK_TEXT.title}</p>
      <p className="word-greeting-subtitle">{WORD_ASK_TEXT.subtitle}</p>
    </div>
  )
}

/**
 * The text selected in Word. It rides on the next message as the copilot's reference chip,
 * the way the old page's `reference` add-on showed it; the agent can also read it itself
 * through the `get_doc_selection` tool.
 */
function useWordSelection(): string {
  const [text, setText] = useState('')
  useEffect(() => watchWordSelection(setText), [])
  return text
}
