// Submit with AI — the Clavia agent, mounted as the platform's own copilot, laid out as the
// prototype's request chat (proto:src/intake-ai.js rqStartChat): the conversation on the left,
// opening with Clavia's greeting and three ways to begin, and the request beside it from the
// first moment, empty until the agent's first update_draft makes the draft.
//
// The copilot block draws its own landing (the agent's name and description) before the first
// message, which is not the prototype's opening. So until the person sends something, this
// screen draws the opening itself and keeps the copilot mounted but hidden: its sendMessage
// works only once `<CopilotChat />` has mounted. The first message, typed or picked, goes
// through the copilot, and from then on the copilot's own thread is shown. The greeting goes
// with the opening and does not come back in the thread (LB-485, Apoorva Ankit's answer).
//
// The request card is the Shell's artifact panel (ChatRequestArtifact), outside the copilot's
// provider; assistantBridge carries the chat id, a send function and a reply counter to it.
//
// The agent needs no DEPLOYMENT for this route: the callables route reaches it from `agentId`
// alone. It learns what to do from its intake-drafting skill, and builds the draft with its
// update_draft tool (`Legal Intake | Update Draft`), which stamps the draft with this chat's id.
import Ring from '@/clavia/shared/Ring'
import PageLoader from '@/clavia/shared/PageLoader'
import { useCallback, useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { CopilotChat, CopilotProvider, useCopilotActions, useCopilotStatus } from '@unifyapps/app-builder-sdk/copilot'
// The copilot block ships its own stylesheet. Without this import the chat mounts
// unstyled — it is a separate export, not bundled into the component.
import '@unifyapps/app-builder-sdk/copilot.css'
import { useFoldedRail } from '@/clavia/railStore'
import { CLAVIA_AGENT_ID, CLAVIA_COPILOT, CLAVIA_REPLY_ACTIONS } from '@/clavia/assistant/agent'
import { useAssistantBridge } from '@/clavia/assistant/assistantBridge'
import ClaviaAvatars from '@/clavia/chat/ClaviaAvatars'
import SkippedAnswers from '@/clavia/chat/SkippedAnswers'
import PlaybookCards from '@/clavia/chat/PlaybookCards'
import RequestChatCard, { RequestChatBridge } from '@/clavia/assistant/RequestChatCard'
import { useGeneratingChange } from '@/clavia/chat/generatingChange'
import ImportAgentPlaybook from '@/clavia/playbooks/ImportAgentPlaybook'
import { NEW_PLAYBOOK } from '@/clavia/playbooks/playbookChat'
import { useChatDraft } from '@/clavia/assistant/useChatDraft'
import { useArtifactStore } from '@/clavia/artifact/artifactStore'
import { CHAT_REQUEST_D } from '@/clavia/artifact/viewers/ChatRequestArtifact'
import { chatRequestArtifact } from '@/clavia/artifact/getArtifactState'
import Composer from '@/clavia/chat/Composer'
import CopilotDock from '@/clavia/chat/CopilotDock'
import { CaseSendWatch } from '@/clavia/chat/CaseChatHeader'
import CostButton from '@/clavia/chat/CostButton'
import PopMenu, { MI, type MenuEntry } from '@/clavia/chat/PopMenu'
import RenameChatDialog from '@/clavia/chat/RenameChatDialog'
import { Ic, ShareButton } from '@/clavia/chat/ShareChat'
import { ChatCommentsPanel, CommentsButton } from '@/clavia/chat/ChatComments'
import { useCaseControls } from '@/clavia/chat/caseControls'
import { hideConversationWhile } from '@/data/chatShare'
import { STARTS } from '@/clavia/intake/requestDraft'
import { FILES_ONLY_TEXT, type ComposerExtra, type ComposerTool } from '@/data/composerAttachments'
import { composerSendParams } from '@/data/modelPick'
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

/** The opening, before the first message: the greeting, three ways to begin, and the composer.
 * sendMessage is a no-op until the copilot has registered, so the opening stays until the chat
 * shows the message was taken (it shows in the thread, a reply starts or the conversation gets
 * its id); if it never does, the composer gets the words back. */
function Opening({ onStart, keepTools }: { onStart: () => void; keepTools: { current: ReadonlySet<ComposerTool> } }) {
  const { sendMessage } = useCopilotActions()
  const { chatId, isGenerating, isEmpty } = useCopilotStatus()
  const [pending, setPending] = useState(false)
  const taken = useRef<((ok: boolean) => void) | null>(null)
  // the message shown in the copilot's thread is the first sign it was taken, before the reply
  // starts: the opening goes then, so the greeting's suggestions do not stay over it (LB-485)
  useEffect(() => {
    if (!taken.current || !(isGenerating || !isEmpty || (chatId && chatId !== 'new'))) return
    taken.current(true)
    onStart()
  }, [isGenerating, isEmpty, chatId, onStart])
  const start = (text: string, extra?: ComposerExtra): Promise<boolean> | false => {
    if (taken.current) return false
    const files = extra?.attachments
    // the ticked tools and any model pick ride on this first message too (LB-1764): the opening
    // builds the message itself, so without this the tick never reached the agent
    const caseParams = composerSendParams(extra).createCaseParams
    sendMessage({
      message: text.trim() || (files?.length ? FILES_ONLY_TEXT : text),
      ...(files?.length ? { attachments: files } : {}),
      // the tagged resources by type and id, sent as the message's `mentions` (chat-thread.tag-in-an-ask)
      ...(extra?.mentions?.length ? { referenceMentions: extra.mentions } : {}),
      ...(caseParams ? { createCaseParams: caseParams } : {}),
    } as Parameters<typeof sendMessage>[0])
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
            <div className="sugg sugg-start">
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
          ariaLabel="Write a message"
          placeholder="Write a message…"
          copilot={{ agentId: CLAVIA_AGENT_ID }}
          surface="new_chat"
          keepTools={keepTools}
          onSend={(text, extra) => start(text, extra)}
        />
      </div>
    </>
  )
}

/** Why the chat's menu items wait: nothing is saved until the first message. */
const UNSAVED = 'Send a message first. A chat is saved, and can be pinned or archived, once it has one.'

/**
 * The chat's header, as every other conversation's (the prototype's thread head): the name with
 * its menu (Pin, Rename, Delete), the cost, Share, Comment and
 * the More menu. Before the first message there is no saved chat yet, so the items that act on
 * it are shown greyed with why, as on a new chat.
 */
function Head({ onHide }: { onHide: (hidden: boolean) => void }) {
  const { chatId, isGenerating } = useCopilotStatus()
  const navigate = useNavigate()
  const caseId = chatId && chatId !== 'new' ? chatId : undefined
  // a deleted or archived request chat leaves for Intake, where requests are listed
  const chatCase = useCaseControls(caseId, { busy: isGenerating, onGone: () => navigate('/intake') })
  // the platform will not show this chat to this person at all (chat-thread.r.only-the-starter-
  // may-read-it): quietly open a fresh request chat instead, as the decision says — never a
  // request for access, and never the resumed conversation shown first and taken away
  const denied = !!chatCase?.denied
  useEffect(() => {
    if (denied) navigate('/assistant', { replace: true })
  }, [denied, navigate])
  const hiding = hideConversationWhile(caseId, { loading: !!chatCase?.loading, denied })
  useEffect(() => onHide(hiding), [hiding, onHide])
  const draft = useChatDraft()
  const shut = useArtifactStore((s) => !s.open)
  const openRequest = useOpenRequest()
  const [menu, setMenu] = useState<{ anchor: HTMLElement; items: MenuEntry[] } | null>(null)
  const [renaming, setRenaming] = useState(false)
  const [commenting, setCommenting] = useState(false)
  const filesView = draft?.view
  const title = chatCase?.title ?? draft?.view?.title ?? draft?.title ?? 'New request'
  // a saved chat still being read: the ring, not "New request" and $0.00 (LB-571)
  const reading = !!chatCase?.loading && !chatCase.title
  const open = (anchor: HTMLElement, items: MenuEntry[]) => setMenu({ anchor, items })
  // the name's own press closes the menu it opened, while the More menu still opens unconditionally
  // (chat-thread.r.the-name-menu-closes-on-a-second-press)
  const toggle = (anchor: HTMLElement, items: MenuEntry[]) =>
    setMenu((m) => (m?.anchor === anchor ? null : { anchor, items }))

  const titleItems: MenuEntry[] = [
    chatCase
      ? { label: chatCase.pinned ? 'Unpin' : 'Pin', icon: 'pin', keyHint: 'P', run: chatCase.togglePin }
      : { label: 'Pin', icon: 'pin', keyHint: 'P', disabled: true, why: UNSAVED, run: () => {} },
    // as the enterprise chat's: Rename needs EDIT and Delete needs DELETE on the chat
    ...(chatCase && !chatCase.can.canEdit
      ? []
      : [
          chatCase
            ? { label: 'Rename', icon: 'rename' as const, keyHint: 'R', run: () => setRenaming(true) }
            : { label: 'Rename', icon: 'rename' as const, keyHint: 'R', disabled: true, why: UNSAVED, run: () => {} },
        ]),
    ...(chatCase && !chatCase.can.canDelete
      ? []
      : [
          { rule: true as const },
          chatCase
            ? { label: 'Delete', icon: 'trash' as const, keyHint: 'D', danger: true, run: chatCase.askDelete }
            : { label: 'Delete', icon: 'trash' as const, keyHint: 'D', danger: true, disabled: true, why: UNSAVED, run: () => {} },
        ]),
  ]
  const moreItems: MenuEntry[] = [
    // the request this chat is building is its file: listed beside the row, as the
    // enterprise chat lists a chat's files; before there is one, the row says so
    filesView && filesView.state !== 'empty'
      ? {
          label: 'View files in chat',
          icon: 'files',
          run: () => {},
          sub: (closeAll) => (
            <button
              className="menu-item"
              type="button"
              role="menuitem"
              onClick={() => {
                closeAll()
                openRequest()
              }}
            >
              <MI g="files" />
              <span>{filesView.title || 'New request'}</span>
            </button>
          ),
        }
      : { label: 'View files in chat', icon: 'files', run: () => void toast('No files in this conversation yet.') },
    chatCase
      ? { label: chatCase.pinned ? 'Unpin chat' : 'Pin chat', icon: 'pin', run: chatCase.togglePin }
      : { label: 'Pin chat', icon: 'pin', disabled: true, why: UNSAVED, run: () => {} },
    chatCase
      ? { label: 'Archive', icon: 'archive', run: chatCase.archive }
      : { label: 'Archive', icon: 'archive', disabled: true, why: UNSAVED, run: () => {} },
    { rule: true },
    { label: 'Move to project', icon: 'project', run: () => toast('Moving chats into projects comes with the project page.') },
  ]

  return (
    <>
      <header className="thread-head">
        <button
          className="thread-title"
          type="button"
          aria-haspopup="menu"
          onClick={(e) => {
            e.stopPropagation()
            // the press that opened the name menu is the press that closes it
            // (chat-thread.r.the-name-menu-closes-on-a-second-press)
            toggle(e.currentTarget, titleItems)
          }}
        >
          <span className="thread-title-text">{reading ? <Ring label="Opening this chat…" /> : title}</span>
          <span className="caret" aria-hidden="true" />
        </button>
        <div className="presence" />
        <div className="thread-cost">
          {reading ? <Ring /> : <CostButton total={chatCase?.cost ?? 0} />}
        </div>
        <div className="thread-share">
          {chatCase ? (
            <ShareButton key={chatCase.caseId} caseId={chatCase.caseId} />
          ) : (
            // shown before the first message too, as the reference's empty request chat has it,
            // and greyed with why, as the title menu's items are: there is no chat to share yet
            <button className="xp-btn xp-share" type="button" data-scope="me" aria-disabled="true" title={UNSAVED} onClick={() => void toast(UNSAVED)}>
              <span className="xp-lock" aria-hidden="true">
                <Ic k="me" />
              </span>
              Share
            </button>
          )}
        </div>
        {chatCase ? <CommentsButton open={commenting} onToggle={() => setCommenting((o) => !o)} /> : null}
        <div className="thread-actions">
          {/* the panel's close leaves the chat; this brings the request back */}
          {shut && (
            <button className="icon-btn icon-btn-canvas" type="button" aria-label="Show the request" title="Show the request" onClick={openRequest}>
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" dangerouslySetInnerHTML={{ __html: CHAT_REQUEST_D }} />
            </button>
          )}
          <button
            className="icon-btn icon-btn-canvas"
            type="button"
            aria-label="More actions"
            aria-haspopup="menu"
            onClick={(e) => {
              e.stopPropagation()
              open(e.currentTarget, moreItems)
            }}
          >
            <MI g="dots" />
          </button>
        </div>
      </header>
      {menu && <PopMenu anchor={menu.anchor} items={menu.items} onClose={() => setMenu(null)} />}
      {renaming && chatCase && <RenameChatDialog name={title} onClose={() => setRenaming(false)} onSave={(name) => chatCase.rename(name)} />}
      {commenting && chatCase ? (
        <ChatCommentsPanel caseId={chatCase.caseId} ownerId={chatCase.ownerId} canComment={chatCase.can.canComment} onClose={() => setCommenting(false)} />
      ) : null}
      {chatCase?.dialog}
    </>
  )
}

/** Opens the request beside the chat, for this screen's own address (/assistant, or /chat/c/<id>
 * when History reopened the chat), so leaving the chat closes it. */
function useOpenRequest() {
  const { pathname } = useLocation()
  return useCallback(() => useArtifactStore.getState().openArtifact(chatRequestArtifact(), { route: pathname }), [pathname])
}

export default function AssistantScreen({ chatId }: {
  /** the Submit with AI conversation to resume, when History reopens one (LB-345, LB-350);
   * left out, the opening is shown and the first message starts a new one */
  chatId?: string
}) {
  const reread = useRereadCaseLists()
  const replied = useAssistantBridge((s) => s.replied)
  // once per reply, when it ends: the copilot calls this after every render (see generatingChange)
  const [generating, setGenerating] = useState(false)
  const onGeneratingChange = useGeneratingChange((on) => {
    setGenerating(on)
    if (on) return
    replied()
    void reread()
  })
  // a resumed conversation has its thread already, so there is no opening to show
  const [started, setStarted] = useState(!!chatId)
  // a person the chat lets only read and comment (a Commenter) gets no composer (LB-621)
  const [canSend, setCanSend] = useState(true)
  // whether this chat's own turns should stay off screen: its access is still loading, or it
  // came back denied and Head's own redirect has not landed yet
  // (chat-thread.r.only-the-starter-may-read-it)
  const [hiding, setHiding] = useState(!!chatId)
  const openRequest = useOpenRequest()
  const chatBox = useRef<HTMLDivElement>(null)
  // what a click on a reply's playbook card does, set by ImportAgentPlaybook (LB-633)
  const openCard = useRef<() => void>(undefined)
  const begin = useCallback(() => setStarted(true), [])
  // the ticked tools, held across the opening's box and the docked one that replaces it, so a tick
  // stays on after the first message (chat-thread.ask.r.pills-are-flattened-into-the-text, LB-1764)
  const keepTools = useRef<ReadonlySet<ComposerTool>>(new Set())
  // the chat shares the width with the request, so the rail folds while it is open (LB-351)
  useFoldedRail()

  // the request is beside the chat from the moment it opens, as the prototype's is
  useEffect(() => {
    openRequest()
    return () => {
      useAssistantBridge.getState().set({ caseId: undefined, busy: false })
    }
  }, [openRequest])

  return (
    <div className="thread cv-assistant">
      <CopilotProvider
        agentId={CLAVIA_AGENT_ID}
        chatId={chatId}
        {...CLAVIA_COPILOT}
        // copy, like and dislike under each reply (LB-274)
        showMessageActions
        addOns={CLAVIA_REPLY_ACTIONS}
        placeholder="Write a message…"
        className="cv-copilot flex h-full min-h-0 flex-col"
      >
        <RequestChatBridge />
        <Head onHide={setHiding} />
        <CaseSendWatch onCanSend={setCanSend} />
        {!started && <Opening onStart={begin} keepTools={keepTools} />}
        {/* mounted from the start so sendMessage works; shown once the first message is sent */}
        {/* the chat stays hidden while its access is checked: the ring and words in its place (LB-571) */}
        {started && hiding && <PageLoader label="Opening this chat…" />}
        <div ref={chatBox} className="cv-copilot-chat relative min-h-0 flex-1" data-own-composer="true" hidden={!started || hiding}>
          <ClaviaAvatars root={chatBox} />
          <SkippedAnswers root={chatBox} />
          <PlaybookCards root={chatBox} onOpen={() => openCard.current?.()} />
          <RequestChatCard root={chatBox} />
          <CopilotChat onGeneratingResponseChange={onGeneratingChange} />
        </div>
        {/* the composer once the chat has started (LB-274); none for someone the chat lets only
            read and comment (a Commenter, LB-621) */}
        {started && <CopilotDock hidden={!canSend} keepTools={keepTools} />}
        {/* a playbook Clavia builds here is brought into ours; the chat stays beside its request (LB-633) */}
        <ImportAgentPlaybook playbookKey={NEW_PLAYBOOK} mountedOn={chatId} generating={generating} openCard={openCard} onReply="toast" root={chatBox} />
      </CopilotProvider>
    </div>
  )
}
