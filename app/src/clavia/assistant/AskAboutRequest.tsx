// Ask Clavia about ONE existing request — the other half of the Clavia Intake agent's job,
// which `/assistant` deliberately does not serve (see the note at the top of
// AssistantScreen.tsx). Address: /intake/<RQ-…>/ask
//
// THE CHAT OPENS AT ONCE. A question from the request page's ask bar goes straight into
// the live chat: `<CopilotProvider runtimeContext={{ legalRequestId }}>` scopes the new
// conversation to this request, and `useCopilotActions().sendMessage` sends the question
// as the person, down the same path the composer takes. There is no screen in between.
// (An older SDK could not carry `runtimeContext`, so this screen used to create the case
// itself first and showed an ask form while it did; that is what made it flicker.)
//
// `:requestId` here is the `RQ-` NUMBER, matching /intake/:requestId, because this is a
// screen a lawyer navigates to from the request page. `useRequest` resolves it to the row,
// and the row's `id` is what the agent needs — never the number.

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link, useLocation, useParams, useSearchParams } from 'react-router-dom'
import {
  CopilotChat,
  CopilotProvider,
  useCopilotActions,
  useCopilotStatus,
} from '@unifyapps/app-builder-sdk/copilot'
// The copilot block ships its own stylesheet; without this the chat mounts unstyled. Same
// separate export AssistantScreen imports — see its note.
import '@unifyapps/app-builder-sdk/copilot.css'
import { useRequest, useStartRequestChat } from '@/data'
import { BackToRequest } from '@/clavia/chat/RequestBackLink'
import ClaviaAvatars from '@/clavia/chat/ClaviaAvatars'
import SkippedAnswers from '@/clavia/chat/SkippedAnswers'
import CopilotDock from '@/clavia/chat/CopilotDock'
import { CaseSendWatch } from '@/clavia/chat/CaseChatHeader'
import PlaybookCards from '@/clavia/chat/PlaybookCards'
import ProposedEditPanel from '@/clavia/chat/ProposedEditPanel'
import { useGeneratingChange } from '@/clavia/chat/generatingChange'
import ImportAgentPlaybook from '@/clavia/playbooks/ImportAgentPlaybook'
import { NEW_PLAYBOOK } from '@/clavia/playbooks/playbookChat'
import EmptyState from '@/clavia/shared/EmptyState'
import PageLoader from '@/clavia/shared/PageLoader'
import { CLAVIA_AGENT_ID, CLAVIA_COPILOT } from '@/clavia/assistant/agent'
import { keepFrom } from '@/clavia/intake/intakeUrl'
import { isImeKey } from '@/lib/ime'

/** Every state of this screen is drawn in the same frame, so it does not jump on submit. */
const Frame = ({ children }: { children: ReactNode }) => (
  <div className="flex h-full min-h-0 flex-col">{children}</div>
)

/**
 * The states before a chat exists are one narrow column.
 *
 * Deliberately NOT `.rqb-page` — that class is a 620px card with its own padding and
 * shadow, and pairing it with width/padding utilities means two rules fighting over the
 * same properties with the cascade deciding. The text classes inside are clavia's; only
 * the box is Tailwind's.
 */
const Column = ({ children }: { children: ReactNode }) => (
  <div className="mx-auto w-full max-w-[640px] px-8 py-10">{children}</div>
)

/**
 * Sends the question once, as the person, the moment the chat can take it.
 *
 * `useCopilotActions().sendMessage` is a silent no-op until `<CopilotChat />` has mounted
 * and registered its block, and nothing reports that moment. Its composer being on screen
 * is the sign it has, so the question goes once, after that — never on a timer that could
 * send it twice.
 */
function AskOnce({
  question,
  host,
  onStarted,
  onChat,
}: {
  question: string
  host: React.RefObject<HTMLDivElement | null>
  onStarted: () => void
  onChat: (chatId: string) => void
}) {
  const { sendMessage } = useCopilotActions()
  const { isGenerating, chatId } = useCopilotStatus()
  const sent = useRef(false)

  useEffect(() => {
    if (sent.current) return
    let tries = 0
    const t = setInterval(() => {
      // the copilot's own (hidden) composer, not ours: ours is there before the copilot is
      const ready = !!host.current?.querySelector('[data-own-composer="true"] :is(textarea, [contenteditable="true"])')
      if (sent.current || !ready) {
        if (++tries > 200) clearInterval(t)
        return
      }
      sent.current = true
      clearInterval(t)
      sendMessage({ message: question })
    }, 30)
    return () => clearInterval(t)
  }, [question, host, sendMessage])

  // Before the first message creates the conversation the copilot reports the placeholder
  // id `new`. It is not a conversation: showing the chat on it flashed the empty welcome
  // screen, and putting it in the URL left `?case=new` behind.
  const real = chatId && chatId !== 'new' ? chatId : undefined
  useEffect(() => {
    if (isGenerating || real) onStarted()
  }, [isGenerating, real, onStarted])
  useEffect(() => {
    if (real) onChat(real)
  }, [real, onChat])
  return null
}

export default function AskAboutRequest() {
  const { requestId } = useParams()
  const { data: found, loading, error: readError } = useRequest(requestId)
  const r = found?.[0]

  // THE URL IS THE STATE. A copilot case is created by sending its first message, so a
  // question left in the URL would start a SECOND conversation on every reload.
  //   ?q=…     a question to ask, from the request page's ask bar. Consumed once.
  //   ?case=…  a conversation that already exists. Reload-safe: this is what the URL holds
  //            once the question has started one, so refreshing resumes the thread.
  const [searchParams, setSearchParams] = useSearchParams()
  // the way back to the Intake list the request was opened from, passed on to it (LB-898)
  const wayBack = keepFrom(useLocation().state)
  const handedOver = searchParams.get('q')?.trim() ?? ''
  const resuming = searchParams.get('case')?.trim() ?? ''

  // The question this visit asks, straight into the chat. Set from the ask bar's `?q=` on
  // arrival, or from the form below. It stays set after `?q=` turns into `?case=`, so the
  // live chat is never torn down and remounted just because the URL changed.
  const [asking, setAsking] = useState(resuming ? '' : handedOver)
  const [question, setQuestion] = useState('')
  const [started, setStarted] = useState(false)
  const [canSend, setCanSend] = useState(true)
  // a resumed chat (`?case=`) whose access is still loading, or that the platform will not show
  // this person at all (chat-thread.r.only-the-starter-may-read-it): stays off screen either
  // way, and a denied one drops `?case=` to open the ask form fresh, as the decision says
  const [hidingResumed, setHidingResumed] = useState(!!resuming)
  const host = useRef<HTMLDivElement>(null)
  const chatBox = useRef<HTMLDivElement>(null)
  // A playbook Clavia builds here is brought into ours, and the chat stays beside its request
  // (LB-633): when a reply ends, and what a click on its playbook card does
  const [generating, setGenerating] = useState(false)
  const onGeneratingChange = useGeneratingChange(setGenerating)
  const openCard = useRef<() => void>(undefined)
  const { isLoadingConfig, isConfigured } = useStartRequestChat()

  const header = (
    <div className="flex items-center gap-2 px-6 pt-5">
      <BackToRequest requestKey={r?.request_key ?? requestId ?? ''} state={wayBack} />
      {r && (
        <>
          <span className="mt-sep">·</span>
          <span className="rqp-from">{r.title ?? 'Untitled request'}</span>
        </>
      )}
    </div>
  )

  if (readError) {
    return (
      <Frame>
        <Column>
          <EmptyState size="page" tone="error" title="This request could not be loaded" line="There is nothing to ask about yet. Try again in a moment." />
        </Column>
      </Frame>
    )
  }
  // A number that resolves to no row: name the number, since that is what they navigated on.
  if (!loading && !r) {
    return (
      <Frame>
        <Column>
          <EmptyState size="page" icon="search" title="Request not found" line={<>There is no request numbered “{requestId ?? 'no number'}”.</>} />
          <Link className="mx-link" to="/intake">
            Back to Intake
          </Link>
        </Column>
      </Frame>
    )
  }

  // ASKED: the chat itself, at once. `runtimeContext.legalRequestId` scopes the new
  // conversation to this request — the ROW id, never `request_key`, which the agent's
  // Before Turn would match to nothing. The chat stays hidden for the moment between
  // mounting and the question going in, so its empty welcome state never flashes.
  if (asking) {
    return (
      <Frame>
        {header}
        <div ref={chatBox} className="lb-ask-chat relative min-h-0 flex-1">
          <ClaviaAvatars root={chatBox} />
          <SkippedAnswers root={chatBox} />
          <PlaybookCards root={chatBox} onOpen={() => openCard.current?.()} />
          {/* While the copilot warms up (it reads its config before its composer exists),
              the question already sits where the copilot will show it, so the swap to the
              live chat moves nothing. */}
          {!started && (
            // Drawn exactly where and how the copilot draws a user message (measured from
            // its DOM): an 8px thread inset plus the row's 20px, 40px start / 28px end
            // padding plus the thread's 15px scrollbar gutter, a 760px column, and the
            // bubble right-aligned at most 85% wide, #F2F0EE (clavia.css), 12/16px padding,
            // 12px radius, 15/24px text. Any difference here shows as a jump when the chat appears.
            <div className="pointer-events-none absolute inset-x-0 top-0 pt-[28px] ps-[40px] pe-[43px]">
              <div className="mx-auto flex w-full max-w-[760px] justify-end">
                <div className="max-w-[85%] rounded-[12px] bg-[#F2F0EE] px-4 py-3 text-[15px] leading-6 text-[#201F1E]">
                  {asking}
                </div>
              </div>
            </div>
          )}
        <div ref={host} className="h-full min-h-0" style={{ visibility: started ? 'visible' : 'hidden' }}>
          {r && (
            <CopilotProvider
              agentId={CLAVIA_AGENT_ID}
              runtimeContext={{ legalRequestId: r.id }}
              {...CLAVIA_COPILOT}
              // cv-copilot: the ink brand, as every other Clavia chat has it (LB-349, LB-357)
              className="cv-copilot flex h-full min-h-0 flex-col"
            >
              {/* Clavia's proposed edits open the request's own document beside the chat (LB-512) */}
              <ProposedEditPanel />
              <AskOnce
                question={asking}
                host={host}
                onStarted={() => setStarted(true)}
                onChat={(id) => {
                  if (searchParams.get('case') !== id) setSearchParams({ case: id }, { replace: true, state: wayBack })
                }}
              />
              {/* the copilot's own composer is hidden; ours, as every chat has it (CopilotDock) */}
              <div className="relative min-h-0 flex-1" data-own-composer="true">
                <CopilotChat onGeneratingResponseChange={onGeneratingChange} />
              </div>
              <CopilotDock />
              <ImportAgentPlaybook playbookKey={NEW_PLAYBOOK} mountedOn={undefined} generating={generating} openCard={openCard} onReply="toast" root={chatBox} />
            </CopilotProvider>
          )}
        </div>
        </div>
      </Frame>
    )
  }

  // RESUMED: a conversation from an earlier visit, by its id.
  if (resuming) {
    return (
      <Frame>
        {header}
        <div ref={chatBox} className="lb-ask-chat min-h-0 flex-1">
          <ClaviaAvatars root={chatBox} />
          <SkippedAnswers root={chatBox} />
          <PlaybookCards root={chatBox} onOpen={() => openCard.current?.()} />
          <CopilotProvider agentId={CLAVIA_AGENT_ID} chatId={resuming} {...CLAVIA_COPILOT} className="cv-copilot flex h-full min-h-0 flex-col">
            <ProposedEditPanel />
            {/* a resumed chat may be someone else's, shared: a Commenter gets no composer
                (LB-621); one the platform will not show this person at all opens the ask form
                fresh instead, never this conversation (chat-thread.r.only-the-starter-may-read-it) */}
            <CaseSendWatch
              onCanSend={setCanSend}
              onHide={setHidingResumed}
              onDenied={() => {
                const next = new URLSearchParams(searchParams)
                next.delete('case')
                setSearchParams(next, { replace: true, state: wayBack })
              }}
            />
            {/* the chat stays hidden while its access is checked: the ring and words in its place (LB-571) */}
            {hidingResumed && <PageLoader label="Opening this chat…" />}
            <div className="relative min-h-0 flex-1" data-own-composer="true" hidden={hidingResumed}>
              <CopilotChat onGeneratingResponseChange={onGeneratingChange} />
            </div>
            <CopilotDock hidden={!canSend} />
            <ImportAgentPlaybook playbookKey={NEW_PLAYBOOK} mountedOn={resuming} generating={generating} openCard={openCard} onReply="toast" root={chatBox} />
          </CopilotProvider>
        </div>
      </Frame>
    )
  }

  if (loading || !r) {
    return (
      <Frame>
        {header}
        <PageLoader label="Loading this request…" />
      </Frame>
    )
  }

  const ask = () => {
    const text = question.trim()
    if (!text || !isConfigured) return
    setAsking(text)
  }

  return (
    <Frame>
      <Column>
        <BackToRequest requestKey={r.request_key} state={wayBack} />
        <h1 className="rqb-title mt-3">{r.title ?? 'Untitled request'}</h1>
        <p className="rqcv-note">
          Clavia answers from this request — what was asked for, its documents and its
          history. The first thing you ask starts the conversation.
        </p>
        <h2 className="rqv-h mt-6">What would you like to ask about {r.request_key}?</h2>
        <div className="mt-ask">
          <textarea
            className="mt-ask-in"
            rows={1}
            autoFocus
            placeholder={`Ask about ${r.request_key}…`}
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            onKeyDown={(e) => {
              // Enter asks, Shift+Enter is a new line, as in every chat box; an Enter that picks a
              // word being composed is the input method's (`isImeKey`, LB-133)
              if (e.key !== 'Enter' || e.shiftKey || isImeKey(e)) return
              e.preventDefault()
              ask()
            }}
          />
        </div>
        <div className="flex items-center gap-3">
          <button
            className="pb-btn pb-btn--primary"
            type="button"
            disabled={isLoadingConfig || !isConfigured || !question.trim()}
            onClick={ask}
          >
            Ask Clavia
          </button>
        </div>
        {/* A tenant with no copilot config cannot chat at all, and the failure is otherwise
            silent — the button would just never work. Say so instead. */}
        {!isConfigured && !isLoadingConfig && (
          <EmptyState size="box" tone="error" line="The assistant is not configured on this tenant, so a conversation about this request cannot be started yet." className="mt-4" />
        )}
      </Column>
    </Frame>
  )
}
