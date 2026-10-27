import { useMemo, useState } from 'react'
import { SEED_MEMBERS, ST_ROLES, type Member, type MemberRole } from '@/clavia/data/settings'
import PageHeader from '@/clavia/settings/PageHeader'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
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
    <div>
      <PageHeader
        title="Members"
        action={<Button>Invite</Button>}
      />
      <div className="px-8 py-6">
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
                <Select value={m.role} onValueChange={(v) => setRole(m.email, v as MemberRole)}>
                  <SelectTrigger className="w-36">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(ST_ROLES).map(([k, r]) => (
                      <SelectItem key={k} value={k}>
                        {r.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
