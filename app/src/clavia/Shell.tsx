// The Clavia shell, ported from the reference's index.html + app.js (mountNav,
// navItem) + styles.css (the rail): a dark rail that collapses to 56px without
// moving its icons, the primary nav, History, and the signed-in person at the
// foot. The DOM and class names follow the reference so clavia.css applies.
import { useState } from 'react'
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { ClaviaQuill } from '@/clavia/Quill'
import { NavIcon, type NavIconName } from '@/clavia/icons'
import { Face } from '@/clavia/shared/Face'
import { useChatStore } from '@/clavia/chat/chatStore'
import { useMemberIndex, useSignedInUser } from '@/data'
import { useSignedInName } from '@/data/signedInName'
import ArtifactPanel from '@/clavia/artifact/ArtifactPanel'
import { useArtifactStore } from '@/clavia/artifact/artifactStore'
import { pbThreadId } from '@/clavia/playbooks/playbookChat'
import { useAgentConversations, type RailConversation } from '@/data/chatCase'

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

/** When a conversation last moved, as the rail's other rows say it: a time today, a date before. */
const railWhen = (at: number | undefined) => {
  if (!at) return ''
  const d = new Date(at)
  return d.toDateString() === new Date().toDateString()
    ? d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })
    : d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })
}

/** A conversation with the agent: it opens on its playbook's chat, on this conversation. */
function ConversationRow({ c, here }: { c: RailConversation; here: boolean }) {
  const navigate = useNavigate()
  return (
    <button
      className="rail-item"
      type="button"
      aria-current={String(here) as 'true' | 'false'}
      title={c.title}
      onClick={() => navigate(`/chat/${pbThreadId(c.playbookKey)}?case=${c.caseId}`)}
    >
      <span className="rail-item-label">{c.title}</span>
      <span className="rail-item-meta">{railWhen(c.at)}</span>
    </button>
  )
}

// History starts folded, as in the prototype, and then stays the way the person left it.
// Without this it folded again on every load and their conversations looked gone.
const HISTORY_OPEN_KEY = 'clavia.rail.historyOpen'
const readHistoryOpen = () => {
  try {
    return localStorage.getItem(HISTORY_OPEN_KEY) === 'true'
  } catch {
    return false
  }
}

const isCurrent = (to: string, path: string) => (to === '/' ? path === '/' : path === to || path.startsWith(`${to}/`))

export default function Shell() {
  const [collapsed, setCollapsed] = useState(false)
  const [historyOpen, setHistoryOpenState] = useState(readHistoryOpen)
  const setHistoryOpen = (next: (open: boolean) => boolean) =>
    setHistoryOpenState((open) => {
      const value = next(open)
      try {
        localStorage.setItem(HISTORY_OPEN_KEY, String(value))
      } catch {
        // storage may be off; the fold still works for this visit
      }
      return value
    })
  const { pathname, search } = useLocation()
  const navigate = useNavigate()
  const threads = useChatStore((s) => s.threads)
  // the person's real conversations with the agent, pinned ones in a section of their own
  const conversations = useAgentConversations()
  const openCase = new URLSearchParams(search).get('case')
  const artifact = useArtifactStore((s) => s.open)
  const expanded = useArtifactStore((s) => s.expanded)
  const artifactW = useArtifactStore((s) => s.width)
  const me = useSignedInUser()
  const index = useMemberIndex()
  // this one mount is what keeps the prototype stores in step: the plain modules behind them
  // (requestDraft, intakeStore) cannot hold a hook, and read whatever this publishes.
  useSignedInName()
  // `index.current` is the member row resolved from the session; `me.name` is what the
  // platform itself calls them. Neither is guaranteed, so the fallback is honest rather
  // than a guess at a person.
  const signedInName = index.current?.full_name || me.name || 'Signed in'

  return (
    <div className="cv-app app" data-rail={collapsed ? 'collapsed' : undefined}>
      <nav className="rail" aria-label="Main">
        <div className="rail-head">
          <Link className="brand" to="/" aria-label="Clavia home">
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
            onClick={() => setCollapsed((c) => !c)}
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
                onClick={() => navigate(item.to)}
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
                {conversations.pinned.map((c) => (
                  <ConversationRow key={c.caseId} c={c} here={openCase === c.caseId} />
                ))}
              </div>
            </section>
          )}

          <section className="rail-section rail-section-history">
            <header className="rail-section-head">
              <button className="sec-toggle" type="button" aria-expanded={historyOpen} onClick={() => setHistoryOpen((o) => !o)}>
                History
              </button>
              <span className="rail-section-tools">
                <button className="link-btn" type="button">
                  See All
                </button>
                <button
                  className="icon-btn icon-btn-sm chev"
                  type="button"
                  aria-expanded={historyOpen}
                  aria-label={historyOpen ? 'Collapse history' : 'Expand history'}
                  onClick={() => setHistoryOpen((o) => !o)}
                />
              </span>
            </header>
            {/* conversations, newest first; the one open is marked like a nav item */}
            <div className="rail-group rail-fold" data-folded={!historyOpen}>
              {conversations.recent.map((c) => (
                <ConversationRow key={c.caseId} c={c} here={openCase === c.caseId} />
              ))}
              {threads.map((t) => (
                <button
                  key={t.id}
                  className="rail-item"
                  type="button"
                  aria-current={String(pathname === `/chat/${t.id}`) as 'true' | 'false'}
                  onClick={() => navigate(`/chat/${t.id}`)}
                >
                  <span className="rail-item-label">{t.title}</span>
                  <span className="rail-item-meta">{t.meta}</span>
                </button>
              ))}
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
        <button className="rail-user" type="button" onClick={() => navigate('/settings')} title="Settings">
          <Face name={signedInName} className="rail-user-avatar" />
          <span className="rail-user-text">
            <span className="rail-user-name">{signedInName}</span>
          </span>
        </button>
      </nav>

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
