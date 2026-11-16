// The four tabs of the settings modal (LB-780, feat.settings-app), drawn as the enterprise chat
// app draws them. General saves (LB-629): the profile on the person's own row, the company name
// for a legal admin. Connectors shows each connection's real state, and SharePoint's Connect opens
// the platform's connect page. The buttons with no backend in Legal Brain (Add Skill, Install) do
// nothing yet; the book's open questions (q.settings-app-*) decide what each one does.
import { useState, type ReactNode } from 'react'
import { useCompanyName } from '@/data/intakeRecords'
import { useSaveProfileField, useUserProfile } from '@/data/userProfile'
import { useSaveSettingsField } from '@/data/saveSettings'
import { isLegalAdmin } from '@/data/members'
import { useSignedInUser } from '@/data/signedInUser'
import { SIGNED_IN_UNKNOWN } from '@/data/signedInName'
import { CONNECTORS, CONNECTOR_TEXT, organizationState, sharePointState, type ConnectorKey, type ConnectorState } from '@/data/connectors'
import { useOrganizationConnections } from '@/data/organizationConnections'
import { useSharePoint } from '@/clavia/chat/useSharePoint'

const CDN = 'https://assets.unifyapps.com/images'

const Svg = ({ d, box = 24, width = 1.5 }: { d: string; box?: number; width?: number }) => (
  <svg viewBox={`0 0 ${box} ${box}`} fill="none" stroke="currentColor" strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
)

const HELP = 'M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3m.08 4h.01M22 12c0 5.523-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2s10 4.477 10 10'

/** A tab's title, with the small help mark the enterprise chat app puts beside some. */
function TabTitle({ title, help, children }: { title: string; help?: boolean; children?: ReactNode }) {
  return (
    <div className="sm-title">
      <h2>{title}</h2>
      {children}
      {help && (
        <span className="sm-help">
          <Svg d={HELP} />
        </span>
      )}
    </div>
  )
}

/** A label on the left and its control on the right. */
function Row({ label, htmlFor, children }: { label: string; htmlFor?: string; children: ReactNode }) {
  return (
    <div className="sm-row">
      <label className="sm-row-l" htmlFor={htmlFor}>
        {label}
      </label>
      {children}
    </div>
  )
}

function TextBox({
  id,
  value,
  placeholder,
  disabled,
  onChange,
  onBlur,
}: {
  id: string
  value: string
  placeholder: string
  disabled?: boolean
  onChange: (v: string) => void
  onBlur?: () => void
}) {
  return (
    <div className="sm-in">
      <input id={id} type="text" value={value} placeholder={placeholder} disabled={disabled} onChange={(e) => onChange(e.target.value)} onBlur={onBlur} />
    </div>
  )
}

const initial = (name: string) => name.trim().charAt(0).toUpperCase()

/**
 * One profile box: it shows the stored value until the person types, and saves when they leave
 * it with a change, as the enterprise chat does. A failed save keeps what they typed and says so.
 */
function useSavedBox<F extends string>(field: F, stored: string, save: (field: F, value: string) => Promise<unknown>) {
  const [draft, setDraft] = useState<string | null>(null)
  const [failed, setFailed] = useState<string | null>(null)
  const value = draft ?? stored
  const commit = () => {
    if (draft === null || draft === stored) return setDraft(null)
    setFailed(null)
    const sent = draft
    save(field, sent).then(
      // what was typed while the save ran stays, and is saved when the box is left again
      () => setDraft((now) => (now === sent ? null : now)),
      (e: unknown) => setFailed(e instanceof Error && e.message ? e.message : 'Your change was not saved. Try again.'),
    )
  }
  return { value, failed, onChange: setDraft, onBlur: commit }
}

export function GeneralTab({ name }: { name: string }) {
  const company = useCompanyName()
  const { profile, loading } = useUserProfile()
  const save = useSaveProfileField()
  const fullName = useSavedBox('fullName', profile.fullName, save)
  const callMe = useSavedBox('alias', profile.alias, save)
  const notes = useSavedBox('instructions', profile.instructions, save)
  const failed = fullName.failed || callMe.failed || notes.failed
  // the company name is the environment's own (LB-629): a legal admin changes it here, as the PM
  // answered on 2026-11-03; everyone else reads it
  const admin = isLegalAdmin(useSignedInUser())
  const companyBox = useSavedBox('company', company, useSaveSettingsField())
  const known = name === SIGNED_IN_UNKNOWN ? '' : name

  return (
    <div className="sm-general">
      <section className="sm-sec">
        <h2 className="sm-sec-t">Profile</h2>
        <div className="sm-sec-b">
          <div className="sm-row">
            <span className="sm-row-l">Avatar</span>
            <span className="sm-avatar" aria-hidden="true">
              {initial(fullName.value || known)}
            </span>
          </div>
          <div className="sm-rows">
            <Row label="Full Name" htmlFor="sm-full-name">
              <TextBox id="sm-full-name" placeholder="Enter  full name" disabled={loading} {...fullName} />
            </Row>
            <Row label="What should Clavia call you?" htmlFor="sm-call-me">
              <TextBox id="sm-call-me" placeholder="Enter preferred name" disabled={loading} {...callMe} />
            </Row>
            <hr className="sm-hr" />
          </div>
          <div className="sm-notes">
            <div className="sm-notes-h">
              <label className="sm-notes-l" htmlFor="sm-notes">
                Instructions for Clavia
                <span className="sm-q">
                  <Svg d={HELP} />
                </span>
              </label>
              <p className="sm-sub">Clavia will keep these instructions in mind across all chats</p>
            </div>
            <div className="sm-area">
              <textarea
                id="sm-notes"
                value={notes.value}
                disabled={loading}
                placeholder={'Keep the instructions brief. \neg: “maintain a professional tone” , “Always provide numerical data while stating facts”'}
                onChange={(e) => notes.onChange(e.target.value)}
                onBlur={notes.onBlur}
              />
            </div>
          </div>
          {failed && (
            <p className="sm-error" role="alert">
              {failed}
            </p>
          )}
        </div>
      </section>

      {/* the company name, saved by Legal Intake | Save Settings (LB-629) */}
      <section className="sm-sec sm-sec--rows">
        <h2 className="sm-sec-t is-strong">Workspace</h2>
        <div className="sm-rows">
          <Row label="Company name" htmlFor="sm-company">
            <TextBox id="sm-company" placeholder="Enter company name" disabled={!admin} {...companyBox} />
          </Row>
          {companyBox.failed && (
            <p className="sm-error" role="alert">
              {companyBox.failed}
            </p>
          )}
        </div>
      </section>
    </div>
  )
}

// Outlook and DocuSign are the organization's connections, SharePoint each person's own
// (feat.settings-app.scope.connectors); the rules are in data/connectors.ts
function ConnectorStatus({ state, onConnect }: { state: ConnectorState; onConnect?: () => void }) {
  if (state === 'connected')
    return (
      <span className="sm-conn-on" role="img" aria-label={CONNECTOR_TEXT.connected}>
        <Svg d="M20 6 9 17l-5-5" />
      </span>
    )
  if (state === 'connect')
    return (
      <button type="button" className="sm-btn sm-btn--sm" onClick={onConnect}>
        {CONNECTOR_TEXT.connect}
      </button>
    )
  if (state === 'ask-admin') return <span className="sm-conn-state">{CONNECTOR_TEXT.notConnected}</span>
  if (state === 'loading') return <span className="sm-conn-spin" role="status" aria-label={CONNECTOR_TEXT.checking} />
  return null
}

const CONNECTOR_LINE: Partial<Record<ConnectorState, string>> = {
  'ask-admin': CONNECTOR_TEXT.askAdmin,
  failed: CONNECTOR_TEXT.failed,
}

export function ConnectorsTab() {
  const organization = useOrganizationConnections(true)
  const sp = useSharePoint(true, { token: false })
  const stateOf = (key: ConnectorKey): ConnectorState =>
    key === 'sharepoint' ? sharePointState({ loading: sp.ownLoading, connection: sp.own }) : organizationState(key, organization)

  return (
    <div className="sm-connectors">
      <div className="sm-head-t">
        <TabTitle title="Connect with apps" />
        <p className="sm-sub">Allow Clavia to reference other apps and services for more context and take actions with tools</p>
      </div>
      <ul className="sm-conn-list">
        {CONNECTORS.map((c) => {
          const state = stateOf(c.key)
          const line = CONNECTOR_LINE[state]
          return (
            <li key={c.key} className="sm-conn" data-state={state}>
              <img src={`${CDN}/app-icons/${c.icon}.svg`} alt="" width={20} height={20} />
              <div className="sm-conn-t">
                <p className="sm-conn-n">{c.name}</p>
                {line && (
                  <p className={state === 'failed' ? 'sm-error' : 'sm-sub'} role={state === 'failed' ? 'alert' : undefined}>
                    {line}
                  </p>
                )}
              </div>
              <ConnectorStatus state={state} onConnect={c.key === 'sharepoint' ? sp.connect : undefined} />
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export function SkillsTab() {
  return (
    <div className="sm-skills">
      <div className="sm-skills-h">
        <div className="sm-head-t">
          <TabTitle title="Skills" help>
            <span className="sm-count">0</span>
          </TabTitle>
          <p className="sm-sub">Reusable instructions that teach us how you work — added by you or shared by your workspace.</p>
        </div>
        <div className="sm-skills-acts">
          <button type="button" className="sm-x" aria-label="Search skills">
            <Svg box={20} d="m17.5 17.5-3.625-3.625m1.958-4.708a6.667 6.667 0 1 1-13.333 0 6.667 6.667 0 0 1 13.333 0" />
          </button>
          <button type="button" className="sm-primary">
            <Svg d="M12 5v14m-7-7h14" />
            Add Skill
          </button>
        </div>
      </div>
      <div className="sm-table">
        <table>
          <thead>
            <tr>
              <th>Skill</th>
              <th>Last Updated</th>
              <th>Author</th>
              <th aria-label="Actions" />
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan={4} className="sm-table-empty">
                No skills yet
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  )
}

// only the Office add-in: the Chrome extension and the desktop app were dropped (LB-629)
const APPS: { name: string; says: string; action: string; art: string }[] = [
  {
    name: 'Add-In',
    says: 'Analyze data, build presentations, and draft documents — right where you work',
    action: 'Install',
    art: 'addin-download-card',
  },
]

export function GetAppTab() {
  return (
    <div className="sm-getapp">
      <div className="sm-head-t">
        <TabTitle title="Get App & Extension" help />
        <p className="sm-sub sm-sub--dark">Use Clavia outside this tab — alongside whatever you're reading, or in a window of its own.</p>
      </div>
      <div className="sm-apps">
        {APPS.map((a) => (
          <article key={a.name} className="sm-app">
            <div className="sm-app-in" style={{ backgroundImage: `url(${CDN}/platform/enterprise-search/${a.art}.svg)` }}>
              <div className="sm-app-t">
                <h3>{a.name}</h3>
                <p>{a.says}</p>
              </div>
              <button type="button" className="sm-primary sm-primary--sm">
                {a.action}
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
