import { useMemo, useState } from 'react'
import { SEED_MEMBERS, ST_ROLES, type Member, type MemberRole } from '@/clavia/data/settings'
import PageHeader from '@/clavia/settings/PageHeader'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Popover, useMenuAnchor } from '@/clavia/shared/Menus'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'

const TABS: { key: string; label: string; filter: (m: Member) => boolean }[] = [
  { key: 'all', label: 'All', filter: (m) => !m.invited },
  { key: 'admin', label: 'Admins', filter: (m) => !m.invited && m.role === 'admin' },
  { key: 'lawyer', label: 'Lawyers', filter: (m) => !m.invited && m.role === 'lawyer' },
  { key: 'requester', label: 'Requesters', filter: (m) => !m.invited && m.role === 'requester' },
  { key: 'invited', label: 'Invited', filter: (m) => !!m.invited },
]

export default function MembersPage() {
  const [members, setMembers] = useState<Member[]>(SEED_MEMBERS)
  const [tab, setTab] = useState('all')
  const [q, setQ] = useState('')

  const list = useMemo(() => {
    const tabDef = TABS.find((t) => t.key === tab) ?? TABS[0]
    const query = q.trim().toLowerCase()
    return members
      .filter(tabDef.filter)
      .filter((m) => !query || [m.name, m.email, m.title].filter(Boolean).join(' ').toLowerCase().includes(query))
  }, [members, tab, q])

  const setRole = (email: string, role: MemberRole) => {
    setMembers((all) => all.map((m) => (m.email === email ? { ...m, role } : m)))
  }

  return (
    <div className="sx-page">
      <PageHeader
        title="Members"
        action={<Button>Invite</Button>}
      />
      <div className="sx-sec is-first">
        <div className="mb-4 flex items-center justify-between gap-4">
          <div className="flex gap-1">
            {TABS.map((t) => {
              const count = members.filter(t.filter).length
              if (t.key === 'invited' && !count) return null
              return (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => setTab(t.key)}
                  className={`rounded-md px-3 py-1.5 text-[13px] ${
                    tab === t.key ? 'bg-[var(--cv-panel)] font-medium text-[var(--cv-text)]' : 'text-[var(--cv-text-soft)] hover:bg-[var(--cv-panel)]'
                  }`}
                >
                  {t.label} <span className="text-[var(--cv-text-soft)]">{count}</span>
                </button>
              )
            })}
          </div>
          <Input placeholder="Search" value={q} onChange={(e) => setQ(e.target.value)} className="w-48" />
        </div>

        <div className="divide-y divide-[var(--cv-line)] rounded-lg border border-[var(--cv-line)]">
          {list.length === 0 && (
            <p className="p-4 text-sm text-[var(--cv-text-soft)]">No one matches.</p>
          )}
          {list.map((m) => (
            <div key={m.email} className="flex items-center gap-3 px-4 py-3">
              <Avatar className="h-7 w-7 flex-none">
                <AvatarFallback>{(m.name ?? m.email)[0]?.toUpperCase()}</AvatarFallback>
              </Avatar>
              <div className="min-w-0 flex-1">
                <div className="text-[13.5px] font-medium text-[var(--cv-text)]">{m.name ?? m.email}</div>
                <div className="truncate text-xs text-[var(--cv-text-soft)]">
                  {m.invited ? `Invited by ${m.by}` : m.email}
                </div>
              </div>
              {m.invited ? (
                <span className="text-xs text-[var(--cv-text-soft)]">{ST_ROLES[m.role].label}</span>
              ) : (
                <RoleButton role={m.role} onPick={(k) => setRole(m.email, k)} />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/* each role's mark, all three on one 16px box (settings-members.js ST_ROLE_GLYPH) */
const ROLE_GLYPH: Record<MemberRole, string> = {
  admin: '<path d="M12 4 5.5 6.5v5c0 3.9 2.7 7.1 6.5 8.5 3.8-1.4 6.5-4.6 6.5-8.5v-5z"/><path d="m9.3 12 1.9 1.9 3.5-3.6"/>',
  lawyer:
    '<path d="M12 4.5V19.5"/><path d="M8.5 19.5h7"/><path d="M5.5 7h13"/><path d="M4 13.5 6.5 7 9 13.5"/><path d="M4 13.5a2.5 2.5 0 0 0 5 0"/><path d="M15 13.5 17.5 7l2.5 6.5"/><path d="M15 13.5a2.5 2.5 0 0 0 5 0"/>',
  requester: '<rect x="4" y="7.5" width="16" height="12" rx="2"/><path d="M9.5 7.5V6a1.5 1.5 0 0 1 1.5-1.5h2A1.5 1.5 0 0 1 14.5 6v1.5"/><path d="M4 12.5h16"/>',
}
const ROLE_ORDER: MemberRole[] = ['admin', 'lawyer', 'requester']

/** A member's role, as the prototype's role button and card (settings-members.js stRolePop). */
function RoleButton({ role, onPick }: { role: MemberRole; onPick: (k: MemberRole) => void }) {
  const { anchor, toggle, close } = useMenuAnchor()
  return (
    <>
      <button className="sx-role" type="button" aria-haspopup="dialog" onClick={toggle}>
        {ST_ROLES[role].label}
        <svg className="mx-rule-pick-c" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4.5 6.5 8 10l3.5-3.5" />
        </svg>
      </button>
      {anchor && (
        <Popover anchor={anchor} onClose={close} className="mx-fpop sx-rolepop" label="Role" alignRight>
          <div className="sx-rolepop-l">
            {ROLE_ORDER.map((k) => (
              <button
                key={k}
                className={`sx-rolepop-o${k === role ? ' is-on' : ''}`}
                type="button"
                role="menuitemradio"
                aria-checked={k === role}
                onClick={() => {
                  close()
                  if (k !== role) onPick(k)
                }}
              >
                <span className="sx-rolepop-g">
                  <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" dangerouslySetInnerHTML={{ __html: ROLE_GLYPH[k] }} />
                </span>
                <span className="sx-rolepop-m">
                  <span className="sx-rolepop-t">{ST_ROLES[k].label}</span>
                  <span className="sx-rolepop-s">{ST_ROLES[k].say}</span>
                </span>
                <span className={`sx-rolepop-tick${k === role ? '' : ' is-off'}`}>
                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m4 8.3 2.6 2.6L12 5.4" />
                  </svg>
                </span>
              </button>
            ))}
          </div>
        </Popover>
      )}
    </>
  )
}
