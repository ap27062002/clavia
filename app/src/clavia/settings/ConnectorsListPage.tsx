import { Link } from 'react-router-dom'
import { ST_CONNECTORS, ST_GROUPS } from '@/clavia/data/settings'
import { useConnectorStore } from '@/clavia/settings/connectorStore'
import PageHeader from '@/clavia/settings/PageHeader'
import { Badge } from '@/components/ui/badge'
import { AlertTriangle, Clock3, PlugZap } from 'lucide-react'

function StatusBadge({ st }: { st: string }) {
  if (st === 'on') return <Badge className="bg-[var(--success-subtle)] text-[var(--success-subtle-foreground)]">Connected</Badge>
  if (st === 'wait') return (
    <Badge className="gap-1 bg-[var(--warning-subtle)] text-[var(--warning-subtle-foreground)]">
      <Clock3 size={12} /> Waiting on IT
    </Badge>
  )
  if (st === 'fix') return (
    <Badge className="gap-1 bg-[var(--destructive-subtle)] text-[var(--destructive-subtle-foreground)]">
      <AlertTriangle size={12} /> Reconnect
    </Badge>
  )
  return <span className="text-xs text-[var(--cv-text-soft)]">Set up</span>
}

export default function ConnectorsListPage() {
  const byId = useConnectorStore((s) => s.byId)
  const on = ST_CONNECTORS.filter((c) => byId[c.id]?.st === 'on').length
  const attention = ST_CONNECTORS.filter((c) => ['fix', 'wait'].includes(byId[c.id]?.st))

  return (
    <div className="sx-page">
      <PageHeader
        title="Connectors"
        line={`${on} of ${ST_CONNECTORS.length} connected. Each one says what it's for, where it shows up, and what it can see before you connect it.`}
      />
      <div className="sx-sec is-first">
        {attention.length > 0 && (
          <div className="mb-6 flex flex-col gap-2 rounded-lg border border-[var(--warning-border)] bg-[var(--warning-subtle)] p-3">
            {attention.map((c) => (
              <Link
                key={c.id}
                to={`/settings/connectors/${c.id}`}
                className="flex items-center justify-between rounded-md px-2 py-1 text-sm hover:bg-black/5"
              >
                <span>
                  <b>{c.name}</b> {byId[c.id].st === 'fix' ? 'needs reconnecting. Requests from it aren’t coming in.' : 'is waiting on IT.'}
                </span>
                <span className="text-[var(--cv-gold)]">{byId[c.id].st === 'fix' ? 'Reconnect' : 'See what’s left'}</span>
              </Link>
            ))}
          </div>
        )}

        {ST_GROUPS.map((g) => {
          const items = ST_CONNECTORS.filter((c) => c.group === g.k)
          if (!items.length) return null
          return (
            <section key={g.k} className="mb-8">
              <div className="mb-2">
                <h3 className="text-sm font-semibold text-[var(--cv-text)]">{g.label}</h3>
                <p className="text-xs text-[var(--cv-text-soft)]">{g.say}</p>
              </div>
              <div className="divide-y divide-[var(--cv-line)] rounded-lg border border-[var(--cv-line)]">
                {items.map((c) => {
                  const x = byId[c.id]
                  return (
                    <Link
                      key={c.id}
                      to={`/settings/connectors/${c.id}`}
                      className="flex items-center gap-3 px-4 py-3 hover:bg-[var(--cv-panel)]"
                    >
                      <span className="flex h-8 w-8 flex-none items-center justify-center rounded-md bg-[var(--cv-panel)] text-[var(--cv-text-soft)]">
                        <PlugZap size={15} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[13.5px] font-medium text-[var(--cv-text)]">{c.name}</span>
                        <span className="block truncate text-xs text-[var(--cv-text-soft)]">{c.tagline}</span>
                      </span>
                      <span className="flex-none text-xs text-[var(--cv-text-soft)]">{c.uses.join(' · ')}</span>
                      <span className="w-32 flex-none text-right">
                        <StatusBadge st={x?.st ?? 'off'} />
                      </span>
                    </Link>
                  )
                })}
              </div>
            </section>
          )
        })}
      </div>
    </div>
  )
}
