// Settings › Intake › Channels: where the business asks legal, and what Clavia does with
// every ask — read from the intake settings (legal_intake_settings, LB-72) and the
// connectors, not from a seed.
//
// READ-ONLY for now. Legal Intake | Settings saves into the row's `design.<part>`, while
// intake reads `ack`, `ackText` and `updates` from the row itself — so a save through it
// would look saved and change nothing. Until there is a save that writes what intake
// reads, this page shows the live values and offers no Save.
//
// The markup is the reference's stChannelsPage (settings-intake.js), LB-161: brand-marked
// rows with a coloured state, then the numbered journey of an ask with its switches.
import { Link } from 'react-router-dom'
import {
  ACK_PLACEHOLDERS,
  CONNECTOR_STATE_LABEL,
  labelOf,
  readChannels,
  useConnectors,
  useIntakeSettings,
  useRequestCount,
  useRoutingRules,
  type ConnectorRow,
} from '@/data'
import { channelByKey } from '@/clavia/intake/common'
import PageHeader from '@/clavia/settings/PageHeader'
import EmptyState from '@/clavia/shared/EmptyState'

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

// the reference's `ask` glyph (modules.js mxGlyphs), for a channel we have no logo for
const ASK_GLYPH = '<path d="M20.5 12a7.5 7.5 0 0 1-10.9 6.7L4.5 20l1.3-5.1A7.5 7.5 0 1 1 20.5 12z"/>'

/* stMark: the vendor's own mark where the app has it, else a quiet tile */
function Mark({ c }: { c: ConnectorRow }) {
  const ch = channelByKey(c.connector_key)
  if (ch) {
    return (
      <span className="sx-mk">
        <img src={ch.logo} alt="" />
      </span>
    )
  }
  return (
    <span className="sx-mk is-plain" title={`${c.name ?? c.connector_key} logo to come`} aria-hidden="true">
      <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" dangerouslySetInnerHTML={{ __html: ASK_GLYPH }} />
    </span>
  )
}

/* stState: where it stands, with the dot; anything not connected, waiting or broken is "Set up" */
function State({ c }: { c: ConnectorRow }) {
  const st = c.connection_state
  const said = labelOf(CONNECTOR_STATE_LABEL, st) || 'Set up'
  if (st === 'on' || st === 'wait' || st === 'fix') {
    return (
      <span className={`sx-state is-${st}`}>
        <span className="sx-dot" />
        {st === 'on' ? c.health_label || said : said}
      </span>
    )
  }
  return <span className="sx-row-go">{said}</span>
}

/* the open requests that came in through this channel, as the Intake filter counts them */
function OpenCount({ c }: { c: ConnectorRow }) {
  const n = useRequestCount({ view: 'open', sources: [c.connector_key] })
  return <span className="sx-row-u">{n ? `${n} open request${n === 1 ? '' : 's'}` : ''}</span>
}

/* stToggle, shown and not changeable: these switches are the values intake runs on */
function Toggle({ on, label }: { on: boolean; label: string }) {
  return (
    <label className="sx-tg">
      <button className="arep-sw" type="button" role="switch" aria-checked={on} aria-label={label} disabled>
        <span className="arep-knob" aria-hidden="true" />
      </button>
      <span className="sx-tg-m">
        <span className="sx-tg-t">{label}</span>
      </span>
    </label>
  )
}

export default function ChannelsPage() {
  const { data: settingsRows, loading, error } = useIntakeSettings()
  const { data: connectors, loading: connectorsLoading, error: connectorsError } = useConnectors('asks')
  const { data: rules } = useRoutingRules()

  const workspace = settingsRows?.[0]
  // the row's own `ack`, `ackText` and `updates`, as intake reads them
  const shown = readChannels(workspace)

  const activeRules = (rules ?? []).filter((r) => r.on).length

  return (
    <div className="sx-page">
      <PageHeader title="Channels" line="Where the business asks legal, and what Clavia does with every ask, whichever channel it came in on." />
      <section className="sx-sec is-first">
        <h3 className="sx-sec-t">Where people ask</h3>
        {connectorsError ? (
          <EmptyState tone="error" title="The channels could not be loaded" line="Try again in a moment." />
        ) : connectorsLoading ? (
          <p className="sx-flow-s">Loading the channels…</p>
        ) : (connectors ?? []).length === 0 ? (
          <EmptyState icon="chat" title="No channel yet" line="Connect one and the business can ask legal from the tools they already use." />
        ) : (
          <div className="sx-list">
            {(connectors ?? []).map((c) => (
              <Link key={c.id} to={`/settings/connectors/${c.connector_key}`} className="sx-row">
                <Mark c={c} />
                <span className="sx-row-m">
                  <span className="sx-row-n">{c.name ?? c.connector_key}</span>
                  <span className="sx-row-s">
                    {c.connected && c.can_see?.length ? c.can_see.join(' · ') : (c.what_for ?? '')}
                  </span>
                </span>
                <OpenCount c={c} />
                <span className="sx-row-r">
                  <State c={c} />
                </span>
              </Link>
            ))}
          </div>
        )}
      </section>

      <section className="sx-sec">
        <h3 className="sx-sec-t">What happens when someone asks</h3>
        {error ? (
          <EmptyState tone="error" title="These settings could not be loaded" line="Try again in a moment." />
        ) : loading ? (
          <p className="sx-flow-s">Loading these settings…</p>
        ) : !workspace ? (
          <EmptyState title="No intake settings yet" line="This workspace has no intake settings yet, so there is nothing to show here." />
        ) : (
          <>
            <ol className="sx-flowsteps">
              {STEPS.map((s, i) => (
                <li key={s.title} className="sx-flowstep">
                  <span className="sx-flowstep-n">{i + 1}</span>
                  <div className="sx-flowstep-m">
                    <h4>{s.title}</h4>
                    <p className="sx-flowstep-s">{s.line}</p>
                    {i === 0 && (
                      <>
                        <Toggle on={shown.acknowledge} label="Reply with a link to follow the request" />
                        <textarea
                          className="mx-rqf-in sx-ta"
                          rows={2}
                          aria-label="What the acknowledgement says"
                          value={shown.acknowledgeText}
                          readOnly
                        />
                        {/* the sender fills these in — say so, or they read as typos */}
                        <p className="sx-flowstep-s is-hint">
                          {ACK_PLACEHOLDERS.map(([token, means], i) => (
                            <span key={token}>
                              {i > 0 && ' · '}
                              <code>{token}</code> {means}
                            </span>
                          ))}
                        </p>
                      </>
                    )}
                    {i === 2 && (
                      <Link to="/settings/details" className="sx-link">
                        What each type needs →
                      </Link>
                    )}
                    {i === 3 && (
                      <Link to="/settings/rules" className="sx-link">
                        {activeRules} routing rule{activeRules === 1 ? '' : 's'} on →
                      </Link>
                    )}
                    {i === 4 &&
                      UPDATE_LINES.map(([key, label]) => <Toggle key={key} on={shown[key]} label={label} />)}
                  </div>
                </li>
              ))}
            </ol>
            <p className="sx-flow-s">These are the settings intake runs on today. Changing them here is not available yet.</p>
          </>
        )}
      </section>
    </div>
  )
}
