import { useState } from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import { ClaviaQuill } from '@/clavia/Quill'
import {
  BookMarked,
  FileText,
  Inbox,
  ScanSearch,
  Settings,
  ChevronsLeft,
  ChevronsRight,
} from 'lucide-react'

const NAV = [
  { to: '/playbooks', label: 'Playbooks', icon: BookMarked },
  { to: '/templates', label: 'Templates', icon: FileText },
  { to: '/requests', label: 'Requests', icon: Inbox },
  { to: '/review', label: 'Review', icon: ScanSearch },
  { to: '/settings', label: 'Settings', icon: Settings },
]

export default function Shell() {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <div className="cv-app flex h-screen w-full overflow-hidden">
      <nav
        className="flex flex-none flex-col overflow-hidden transition-[width] duration-150"
        style={{
          width: collapsed ? 'var(--cv-rail-w-collapsed)' : 'var(--cv-rail-w)',
          background: 'var(--cv-rail-bg)',
          color: 'var(--cv-rail-text)',
        }}
        aria-label="Main"
      >
        <div
          className="flex h-14 flex-none items-center justify-between px-3"
          style={{ borderBottom: '1px solid var(--cv-rail-line)' }}
        >
          <div className="flex items-center gap-2 overflow-hidden">
            <ClaviaQuill tone="rail" size={22} className="flex-none" />
            {!collapsed && (
              <span
                className="truncate text-[21px] leading-none font-semibold"
                style={{ fontFamily: 'var(--cv-wordmark)', color: 'var(--cv-sand)' }}
              >
                Clavia
              </span>
            )}
          </div>
          {!collapsed && (
            <button
              type="button"
              aria-label="Collapse sidebar"
              onClick={() => setCollapsed(true)}
              className="flex h-7 w-7 flex-none items-center justify-center rounded-md hover:bg-[var(--cv-rail-hover)]"
            >
              <ChevronsLeft size={16} />
            </button>
          )}
        </div>

        {collapsed && (
          <button
            type="button"
            aria-label="Expand sidebar"
            onClick={() => setCollapsed(false)}
            className="mx-auto mt-2 flex h-7 w-7 flex-none items-center justify-center rounded-md hover:bg-[var(--cv-rail-hover)]"
          >
            <ChevronsRight size={16} />
          </button>
        )}

        <div className="flex flex-col gap-0.5 p-2">
          {NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-md px-2.5 py-2 text-[13.5px] font-medium transition-colors ${
                  isActive ? 'bg-[var(--cv-rail-active)] text-[var(--cv-sand)]' : 'text-[var(--cv-rail-text-soft)] hover:bg-[var(--cv-rail-hover)] hover:text-[var(--cv-rail-text)]'
                }`
              }
              title={collapsed ? item.label : undefined}
            >
              <item.icon size={17} className="flex-none" aria-hidden="true" />
              {!collapsed && <span className="truncate">{item.label}</span>}
            </NavLink>
          ))}
        </div>
      </nav>

      <main className="min-w-0 flex-1 overflow-auto bg-white">
        <Outlet />
      </main>
    </div>
  )
}
