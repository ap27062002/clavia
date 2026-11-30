// The shapes a conversation is made of, ported from the reference (app.js
// SESSIONS, trace.js). A step is one piece of work the assistant did before it
// answered; a row is a thing that came back; a cite ties a sentence to a row.

/** Where a step went: a SOURCES key in sources.tsx. */
export type SourceKey =
  | 'internal'
  | 'web'
  | 'read'
  | 'think'
  | 'skill'
  | 'doc'
  | 'edit'
  | 'playbook'
  | 'project'
  | 'registry'
  | 'request'
  | 'template'
  | 'imanage'
  | 'sharepoint'
  | 'box'
  | 'drive'
  | 'outlook'
  | 'gmail'
  | 'slack'
  | 'teams'
  | 'salesforce'
  | 'word'

export interface TraceRow {
  title: string
  meta?: string
  /** The system this row came from; defaults to the step's source. */
  source?: SourceKey
}

export interface TraceStep {
  source: SourceKey
  query: string
  rows?: TraceRow[]
  /** Overrides the "N results" count, e.g. "applied", "saved, not sent". */
  count?: string
  running?: boolean
}

export interface Cite {
  source: SourceKey
  title: string
  /** The short name shown in the chip; defaults to the title. */
  label?: string
}

/** Something in legal-brain the turn produced or points at, opened from its card. */
export interface ChatArtifact {
  kind: 'playbook' | 'template' | 'contract' | 'doc' | 'request'
  name: string
  sub: string
  href: string
}

export interface UserMessage {
  role: 'user'
  text: string
  /** the files it carried, drawn above the bubble as the enterprise chat draws them */
  files?: { name: string; url?: string; mimeType?: string; fileType?: string }[]
  /** the agent's id for it, when an agent answers: what Edit resends from */
  id?: string
  /** an answer to the agent's questions, read back as question and answer pairs */
  pairs?: { question: string; answer: string }[]
}

export interface BotMessage {
  role: 'bot'
  steps: TraceStep[]
  /** The answer. Blank lines make paragraphs, leading dashes a list, **bold**, [n] a cite. */
  text: string
  cites?: Cite[]
  artifact?: ChatArtifact
  /** more cards after the first, one per further thing the turn made (Templates: one card per template) */
  more?: ChatArtifact[]
  suggest?: string[]
  /** True while the turn is still running. */
  thinking?: boolean
  /** the agent's id for the reply, when an agent answers: what feedback is about */
  id?: string
  /** the person's thumbs on it */
  reaction?: 'like' | 'dislike'
  /** what the turn really cost, when the platform says; otherwise it is estimated */
  cost?: number
  /** how its steps line reads: a template flow's reply leads with "Reasoned over the results" and shows each
   * step's result after a middle dot (conv.template-drafting.r.working-steps-name-what-and-the-result) */
  trace?: TraceKind
}

/** The kind of steps line a reply draws; every chat but the template flows draws the default. */
export type TraceKind = 'template'

export type Message = UserMessage | BotMessage

export interface Thread {
  id: string
  title: string
  /** How long ago, as the rail shows it: "4m", "2h", "now". */
  meta: string
  messages: Message[]
}
