// Settings data, ported from src/settings-data.js, src/settings.js,
// src/settings-intake.js and src/settings-members.js. Trimmed to one or two
// representative connectors per group — real demo data, not every vendor in
// the reference catalogue, kept to what the screens need to render non-empty.

export const ST_NAV = [
  { group: 'Workspace', items: [['general', 'General'] as const, ['members', 'Members'] as const] },
  {
    group: 'Intake',
    items: [
      ['channels', 'Channels'] as const,
      ['details', 'Request details'] as const,
      ['rules', 'Routing rules'] as const,
    ],
  },
  { group: 'Connections', items: [['connectors', 'Connectors'] as const] },
]

export type ConnGroup = 'asks' | 'docs' | 'work' | 'data' | 'else'

export const ST_GROUPS: { k: ConnGroup; label: string; say: string }[] = [
  { k: 'asks', label: 'Where the business asks', say: 'Requests come to legal from the tools people already use. Nobody needs a Clavia seat to ask.' },
  { k: 'docs', label: 'Where documents live', say: 'Clavia reads and files documents where they are kept, as each lawyer, so permissions and ethical walls still hold.' },
  { k: 'work', label: 'Where work gets done', say: 'Clavia works inside the documents and deal rooms legal already uses.' },
  { k: 'data', label: 'Research and data', say: 'Answers that cite the law and the facts about a counterparty.' },
  { k: 'else', label: 'Everything else', say: 'Your own systems, through MCP or the Clavia API.' },
]

export const ST_HOW: Record<string, { label: string; say: string }> = {
  signin: { label: 'Sign in', say: 'Sign in and choose what Clavia can see.' },
  admin: { label: 'IT sets it up first', say: 'Someone in IT does one step on their side, then you sign in.' },
  key: { label: 'Key from your account team', say: 'Your account team issues a key; paste it here.' },
  mcp: { label: 'Add a server', say: 'Paste the server’s address and choose which of its tools Clavia may use.' },
  api: { label: 'Create a key', say: 'Create a key for your own systems, and send them events as they happen.' },
}

export interface ConnectorDef {
  id: string
  name: string
  group: ConnGroup
  tagline: string
  uses: string[]
  why: [string, string][]
  shows: { where: string; what: string }[]
  sees: string[]
  does: string[]
  never: string[]
  how: keyof typeof ST_HOW
  who: string
  time: string
  steps: [string, string][]
  scopes: string[]
}

export const ST_CONNECTORS: ConnectorDef[] = [
  {
    id: 'slack', name: 'Slack', group: 'asks',
    tagline: 'Let the business ask legal in Slack, and get answers in the same thread.',
    uses: ['Intake'],
    why: [
      ['Ask where they already are', 'Anyone posts in #ask-legal, messages Clavia, or uses “Send to Legal” on any message. No form, no seat.'],
      ['Nothing gets lost in a channel', 'Every ask becomes a request in Intake with the thread attached.'],
      ['Answers go back to the thread', 'Follow-up questions and updates land in the same thread.'],
    ],
    shows: [
      { where: 'Intake list', what: 'Requests from Slack carry the Slack mark beside who sent them.' },
      { where: 'Request › Activity', what: 'The original message and every reply, in order.' },
    ],
    sees: ['Channels Clavia is invited to, and messages sent to it directly', 'Files shared in those threads'],
    does: ['Posts replies in the thread it was asked in', 'Reads files people attach to their ask'],
    never: ['Reads channels it hasn’t been invited to', 'Posts internal notes or anything marked for legal only'],
    how: 'signin', who: 'A Slack workspace admin, if your workspace approves apps', time: 'About 5 minutes',
    steps: [['You', 'Sign in to Slack and approve Clavia for the workspace.'], ['Anyone in the channel', 'Type /invite @Clavia in #ask-legal.']],
    scopes: ['app_mentions:read', 'channels:history', 'chat:write', 'files:read'],
  },
  {
    id: 'teams', name: 'Teams', group: 'asks',
    tagline: 'Let the business ask legal in Teams, in a channel or a chat with Clavia.',
    uses: ['Intake'],
    why: [
      ['Ask in Teams', 'People post in the Ask Legal channel or chat with Clavia.'],
      ['One queue for legal', 'Teams asks land in Intake next to email and Slack.'],
    ],
    shows: [{ where: 'Intake list', what: 'Requests from Teams carry the Teams mark.' }],
    sees: ['Teams and chats where Clavia is added'],
    does: ['Replies in the conversation it was asked in'],
    never: ['Reads teams it hasn’t been added to', 'Reads private chats it isn’t part of'],
    how: 'admin', who: 'A Microsoft 365 admin approves Clavia in the Teams admin center', time: 'About 15 minutes of work; approval can take a day',
    steps: [['IT', 'Approve Clavia in Entra ID.'], ['A team owner', 'Add Clavia to the Legal team and the Ask Legal channel.']],
    scopes: ['ChannelMessage.Read.Group', 'ChatMessage.Read.Chat'],
  },
  {
    id: 'outlook', name: 'Outlook', group: 'asks',
    tagline: 'Turn email to legal@ into requests, and reply in the same thread.',
    uses: ['Intake', 'Chat'],
    why: [
      ['legal@ becomes a queue', 'Every email to the legal mailbox becomes a request with an owner, a due date and the email attached.'],
      ['Replies stay in the thread', 'Clavia acknowledges, asks for what’s missing and sends updates as replies.'],
    ],
    shows: [{ where: 'Intake list', what: 'Emailed requests carry the Outlook mark.' }],
    sees: ['Only the legal@lumen.io mailbox'],
    does: ['Replies to emails in that mailbox, from legal@', 'Saves attachments to the request'],
    never: ['Reads anyone’s personal mailbox', 'Sends from any address other than legal@'],
    how: 'admin', who: 'A Microsoft 365 admin, plus an Exchange admin to limit Clavia to legal@', time: 'About 20 minutes',
    steps: [['IT', 'Approve Clavia in Entra ID.'], ['IT', 'Limit Clavia to legal@lumen.io.']],
    scopes: ['Mail.ReadWrite (limited to legal@)', 'Mail.Send (limited to legal@)'],
  },
  {
    id: 'salesforce', name: 'Salesforce', group: 'asks',
    tagline: 'Request legal review from a deal, and know the deal behind every request.',
    uses: ['Intake', 'Chat'],
    why: [
      ['Ask from the deal', 'Sales clicks “Request legal review” on an opportunity.'],
      ['The deal behind each request', 'Value, stage and close date sit on the request.'],
    ],
    shows: [{ where: 'New request', what: 'Clavia looks the deal and the contact up in Salesforce while it fills in the request.' }],
    sees: ['Opportunities, accounts and contacts the integration user can see'],
    does: ['Posts legal’s status on the opportunity'],
    never: ['Changes deal values or stages'],
    how: 'admin', who: 'A Salesforce admin', time: 'About 30 minutes',
    steps: [['IT', 'Install the Clavia package.'], ['You', 'Sign in and choose the stage that asks legal automatically.']],
    scopes: ['api', 'Opportunity: read', 'ContentVersion: create'],
  },
  {
    id: 'jira', name: 'Jira', group: 'asks',
    tagline: 'Take requests from your Jira legal service desk, and keep the ticket up to date.',
    uses: ['Intake'],
    why: [
      ['Keep the desk you have', 'Requests raised on the LEGAL service desk come into Intake with their fields filled in.'],
      ['Status flows back', 'When a request moves on in Clavia, the ticket gets a comment.'],
    ],
    shows: [{ where: 'Intake list', what: 'Requests from Jira carry the Jira mark and the ticket number.' }],
    sees: ['The LEGAL project and its request types'],
    does: ['Comments on tickets it took in', 'Reads attachments on those tickets'],
    never: ['Reads other projects', 'Closes tickets on its own'],
    how: 'signin', who: 'A Jira site admin, if your site blocks apps that users add', time: 'About 5 minutes',
    steps: [['You', 'Sign in to Atlassian and allow Clavia.'], ['You', 'Pick the site, the project and the request types.']],
    scopes: ['read:jira-work', 'write:jira-work', 'read:servicedesk-request'],
  },
  {
    id: 'imanage', name: 'iManage', group: 'docs',
    tagline: 'Work on matter documents in iManage without downloading them, as each lawyer.',
    uses: ['Vault', 'Playbooks', 'Review'],
    why: [
      ['Start from the matter', 'Pick documents straight from an iManage workspace.'],
      ['Ethical walls still hold', 'Clavia acts as the lawyer who is signed in.'],
    ],
    shows: [{ where: 'Vault', what: 'Vaults made from iManage show it as their source.' }],
    sees: ['What each signed-in lawyer can see in the libraries you choose'],
    does: ['Saves new versions where the lawyer is allowed to'],
    never: ['Uses a shared account to read documents', 'Sees anything behind an ethical wall for that lawyer'],
    how: 'admin', who: 'An iManage admin, in Control Center', time: 'About 15 minutes once iManage issues the app',
    steps: [['IT', 'Add the Clavia application in iManage Control Center.'], ['Each lawyer', 'Sign in to iManage once from Clavia.']],
    scopes: ['iManage Work API, as the signed-in user'],
  },
  {
    id: 'sharepoint', name: 'SharePoint', group: 'docs',
    tagline: 'Use the legal team’s SharePoint sites as a source for reviews, vaults and playbooks.',
    uses: ['Vault', 'Playbooks', 'Review', 'Chat'],
    why: [
      ['Your precedents, in reach', 'Pick playbooks, templates and signed contracts from the Legal site.'],
      ['Only the sites you choose', 'Clavia is granted the Legal and Deal Desk sites, not the whole tenant.'],
    ],
    shows: [{ where: 'Playbooks › New', what: 'SharePoint in the + menu, opening at Legal · Contracts.' }],
    sees: ['Only the sites you choose'],
    does: ['Saves new versions to those sites'],
    never: ['Sees sites it hasn’t been granted'],
    how: 'signin', who: 'A Microsoft 365 admin approves once for your organisation', time: 'About 5 minutes, plus a minute per site',
    steps: [['IT', 'Approve Clavia in Entra ID.'], ['IT', 'Grant Clavia the sites you choose.']],
    scopes: ['Sites.Selected', 'Files.ReadWrite on granted sites'],
  },
  {
    id: 'word', name: 'Word', group: 'work',
    tagline: 'Clavia in the Word ribbon: review and redline the document you have open.',
    uses: ['Review', 'Drafting'],
    why: [
      ['Review in Word', 'Open the counterparty’s draft in Word and run the playbook from the Clavia pane.'],
      ['Redlines as tracked changes', 'Suggested changes go in as tracked changes with comments.'],
    ],
    shows: [{ where: 'In Word', what: 'A Clavia button on the ribbon opens the review pane beside the document.' }],
    sees: ['The document open in Word'],
    does: ['Adds tracked changes and comments when you ask'],
    never: ['Changes a document without tracked changes'],
    how: 'admin', who: 'A Microsoft 365 admin deploys the add-in', time: '10 minutes; it appears in Word within 1–3 days',
    steps: [['IT', 'Deploy the Clavia add-in from the admin center.'], ['Lawyers', 'Restart Word; Clavia appears on the Home tab.']],
    scopes: ['Document: read and write'],
  },
  {
    id: 'lexis', name: 'LexisNexis', group: 'data',
    tagline: 'Answers that cite case law and statute, checked with Shepard’s.',
    uses: ['Research', 'Chat'],
    why: [
      ['Cited answers', 'When you ask a legal question, Clavia answers with cases and statutes you can open.'],
      ['Checked citations', 'Shepard’s tells you whether a case is still good law.'],
    ],
    shows: [{ where: 'Chat', what: 'Answers to legal questions cite Lexis sources inline.' }],
    sees: ['Content your Lexis licence covers'],
    does: ['Searches and cites'],
    never: ['Uses anyone’s personal Lexis login'],
    how: 'key', who: 'Your LexisNexis account team issues API credentials under your contract', time: 'Days, through your account team',
    steps: [['You', 'Ask your LexisNexis relationship manager for API access.'], ['You', 'Paste the client ID and secret they send.']],
    scopes: ['Lexis API (OAuth client credentials)'],
  },
  {
    id: 'mcp', name: 'MCP servers', group: 'else',
    tagline: 'Connect your own systems through the Model Context Protocol.',
    uses: ['Chat', 'Research'],
    why: [
      ['Your systems, in chat', 'Ask about invoices, spend or anything an MCP server can answer.'],
      ['Changes ask first', 'Tools that change things are set to ask first.'],
    ],
    shows: [{ where: 'Chat', what: 'Clavia names the server it used in its steps.' }],
    sees: ['What the tools you allow return'],
    does: ['Calls the tools you allow'],
    never: ['Calls a tool that’s off'],
    how: 'mcp', who: 'An admin adds the server; people sign in if it asks them to', time: 'About 5 minutes',
    steps: [['You', 'Paste the server’s address.'], ['You', 'Choose what each tool may do.']],
    scopes: ['OAuth 2.1, discovered from the server'],
  },
  {
    id: 'api', name: 'API', group: 'else',
    tagline: 'Create requests from your own systems, and hear about them as they move.',
    uses: ['Intake'],
    why: [
      ['Ask from anywhere', 'Your own portal or tools can create requests in Intake.'],
      ['Keys you control', 'Each key has its own scopes, and you can revoke it.'],
    ],
    shows: [{ where: 'Intake list', what: 'Requests made through the API say which key made them.' }],
    sees: ['What each key’s scopes allow'],
    does: ['Creates and reads requests'],
    never: ['Shows a secret twice'],
    how: 'api', who: 'An admin', time: 'A minute',
    steps: [['You', 'Create a key and copy the secret.'], ['You', 'Add a webhook address for events.']],
    scopes: ['requests:read', 'requests:write'],
  },
]

export type ConnState = 'off' | 'on' | 'wait' | 'fix'
export interface ConnStatus {
  st: ConnState
  by?: string
  at?: string
  see?: string[]
  who?: 'Everyone' | 'Legal'
  health?: string
  note?: string
  asked?: string
}

// seeded once per load, ported from ST_SEED
export const ST_SEED: Record<string, ConnStatus> = {
  outlook: { st: 'on', by: 'Marcus Lee', at: '2026-09-02T10:12:00Z', see: ['legal@lumen.io'], who: 'Everyone', health: 'Listening' },
  teams: { st: 'on', by: 'Marcus Lee', at: '2026-09-02T10:20:00Z', see: ['Legal › Ask Legal', 'Chats with Clavia'], who: 'Everyone', health: 'Listening' },
  slack: { st: 'on', by: 'Marcus Lee', at: '2026-09-18T09:30:00Z', see: ['#ask-legal', 'Messages to Clavia'], who: 'Everyone', health: 'Listening' },
  jira: { st: 'fix', by: 'Marcus Lee', at: '2026-06-30T11:05:00Z', see: ['LEGAL — Legal service desk'], note: 'Marcus’s Jira sign-in expired after 90 days unused. Requests from Jira aren’t coming in.' },
  salesforce: { st: 'on', by: 'Marcus Lee', at: '2026-08-21T14:00:00Z', see: ['“Request legal review” button'], who: 'Everyone', health: 'Listening' },
  imanage: { st: 'on', by: 'Roger Bennett', at: '2026-07-14T08:45:00Z', see: ['Commercial', 'Corporate', 'Privacy'], who: 'Legal', health: 'Ready' },
  sharepoint: { st: 'on', by: 'Marcus Lee', at: '2026-09-02T10:14:00Z', see: ['Legal', 'Sales Deal Desk'], who: 'Legal', health: 'Ready' },
  word: { st: 'on', by: 'Marcus Lee', at: '2026-09-03T09:00:00Z', see: ['Legal'], who: 'Legal', health: 'Deployed' },
  lexis: { st: 'off' },
  mcp: { st: 'on', by: 'Marcus Lee', at: '2026-10-01T12:00:00Z', who: 'Legal', health: 'Ready' },
  api: { st: 'wait', by: 'Marcus Lee', at: '2026-10-12T15:40:00Z', note: 'Waiting on IT to turn on outbound webhooks', asked: 'Priya Desai in IT' },
}

export type MemberRole = 'admin' | 'lawyer' | 'requester'
export const ST_ROLES: Record<MemberRole, { label: string; say: string }> = {
  admin: { label: 'Admin', say: 'Everything a lawyer can do, plus settings: connectors, routing rules and members.' },
  lawyer: { label: 'Lawyer', say: 'Works on every request, contract, playbook and template. Can’t change settings.' },
  requester: { label: 'Requester', say: 'For the business. Asks legal for help and follows their own requests to done.' },
}

export interface Member {
  name?: string
  title?: string
  email: string
  role: MemberRole
  joined?: string
  invited?: string
  by?: string
}

export const SEED_MEMBERS: Member[] = [
  { name: 'Roger Bennett', title: 'General Counsel', email: 'roger.bennett@lumen.io', role: 'admin', joined: '2026-01-05' },
  { name: 'Marcus Lee', title: 'Head of Legal Ops', email: 'marcus.lee@lumen.io', role: 'admin', joined: '2026-01-05' },
  { name: 'Grace Coleman', title: 'Senior Commercial Counsel', email: 'grace.coleman@lumen.io', role: 'lawyer', joined: '2026-01-20' },
  { name: 'Priya Desai', title: 'Commercial Counsel', email: 'priya.desai@lumen.io', role: 'lawyer', joined: '2026-02-10' },
  { name: 'Priya Shah', title: 'Head of Partnerships', email: 'priya.shah@lumen.io', role: 'requester', joined: '2026-03-01' },
  { name: 'Daniel Okafor', title: 'Account Executive', email: 'daniel.okafor@lumen.io', role: 'requester', joined: '2026-03-01' },
  { name: 'Sofia Marin', title: 'Account Executive', email: 'sofia.marin@lumen.io', role: 'requester', joined: '2026-04-15' },
  { email: 'liam.oconnor@lumen.io', role: 'lawyer', invited: '2026-10-18', by: 'Marcus Lee' },
  { email: 'ana.ruiz@lumen.io', role: 'requester', invited: '2026-10-15', by: 'Roger Bennett' },
]

export const ST_DETAILS_DEFAULT: Record<string, string[]> = {
  NDA: ['Counterparty', 'Mutual or one-way', 'Who signs for them', 'What it’s for'],
  'Contract review': ['Their document', 'Counterparty', 'Deal value', 'When it’s needed'],
  Drafting: ['Counterparty', 'The deal', 'What it’s for', 'When it’s needed'],
  Advice: ['The question', 'When it’s needed'],
  Termination: ['The contract', 'Why we’re ending it', 'Notice deadline'],
}

export interface RoutingRule {
  id: string
  name: string
  on: boolean
  when: string
  assign: string | null
  handle: 'clavia' | 'first' | 'lawyer'
  dueIn: number
}

export const HANDLE_LABEL: Record<RoutingRule['handle'], string> = {
  clavia: 'Clavia, end to end',
  first: 'Clavia first, then a lawyer',
  lawyer: 'A lawyer',
}

export const SEED_RULES: RoutingRule[] = [
  { id: 'nda-ours', name: 'NDAs on our paper', on: true, when: 'Type is NDA and on our paper', assign: null, handle: 'clavia', dueIn: 2 },
  { id: 'large', name: 'Large deals', on: true, when: 'Type is Contract review or Privacy and the deal is over £250,000', assign: 'Grace Coleman', handle: 'first', dueIn: 3 },
  { id: 'privacy', name: 'Privacy', on: true, when: 'Type is Privacy', assign: 'Priya Desai', handle: 'first', dueIn: 3 },
  { id: 'orders', name: 'Order forms', on: true, when: 'Type is Drafting and it mentions “order form”', assign: 'Grace Coleman', handle: 'first', dueIn: 2 },
  { id: 'people', name: 'Employment', on: false, when: 'It mentions “contractor”, “employment” or “hire”', assign: 'Roger Bennett', handle: 'lawyer', dueIn: 5 },
]

// No workspace or company name here: the company name lives on the intake settings row,
// set per environment, and no screen edits it (LB-629, useCompanyName).
export const WORKSPACE_DEFAULT = {
  domain: 'lumen.io',
  mailbox: 'legal@lumen.io',
  tz: 'London (GMT+1)',
  days: 'Monday to Friday',
}
