// A conversation (the reference's register('thread') in app.js): the title
// with its menu, what the chat has cost, Share, then the turns — the person's
// bubbles, and the assistant's trace, answer, cites, card, actions and
// suggestions — with the composer docked under them.
import { Fragment, lazy, Suspense, useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import { toast } from 'sonner'
import { useChatStore } from '@/clavia/chat/chatStore'
import { costBand, costOf, threadCost, usd } from '@/clavia/chat/cost'
import Composer from '@/clavia/chat/Composer'
import PopMenu, { MI, GLYPHS, type MenuEntry } from '@/clavia/chat/PopMenu'
import { Glyph } from '@/clavia/chat/sources'
import Trace from '@/clavia/chat/Trace'
import type { BotMessage, ChatArtifact, Cite, Message, Thread } from '@/clavia/chat/types'
import { useArtifactStore } from '@/clavia/artifact/artifactStore'
import { PlaybookMark } from '@/clavia/artifact/ArtifactPanel'
import { pbIdOfThread } from '@/clavia/playbooks/playbookChat'
import word from '@/clavia/icons/brand/word.svg'
import { pbIdOfThread } from '@/clavia/playbooks/playbookChat'

// A playbook's chat is the Clavia agent, lazy for the same reason as /assistant.
const ClaviaCopilot = lazy(() => import('@/clavia/assistant/ClaviaCopilot'))

/** The cost dial: a ring filled toward the $5 a chat gets, coloured by band. */
function CostRing({ total }: { total: number }) {
  const C = 37.7 // 2πr, r = 6
  const on = Math.min(total / 5, 1) * C
  return (
    <span className="cost-ring" data-band={costBand(total)} aria-hidden="true">
      <svg viewBox="0 0 16 16">
        <circle className="cost-ring-t" cx="8" cy="8" r="6" fill="none" strokeWidth="2.5" />
        <circle
          className="cost-ring-f"
          cx="8"
          cy="8"
          r="6"
          fill="none"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray={`${on.toFixed(2)} ${(C - on).toFixed(2)}`}
          transform="rotate(-90 8 8)"
        />
      </svg>
    </span>
  )
}

/* **bold** and [n] cites are the only markup an answer needs */
function inline(text: string, cites: Cite[] | undefined, onCite: (c: Cite) => void): ReactNode[] {
  const out: ReactNode[] = []
  const re = /\*\*([^*]+)\*\*|\[(\d+)\]/g
  let last = 0
  let m: RegExpExecArray | null
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index))
    if (m[1]) out.push(<b key={m.index}>{m[1]}</b>)
    else {
      const c = cites?.[Number(m[2]) - 1]
      if (c)
        out.push(
          <button key={m.index} className="cite" type="button" title={c.title} aria-label={`Source: ${c.title}`} onClick={() => onCite(c)}>
            <span className="cite-mark" aria-hidden="true">
              <Glyph source={c.source} cls="cite-ic" />
            </span>
            {c.label ?? c.title}
          </button>,
        )
    }
    last = m.index + m[0].length
  }
  if (last < text.length) out.push(text.slice(last))
  return out
}

/* blank lines make paragraphs, leading dashes make a list */
function Prose({ text, cites, onCite }: { text: string; cites?: Cite[]; onCite: (c: Cite) => void }) {
  return (
    <div className="prose">
      {text.split(/\n{2,}/).map((b, i) => {
        const lines = b.split('\n')
        return lines.every((l) => l.trim().startsWith('-')) ? (
          <ul key={i} className="prose-ul">
            {lines.map((l, j) => (
              <li key={j}>{inline(l.replace(/^\s*-\s*/, ''), cites, onCite)}</li>
            ))}
          </ul>
        ) : (
          <p key={i} className="prose-p">
            {inline(b.replace(/\n/g, ' '), cites, onCite)}
          </p>
        )
      })}
    </div>
  )
}

/* a playbook opens beside the conversation; anything else goes to its page */
function useOpenArtifact() {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const openPlaybook = useArtifactStore((s) => s.openPlaybook)
  const openRequest = useArtifactStore((s) => s.openRequest)
  return (a: ChatArtifact) => {
    const pb = a.kind === 'playbook' ? /^\/playbooks\/(.+)$/.exec(a.href)?.[1] : null
    const rq = a.kind === 'request' ? /^\/chat\/rq-ses-(.+)$/.exec(a.href)?.[1] : null
    if (pb) openPlaybook(pb, { route: pathname })
    else if (rq) openRequest(rq, pathname)
    else navigate(a.href)
  }
}

function ArtifactCard({ a }: { a: ChatArtifact }) {
  const openArtifact = useOpenArtifact()
  return (
    <button className="artifact" type="button" onClick={() => openArtifact(a)}>
      <span className="artifact-ico">
        {a.kind === 'playbook' ? (
          <PlaybookMark />
        ) : a.kind === 'request' ? (
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="3.4" y="4.4" width="17.2" height="15.2" rx="2.6" fill="#FCFCFB" stroke="#D8D3CC" strokeWidth="1" />
            <path d="M3.6 13.2h4.6l1.2 2.2h5.2l1.2-2.2h4.6" fill="none" stroke="#C9C3B9" strokeWidth="1" />
          </svg>
        ) : (
          <img src={word} alt="" aria-hidden="true" />
        )}
      </span>
      <span className="artifact-text">
        <span className="artifact-name">{a.name}</span>
        <span className="artifact-sub">{a.sub}</span>
      </span>
      <span className="artifact-open">Open</span>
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

function BotTurn({ m, onAsk, openMenu }: { m: BotMessage; onAsk: (t: string) => void; openMenu: (a: HTMLElement, items: MenuEntry[]) => void }) {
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
          <Trace steps={m.steps} open={open} busy={!!m.thinking} onToggle={setTraceOpen} seenCount={seen.current} />
        </div>
      )}
      {m.text && (
        <>
          <Prose text={m.text} cites={m.cites} onCite={onCite} />
          {m.artifact && <ArtifactCard a={m.artifact} />}
          <div className="msg-acts">
            <button className="cost-chip" type="button" data-band={costBand(costOf(m))} title="What this turn cost">
              <CostRing total={costOf(m)} />
              <span className="cost-chip-v">{usd(costOf(m))}</span>
            </button>
            <Act label="Copy" g="copy" onClick={() => copy(m.text)} />
            <Act label="Retry" g="retry" onClick={() => toast('Retry comes with a live model.')} />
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
          </div>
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

function UserTurn({ text }: { text: string }) {
  return (
    <div className="msg msg-user">
      <div className="msg-col">
        <div className="bubble">{text}</div>
        <div className="msg-acts">
          <Act label="Copy" g="copy" onClick={() => copy(text)} />
          <Act label="Edit" g="rename" onClick={() => toast('Editing a sent message comes with a live model.')} />
        </div>
      </div>
    </div>
  )
}

function Turn({ m, onAsk, openMenu }: { m: Message; onAsk: (t: string) => void; openMenu: (a: HTMLElement, items: MenuEntry[]) => void }) {
  return m.role === 'user' ? <UserTurn text={m.text} /> : <BotTurn m={m} onAsk={onAsk} openMenu={openMenu} />
}

function Title({ thread, openMenu }: { thread: Thread; openMenu: (a: HTMLElement, items: MenuEntry[]) => void }) {
  const rename = useChatStore((s) => s.rename)
  const remove = useChatStore((s) => s.remove)
  const navigate = useNavigate()
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(thread.title)

  if (editing) {
    const commit = (save: boolean) => {
      if (save && draft.trim()) rename(thread.id, draft.trim())
      setEditing(false)
    }
    return (
      <input
        className="thread-rename"
        type="text"
        aria-label="Conversation name"
        autoFocus
        value={draft}
        onFocus={(e) => e.currentTarget.select()}
        onChange={(e) => setDraft(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter') commit(true)
          if (e.key === 'Escape') commit(false)
        }}
        onBlur={() => commit(true)}
      />
    )
  }

  return (
    <button
      className="thread-title"
      type="button"
      aria-haspopup="menu"
      onClick={(e) => {
        e.stopPropagation()
        openMenu(e.currentTarget, [
          { label: 'Pin', icon: 'pin', keyHint: 'P', run: () => toast('Pinned.') },
          { label: 'Mark as unread', icon: 'unread', keyHint: 'U', run: () => toast('Marked unread.') },
          {
            label: 'Rename',
            icon: 'rename',
            keyHint: 'R',
            run: () => {
              setDraft(thread.title)
              setEditing(true)
            },
          },
          { label: 'Add to project', icon: 'project', more: true, run: () => toast('Adding chats to projects comes with the project page.') },
          { rule: true },
          {
            label: 'Delete',
            icon: 'trash',
            keyHint: 'D',
            danger: true,
            run: () => {
              remove(thread.id)
              navigate('/')
              toast('Conversation deleted.')
            },
          },
        ])
      }}
    >
      <span className="thread-title-text">{thread.title}</span>
      <span className="caret" aria-hidden="true" />
    </button>
  )
}

export default function ThreadScreen() {
  const { threadId } = useParams()
  const thread = useChatStore((s) => s.threads.find((t) => t.id === threadId))
  const ask = useChatStore((s) => s.ask)
  const scroller = useRef<HTMLDivElement>(null)
  const [menu, setMenu] = useState<{ anchor: HTMLElement; items: MenuEntry[] } | null>(null)
  const openMenu = (anchor: HTMLElement, items: MenuEntry[]) => setMenu({ anchor, items })
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const openRequest = useArtifactStore((s) => s.openRequest)
  const openPlaybook = useArtifactStore((s) => s.openPlaybook)
  // a request being put together sits beside its conversation from the start
  useEffect(() => {
    const draft = threadId?.startsWith('rq-ses-') ? threadId.slice(7) : null
    if (draft) openRequest(draft, pathname)
  }, [threadId, pathname, openRequest])
  // So does the playbook a conversation is about, and here it is not decoration:
  // the turn changes the playbook through the open editor, so returning to this
  // thread from History with the panel shut would leave it nothing to write to.
  useEffect(() => {
    const pb = threadId ? pbIdOfThread(threadId) : null
    if (pb) openPlaybook(pb, { route: pathname })
  }, [threadId, pathname, openPlaybook])
  const onAsk = (t: string) => {
    const open = /^open (rq-\d+)$/i.exec(t.trim())
    if (open) return navigate(`/intake/${open[1]!.toUpperCase()}`)
    if (thread) ask(thread.id, t)
  }
  const closeMenu = useCallback(() => setMenu(null), [])

  // follow the conversation as it grows
  const size = thread ? JSON.stringify(thread.messages.map((m) => (m.role === 'bot' ? [m.steps.length, m.text.length] : m.text.length))) : ''
  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: 'smooth' })
  }, [size])

  // A playbook's chat: the agent, told which playbook is docked beside it.
  const pbId = threadId ? pbIdOfThread(threadId) : null
  if (pbId)
    return (
      <Suspense fallback={<div className="h-full" />}>
        <ClaviaCopilot
          key={pbId}
          placeholder="Tell me what to change in this playbook…"
          runtimeContext={{ playbookId: pbId, playbookName: thread?.title }}
          chatSource={`playbook:${pbId}`}
        />
      </Suspense>
    )

  if (!thread)
    return (
      <div className="view-inner">
        <p className="muted">No conversation here. It may have been deleted.</p>
      </div>
    )

  const total = threadCost(thread)
  const busy = thread.messages.some((m) => m.role === 'bot' && m.thinking)
  const lastArtifact = [...thread.messages].reverse().find((m): m is BotMessage => m.role === 'bot' && !!m.artifact)?.artifact

  return (
    <div className="thread">
      <header className="thread-head">
        <Title key={thread.id} thread={thread} openMenu={openMenu} />
        <div className="presence" />
        <div className="thread-cost">
          <button className="xp-btn cost-btn" type="button" title={`This chat has cost ${usd(total)}`} data-band={costBand(total)}>
            <CostRing total={total} />
            <span className="cost-cur" aria-hidden="true">
              $
            </span>
            <span className="cost-btn-v">{total.toFixed(2)}</span>
          </button>
        </div>
        <div className="thread-share">
          <button
            className="xp-btn xp-share"
            type="button"
            data-scope="me"
            data-state="off"
            title="Only the people here can view this chat"
            onClick={() => toast('Sharing a conversation comes in a later phase.')}
          >
            <span className="xp-lock" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" dangerouslySetInnerHTML={{ __html: GLYPHS.lock }} />
            </span>
            Share
          </button>
        </div>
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
              openMenu(e.currentTarget, [
                { label: 'View files in chat', icon: 'files', run: () => toast('No files in this conversation yet.') },
                { label: 'Pin chat', icon: 'pin', run: () => toast('Pinned.') },
                { label: 'Archive', icon: 'archive', run: () => toast('Archived.') },
                { rule: true },
                { label: 'Move to project', icon: 'project', run: () => toast('Moving chats into projects comes with the project page.') },
              ])
            }}
          >
            <MI g="dots" />
          </button>
        </div>
      </header>

      <div className="thread-scroll" ref={scroller}>
        <div className="thread-inner">
          {thread.messages.map((m, i) => (
            <Fragment key={i}>
              <Turn m={m} onAsk={onAsk} openMenu={openMenu} />
            </Fragment>
          ))}
        </div>
      </div>

      <div className="thread-dock">
        <div className="askwrap">
          <Composer
            key={thread.id}
            mini
            ariaLabel="Write a message"
            placeholder="Write a message…"
            onSend={(t) => {
              if (busy) {
                toast('Clavia is still answering — send that once it lands.')
                return false
              }
              ask(thread.id, t)
            }}
          />
        </div>
      </div>

      {menu && <PopMenu anchor={menu.anchor} items={menu.items} onClose={closeMenu} />}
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
