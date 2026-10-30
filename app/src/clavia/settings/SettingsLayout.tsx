// Settings' frame, in the reference's markup (settings.js settingsView): a side nav with
// the serif title and the groups in sentence case, the number beside Connectors, and the
// page column beside it. The sx- styles are in clavia.css, scoped under `.sx`.
import { NavLink, Outlet } from 'react-router-dom'
import { ST_CONNECTORS, ST_NAV } from '@/clavia/data/settings'
import { useConnectorStore } from '@/clavia/settings/connectorStore'

export default function SettingsLayout() {
  const byId = useConnectorStore((s) => s.byId)
  // the same count the Connectors page heads with ("N of M connected"), from the same store
  const connected = ST_CONNECTORS.filter((c) => byId[c.id]?.st === 'on').length

  return (
    <div className="sx">
      <aside className="sx-side">
        <h1 className="sx-side-t">Settings</h1>
        {ST_NAV.map((g) => (
          <nav key={g.group} className="sx-side-g" aria-label={g.group}>
            <div className="sx-side-l">{g.group}</div>
            {g.items.map(([slug, label]) => (
              <NavLink
                key={slug}
                to={`/settings/${slug}`}
                className={({ isActive }) => `sx-side-i${isActive ? ' is-on' : ''}`}
              >
                {label}
                {slug === 'connectors' && <span className="sx-side-n">{connected}</span>}
              </NavLink>
            ))}
          </nav>
        ))}
      </aside>
      <main className="sx-main">
        <Outlet />
      </main>
    </div>
  )
}
