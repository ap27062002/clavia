// The systems a step can reach, ported from the reference's trace.js SOURCES.
// One shape covers every connector: a step names its source, says what it
// looked for, and carries rows of what came back. A connector shows its own
// logo; web and the reasoning steps have no product behind them and keep a
// line glyph. Adding a connector is one entry here.
import type { SourceKey } from '@/clavia/chat/types'
import box from '@/assets/clavia/brand/box.svg'
import drive from '@/assets/clavia/brand/drive.svg'
import gmail from '@/assets/clavia/brand/gmail.svg'
import imanage from '@/assets/clavia/brand/imanage.svg'
import outlook from '@/assets/clavia/brand/outlook.svg'
import salesforce from '@/assets/clavia/brand/salesforce.svg'
import sharepoint from '@/assets/clavia/brand/sharepoint.svg'
import slack from '@/assets/clavia/brand/slack.svg'
import teams from '@/assets/clavia/brand/teams.svg'
import word from '@/assets/clavia/brand/word.svg'

interface Source {
  label: string
  verb: string
  /** A line glyph on a 24 grid (inner SVG markup). */
  icon?: string
  /** A product logo, for connectors. */
  brand?: string
}

const DOC_IC = '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M16 13H8"/><path d="M16 17H8"/><path d="M10 9H8"/>'
const PEN_IC = '<path d="M4 20h4L18.5 9.5a2.1 2.1 0 0 0-3-3L5 17z"/><path d="M13.5 5.5l3 3"/>'

export const SOURCES: Record<SourceKey, Source> = {
  // one search, many systems: each row carries the logo of where it lives
  internal: { label: 'internal knowledge', verb: 'Searched', icon: '<circle cx="11" cy="11" r="7"/><path d="m21 21-5.2-5.2"/>' },
  web: {
    label: 'the web',
    verb: 'Searched',
    icon: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
  },
  read: {
    label: 'a page',
    verb: 'Read',
    icon: '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
  },
  think: { label: 'the results', verb: 'Reasoned over', icon: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>' },
  skill: { label: 'a skill', verb: 'Applied', icon: '<rect x="3.5" y="3.5" width="17" height="17" rx="3"/><path d="M8 9.5h8M8 13h5"/>' },
  // legal's own: a playbook is checked against, not searched
  playbook: {
    label: 'the playbook',
    verb: 'Checked',
    icon: '<path d="M12 6.3C10.2 4.5 7.5 3.9 3 4.2V18.9C7.5 18.6 10.2 19.2 12 21C13.8 19.2 16.5 18.6 21 18.9V4.2C16.5 3.9 13.8 4.5 12 6.3Z"/><path d="M12 6.3V21"/>',
  },
  project: { label: 'the project', verb: 'Read', icon: '<path d="M3.5 7.5a2 2 0 0 1 2-2h4l2 2.2h7a2 2 0 0 1 2 2v7.8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"/>' },
  registry: { label: 'the company register', verb: 'Looked up', icon: '<path d="M4 20.5h16M5.5 20.5V10M18.5 20.5V10M9.5 20.5V10M14.5 20.5V10M3.5 10h17L12 3.5z"/>' },
  request: { label: 'the request', verb: 'Read', icon: '<path d="M4 13.5 6 5h12l2 8.5V18a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18z"/><path d="M4 13.5h4.5l1 2h5l1-2H20"/>' },
  template: {
    label: 'the template',
    verb: 'Used',
    icon: '<rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="M8.5 8h7M8.5 12h3.5M14 12h1.5M8.5 16h2M12.5 16h3"/>',
  },
  doc: { label: 'a document', verb: 'Wrote', icon: PEN_IC },
  edit: { label: 'the text', verb: 'Edited', icon: PEN_IC },
  imanage: { label: 'iManage', verb: 'Searched', brand: imanage, icon: DOC_IC },
  sharepoint: { label: 'SharePoint', verb: 'Searched', brand: sharepoint, icon: DOC_IC },
  box: { label: 'Box', verb: 'Searched', brand: box, icon: DOC_IC },
  drive: { label: 'Google Drive', verb: 'Searched', brand: drive, icon: DOC_IC },
  word: { label: 'Word', verb: 'Drafted in', brand: word, icon: DOC_IC },
  outlook: {
    label: 'Outlook',
    verb: 'Drafted in',
    brand: outlook,
    icon: '<rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M3 7l9 6.5L21 7"/>',
  },
  gmail: { label: 'Gmail', verb: 'Drafted in', brand: gmail, icon: '<rect width="20" height="16" x="2" y="4" rx="2"/>' },
  slack: { label: 'Slack', verb: 'Searched', brand: slack },
  teams: { label: 'Teams', verb: 'Searched', brand: teams },
  salesforce: { label: 'Salesforce', verb: 'Pulled from', brand: salesforce },
}

/** While a step is in flight the summary is in the tense it is in. */
export const DOING: Record<string, string> = {
  Searched: 'Searching',
  Used: 'Using',
  'Looked up': 'Looking up',
  Read: 'Reading',
  Applied: 'Applying',
  Checked: 'Checking',
  Wrote: 'Writing',
  Edited: 'Editing',
  'Drafted in': 'Drafting in',
  'Pulled from': 'Pulling from',
  'Reasoned over': 'Reasoning over',
}

/** A step's or row's mark: the product logo, else the line glyph. `cls` is step-ico, row-ico or cite-ic. */
export function Glyph({ source, cls }: { source: SourceKey; cls: string }) {
  const s = SOURCES[source] ?? SOURCES.web
  if (s.brand) return <img className={`${cls} ${cls}-brand`} src={s.brand} alt="" aria-hidden="true" />
  return (
    <svg
      className={cls}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: s.icon ?? '' }}
    />
  )
}
