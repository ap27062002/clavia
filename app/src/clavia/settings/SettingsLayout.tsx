import { NavLink, Outlet } from 'react-router-dom'
import { ST_NAV } from '@/clavia/data/settings'

export default function SettingsLayout() {
  return (
    <div className="flex h-full">
      <aside className="w-56 flex-none overflow-y-auto border-r border-[var(--cv-line)] bg-[var(--cv-panel)] p-4">
        <h1 className="cv-serif mb-4 px-2 text-lg text-[var(--cv-text)]">Settings</h1>
        <nav className="flex flex-col gap-4">
          {ST_NAV.map((g) => (
            <div key={g.group}>
              <div className="px-2 pb-1 text-[11px] font-medium tracking-wide text-[var(--cv-text-soft)] uppercase">
                {g.group}
              </div>
              <div className="flex flex-col">
                {g.items.map(([slug, label]) => (
                  <NavLink
                    key={slug}
                    to={`/settings/${slug}`}
                    className={({ isActive }) =>
                      `rounded-md px-2 py-1.5 text-[13px] ${
                        isActive ? 'bg-[var(--cv-gold)]/15 font-medium text-[var(--cv-text)]' : 'text-[var(--cv-text-soft)] hover:bg-black/5'
                      }`
                    }
                  >
                    {label}
                  </NavLink>
                ))}
              </div>
            </div>
          ))}
        </nav>
      </aside>
      <div className="min-w-0 flex-1 overflow-y-auto">
        <Outlet />
      </div>
    </div>
  )
}
