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

import { type ReactNode, useEffect, useMemo, useState } from 'react'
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
import { useWordAskSettings } from '@/data/wordAsk'
import { watchWordSelection } from '@/word/office'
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
      placeholder={settings.placeholder}
      runtimeContext={runtimeContext}
      allowAttachments
      showFollowUpPrompts
      showMessageActions
      slots={{
        agentDetails: (
          <WordGreeting
            title={settings.greetingTitle}
            name={settings.greetingName}
            subtitle={settings.greetingSubtitle}
          />
        ),
      }}
      {...WORD_COPILOT_SETTINGS}
      addOns={wordCopilotAddOns(selection)}
      composer={{ ...WORD_COPILOT_SETTINGS.composer, actions: wordComposerActions(settings.modelSelectorEnabled, settings.models) }}
      // a new chat's id arrives here: the copilot's own `chatId` stays "new" after the first
      // message, so without this a reload or a tab switch lost the chat. Only saved, not put in
      // state: a prop change now would rebuild the copilot in the middle of its reply.
      onCaseCreated={({ caseId }) => saveChatId(caseId)}
      className="word-copilot flex h-full min-h-0 flex-col"
    >
      <AskLayout onChatChange={setHasChat} />
    </WordCopilotProvider>
  )
}

function AskLayout({ onChatChange }: { onChatChange: (hasChat: boolean) => void }) {
  const chatId = realChatId(useCopilotStatus().chatId)
  const { newChat } = useCopilotActions()
  const [historyOpen, setHistoryOpen] = useState(false)

  useEffect(() => {
    saveChatId(chatId)
    onChatChange(Boolean(chatId))
    // picking a chat in the history drawer switches to it; the drawer's job is then done
    setHistoryOpen(false)
  }, [chatId, onChatChange])

  const startNewChat = () => {
    newChat()
    saveChatId(undefined)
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

      <div className="min-h-0 flex-1">
        <CopilotChat />
      </div>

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

/** The old page's welcome icon (`b_0OEHD`): shown because its tenant sets no welcome animation. */
const WELCOME_ICON = 'https://assets.unifyapps.com/images/platform/enterprise-search/eb-icon.svg'

/**
 * The empty chat's welcome, as the old page drew it in the copilot's `agentDetails` slot
 * (blocks b_p7FTg → b_y8n2U / b_0OEHD, b_4PNDN, b_ymOHz): the icon, "Hello <i>name</i>" in the
 * serif display size, and the subtitle under it.
 */
function WordGreeting({ title, name, subtitle }: { title: string; name: string; subtitle: string }) {
  return (
    <div className="word-greeting">
      <img src={WELCOME_ICON} alt="" className="word-greeting-icon" />
      <p className="word-greeting-title">
        {name ? (
          <>
            Hello <i>{name}</i>
          </>
        ) : (
          title
        )}
      </p>
      <p className="word-greeting-subtitle">{subtitle}</p>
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
