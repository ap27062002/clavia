// A conversation (the reference's register('thread') in app.js): the title
// with its menu, what the chat has cost, Share, then the turns — the person's
// bubbles, and the assistant's trace, answer, cites, card, actions and
// suggestions — with the composer docked under them.
import { RingWords } from '@/clavia/shared/Ring'
import { downloadSentFile, fileGlyph, fileTypeName, isShownImage, previewKindOf, sentFilesLayout, type ComposerExtra, type PreviewKind, type SentFile } from '@/data/composerAttachments'
import '@/clavia/chat/sent-files.css'
import { Fragment, Suspense, useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { lazyWithReload } from '@/lib/lazyWithReload'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import { toast } from 'sonner'
import { useChatStore } from '@/clavia/chat/chatStore'
import RenameChatDialog from '@/clavia/chat/RenameChatDialog'
import { costBand, costOf, threadCost, usd } from '@/clavia/chat/cost'
import CostButton, { CostRing } from '@/clavia/chat/CostButton'
import Composer from '@/clavia/chat/Composer'
import PopMenu, { MI, GLYPHS, type MenuEntry } from '@/clavia/chat/PopMenu'
import { Prose } from '@/clavia/chat/Markdown'
import { ClarificationPairs } from '@/clavia/chat/Clarifications'
import { ShareButton } from '@/clavia/chat/ShareChat'
import { ChatCommentsPanel, CommentsButton } from '@/clavia/chat/ChatComments'
import type { CaseControls } from '@/clavia/chat/caseControls'
import Trace from '@/clavia/chat/Trace'
import type { BotMessage, ChatArtifact, Cite, Message, Thread, UserMessage } from '@/clavia/chat/types'
import { useArtifactStore } from '@/clavia/artifact/artifactStore'
import { PlaybookMark, RequestMark } from '@/clavia/artifact/components/icons'
import { getArtifactState, playbookArtifact, requestDraftArtifact } from '@/clavia/artifact/getArtifactState'
import { NEW_PLAYBOOK, pbIdOfThread } from '@/clavia/playbooks/playbookChat'
import { playbookDockedBeside, useFoldedRail } from '@/clavia/railStore'
import { useKeepAppTitle } from '@/clavia/chat/keepTitle'
import PageLoader from '@/clavia/shared/PageLoader'
import word from '@/clavia/icons/brand/word.svg'

// A playbook's chat is the Clavia agent, lazy for the same reason as /assistant.
const PlaybookAgentThread = lazyWithReload(() => import('@/clavia/playbooks/PlaybookAgentThread'))
const PlaybookChatGate = lazyWithReload(() => import('@/clavia/playbooks/PlaybookChatGate'))
const TemplateChatThread = lazyWithReload(() => import('@/clavia/templates/chat/TemplateChatThread'))
const TemplateServerThread = lazyWithReload(() => import('@/clavia/templates/chat/TemplateServerThread'))

/** The cost dial: a ring filled toward the $5 a chat gets, coloured by band. */
/* an artifact a viewer can show opens beside the conversation; anything else goes to its page */
function useOpenArtifact() {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const openArtifact = useArtifactStore((s) => s.openArtifact)
  return (a: ChatArtifact) => {
    const state = getArtifactState(a)
    if (state) openArtifact(state, { route: pathname })
    else navigate(a.href)
  }
}

function ArtifactCard({ a }: { a: ChatArtifact }) {
  const openArtifact = useOpenArtifact()
  const open = useArtifactStore((s) => s.open)
  const close = useArtifactStore((s) => s.close)
  // the card of what is already open beside the chat closes it, as the enterprise chat's
  // card does (ChatMessageCanvas: an active thumbnail collapses the canvas)
  const state = getArtifactState(a)
  const active = !!state && !!open && JSON.stringify(open.artifact) === JSON.stringify(state)
  return (
    <button className={`artifact${active ? ' is-active' : ''}`} type="button" aria-pressed={active} onClick={() => (active ? close() : openArtifact(a))}>
      <span className="artifact-ico">
        {a.kind === 'playbook' ? (
          <PlaybookMark />
        ) : a.kind === 'request' ? (
          <RequestMark />
        ) : (
          <img src={word} alt="" aria-hidden="true" />
        )}
      </span>
      <span className="artifact-text">
        <span className="artifact-name">{a.name}</span>
        <span className="artifact-sub">{a.sub}</span>
      </span>
      <span className="artifact-open">{active ? 'Close' : 'Open'}</span>
    </button>
  )
}

const Act = ({ label, g, onClick }: { label: string; g: keyof typeof GLYPHS; onClick: (e: React.MouseEvent<HTMLButtonElement>) => void }) => (
  <button className="msg-act" type="button" aria-label={label} title={label} onClick={onClick}>
    <MI g={g} />
  </button>
)

const copy = (text: string) =>
  navigator.clipboard?.writeText(text).then(
    () => toast('Copied.'),
    () => toast('Could not copy.'),
  )

function BotTurn({ m, onAsk, openMenu, agent }: { m: BotMessage; onAsk: (t: string) => void; openMenu: (a: HTMLElement, items: MenuEntry[]) => void; agent?: AgentControls }) {
  // open while it runs; folded once the answer lands, unless someone opened it
  const [traceOpen, setTraceOpen] = useState<boolean | null>(null)
  const [suggestUsed, setSuggestUsed] = useState(false)
  // steps already there when the turn first showed do not animate in
  const seen = useRef(m.thinking ? 0 : m.steps.length)
  const open = traceOpen ?? !!m.thinking

  const onCite = (c: Cite) => {
    setTraceOpen(true)
    toast(c.title)
  }

  return (
    <div className="msg msg-bot">
      {m.steps.length > 0 && (
        <div className="trace-host">
          <Trace steps={m.steps} open={open} busy={!!m.thinking} onToggle={setTraceOpen} seenCount={seen.current} kind={m.trace} />
        </div>
      )}
      {m.text && (
        <>
          <Prose text={m.text} cites={m.cites} onCite={onCite} />
          {m.artifact && <ArtifactCard a={m.artifact} />}
          {m.more?.map((a) => <ArtifactCard key={a.href} a={a} />)}
          {/* not while the reply is still coming, as the block holds its footer back */}
          {!m.thinking && <div className="msg-acts">
            <button className="cost-chip" type="button" data-band={costBand(costOf(m))} title="What this turn cost">
              <CostRing total={costOf(m)} />
              <span className="cost-chip-v">{usd(costOf(m))}</span>
            </button>
            <Act label="Copy" g="copy" onClick={() => copy(m.text)} />
            {agent?.onFeedback && m.id ? (
              <>
                <Thumb up on={m.reaction === 'like'} onClick={() => agent.onFeedback!(m.id!, m.reaction === 'like' ? 'reset' : 'like')} />
                <Thumb on={m.reaction === 'dislike'} onClick={() => agent.onFeedback!(m.id!, m.reaction === 'dislike' ? 'reset' : 'dislike')} />
              </>
            ) : (
              // an agent's reply has no Retry: the platform's copilot offers none either
              !agent && <Act label="Retry" g="retry" onClick={() => toast('Retry comes with a live model.')} />
            )}
            <Act
              label="More"
              g="dots"
              onClick={(e) => {
                e.stopPropagation()
                openMenu(e.currentTarget, [
                  { label: 'Copy', icon: 'copy', run: () => copy(m.text) },
                  { label: 'Move to project', icon: 'project', run: () => toast('Moving chats into projects comes with the project page.') },
                ])
              }}
            />
          </div>}
          {m.suggest?.length && !suggestUsed ? (
            <div className="sugg">
              <div className="sugg-h">Suggestions</div>
              {m.suggest.map((t) => (
                <button
                  key={t}
                  className="sugg-it"
                  type="button"
                  onClick={() => {
                    setSuggestUsed(true)
                    onAsk(t)
                  }}
                >
                  <span className="sugg-ar" aria-hidden="true">
                    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 3v5.5a2 2 0 0 0 2 2h6.5" />
                      <path d="M10 8l2.5 2.5L10 13" />
                    </svg>
                  </span>
                  <span>{t}</span>
                </button>
              ))}
            </div>
          ) : null}
        </>
      )}
    </div>
  )
}

const MediaViewer = lazyWithReload(() => import('@/clavia/chat/MediaViewer').then((m) => ({ default: m.MediaViewer })))

/**
 * The files a message carried, above its bubble, as the enterprise chat's sent Media block
 * (generateMediaBlock): pictures alone are 88px tiles, five at most with "+N" on the fifth;
 * any other mix is 264px file cards, two to a row while there is room, ten at most with "+N more" on the tenth.
 * A click opens what the viewer can show, by itself, and downloads the rest.
 */
function SentFiles({ files }: { files: NonNullable<UserMessage['files']> }) {
  const [open, setOpen] = useState<{ file: SentFile; kind: PreviewKind }>()
  const { tiles, upfront } = sentFilesLayout(files)
  const shown = files.slice(0, upfront)
  const more = files.length - upfront
  const view = (f: SentFile) => {
    const kind = previewKindOf(f)
    if (kind && f.url) setOpen({ file: f, kind })
    else void downloadSentFile(f)
  }
  return (
    <>
      <div className={tiles ? `msg-tiles${files.length === 4 ? ' is-four' : ''}` : 'msg-files'}>
        {shown.map((f, i) => {
          const last = more > 0 && i === upfront - 1
          if (tiles)
            return (
              <button key={i} type="button" className="msg-tile" title={f.name} onClick={() => view(f)}>
                <img src={f.url} alt={f.name} />
                {last && <span className="msg-tile-more">+{more + 1}</span>}
              </button>
            )
          if (last)
            return (
              <button key={i} type="button" className="msg-file msg-file-more" onClick={() => view(f)}>
                +{more + 1} more
              </button>
            )
          return (
            <button key={i} type="button" className="msg-file" title={f.name} onClick={() => view(f)}>
              {isShownImage(f) && f.url ? (
                <img className="msg-file-thumb" src={f.url} alt="" />
              ) : (
                <img className="msg-file-glyph" src={fileGlyph(f.name, f.mimeType)} alt="" />
              )}
              <span className="msg-file-txt">
                <span className="msg-file-name">{f.name}</span>
                <span className="msg-file-sub">{fileTypeName(f.fileType ? `x.${f.fileType}` : f.name, f.mimeType)}</span>
              </span>
            </button>
          )
        })}
      </div>
      {open && (
        // the viewer's code is still loading: the ring and words over the page (LB-571)
        <Suspense
          fallback={
            <div style={{ position: 'fixed', inset: 0, zIndex: 50, display: 'grid', placeItems: 'center' }}>
              <RingWords size="md" label="Opening the file…" />
            </div>
          }
        >
          <MediaViewer file={open.file} kind={open.kind} onClose={() => setOpen(undefined)} />
        </Suspense>
      )}
    </>
  )
}

function UserTurn({ m, agent }: { m: UserMessage; agent?: AgentControls }) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(m.text)
  // the block's inline edit: your own message, while nothing is being answered
  const canEdit = !!(agent?.onEdit && m.id && !m.pairs)
  const update = () => {
    const t = draft.trim()
    if (!t) return
    setEditing(false)
    agent!.onEdit!(m.id!, t)
  }
  if (editing)
    return (
      <div className="msg msg-user">
        <div className="msg-col msg-edit">
          <textarea
            className="msg-edit-in"
            value={draft}
            autoFocus
            rows={Math.min(8, draft.split('\n').length + 1)}
            placeholder="Update message"
            aria-label="Update message"
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault()
                update()
              } else if (e.key === 'Escape') setEditing(false)
            }}
          />
          <div className="msg-edit-acts">
            <button className="btn" type="button" onClick={() => setEditing(false)}>
              Cancel
            </button>
            <button className="btn btn--primary" type="button" disabled={!draft.trim()} onClick={update}>
              Update
            </button>
          </div>
        </div>
      </div>
    )
  return (
    <div className="msg msg-user">
      <div className="msg-col">
        {m.files?.length ? <SentFiles files={m.files} /> : null}
        {m.pairs ? <ClarificationPairs pairs={m.pairs} /> : m.text ? <div className="bubble">{m.text}</div> : null}
        <div className="msg-acts">
          <Act label="Copy" g="copy" onClick={() => copy(m.text)} />
          {agent ? (
            canEdit &&
            !agent.generating && (
              <Act
                label="Edit"
                g="rename"
                onClick={() => {
                  setDraft(m.text)
                  setEditing(true)
                }}
              />
            )
          ) : (
            <Act label="Edit" g="rename" onClick={() => toast('Editing a sent message comes with a live model.')} />
          )}
        </div>
      </div>
    </div>
  )
}

function Thumb({ up, on, onClick }: { up?: boolean; on: boolean; onClick: () => void }) {
  const label = up ? 'Good response' : 'Bad response'
  return (
    <button className="msg-act" type="button" aria-label={label} title={label} aria-pressed={on} data-on={on || undefined} onClick={onClick}>
      <svg viewBox="0 0 16 16" width="15" height="15" fill={on ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" aria-hidden="true" style={up ? undefined : { transform: 'rotate(180deg)' }}>
        <path d="M5 7v6.5H3a.5.5 0 0 1-.5-.5V7.5A.5.5 0 0 1 3 7h2zm0 0 2.6-4.6a1 1 0 0 1 1.8.6L9 6h3.6a1.2 1.2 0 0 1 1.2 1.4l-.9 5a1.2 1.2 0 0 1-1.2 1H5" />
      </svg>
    </button>
  )
}

function Turn({ m, onAsk, openMenu, agent }: { m: Message; onAsk: (t: string) => void; openMenu: (a: HTMLElement, items: MenuEntry[]) => void; agent?: AgentControls }) {
  return m.role === 'user' ? <UserTurn m={m} agent={agent} /> : <BotTurn m={m} onAsk={onAsk} openMenu={openMenu} agent={agent} />
}

function Title({ thread, toggleMenu, chatCase }: { thread: Thread; toggleMenu: (a: HTMLElement, items: MenuEntry[]) => void; chatCase?: CaseControls }) {
  const rename = useChatStore((s) => s.rename)
  const remove = useChatStore((s) => s.remove)
  const navigate = useNavigate()
  const [renaming, setRenaming] = useState(false)
  // a conversation the agent answers is named by its case, and renamed there
  const title = chatCase?.title ?? thread.title

  return (
    <>
      <button
        className="thread-title"
        type="button"
        aria-haspopup="menu"
        onClick={(e) => {
          e.stopPropagation()
          // the press that opened the name menu is the press that closes it
          // (chat-thread.r.the-name-menu-closes-on-a-second-press)
          toggleMenu(e.currentTarget, [
            chatCase
              ? { label: chatCase.pinned ? 'Unpin' : 'Pin', icon: 'pin', keyHint: 'P', run: chatCase.togglePin }
              : // a chat with no messages is not saved anywhere yet: there is nothing to pin
                { label: 'Pin', icon: 'pin', keyHint: 'P', disabled: true, why: 'Send a message first. A chat is saved, and can be pinned or archived, once it has one.', run: () => {} },
            { label: 'Mark as unread', icon: 'unread', keyHint: 'U', run: () => toast('Marked unread.') },
            // as the enterprise chat's: Rename needs EDIT and Delete needs DELETE on the chat
            ...(chatCase && !chatCase.can.canEdit
              ? []
              : [{ label: 'Rename', icon: 'rename' as const, keyHint: 'R', run: () => setRenaming(true) }]),
            ...(chatCase && !chatCase.can.canDelete
              ? []
              : [
                  { rule: true as const },
                  {
                    label: 'Delete',
                    icon: 'trash' as const,
                    keyHint: 'D',
                    danger: true,
                    run: () => {
                      if (chatCase) return chatCase.askDelete()
                      remove(thread.id)
                      navigate('/')
                      toast('Conversation deleted.')
                    },
                  },
                ]),
          ])
        }}
      >
        <span className="thread-title-text">{title}</span>
        <span className="caret" aria-hidden="true" />
      </button>
      {renaming && (
        <RenameChatDialog
          name={title}
          onClose={() => setRenaming(false)}
          // the one Rename Chat dialog; a chat of this store is renamed at once
          onSave={(name) => (chatCase ? chatCase.rename(name) : rename(thread.id, name))}
        />
      )}
    </>
  )
}

export default function ThreadScreen() {
  const { threadId } = useParams()
  const { pathname } = useLocation()
  const openArtifact = useArtifactStore((s) => s.openArtifact)
  // the copilot's cards would retitle the tab "Homepage" (PB-21)
  useKeepAppTitle()
  // a request being put together sits beside its conversation from the start
  useEffect(() => {
    const draft = threadId?.startsWith('rq-ses-') ? threadId.slice(7) : null
    if (draft) openArtifact(requestDraftArtifact(draft), { route: pathname })
  }, [threadId, pathname, openArtifact])
  // So does the playbook a conversation is about: what the agent writes lands in the
  // editor docked beside it. Build with AI's chat has no playbook until the agent builds
  // one, so nothing opens beside it until then (the enterprise chat's canvas stays shut
  // until a reply carries the artifact).
  const pbId = threadId ? pbIdOfThread(threadId) : null
  // a layout effect, so the fold below lands before the rail is painted open
  useLayoutEffect(() => {
    if (pbId && pbId !== NEW_PLAYBOOK) openArtifact(playbookArtifact(pbId), { route: pathname })
  }, [pbId, pathname, openArtifact])
  // the chat shares the width with the playbook, so the rail folds while it is docked (LB-576)
  useFoldedRail(useArtifactStore((s) => playbookDockedBeside(s.open, pbId)))

  // A playbook's chat is the Clavia agent, drawn in this same thread.
  if (pbId)
    return (
      <Suspense fallback={<PageLoader label="Opening this chat…" />}>
        <PlaybookChatGate playbookKey={pbId}>
          <PlaybookAgentThread key={pbId} playbookKey={pbId} />
        </PlaybookChatGate>
      </Suspense>
    )
  // a Templates flow's chat with Clavia on the server (Upload, Extract, Describe, Edit with Chat on a server template,
  // LB-1556): the copilot answers it, area F draws its cards
  if (threadId?.startsWith('tpl-ses-'))
    return (
      <Suspense fallback={<PageLoader label="Opening this chat…" />}>
        <TemplateServerThread key={threadId} threadId={threadId} />
      </Suspense>
    )
  // a Templates flow's chat the app answers itself (Edit with Chat on a template only the in-memory store holds)
  if (threadId?.startsWith('tpl-chat-'))
    return (
      <Suspense fallback={<PageLoader label="Opening this chat…" />}>
        <TemplateChatThread key={threadId} threadId={threadId} />
      </Suspense>
    )
  return <StoreThread key={threadId} threadId={threadId} />
}

/** A conversation the app answers itself, from the chat store. */
function StoreThread({ threadId }: { threadId: string | undefined }) {
  const thread = useChatStore((s) => s.threads.find((t) => t.id === threadId))
  const ask = useChatStore((s) => s.ask)
  const navigate = useNavigate()
  const onAsk = (t: string) => {
    const open = /^open (rq-\d+)$/i.exec(t.trim())
    if (open) return navigate(`/intake/${open[1]!.toUpperCase()}`)
    if (thread) ask(thread.id, t)
  }

  if (!thread)
    return (
      <div className="view-inner">
        <p className="muted">No conversation here. It may have been deleted.</p>
      </div>
    )

  const busy = thread.messages.some((m) => m.role === 'bot' && m.thinking)
  return <ThreadView thread={thread} busy={busy} onAsk={onAsk} onSend={(t) => ask(thread.id, t)} />
}

/**
 * What an agent's conversation adds to the thread, each as the platform's Copilot block
 * does it: Stop while it answers, its questions in the composer's place, thumbs on a reply,
 * editing a sent message, and the older part of a long conversation.
 */
export interface AgentControls {
  /** the agent is answering: the send button stops it */
  generating: boolean
  onStop: () => void
  /** drawn instead of the composer, such as the agent's questions */
  dock?: ReactNode
  /** the agent answering here: the chat box's + menu is then the enterprise chat's */
  agentId?: string
  onFeedback?: (messageId: string, reaction: 'like' | 'dislike' | 'reset') => void
  onEdit?: (messageId: string, text: string) => void
  older?: { has: boolean; load: () => Promise<void> }
}

/** How far from the bottom the jump-to-latest button shows (the block's 148px). */
const JUMP_AT = 148

/**
 * A conversation on screen: the title with its menu, what it has cost, Share, the turns,
 * and the composer docked under them. Whoever answers hands it the thread.
 */
export function ThreadView({
  thread,
  busy,
  onAsk,
  onSend,
  agent,
  chatCase,
}: {
  thread: Thread
  /** a turn is still running, so the composer holds the next message */
  busy: boolean
  /** a suggestion, or a card's follow-up, was picked */
  onAsk: (t: string) => void
  /** false, or a promise of false, puts the text back in the box: it was not sent */
  onSend: (t: string, extra?: ComposerExtra) => boolean | void | Promise<boolean | void>
  agent?: AgentControls
  /** the platform case behind the conversation, when there is one: the header acts on it */
  chatCase?: CaseControls
}) {
  const openArtifact = useOpenArtifact()
  const scroller = useRef<HTMLDivElement>(null)
  const top = useRef<HTMLDivElement>(null)
  const [menu, setMenu] = useState<{ anchor: HTMLElement; items: MenuEntry[] } | null>(null)
  const openMenu = (anchor: HTMLElement, items: MenuEntry[]) => setMenu({ anchor, items })
  // the name's own press closes the menu it opened, while openMenu still opens the More menu and
  // a reply's menu unconditionally (chat-thread.r.the-name-menu-closes-on-a-second-press)
  const toggleMenu = (anchor: HTMLElement, items: MenuEntry[]) =>
    setMenu((m) => (m?.anchor === anchor ? null : { anchor, items }))
  const closeMenu = useCallback(() => setMenu(null), [])
  // follow the conversation only while the reader is at its foot
  const atFoot = useRef(true)
  const [away, setAway] = useState(false)
  const onScroll = () => {
    const el = scroller.current
    if (!el) return
    const gap = el.scrollHeight - el.scrollTop - el.clientHeight
    atFoot.current = gap < 40
    setAway(gap > JUMP_AT)
  }
  const toFoot = () => scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: 'smooth' })

  // follow the conversation as it grows
  const size = JSON.stringify(thread.messages.map((m) => (m.role === 'bot' ? [m.steps.length, m.text.length] : m.text.length)))
  const last = thread.messages[thread.messages.length - 1]
  const sentNow = last?.role === 'user'
  useEffect(() => {
    // your own message always brings you down to it
    if (atFoot.current || sentNow) toFoot()
  }, [size, sentNow])

  // the older part of a long conversation, read as its top comes near (600px ahead)
  const older = agent?.older
  const loadingOlder = useRef(false)
  useEffect(() => {
    const el = top.current
    const box = scroller.current
    if (!el || !box || !older?.has) return
    const io = new IntersectionObserver(
      (seen) => {
        if (!seen[0]?.isIntersecting || loadingOlder.current) return
        loadingOlder.current = true
        // keep the reader's place while the older turns land above it
        const from = box.scrollHeight - box.scrollTop
        void older
          .load()
          .catch(() => {})
          .finally(() => {
            loadingOlder.current = false
            requestAnimationFrame(() => {
              box.scrollTop = box.scrollHeight - from
            })
          })
      },
      { root: box, rootMargin: '600px 0px 0px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [older])

  // the Comments panel beside the conversation, opened from the header's Comment button
  const [commenting, setCommenting] = useState(false)
  // the platform's own count when there is a case; a chat the app answers itself estimates
  const total = chatCase?.cost ?? threadCost(thread)
  const lastArtifact = [...thread.messages].reverse().find((m): m is BotMessage => m.role === 'bot' && !!m.artifact)?.artifact
  // everything the conversation produced or pointed at, once each, newest first
  const files = [...thread.messages]
    .reverse()
    .flatMap((m) => (m.role === 'bot' && m.artifact ? [m.artifact] : []))
    .filter((a, i, all) => all.findIndex((b) => b.href === a.href) === i)

  return (
    <div className="thread">
      <header className="thread-head">
        <Title key={thread.id} thread={thread} toggleMenu={toggleMenu} chatCase={chatCase} />
        <div className="presence" />
        <div className="thread-cost">
          <CostButton total={total} />
        </div>
        <div className="thread-share">
          {/* a chat is shared once it is a platform case; before that there is nothing to grant */}
          {chatCase ? <ShareButton key={chatCase.caseId} caseId={chatCase.caseId} /> : null}
        </div>
        {chatCase ? <CommentsButton open={commenting} onToggle={() => setCommenting((o) => !o)} /> : null}
        <div className="thread-actions">
          <div className="thread-arts">
            {lastArtifact && <ArtifactShortcut a={lastArtifact} />}
          </div>
          <button
            className="icon-btn icon-btn-canvas"
            type="button"
            aria-label="More actions"
            aria-haspopup="menu"
            onClick={(e) => {
              e.stopPropagation()
              const more = e.currentTarget
              openMenu(more, [
                {
                  label: 'View files in chat',
                  icon: 'files',
                  run: () => {
                    if (!files.length) return void toast('No files in this conversation yet.')
                    // the list opens where the menu was, after this one has closed
                    requestAnimationFrame(() =>
                      openMenu(
                        more,
                        files.map((a) => ({ label: a.name, icon: 'files', run: () => openArtifact(a) })),
                      ),
                    )
                  },
                },
                chatCase
                  ? { label: chatCase.pinned ? 'Unpin chat' : 'Pin chat', icon: 'pin', run: chatCase.togglePin }
                  : { label: 'Pin chat', icon: 'pin', disabled: true, why: 'Send a message first. A chat is saved, and can be pinned or archived, once it has one.', run: () => {} },
                chatCase
                  ? { label: 'Archive', icon: 'archive', run: chatCase.archive }
                  : { label: 'Archive', icon: 'archive', disabled: true, why: 'Send a message first. A chat is saved, and can be pinned or archived, once it has one.', run: () => {} },
                { rule: true },
                { label: 'Move to project', icon: 'project', run: () => toast('Moving chats into projects comes with the project page.') },
              ])
            }}
          >
            <MI g="dots" />
          </button>
        </div>
      </header>

      <div className="thread-scroll" ref={scroller} onScroll={onScroll}>
        <div className="thread-inner">
          {older?.has && <div ref={top} className="thread-older" aria-hidden="true" />}
          {thread.messages.map((m, i) => (
            <Fragment key={i}>
              <Turn m={m} onAsk={onAsk} openMenu={openMenu} agent={agent} />
            </Fragment>
          ))}
        </div>
      </div>

      <div className="thread-dock">
        {away && (
          <button className="thread-jump" type="button" aria-label="Jump to latest" title="Jump to latest" onClick={toFoot}>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M8 3v10M3.5 8.5 8 13l4.5-4.5" />
            </svg>
          </button>
        )}
        {/* a person the chat lets read and comment, but not write (a Commenter), gets no composer */}
        <div className="askwrap" hidden={!!chatCase && !chatCase.can.canSend}>
          {agent?.dock ?? (
            <Composer
              key={thread.id}
              mini
              surface="thread"
              ariaLabel="Write a message"
              placeholder="Write a message…"
              generating={agent?.generating}
              onStop={agent?.onStop}
              copilot={agent?.agentId ? { agentId: agent.agentId } : undefined}
              // the conversation's people head the @ menu (chat-thread.tag-in-an-ask)
              caseId={chatCase?.caseId}
              onSend={(t, extra) => {
                if (busy) {
                  toast('Clavia is still answering — send that once it lands.')
                  return false
                }
                return onSend(t, extra)
              }}
            />
          )}
        </div>
      </div>

      {menu && <PopMenu anchor={menu.anchor} items={menu.items} onClose={closeMenu} />}
      {chatCase && commenting ? (
        <ChatCommentsPanel caseId={chatCase.caseId} ownerId={chatCase.ownerId} canComment={chatCase.can.canComment} onClose={() => setCommenting(false)} />
      ) : null}
      {chatCase?.dialog}
    </div>
  )
}

/** The header's shortcut to the last thing this chat produced or pointed at. */
function ArtifactShortcut({ a }: { a: ChatArtifact }) {
  const openArtifact = useOpenArtifact()
  return (
    <button className="icon-btn icon-btn-canvas" type="button" aria-label={`Open ${a.name}`} title={a.name} onClick={() => openArtifact(a)}>
      <MI g="files" />
    </button>
  )
}
