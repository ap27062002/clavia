// Settings as one modal of tabs, in the enterprise chat app's own dress (LB-780,
// feat.settings-app): a side nav on the left and the open tab beside it. The look is copied
// from that app's Settings modal; the styles are in settings.css, every class prefixed sm-.
import type { ReactNode } from 'react'
import ClaviaDialog from '@/clavia/shared/ClaviaDialog'
import { SETTINGS_TABS, useSettingsModal, type SettingsTab } from '@/clavia/settings/settingsStore'
import { ConnectorsTab, GeneralTab, GetAppTab, MemoryTab, SkillsTab, UsageTab } from '@/clavia/settings/SettingsTabs'
import './settings.css'

const Icon = ({ d, box = 24 }: { d: string; box?: number }) => (
  <svg viewBox={`0 0 ${box} ${box}`} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
)

const TABS: Record<SettingsTab, { label: string; icon: ReactNode; body: (name: string) => ReactNode }> = {
  general: {
    label: 'General',
    icon: (
      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M10 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5" />
        <path d="M15.606 12.273a1.25 1.25 0 0 0 .25 1.379l.045.045a1.515 1.515 0 1 1-2.144 2.144l-.045-.045a1.25 1.25 0 0 0-1.379-.25 1.25 1.25 0 0 0-.757 1.143v.13a1.515 1.515 0 1 1-3.03 0v-.069a1.25 1.25 0 0 0-.819-1.144 1.25 1.25 0 0 0-1.379.25l-.045.046a1.516 1.516 0 1 1-2.144-2.144l.045-.046a1.25 1.25 0 0 0 .25-1.379 1.25 1.25 0 0 0-1.144-.757h-.128a1.515 1.515 0 1 1 0-3.03h.068a1.25 1.25 0 0 0 1.144-.819 1.25 1.25 0 0 0-.25-1.378l-.046-.046A1.515 1.515 0 1 1 6.242 4.16l.046.046a1.25 1.25 0 0 0 1.378.25h.061a1.25 1.25 0 0 0 .758-1.144v-.13a1.515 1.515 0 1 1 3.03 0v.07a1.25 1.25 0 0 0 .758 1.143 1.25 1.25 0 0 0 1.378-.25l.046-.045a1.514 1.514 0 0 1 2.588 1.072 1.51 1.51 0 0 1-.444 1.072l-.046.045a1.25 1.25 0 0 0-.25 1.379v.06a1.25 1.25 0 0 0 1.144.758h.129a1.515 1.515 0 1 1 0 3.03h-.068a1.25 1.25 0 0 0-1.144.758" />
      </svg>
    ),
    body: (name) => <GeneralTab name={name} />,
  },
  usage: {
    label: 'Usage',
    icon: <Icon d="M10.101 4A7 7 0 0 1 20 13.899M16 15a7 7 0 1 1-14 0 7 7 0 0 1 14 0" />,
    body: () => <UsageTab />,
  },
  memory: {
    label: 'Memory',
    icon: (
      <Icon d="M15.212 22.5v-3.49l.948.157a2.85 2.85 0 0 0 2.291-.626 2.8 2.8 0 0 0 .999-2.137v-2.295l.88-.218c.672-.167 1.58-.293 1.504-.979-.025-.223-.546-.97-.671-1.156L19.45 9.209v-.7c0-4.132-4.218-7.432-9.246-6.965a8.5 8.5 0 0 0-4.835 2.063 8.38 8.38 0 0 0-2.671 4.495 8.33 8.33 0 0 0 .523 5.192 8.42 8.42 0 0 0 3.515 3.883v5.32M11.425 5.7l-.845 2.197c-.119.308-.178.462-.27.592a1.3 1.3 0 0 1-.296.296c-.13.092-.284.152-.592.27L7.225 9.9l2.197.845c.308.119.462.178.591.27q.174.123.297.297c.092.129.151.283.27.59l.845 2.198.845-2.197c.119-.308.178-.462.27-.591q.123-.174.297-.297c.129-.092.283-.152.59-.27l2.198-.845-2.197-.845c-.308-.118-.462-.178-.592-.27a1.3 1.3 0 0 1-.296-.296c-.092-.13-.151-.284-.27-.592z" />
    ),
    body: () => <MemoryTab />,
  },
  connectors: {
    label: 'Connectors',
    icon: (
      <Icon d="M21.2 22c.28 0 .42 0 .527-.055a.5.5 0 0 0 .218-.218C22 21.62 22 21.48 22 21.2V10.8c0-.28 0-.42-.055-.527a.5.5 0 0 0-.218-.218C21.62 10 21.48 10 21.2 10h-2.4c-.28 0-.42 0-.527.055a.5.5 0 0 0-.218.218C18 10.38 18 10.52 18 10.8v2.4c0 .28 0 .42-.055.527a.5.5 0 0 1-.218.218C17.62 14 17.48 14 17.2 14h-2.4c-.28 0-.42 0-.527.055a.5.5 0 0 0-.218.218C14 14.38 14 14.52 14 14.8v2.4c0 .28 0 .42-.055.527a.5.5 0 0 1-.218.218C13.62 18 13.48 18 13.2 18h-2.4c-.28 0-.42 0-.527.055a.5.5 0 0 0-.218.218C10 18.38 10 18.52 10 18.8v2.4c0 .28 0 .42.055.527a.5.5 0 0 0 .218.218c.107.055.247.055.527.055zM10 6.8c0-.28 0-.42.055-.527a.5.5 0 0 1 .218-.218C10.38 6 10.52 6 10.8 6h2.4c.28 0 .42 0 .527.054a.5.5 0 0 1 .218.219C14 6.38 14 6.52 14 6.8v2.4c0 .28 0 .42-.055.527a.5.5 0 0 1-.218.218C13.62 10 13.48 10 13.2 10h-2.4c-.28 0-.42 0-.527-.055a.5.5 0 0 1-.218-.218C10 9.62 10 9.48 10 9.2zM3 12.8c0-.28 0-.42.054-.527a.5.5 0 0 1 .219-.218C3.38 12 3.52 12 3.8 12h2.4c.28 0 .42 0 .527.055a.5.5 0 0 1 .218.218C7 12.38 7 12.52 7 12.8v2.4c0 .28 0 .42-.054.527a.5.5 0 0 1-.219.218C6.62 16 6.48 16 6.2 16H3.8c-.28 0-.42 0-.527-.055a.5.5 0 0 1-.219-.218C3 15.62 3 15.48 3 15.2zM2 2.8c0-.28 0-.42.054-.527a.5.5 0 0 1 .219-.219C2.38 2 2.52 2 2.8 2h2.4c.28 0 .42 0 .527.054a.5.5 0 0 1 .218.219C6 2.38 6 2.52 6 2.8v2.4c0 .28 0 .42-.054.527a.5.5 0 0 1-.219.218C5.62 6 5.48 6 5.2 6H2.8c-.28 0-.42 0-.527-.054a.5.5 0 0 1-.219-.219C2 5.62 2 5.48 2 5.2z" />
    ),
    body: () => <ConnectorsTab />,
  },
  skills: {
    label: 'Skills',
    icon: (
      <Icon d="M6.725 4.937v13.727m0-13.727A2.786 2.786 0 0 0 3.938 2.15m2.787 2.787v1.99m0 11.737a3.184 3.184 0 0 0 3.184 3.184H22.85a3.184 3.184 0 0 1-3.184-3.184V5.334c0-.844-.336-1.654-.933-2.25-.597-.598-2.407-.934-3.252-.934H3.938m2.787 16.514V6.927M3.938 2.15a2.786 2.786 0 0 0-2.786 2.787V6.13a.796.796 0 0 0 .796.796h4.777m7.368.796h-3.388m4.98 4.776h-4.98m4.98 4.777h-4.98" />
    ),
    body: () => <SkillsTab />,
  },
  'get-app': {
    label: 'Get App & Extension',
    icon: (
      <Icon d="M15.631 7.631c-.396-.396-.594-.594-.668-.822a1 1 0 0 1 0-.618c.074-.228.272-.426.668-.822L18.47 2.53a6 6 0 0 0-8.3 6.895c.12.49.179.734.168.888a.85.85 0 0 1-.11.392c-.07.138-.207.274-.48.547L3.5 17.5a2.121 2.121 0 0 0 3 3l6.248-6.248c.273-.273.41-.41.547-.48a.85.85 0 0 1 .392-.11c.154-.011.399.049.888.168q.687.168 1.425.17a6 6 0 0 0 5.47-8.47L18.63 8.37c-.396.396-.594.594-.822.668a1 1 0 0 1-.618 0c-.228-.074-.426-.272-.822-.668z" />
    ),
    body: () => <GetAppTab />,
  },
}

export default function SettingsModal({ name }: { name: string }) {
  const { tab, open, close } = useSettingsModal()
  if (!tab) return null
  return (
    <ClaviaDialog label="Settings" className="sm-dlg" dimClassName="sm-dim" onClose={close}>
      {(fade) => (
        <>
          <aside className="sm-side">
            <p className="sm-side-t">Settings</p>
            <nav className="sm-nav" aria-label="Settings">
              {SETTINGS_TABS.map((key) => (
                <button
                  key={key}
                  type="button"
                  // the open tab takes the focus when the modal opens, so the keyboard starts inside it
                  // eslint-disable-next-line jsx-a11y/no-autofocus
                  autoFocus={key === tab}
                  className={`sm-nav-i${key === tab ? ' is-on' : ''}`}
                  aria-current={key === tab ? 'page' : undefined}
                  onClick={() => open(key)}
                >
                  {TABS[key].icon}
                  <span>{TABS[key].label}</span>
                </button>
              ))}
            </nav>
          </aside>
          <section className={`sm-main sm-main--${tab}`} aria-label={TABS[tab].label}>
            <header className="sm-head">
              <button className="sm-x" type="button" aria-label="Close" onClick={fade}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>
            </header>
            <div className="sm-body">{TABS[tab].body(name)}</div>
          </section>
        </>
      )}
    </ClaviaDialog>
  )
}
