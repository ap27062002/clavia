import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ST_CONNECTORS, SEED_RULES } from '@/clavia/data/settings'
import { useConnectorStore } from '@/clavia/settings/connectorStore'
import PageHeader from '@/clavia/settings/PageHeader'
import { Switch } from '@/components/ui/switch'
import { Textarea } from '@/components/ui/textarea'

const STEPS: { title: string; line: string }[] = [
  { title: 'Clavia acknowledges it', line: 'In the same thread or email, within a minute.' },
  { title: 'It becomes a request', line: 'Clavia reads the message and its attachments and fills in the type, counterparty, deal and due date.' },
  { title: 'Clavia asks for what’s missing', line: 'In the same thread, one short question at a time, before anyone in legal picks it up.' },
  { title: 'It’s routed', line: 'The first routing rule that fits decides who has it, how far Clavia goes on its own, and when it’s due.' },
  { title: 'The requester hears back where they asked', line: 'Updates go to the thread or email the ask came from. Internal notes never do.' },
]

export default function ChannelsPage() {
  const byId = useConnectorStore((s) => s.byId)
  const asks = ST_CONNECTORS.filter((c) => c.group === 'asks')
  const [ack, setAck] = useState(true)
  const [ackText, setAckText] = useState('Thanks {first}. This is {id}, with legal now. You can follow it here: {link}')
  const [updates, setUpdates] = useState({ picked: true, waiting: true, done: true })
  const activeRules = SEED_RULES.filter((r) => r.on).length

  return (
    <div>
      <PageHeader title="Channels" line="Where the business asks legal, and what Clavia does with every ask, whichever channel it came in on." />
      <div className="px-8 py-6">
        <section className="mb-8">
          <h3 className="mb-3 text-sm font-semibold text-[var(--cv-text)]">Where people ask</h3>
          <div className="divide-y divide-[var(--cv-line)] rounded-lg border border-[var(--cv-line)]">
            {asks.map((c) => {
              const x = byId[c.id]
              return (
                <Link key={c.id} to={`/settings/connectors/${c.id}`} className="flex items-center gap-3 px-4 py-3 hover:bg-[var(--cv-panel)]">
                  <span className="min-w-0 flex-1">
                    <span className="block text-[13.5px] font-medium text-[var(--cv-text)]">{c.name}</span>
                    <span className="block truncate text-xs text-[var(--cv-text-soft)]">
                      {x?.st === 'on' && x.see?.length ? x.see.join(' · ') : c.tagline}
                    </span>
                  </span>
                  <span className="text-xs text-[var(--cv-text-soft)]">{x?.st === 'on' ? 'Connected' : x?.st === 'wait' ? 'Waiting on IT' : 'Set up'}</span>
                </Link>
              )
            })}
          </div>
        </section>

        <section className="mb-8">
          <h3 className="mb-3 text-sm font-semibold text-[var(--cv-text)]">What happens when someone asks</h3>
          <ol className="flex flex-col gap-5">
            {STEPS.map((s, i) => (
              <li key={s.title} className="flex gap-4">
                <span className="flex h-6 w-6 flex-none items-center justify-center rounded-full bg-[var(--cv-panel)] text-xs font-medium text-[var(--cv-text-soft)]">
                  {i + 1}
                </span>
                <div className="flex-1">
                  <h4 className="text-sm font-medium text-[var(--cv-text)]">{s.title}</h4>
                  <p className="mt-0.5 text-xs text-[var(--cv-text-soft)]">{s.line}</p>
                  {i === 0 && (
                    <div className="mt-2 flex flex-col gap-2">
                      <label className="flex items-center gap-2 text-sm">
                        <Switch checked={ack} onCheckedChange={setAck} />
                        Reply with a link to follow the request
                      </label>
                      <Textarea rows={2} value={ackText} onChange={(e) => setAckText(e.target.value)} className="max-w-md" />
                    </div>
                  )}
                  {i === 3 && (
                    <Link to="/settings/rules" className="mt-1 inline-block text-xs text-[var(--cv-gold)] underline">
                      {activeRules} routing rule{activeRules === 1 ? '' : 's'} on →
                    </Link>
                  )}
                  {i === 4 && (
                    <div className="mt-2 flex flex-col gap-2">
                      {[
                        ['picked', 'When someone in legal picks it up'] as const,
                        ['waiting', 'When legal is waiting on them'] as const,
                        ['done', 'When it’s done, with the outcome'] as const,
                      ].map(([k, label]) => (
                        <label key={k} className="flex items-center gap-2 text-sm">
                          <Switch
                            checked={updates[k]}
                            onCheckedChange={(v) => setUpdates((u) => ({ ...u, [k]: v }))}
                          />
                          {label}
                        </label>
                      ))}
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </div>
  )
}
