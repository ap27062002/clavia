// Submit with AI — the Clavia agent, mounted as the platform's own copilot, laid out as the
// prototype's request chat (proto:src/intake-ai.js rqStartChat): the conversation on the left,
// opening with Clavia's greeting and three ways to begin, and the request beside it from the
// first moment, empty until the agent's first update_draft makes the draft.
//
// The copilot block draws its own landing (the agent's name and description) before the first
// message, which is not the prototype's opening. So until the person sends something, this
// screen draws the opening itself and keeps the copilot mounted but hidden: its sendMessage
// works only once `<CopilotChat />` has mounted. The first message, typed or picked, goes
// through the copilot, and from then on the copilot's own thread is shown.
//
// The request card is the Shell's artifact panel (ChatRequestArtifact), outside the copilot's
// provider; assistantBridge carries the chat id, a send function and a reply counter to it.
//
// The agent needs no DEPLOYMENT for this route: the callables route reaches it from `agentId`
// alone. It learns what to do from its intake-drafting skill, and builds the draft with its
// update_draft tool (`Legal Intake | Update Draft`), which stamps the draft with this chat's id.
import { useCallback, useEffect, useRef, useState } from 'react'
import { toast } from 'sonner'
import { CopilotChat, CopilotProvider, useCopilotActions, useCopilotStatus } from '@unifyapps/app-builder-sdk/copilot'
// The copilot block ships its own stylesheet. Without this import the chat mounts
// unstyled — it is a separate export, not bundled into the component.
import '@unifyapps/app-builder-sdk/copilot.css'
import { CLAVIA_AGENT_ID, CLAVIA_COPILOT } from '@/clavia/assistant/agent'
import { useAssistantBridge } from '@/clavia/assistant/assistantBridge'
import { useChatDraft, useChatDraftRefresh } from '@/clavia/assistant/useChatDraft'
import { useArtifactStore } from '@/clavia/artifact/artifactStore'
import { CHAT_REQUEST_D } from '@/clavia/artifact/viewers/ChatRequestArtifact'
import { chatRequestArtifact } from '@/clavia/artifact/getArtifactState'
import Composer from '@/clavia/chat/Composer'
import { STARTS } from '@/clavia/intake/requestDraft'
import { FILES_ONLY_TEXT, type ComposerExtra } from '@/data/composerAttachments'
import { useRereadCaseLists } from '@/data/chatCase'

const GREETING =
  'Tell me what you need from legal, in your own words. I will look up the counterparty and the deal, ask for anything that is missing, and build the request beside this chat before anything is sent.'

const SUGG_AR = (
  <span className="sugg-ar" aria-hidden="true">
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 3v5.5a2 2 0 0 0 2 2h6.5" />
      <path d="M10 8l2.5 2.5L10 13" />
    </svg>
  </span>
)

/** Inside the provider: tells the card which chat is open and how to send into it. */
function Bridge() {
  const { chatId, isGenerating } = useCopilotStatus()
  const { sendMessage } = useCopilotActions()
  const set = useAssistantBridge((s) => s.set)
  useEffect(() => set({ caseId: chatId && chatId !== 'new' ? chatId : undefined }), [chatId, set])
  useEffect(() => set({ busy: isGenerating }), [isGenerating, set])
  useEffect(() => set({ send: (message: string) => sendMessage({ message }) }), [sendMessage, set])
  useChatDraftRefresh()
  return null
}

/** The opening, before the first message: the greeting, three ways to begin, and the composer.
 * sendMessage is a no-op until the copilot has registered, so the opening stays until the chat
 * shows the message was taken (a reply starts or the conversation gets its id); if it never
 * does, the composer gets the words back. */
function Opening({ onStart }: { onStart: () => void }) {
  const { sendMessage } = useCopilotActions()
  const { chatId, isGenerating } = useCopilotStatus()
  const [pending, setPending] = useState(false)
  const taken = useRef<((ok: boolean) => void) | null>(null)
  useEffect(() => {
    if (!taken.current || !(isGenerating || (chatId && chatId !== 'new'))) return
    taken.current(true)
    onStart()
  }, [isGenerating, chatId, onStart])
  const start = (text: string, extra?: ComposerExtra): Promise<boolean> | false => {
    if (taken.current) return false
    const files = extra?.attachments
    sendMessage({ message: text.trim() || (files?.length ? FILES_ONLY_TEXT : text), ...(files?.length ? { attachments: files } : {}) })
    setPending(true)
    return new Promise<boolean>((resolve) => {
      const t = setTimeout(() => done(false), 8000)
      const done = (ok: boolean) => {
        clearTimeout(t)
        taken.current = null
        setPending(false)
        if (!ok) toast('Clavia is still starting. Try again in a moment.')
        resolve(ok)
      }
      taken.current = done
    })
  }
  return (
    <>
      <div className="thread-scroll">
        <div className="thread-inner">
          <div className="msg msg-bot">
            <div className="prose">
              <p>{GREETING}</p>
            </div>
            <div className="sugg">
              <div className="sugg-h">Suggestions</div>
              {STARTS.map((t) => (
                <button key={t} className="sugg-it" type="button" disabled={pending} onClick={() => void start(t)}>
                  {SUGG_AR}
                  <span>{t}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="thread-dock">
        <Composer
          mini
          noModel
          ariaLabel="Write a message"
          placeholder="Write a message…"
          copilot={{ agentId: CLAVIA_AGENT_ID }}
          onSend={(text, extra) => start(text, extra)}
        />
      </div>
    </>
  )
}

function Head() {
  const draft = useChatDraft()
  const title = draft?.view?.title ?? draft?.title ?? 'New request'
  const shut = useArtifactStore((s) => !s.open)
  return (
    <header className="thread-head">
      <div className="thread-title">
        <span className="thread-title-text">{title}</span>
      </div>
      {/* the panel's close leaves the chat; this brings the request back */}
      {shut && (
        <button className="icon-btn" type="button" aria-label="Show the request" title="Show the request" onClick={openRequest}>
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" dangerouslySetInnerHTML={{ __html: CHAT_REQUEST_D }} />
        </button>
      )}
    </header>
  )
}

const openRequest = () => useArtifactStore.getState().openArtifact(chatRequestArtifact(), { route: '/assistant' })

export default function AssistantScreen() {
  const reread = useRereadCaseLists()
  const replied = useAssistantBridge((s) => s.replied)
  const [started, setStarted] = useState(false)
  const begin = useCallback(() => setStarted(true), [])

  // the request is beside the chat from the moment it opens, as the prototype's is
  useEffect(() => {
    openRequest()
    return () => {
      useAssistantBridge.getState().set({ caseId: undefined, send: undefined, busy: false })
    }
  }, [])

  return (
    <div className="thread cv-assistant">
      <CopilotProvider agentId={CLAVIA_AGENT_ID} {...CLAVIA_COPILOT} placeholder="Write a message…" className="cv-copilot flex h-full min-h-0 flex-col">
        <Bridge />
        <Head />
        {!started && <Opening onStart={begin} />}
        {/* mounted from the start so sendMessage works; shown once the first message is sent */}
        <div className="cv-copilot-chat relative min-h-0 flex-1" hidden={!started}>
          <CopilotChat
            onGeneratingResponseChange={(generating) => {
              if (generating) return
              replied()
              void reread()
            }}
          />
        </div>
      </CopilotProvider>
    </div>
  )
}
