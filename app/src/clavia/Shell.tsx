// The Clavia shell, ported from the reference's index.html + app.js (mountNav,
// navItem) + styles.css (the rail): a dark rail that collapses to 56px without
// moving its icons, the primary nav, History, and the signed-in person at the
// foot. The DOM and class names follow the reference so clavia.css applies.
import { useState } from 'react'
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { ClaviaQuill } from '@/clavia/Quill'
import { NavIcon, type NavIconName } from '@/clavia/icons'
import { CURRENT_USER, Face } from '@/clavia/shared/Face'
import { useChatStore } from '@/clavia/chat/chatStore'
import ArtifactPanel from '@/clavia/artifact/ArtifactPanel'
import { useArtifactStore } from '@/clavia/artifact/artifactStore'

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

const isCurrent = (to: string, path: string) => (to === '/' ? path === '/' : path === to || path.startsWith(`${to}/`))

export default function Shell() {
  const [collapsed, setCollapsed] = useState(false)
  const [historyOpen, setHistoryOpen] = useState(false)
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const threads = useChatStore((s) => s.threads)
  const artifact = useArtifactStore((s) => s.open)
  const expanded = useArtifactStore((s) => s.expanded)
  const artifactW = useArtifactStore((s) => s.width)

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

        <button className="rail-user" type="button" onClick={() => navigate('/settings')} title="Settings">
          <Face name={CURRENT_USER} className="rail-user-avatar" />
          <span className="rail-user-text">
            <span className="rail-user-name">{CURRENT_USER}</span>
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
