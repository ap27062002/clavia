// The one Clavia agent, mounted as the platform's own copilot. New Chat and a playbook's
// chat render this; the agent id and shared props come from ./agent.
//
// `<Copilot>` is `<CopilotProvider>` around `<CopilotChat>`; this mounts the two itself so a
// conversation can carry the enterprise chat's header above it (CaseChatHeader).
import PageLoader from '@/clavia/shared/PageLoader'
import { CopilotChat, CopilotProvider, useCopilotStatus } from '@unifyapps/app-builder-sdk/copilot'
// The copilot block ships its own stylesheet. Without this import the chat mounts
// unstyled — it is a separate export, not bundled into the component.
import '@unifyapps/app-builder-sdk/copilot.css'
import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { CLAVIA_AGENT_ID, CLAVIA_COPILOT } from '@/clavia/assistant/agent'
import CaseChatHeader from '@/clavia/chat/CaseChatHeader'
import { CaseRequestBackLink } from '@/clavia/chat/RequestBackLink'
import ClaviaAvatars from '@/clavia/chat/ClaviaAvatars'
import SkippedAnswers from '@/clavia/chat/SkippedAnswers'
import CopilotDock from '@/clavia/chat/CopilotDock'
import { CaseSendWatch } from '@/clavia/chat/CaseChatHeader'
import PlaybookCards from '@/clavia/chat/PlaybookCards'
import ProposedEditPanel from '@/clavia/chat/ProposedEditPanel'
import RequestChatCard, { RequestChatBridge } from '@/clavia/assistant/RequestChatCard'
import { useGeneratingChange } from '@/clavia/chat/generatingChange'
import { useRereadCaseLists } from '@/data/chatCase'
import ImportAgentPlaybook from '@/clavia/playbooks/ImportAgentPlaybook'
import { NEW_PLAYBOOK } from '@/clavia/playbooks/playbookChat'
import { useArtifactStore } from '@/clavia/artifact/artifactStore'
import { CanvasType } from '@/clavia/artifact/types'
import { toPlaybook } from '@/clavia/playbooks/playbookModel'
import { CURRENT_PLAYBOOK_NOTE, playbookForAgent } from '@/clavia/playbooks/agentPlaybook'
import { usePlaybook, usePlaybookClauses } from '@/data'

/**
 * What the agent should know of the playbook docked beside this chat, if any: the playbook as
 * its records read now, edits by hand included, as a playbook's own chat sends it. A playbook
 * Clavia built here docks beside the chat (LB-633), and a later change asked for here must
 * start from it, not from the agent's own last copy, or the import would put hand edits back.
 */
function useDockedPlaybookContext(): Record<string, unknown> | undefined {
  const { pathname } = useLocation()
  // only a playbook docked beside THIS chat: one left open for another page says nothing here
  const key = useArtifactStore((s) =>
    s.open?.artifact.type === CanvasType.Playbook && s.open.route === pathname ? s.open.artifact.props.entityId : undefined,
  )
  const { playbook } = usePlaybook(key)
  const { clauses } = usePlaybookClauses(key)
  if (!key || !playbook) return undefined
  return {
    playbookId: key,
    playbookName: playbook.name || 'Untitled playbook',
    // no person words: playbookForAgent sends only the name, description and clauses
    currentPlaybook: playbookForAgent(toPlaybook(playbook, clauses, [], () => '')),
    currentPlaybookNote: CURRENT_PLAYBOOK_NOTE,
  }
}

/** Inside the provider: says once which conversation a new chat's first message has made. */
function ReportStart({ onStart }: { onStart: (caseId: string) => void }) {
  const { chatId } = useCopilotStatus()
  const real = chatId && chatId !== 'new' ? chatId : undefined
  const report = useRef(onStart)
  report.current = onStart
  useEffect(() => {
    if (real) report.current(real)
  }, [real])
  return null
}

export default function ClaviaCopilot({
  chatId,
  placeholder,
  runtimeContext,
  chatSource,
  header = false,
  onStart,
}: {
  /** the conversation to resume; left out, the first message starts a new one */
  chatId?: string
  placeholder?: string
  /** what the agent should know about where it is mounted, such as the open playbook */
  runtimeContext?: Record<string, unknown>
  /** tags the conversations this mount creates, so each surface lists only its own */
  chatSource?: string
  /** the conversation's header (title menu, Share, Comment) once it is a saved chat */
  header?: boolean
  /** a new chat (no `chatId`) only: the conversation its first message has made */
  onStart?: (caseId: string) => void
}) {
  // The copilot says when it starts and stops answering, not when it made a conversation.
  // When it stops the lists can have changed: a first message created one, and a reply moved
  // it to the top. The enterprise chat adds a new chat to its list and then reads it again.
  const reread = useRereadCaseLists()
  // once per reply, when it ends: the copilot calls this after every render (see generatingChange)
  const [generating, setGenerating] = useState(false)
  const onGeneratingChange = useGeneratingChange((on) => {
    setGenerating(on)
    if (!on) void reread()
  })
  // what a click on a reply's playbook card does, set by ImportAgentPlaybook: our playbook,
  // never the copilot's own canvas on the agent's copy (LB-633)
  const openCard = useRef<() => void>(undefined)
  // a person the chat lets read and comment but not write (a Commenter) gets no composer
  const [canSend, setCanSend] = useState(true)
  // whether this chat's own turns should stay off screen: its access is still loading, or it
  // came back denied and the redirect (CaseChatHeader's own, or the one just below for a mount
  // with no header) has not landed yet. header=false never happens from HomeScreen today, but
  // CaseSendWatch is kept gated the same way so a future mount with no header stays safe.
  const [hiding, setHiding] = useState(!!chatId)
  const navigate = useNavigate()
  const chatBox = useRef<HTMLDivElement>(null)
  const docked = useDockedPlaybookContext()
  return (
    // The copilot fills its container, so the container is what gives it a height.
    // `min-h-0` matters inside the Shell's flex column: without it the thread cannot
    // scroll and the composer is pushed off the bottom.
    <div className="flex h-full min-h-0 flex-col">
      <CopilotProvider
        agentId={CLAVIA_AGENT_ID}
        chatId={chatId}
        {...CLAVIA_COPILOT}
        placeholder={placeholder}
        runtimeContext={runtimeContext ?? docked}
        chatSource={chatSource}
        className="cv-copilot flex h-full min-h-0 flex-col"
      >
        <RequestChatBridge />
        {/* Clavia's proposed edits open the request's own document beside the chat (LB-512) */}
        <ProposedEditPanel />
        {onStart && !chatId ? <ReportStart onStart={onStart} /> : null}
        {/* a conversation about a request keeps its way back to it, as on the request's own chat (LB-604) */}
        {header ? (
          <CaseChatHeader resumeId={chatId} onCanSend={setCanSend} back={<CaseRequestBackLink />} onHide={setHiding} />
        ) : (
          <CaseSendWatch onCanSend={setCanSend} onHide={setHiding} onDenied={() => navigate('/', { replace: true })} />
        )}
        {/* the chat stays hidden while its access is checked: the ring and words in its place (LB-571) */}
        {hiding && <PageLoader label="Opening this chat…" />}
        <div ref={chatBox} className="cv-copilot-chat relative min-h-0 flex-1" data-can-send={String(canSend)} data-own-composer="true" hidden={hiding}>
          <ClaviaAvatars root={chatBox} />
          <SkippedAnswers root={chatBox} />
          <PlaybookCards root={chatBox} onOpen={() => openCard.current?.()} />
          {/* a Submit with AI conversation reopened from History opens here: its request card,
              read from the draft the conversation built (LB-287) */}
          <RequestChatCard root={chatBox} />
          {/* once per reply, when it ends: by then the conversation exists and has moved */}
          <CopilotChat onGeneratingResponseChange={onGeneratingChange} />
        </div>
        {/* our composer, as every chat has it: the + menu (files, a folder, tools), dictation and
            the model picker in the enterprise chat's pill (LB-229, LB-274). It sends through the
            copilot's own sendMessage, so a first message still starts the conversation, under
            this mount's chatSource. None for a person who may read but not write. */}
        <CopilotDock placeholder={placeholder} hidden={!canSend} home fresh={!chatId} />
        {/* a playbook asked for here is brought into ours, and the chat moves onto that
            playbook's chat with it docked and publishable, as Build with AI's does (LB-633) */}
        <ImportAgentPlaybook playbookKey={NEW_PLAYBOOK} mountedOn={chatId} generating={generating} openCard={openCard} onReply="dock" root={chatBox} />
      </CopilotProvider>
    </div>
  )
}
