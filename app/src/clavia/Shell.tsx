// The Clavia shell, ported from the reference's index.html + app.js (mountNav,
// navItem) + styles.css (the rail): a dark rail that collapses to 56px without
// moving its icons, the primary nav, History, and the signed-in person at the
// foot. The DOM and class names follow the reference so clavia.css applies.
import { useEffect, useRef, useState } from 'react'
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { ClaviaQuill } from '@/clavia/Quill'
import { MoreDots, NavIcon, type NavIconName } from '@/clavia/icons'
import { Face } from '@/clavia/shared/Face'
import { useMimicLegalAdmin, useSignedInUser } from '@/data'
import { useSignedInName } from '@/data/signedInName'
import ArtifactPanel from '@/clavia/artifact/ArtifactPanel'
import { useChatStore } from '@/clavia/chat/chatStore'
import { useArtifactStore } from '@/clavia/artifact/artifactStore'
import { caseChatPath, useAgentConversations, useRereadCaseLists, type RailConversation } from '@/data/chatCase'
import { useChatRowMenu } from '@/clavia/history/chatRowActions'
import { railHiddenFor, useRailStore } from '@/clavia/railStore'
import { useNewChat } from '@/clavia/home/newChat'

interface NavItem {
  to: string
  label: string
  icon: NavIconName
  primary?: boolean
}

// The reference's NAV (app.js). Contracts is the module once called Requests;
// its route keeps the old name, as it does in the reference.
const NAV: NavItem[] = [
  { to: '/', label: 'New Chat', icon: 'plus', primary: true },
  { to: '/playbooks', label: 'Playbooks', icon: 'playbooks' },
  { to: '/templates', label: 'Templates', icon: 'templates' },
  { to: '/intake', label: 'Intake', icon: 'intake' },
  { to: '/agents', label: 'Agents', icon: 'agents' },
  { to: '/vault', label: 'Vault', icon: 'vault' },
  { to: '/requests', label: 'Contracts', icon: 'requests' },
  { to: '/projects', label: 'Projects', icon: 'projects' },
]

/**
 * One conversation, as the enterprise chat's sidebar row draws it (ChatRow): its name and, on
 * hover, the ⋯ for its menu. That row shows a status dot where this one is blank: the case
 * list carries no unread or running state to draw it from.
 */
function ConversationRow({ c, here, menuOpen, onMenu }: { c: RailConversation; here: boolean; menuOpen: boolean; onMenu: (anchor: HTMLElement) => void }) {
  const navigate = useNavigate()
  return (
    <div className="rail-row" data-menu={menuOpen || undefined}>
      <button className="rail-item" type="button" aria-current={String(here) as 'true' | 'false'} title={c.title} onClick={() => navigate(c.to)}>
        <span className="rail-item-label">{c.title}</span>
      </button>
      <button
        className="icon-btn icon-btn-sm rail-row-more"
        type="button"
        aria-label={`More options for ${c.title}`}
        aria-haspopup="menu"
        aria-expanded={menuOpen}
        onClick={(e) => onMenu(e.currentTarget)}
      >
        <MoreDots />
      </button>
    </div>
  )
}

/**
 * New Chat (the rail's entry, and the wordmark) is an empty chat every time, pressed on New Chat
 * too: a fresh copilot, and the earlier chat's panel shut, as the reference's go('home') does (LB-485).
 */
const startNewChat = () => {
  useNewChat.getState().press()
  useArtifactStore.getState().close()
}

const isCurrent = (to: string, path: string) => (to === '/' ? path === '/' : path === to || path.startsWith(`${to}/`))

export default function Shell() {
  // a screen can ask for the rail folded while it is open (railStore, LB-351)
  const collapsed = useRailStore((s) => s.collapsed)
  const toggleRail = useRailStore((s) => s.toggle)
  // History opens expanded on every load and is not remembered, as the enterprise chat's
  // sections are (CollapsibleSection: "UI-only and not saved: every section opens expanded")
  const [historyOpen, setHistoryOpen] = useState(true)
  const { pathname, search } = useLocation()
  const navigate = useNavigate()
  // the person's conversations with the agent, pinned ones in a section of their own
  const conversations = useAgentConversations()
  // conversations kept only in this browser (/chat/:threadId), listed after the agent's
  const threads = useChatStore((s) => s.threads)
  // the conversation on screen: a playbook's chat names it in `?case=`, the home chat in its path
  const homeChat = caseChatPath('')
  const openCase = new URLSearchParams(search).get('case') ?? (pathname.startsWith(homeChat) ? pathname.slice(homeChat.length) : null)
  const rowMenu = useChatRowMenu({ withPin: true, onGone: (caseId) => caseId === openCase && navigate('/') })
  // A conversation opened that the lists do not have yet is one just started: read them again
  // so it is listed, at the top. Once per conversation, so a read that still lacks it stops.
  const reread = useRereadCaseLists()
  const rereadFor = useRef<string | null>(null)
  const listed = !!openCase && [...conversations.pinned, ...conversations.recent].some((c) => c.caseId === openCase)
  useEffect(() => {
    if (!openCase || listed || conversations.loading || rereadFor.current === openCase) return
    rereadFor.current = openCase
    void reread()
  }, [openCase, listed, conversations.loading, reread])
  const row = (c: RailConversation) => (
    <ConversationRow
      key={c.caseId}
      c={c}
      here={openCase === c.caseId}
      menuOpen={rowMenu.openFor === c.caseId}
      onMenu={(anchor) => rowMenu.toggle(c, anchor)}
    />
  )
  const artifact = useArtifactStore((s) => s.open)
  const expanded = useArtifactStore((s) => s.expanded)
  const artifactW = useArtifactStore((s) => s.width)
  const railHidden = railHiddenFor(artifact, expanded)
  const me = useSignedInUser()
  // the dev switch: mimic the legal admin on the UI layer (data/mimicLegalAdmin)
  const mimicOn = useMimicLegalAdmin((s) => s.on)
  const toggleMimic = useMimicLegalAdmin((s) => s.toggle)
  // this one mount is what keeps the prototype stores in step: the plain modules behind them
  // (requestDraft, intakeStore) cannot hold a hook, and read whatever this publishes.
  useSignedInName()
  // The name the platform itself gives the session — the same one `useSignedInName` publishes,
  // so the rail never disagrees with the rest of the app. Not a member row: people are platform
  // users (dec.2026-10-31.intake-people-are-platform-users), and a member row linked to the
  // wrong account would put somebody else's name here. Not guaranteed, so the fallback is honest.
  const signedInName = me.name?.trim() || 'Signed in'

  return (
    <div className="cv-app app" data-rail={railHidden ? 'hidden' : collapsed ? 'collapsed' : undefined}>
      <nav className="rail" aria-label="Main">
        <div className="rail-head">
          <Link className="brand" to="/" aria-label="Clavia home" onClick={startNewChat}>
            <ClaviaQuill tone="rail" className="brand-symbol" state="greet" then="static" />
            {/* the wordmark from the Clavia identity study: Cormorant Garamond, semibold */}
            <svg className="brand-word" viewBox="0 0 86 28" aria-hidden="true">
              <text x="1" y="20.5" fontFamily="'Cormorant Garamond', serif" fontSize="25" fontWeight="600" fill="currentColor">
                Clavia
              </text>
            </svg>
          </Link>
          <button
            className="icon-btn"
            type="button"
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            onClick={toggleRail}
          >
            <NavIcon name="collapse" className="ico ico-20" />
          </button>
        </div>

        <div className="rail-scroll">
          <div className="rail-group">
            {NAV.map((item) => (
              <button
                key={item.to}
                className={`rail-item${item.primary ? ' rail-item-new' : ''}`}
                type="button"
                aria-current={String(isCurrent(item.to, pathname)) as 'true' | 'false'}
                title={collapsed ? item.label : undefined}
                onClick={() => {
                  if (item.to === '/') startNewChat()
                  navigate(item.to)
                }}
              >
                <NavIcon name={item.icon} />
                <span className="rail-item-label">{item.label}</span>
              </button>
            ))}
          </div>

          {conversations.pinned.length > 0 && (
            <section className="rail-section rail-section-history rail-section-pinned">
              <header className="rail-section-head">
                <span>Pinned</span>
              </header>
              <div className="rail-group">
                {conversations.pinned.map(row)}
              </div>
            </section>
          )}

          <section className="rail-section rail-section-history">
            {/* the whole header row folds and unfolds the list, its empty space included, as
                the enterprise chat's CollapsibleSection does: the title is a button that fills
                the row, the chevron a second mouse target, See All its own button */}
            <header className="rail-section-head">
              <button className="sec-toggle" type="button" aria-expanded={historyOpen} onClick={() => setHistoryOpen((o) => !o)}>
                History
              </button>
              <span className="rail-section-tools">
                <button className="link-btn" type="button" onClick={() => navigate('/history')}>
                  See All
                </button>
                {/* a mouse target only: the title button is the one keyboard and screen readers use */}
                <button
                  className="icon-btn icon-btn-sm chev"
                  type="button"
                  aria-hidden="true"
                  tabIndex={-1}
                  aria-expanded={historyOpen}
                  onClick={() => setHistoryOpen((o) => !o)}
                />
              </span>
            </header>
            {/* one list, newest last message first; the one open is marked like a nav item */}
            <div className="rail-group rail-fold" data-folded={!historyOpen} inert={!historyOpen}>
              {!conversations.loading && !conversations.failed && conversations.recent.length === 0 && threads.length === 0 && (
                <p className="rail-empty">Your chats will appear here</p>
              )}
              {!conversations.loading && conversations.recent.map(row)}
              {threads.map((t) => (
                <button
                  key={t.id}
                  className="rail-item"
                  type="button"
                  aria-current={String(pathname === `/chat/${t.id}`) as 'true' | 'false'}
                  onClick={() => navigate(`/chat/${t.id}`)}
                >
                  <span className="rail-item-label">{t.title}</span>
                </button>
              ))}
              {/* the rail shows the newest 20; the History page has the rest */}
              {!conversations.loading && conversations.hasMore && (
                <button className="rail-item rail-item-all" type="button" onClick={() => navigate('/history')}>
                  <span className="rail-item-label">View all</span>
                </button>
              )}
            </div>
          </section>
        </div>

        {/* THE SIGNED-IN PERSON, from the platform session — not `CURRENT_USER`, which is a
            hardcoded "Roger Bennett" left over from the seeded prototype. LB-106 moved the
            data layer onto the real session but missed this one, so the rail went on naming
            Roger to everybody while the views below it had already been corrected. The
            chrome is the one place a person checks who they are signed in as, so it being
            wrong undermines every screen that is right.

            Three readings, in order: the member row's full name when one is theirs, then the
            name the platform session carries, then a neutral label. The last is not a
            failure — 20 of the 24 member rows carry no platform user id, so resolving to no
            member row is ordinary, and naming somebody else would be far worse than naming
            nobody. */}
        {/* MIMIC THE LEGAL ADMIN — a dev switch, not a product control. On, the UI layer
            treats the signed-in person as a legal admin everywhere (useSignedInUser widens
            the session's roles and teams); the flag rides in sessionStorage, so a reload
            keeps it and closing the tab forgets it. The server is not fooled: automations
            still refuse what the real session may not do. */}
        <button
          className="rail-admin"
          type="button"
          aria-pressed={mimicOn}
          title={mimicOn ? 'Acting as the legal admin — click to stop' : 'Mimic the legal admin (UI only)'}
          onClick={toggleMimic}
        >
          <NavIcon name="shield" />
          <span className="rail-item-label">Legal admin</span>
          <span className="rail-admin-pill">{mimicOn ? 'On' : 'Off'}</span>
        </button>

        <button className="rail-user" type="button" onClick={() => navigate('/settings')} title="Settings">
          <Face name={signedInName} className="rail-user-avatar" />
          <span className="rail-user-text">
            <span className="rail-user-name">{signedInName}</span>
          </span>
        </button>
      </nav>
      {rowMenu.ui}

      <main
        className="main"
        data-artifact={artifact ? 'open' : 'closed'}
        data-expanded={String(!!artifact && expanded)}
        style={artifactW ? ({ '--artifact-w': `${artifactW}px` } as React.CSSProperties) : undefined}
      >
        <section className="view">
          <Outlet />
        </section>
        <ArtifactPanel />
      </main>
    </div>
  )
}
