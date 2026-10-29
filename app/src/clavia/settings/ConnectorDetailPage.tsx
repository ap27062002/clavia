import type { ReactNode } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { ST_CONNECTORS, ST_HOW } from '@/clavia/data/settings'
import { useConnectorStore } from '@/clavia/settings/connectorStore'
import { Button } from '@/components/ui/button'
import { useState } from 'react'
import PopMenu, { MI, type MenuEntry } from '@/clavia/chat/PopMenu'
import { ArrowLeft, PlugZap } from 'lucide-react'

export default function ConnectorDetailPage() {
  const { connectorId } = useParams()
  const connector = ST_CONNECTORS.find((c) => c.id === connectorId)
  const status = useConnectorStore((s) => s.byId[connectorId ?? ''])
  const setStatus = useConnectorStore((s) => s.setStatus)
  const disconnect = useConnectorStore((s) => s.disconnect)

  if (!connector) return <Navigate to="/settings/connectors" replace />

  const isOn = status?.st === 'on'
  const isWait = status?.st === 'wait'
  const isFix = status?.st === 'fix'

  const connect = () => {
    if (connector.how === 'admin') {
      setStatus(connector.id, { st: 'wait', by: 'You', at: new Date().toISOString(), asked: 'IT', note: `Waiting on IT: ${connector.who.toLowerCase()}` })
    } else {
      setStatus(connector.id, { st: 'on', by: 'You', at: new Date().toISOString(), who: 'Everyone', health: 'Ready', see: [] })
    }
  }

  const dayStr = status?.at ? new Date(status.at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : ''

  return (
    <div className="px-8 py-6">
      <Link to="/settings/connectors" className="mb-4 inline-flex items-center gap-1 text-sm text-[var(--cv-text-soft)] hover:text-[var(--cv-text)]">
        <ArrowLeft size={14} /> Connectors
      </Link>

      <header className="mb-6 flex items-start gap-4">
        <span className="flex h-11 w-11 flex-none items-center justify-center rounded-lg bg-[var(--cv-panel)] text-[var(--cv-text-soft)]">
          <PlugZap size={20} />
        </span>
        <div className="flex-1">
          <h1 className="cv-serif text-xl text-[var(--cv-text)]">{connector.name}</h1>
          <p className="mt-0.5 text-sm text-[var(--cv-text-soft)]">{connector.tagline}</p>
          {isOn && (
            <p className="mt-2 text-xs text-[var(--cv-text-soft)]">
              <span className="font-medium text-[var(--success-subtle-foreground)]">{status.health ?? 'Connected'}</span>
              {' · '}Connected by {status.by} on {dayStr}
            </p>
          )}
          {isWait && <p className="mt-2 text-xs text-[var(--warning-subtle-foreground)]">Waiting on IT · sent to {status.asked} on {dayStr}</p>}
          {isFix && <p className="mt-2 text-xs text-[var(--destructive-subtle-foreground)]">{status.note}</p>}
          {!isOn && !isWait && !isFix && (
            <p className="mt-2 text-xs text-[var(--cv-text-soft)]">
              <b>{ST_HOW[connector.how].label}</b> {'·'} {connector.who} {'·'} {connector.time}
            </p>
          )}
        </div>
        <div className="flex-none">
          {isOn && <MoreMenu items={[{ label: `Disconnect ${connector.name}`, icon: 'trash', danger: true, run: () => disconnect(connector.id) }]} />}
          {isFix && <Button onClick={connect}>Reconnect {connector.name}</Button>}
          {isWait && <Button onClick={connect}>IT has done it · Sign in</Button>}
          {!isOn && !isWait && !isFix && <Button onClick={connect}>Connect {connector.name}</Button>}
        </div>
      </header>

      <Section title={`Why connect ${connector.name}`}>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {connector.why.map(([b, t]) => (
            <div key={b}>
              <b className="block text-sm text-[var(--cv-text)]">{b}</b>
              <p className="mt-1 text-sm text-[var(--cv-text-soft)]">{t}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Where it shows up in Clavia">
        <div className="flex flex-col gap-2">
          {connector.shows.map((s) => (
            <div key={s.where} className="rounded-md border border-[var(--cv-line)] p-3">
              <div className="text-xs font-medium tracking-wide text-[var(--cv-gold)] uppercase">{s.where}</div>
              <div className="mt-1 text-sm text-[var(--cv-text)]">{s.what}</div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="What Clavia can see and do">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          <List label="Can see" items={isOn && status?.see?.length ? status.see : connector.sees} />
          <List label="Can do" items={connector.does} />
          <List label="Never" items={connector.never} muted />
        </div>
      </Section>

      <Section title="How it’s connected">
        <ol className="flex flex-col gap-2">
          {connector.steps.map(([who, what], i) => (
            <li key={i} className="flex gap-3 text-sm">
              <span className="w-16 flex-none text-xs font-medium text-[var(--cv-text-soft)]">{who}</span>
              <span className="text-[var(--cv-text)]">{what}</span>
            </li>
          ))}
        </ol>
      </Section>
    </div>
  )
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mb-7">
      <h3 className="mb-3 text-sm font-semibold text-[var(--cv-text)]">{title}</h3>
      {children}
    </section>
  )
}

function List({ label, items, muted }: { label: string; items: string[]; muted?: boolean }) {
  return (
    <div>
      <div className="mb-1 text-xs font-medium text-[var(--cv-text-soft)]">{label}</div>
      <ul className={`flex flex-col gap-1 text-sm ${muted ? 'text-[var(--cv-text-soft)]' : 'text-[var(--cv-text)]'}`}>
        {items.map((it) => (
          <li key={it}>{it}</li>
        ))}
      </ul>
    </div>
  )
}

/* a connected connector's actions, under the prototype's dots (settings.js: br-dots sx-more → menu()) */
function MoreMenu({ items }: { items: MenuEntry[] }) {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null)
  return (
    <>
      <button
        className="br-dots sx-more"
        type="button"
        aria-label="More"
        title="More Actions"
        aria-haspopup="menu"
        aria-expanded={!!anchor}
        onClick={(e) => {
          const el = e.currentTarget
          setAnchor((a) => (a ? null : el))
        }}
      >
        <MI g="dots" />
      </button>
      {anchor && <PopMenu anchor={anchor} items={items} onClose={() => setAnchor(null)} />}
    </>
  )
}
