// Settings › Intake › Channels: where the business asks legal, and what Clavia does with
// every ask — read from the intake settings (legal_intake_settings, LB-72) and the
// connectors, not from a seed.
//
// READ-ONLY for now. Legal Intake | Settings saves into the row's `design.<part>`, while
// intake reads `ack`, `ackText` and `updates` from the row itself — so a save through it
// would look saved and change nothing. Until there is a save that writes what intake
// reads, this page shows the live values and offers no Save.
import { Link } from 'react-router-dom'
import {
  ACK_PLACEHOLDERS,
  CONNECTOR_STATE_LABEL,
  labelOf,
  readChannels,
  useConnectors,
  useIntakeSettings,
  useRoutingRules,
} from '@/data'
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

const UPDATE_LINES = [
  ['updatePicked', 'When someone in legal picks it up'],
  ['updateWaiting', 'When legal is waiting on them'],
  ['updateDone', 'When it’s done, with the outcome'],
] as const

export default function ChannelsPage() {
  const { data: settingsRows, loading, error } = useIntakeSettings()
  const { data: connectors, loading: connectorsLoading, error: connectorsError } = useConnectors('asks')
  const { data: rules } = useRoutingRules()

  const workspace = settingsRows?.[0]
  // the row's own `ack`, `ackText` and `updates`, as intake reads them
  const shown = readChannels(workspace)

  const activeRules = (rules ?? []).filter((r) => r.on).length

  return (
    <div>
      <PageHeader title="Channels" line="Where the business asks legal, and what Clavia does with every ask, whichever channel it came in on." />
      <div className="px-8 py-6">
        <section className="mb-8">
          <h3 className="mb-3 text-sm font-semibold text-[var(--cv-text)]">Where people ask</h3>
          {connectorsError ? (
            <p className="text-sm text-[var(--cv-text-soft)]">The connectors could not be loaded. Try again in a moment.</p>
          ) : connectorsLoading ? (
            <p className="text-sm text-[var(--cv-text-soft)]">Loading the channels…</p>
          ) : (connectors ?? []).length === 0 ? (
            <p className="text-sm text-[var(--cv-text-soft)]">No channel is set up yet. Connect one and the business can ask legal from the tools they already use.</p>
          ) : (
            <div className="divide-y divide-[var(--cv-line)] rounded-lg border border-[var(--cv-line)]">
              {(connectors ?? []).map((c) => (
                <Link key={c.id} to={`/settings/connectors/${c.connector_key}`} className="flex items-center gap-3 px-4 py-3 hover:bg-[var(--cv-panel)]">
                  <span className="min-w-0 flex-1">
                    <span className="block text-[13.5px] font-medium text-[var(--cv-text)]">{c.name ?? c.connector_key}</span>
                    <span className="block truncate text-xs text-[var(--cv-text-soft)]">
                      {c.connected && c.can_see?.length ? c.can_see.join(' · ') : (c.what_for ?? '')}
                    </span>
                  </span>
                  <span className="text-xs text-[var(--cv-text-soft)]">
                    {labelOf(CONNECTOR_STATE_LABEL, c.connection_state) || 'Set up'}
                  </span>
                </Link>
              ))}
            </div>
          )}
        </section>

        <section className="mb-8">
          <h3 className="mb-3 text-sm font-semibold text-[var(--cv-text)]">What happens when someone asks</h3>
          {error ? (
            <p className="text-sm text-[var(--cv-text-soft)]">These settings could not be loaded. Try again in a moment.</p>
          ) : loading ? (
            <p className="text-sm text-[var(--cv-text-soft)]">Loading these settings…</p>
          ) : !workspace ? (
            <p className="text-sm text-[var(--cv-text-soft)]">This workspace has no intake settings yet, so there is nothing to show here.</p>
          ) : (
            <>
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
                            <Switch checked={shown.acknowledge} disabled />
                            Reply with a link to follow the request
                          </label>
                          <Textarea
                            rows={2}
                            aria-label="What the acknowledgement says"
                            value={shown.acknowledgeText}
                            readOnly
                            className="max-w-md"
                          />
                          {/* the sender fills these in — say so, or they read as typos */}
                          <p className="max-w-md text-xs text-[var(--cv-text-soft)]">
                            {ACK_PLACEHOLDERS.map(([token, means], i) => (
                              <span key={token}>
                                {i > 0 && ' · '}
                                <code>{token}</code> {means}
                              </span>
                            ))}
                          </p>
                        </div>
                      )}
                      {i === 3 && (
                        <Link to="/settings/rules" className="mt-1 inline-block text-xs text-[var(--cv-gold)] underline">
                          {activeRules} routing rule{activeRules === 1 ? '' : 's'} on →
                        </Link>
                      )}
                      {i === 4 && (
                        <div className="mt-2 flex flex-col gap-2">
                          {UPDATE_LINES.map(([key, label]) => (
                            <label key={key} className="flex items-center gap-2 text-sm">
                              <Switch checked={shown[key]} disabled />
                              {label}
                            </label>
                          ))}
                        </div>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
              <p className="mt-6 max-w-md text-xs text-[var(--cv-text-soft)]">
                These are the settings intake runs on today. Changing them here is not available yet.
              </p>
            </>
          )}
        </section>
      </div>
    </div>
  )
}
