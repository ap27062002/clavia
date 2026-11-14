// The six tabs of the settings modal (LB-780, feat.settings-app), drawn as the enterprise chat
// app draws them. Phase 1 is the screens only: nothing here is saved yet, and the buttons with
// no backend in Legal Brain (Start Import, Connect, Add Skill, Install, Download) do nothing.
// The book's open questions (q.settings-app-*) decide what each one does.
import { useState, type ReactNode } from 'react'
import { useCompanyName } from '@/data/intakeRecords'
import { SIGNED_IN_UNKNOWN } from '@/data/signedInName'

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

function TextBox({ id, value, placeholder, onChange }: { id: string; value: string; placeholder: string; onChange: (v: string) => void }) {
  return (
    <div className="sm-in">
      <input id={id} type="text" value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
    </div>
  )
}

const initial = (name: string) => name.trim().charAt(0).toUpperCase()

export function GeneralTab({ name }: { name: string }) {
  const company = useCompanyName()
  // the boxes start from the session's name, and from the company name, once each has loaded
  const known = name === SIGNED_IN_UNKNOWN ? '' : name
  const [fullName, setFullName] = useState<string | null>(null)
  const [callMe, setCallMe] = useState<string | null>(null)
  const [notes, setNotes] = useState('')
  const [workspace, setWorkspace] = useState('')
  // the company name is the environment's own (LB-629)
  const [companyDraft, setCompanyDraft] = useState<string | null>(null)

  return (
    <div className="sm-general">
      <section className="sm-sec">
        <h2 className="sm-sec-t">Profile</h2>
        <div className="sm-sec-b">
          <div className="sm-row">
            <span className="sm-row-l">Avatar</span>
            <span className="sm-avatar" aria-hidden="true">
              {initial(known)}
            </span>
          </div>
          <div className="sm-rows">
            <Row label="Full Name" htmlFor="sm-full-name">
              <TextBox id="sm-full-name" value={fullName ?? known} placeholder="Enter  full name" onChange={setFullName} />
            </Row>
            <Row label="What should Clavia call you?" htmlFor="sm-call-me">
              <TextBox id="sm-call-me" value={callMe ?? known} placeholder="Enter preferred name" onChange={setCallMe} />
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
                value={notes}
                placeholder={'Keep the instructions brief. \neg: “maintain a professional tone” , “Always provide numerical data while stating facts”'}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="sm-sec sm-sec--rows">
        <h2 className="sm-sec-t is-strong">Preferences</h2>
        <Row label="App language" htmlFor="sm-language">
          <div className="sm-in sm-select">
            <select id="sm-language" defaultValue="en">
              <option value="en">English</option>
            </select>
            <Svg d="m6 8.5 6 7 6-7" />
          </div>
        </Row>
      </section>

      {/* the PM's phase-1 page puts the workspace and company names here (feat.settings-app.scope.general) */}
      <section className="sm-sec sm-sec--rows">
        <h2 className="sm-sec-t is-strong">Workspace</h2>
        <div className="sm-rows">
          <Row label="Workspace name" htmlFor="sm-workspace">
            <TextBox id="sm-workspace" value={workspace} placeholder="Enter workspace name" onChange={setWorkspace} />
          </Row>
          <Row label="Company name" htmlFor="sm-company">
            <TextBox id="sm-company" value={companyDraft ?? company} placeholder="Enter company name" onChange={setCompanyDraft} />
          </Row>
        </div>
      </section>
    </div>
  )
}

export function UsageTab() {
  return (
    <div className="sm-usage">
      <TabTitle title="Your usage" />
      <p className="sm-empty">No usage yet</p>
    </div>
  )
}

export function MemoryTab() {
  const [remember, setRemember] = useState(true)
  return (
    <div className="sm-memory">
      <TabTitle title="Memory" help />
      <div className="sm-opt">
        <div className="sm-opt-t">
          <p className="sm-opt-n" id="sm-remember-l">
            Generate memory from chats
          </p>
          <p className="sm-sub">Allow Clavia to remember relevant context from your chats. This setting controls memory for both chats and projects</p>
        </div>
        <button
          type="button"
          role="switch"
          className="sm-switch"
          aria-checked={remember}
          aria-labelledby="sm-remember-l"
          onClick={() => setRemember((on) => !on)}
        >
          <span />
        </button>
      </div>
      <hr className="sm-hr" />
      <div className="sm-opt">
        <div className="sm-opt-t">
          <p className="sm-opt-n">Import memory from other AI providers</p>
          <p className="sm-sub">
            Bring relevant context and data from another AI provider to Clavia. We'll provide a prompt you can use to fetch the memory from your other
            account
          </p>
        </div>
        <button type="button" className="sm-btn">
          Start Import
        </button>
      </div>
      <div className="sm-memory-list">
        <p className="sm-empty">No memories yet</p>
      </div>
      <div className="sm-ask">
        <div className="sm-ask-box">
          <input type="text" aria-label="Tell Clavia what to change or remove" placeholder="Tell Clavia what to change or remove" />
          <button type="button" className="sm-ask-go" aria-label="Send message" disabled>
            <Svg d="M12 19V5m0 0-7 7m7-7 7 7" />
          </button>
        </div>
      </div>
    </div>
  )
}

// the four the PM named (feat.settings-app.scope.connectors); the other eight are q.settings-app-the-other-eight-connectors
const CONNECTORS: { name: string; icon: string; says?: string; on?: boolean }[] = [
  { name: 'Microsoft SharePoint Graph', icon: 'microsoft-sharepoint', says: 'Access SharePoint data via Microsoft Graph.', on: true },
  { name: 'Outlook', icon: 'microsoft-outlook' },
  { name: 'SharePoint', icon: 'microsoft-sharepoint' },
  { name: 'DocuSign', icon: 'docusign' },
]

export function ConnectorsTab() {
  return (
    <div className="sm-connectors">
      <div className="sm-head-t">
        <TabTitle title="Connect with apps" />
        <p className="sm-sub">Allow Clavia to reference other apps and services for more context and take actions with tools</p>
      </div>
      <ul className="sm-conn-list">
        {CONNECTORS.map((c) => (
          <li key={c.name} className="sm-conn">
            <img src={`${CDN}/app-icons/${c.icon}.svg`} alt="" width={20} height={20} />
            <div className="sm-conn-t">
              <p className="sm-conn-n">{c.name}</p>
              {c.says && <p className="sm-sub">{c.says}</p>}
            </div>
            {c.on ? (
              <span className="sm-conn-on" role="img" aria-label="Connected">
                <Svg d="M20 6 9 17l-5-5" />
              </span>
            ) : (
              <button type="button" className="sm-btn sm-btn--sm">
                Connect
              </button>
            )}
          </li>
        ))}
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

const APPS: { name: string; says: string; action: string; art: string }[] = [
  {
    name: 'Chrome Extension',
    says: "Opens beside any page you're on, so you can ask about what's in front of you without copying it somewhere else.",
    action: 'Install',
    art: 'chrome-extension-download-card',
  },
  {
    name: 'Desktop App',
    says: 'A window of its own, outside the browser — so routines and chats stay open without competing with your tabs.',
    action: 'Download for MacOS',
    art: 'desktop-app-download-card',
  },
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
