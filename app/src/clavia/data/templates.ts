// Templates: the data model the Templates front end is built on, in the book's own names
// (prd/part-3-templates/: legal-template, legal-template-version, legal-template-field,
// legal-template-comment, legal-template-suggestion, kinds-legal-template-*).
//
// There is no backend for templates yet. These types are what the in-memory API in
// `clavia/templates/api/` reads and writes, so the real automations can be swapped in behind
// it later. A book column is named in each comment as `stored as` when our name differs.
//
// Placeholders: the stored wording names a blank as `{{key}}` — the field's key, never its
// name — so a rename or a style change never rewrites the wording. How a placeholder is DRAWN
// (square, parentheses, curly, double, merge) is the template's `placeholderStyle`
// (kinds-legal-template-placeholder-style.md); see `drawPlaceholder`.
import { SEED_ROWS } from '@/clavia/data/templateSeed'
import { CONTRACT_TYPE_FULL_LABEL, CONTRACT_TYPE_VALUES, isContractType, type ContractTypeValue } from '@/data/contractTypes'

/* ------------------------------------------------------------------ closed lists (kinds) */

/** legal-template.f.status: the three states (legal-template.r.three-statuses). */
export type TemplateStatus = 'draft' | 'published' | 'archived'

/** legal-template.f.type: the Repository's seven contract types plus Other (kind.legal-repository-type).
 * The labels are the one list in `@/data/contractTypes`, which the Repository reads too (LB-1654). */
export type ContractType = ContractTypeValue
export const CONTRACT_TYPES: { value: ContractType; label: string }[] = CONTRACT_TYPE_VALUES.map((value) => ({ value, label: CONTRACT_TYPE_FULL_LABEL[value] }))
export const typeLabel = (t: ContractType) => (isContractType(t) ? CONTRACT_TYPE_FULL_LABEL[t] : 'Other')

/**
 * A new template's name (LB-2139, conv.template-drafting.r.how-the-name-is-set): the type's short name and "Template",
 * "Mutual NDA Template", the same in Describe, Upload and Extract; a taken name gets its number on the server. The short
 * names are the type list as first written (pm:request-2026-11-12-repository.md), the server's own TYPE_LABEL; the label
 * shown for a type stays the full name (typeLabel). Other, or a type not in the list, has none: that template keeps the
 * name its flow gives it.
 */
const TYPE_SHORT_NAME: Readonly<Record<Exclude<ContractType, 'other'>, string>> = {
  mutual_nda: 'Mutual NDA',
  one_way_nda: 'One-way NDA',
  msa: 'MSA',
  dpa: 'DPA',
  sow: 'SoW',
  order_form: 'Order Form',
  notice_of_non_renewal: 'Notice of Non-renewal',
}
export function newTemplateName(type: unknown): string | undefined {
  if (!isContractType(type) || type === 'other') return undefined
  return `${TYPE_SHORT_NAME[type]} Template`
}

/** legal-template.f.placeholder-style (kinds-legal-template-placeholder-style.md). Square is the default. */
export type PlaceholderStyle = 'square' | 'parentheses' | 'curly' | 'double' | 'merge'
export const PLACEHOLDER_STYLES: { value: PlaceholderStyle; label: string; open: string; close: string }[] = [
  { value: 'square', label: 'Square brackets', open: '[', close: ']' },
  { value: 'parentheses', label: 'Parentheses', open: '(', close: ')' },
  { value: 'curly', label: 'Curly braces', open: '{', close: '}' },
  { value: 'double', label: 'Double braces', open: '{{', close: '}}' },
  { value: 'merge', label: 'Merge fields', open: '«', close: '»' },
]
/** A field's name drawn in a template's style: square → [Counterparty]. */
export function drawPlaceholder(style: PlaceholderStyle, name: string): string {
  const s = PLACEHOLDER_STYLES.find((x) => x.value === style) ?? PLACEHOLDER_STYLES[0]!
  return `${s.open}${name}${s.close}`
}

/** legal-intake-settings.f.template-edit-mode: the company's one setting. Empty counts as Clavia. */
export type TemplateEditMode = 'word' | 'clavia' | ''

/** The book's actors for who_may: actor.legal-admin, actor.lawyer (Legal Senior or Junior), actor.requester (Non-legal). */
export type TemplateActor = 'legal-admin' | 'lawyer' | 'requester'
/** A person's side and level, as the six teams give them (dec.2026-11-19.side-and-level-roles-given-by-six-teams). */
export type TemplateLevel = 'Legal Admin' | 'Legal Senior' | 'Legal Junior' | 'Non-Legal Senior' | 'Non-Legal Junior'

/** legal-template.f.shared-with roles. In chat share an Editor is Admin or Contributor. */
export type ShareRole = 'editor' | 'commenter'

/** kinds-legal-template-activity.md: one Activity line's kind. */
export type TemplateActivityKind =
  | 'created'
  | 'published'
  | 'clavia-saved-a-version'
  | 'archived'
  | 'restored'
  | 'version-restored'
  | 'detail-changed'
  | 'field-added'
  | 'field-renamed'
  | 'field-deleted'
  | 'placeholder-style-changed'
  | 'change-suggested'
  | 'change-accepted'
  | 'change-rejected'
  | 'opened-in-word'
  | 'cloned'
  | 'commented'
  | 'comment-deleted'
  | 'comment-replied'
  | 'comment-resolved'
  | 'comment-reopened'

/* ------------------------------------------------------------------ people */

export interface TemplatePerson {
  id: string
  name: string
  email: string
  level: TemplateLevel
  actor: TemplateActor
}

/* ------------------------------------------------------------------ the template */

/** legal-template-field: a named blank, kept inside the template row (`fieldList`). */
export interface TemplateField {
  /** written once, never changed; the wording's `{{key}}` names it */
  key: string
  /** the field's name, shown in every placeholder and the Fields tab */
  name: string
  /** an example value ("e.g. Northwind Ltd"); empty when none */
  example: string
  /** legal-template-field.f.from: a request property Intake fills it from */
  from?: string
}

/** One paragraph or heading of the wording (`blocks`). `id` is the paragraph's own handle (comments and suggestions anchor on it). */
export type TemplateBlock = ({ h: string } | { p: string }) & { id?: string }

/** The template's name, type, language, jurisdiction and placeholder style, as a version keeps them (dec.2026-11-27.a-version-holds-the-details-too). */
export interface TemplateDetails {
  name: string
  type: ContractType
  language: string
  jurisdiction: string
  placeholderStyle: PlaceholderStyle
}

/** legal-template-version: v1, v2… published, or saved by Clavia and not yet in use. */
export interface TemplateVersion {
  number: number
  madeBy: 'clavia' | 'publish'
  madeOn: string
  /** for a `clavia` version: whose ask it was */
  askedBy?: string
  blocks: TemplateBlock[]
  fields: TemplateField[]
  details: TemplateDetails
  /** set when a Publish put this version in use; empty for a Clavia version no Publish has used */
  publishedBy?: string
  publishedOn?: string
}

/** legal-template.f.editor-file: the Word file and its open session (kind.legal-template-editor). */
export interface TemplateEditorFile {
  provider: 'sharepoint'
  fileId: string
  /** user ids with the file open in Word now (legal-template.s.open-in-word) */
  openedBy: string[]
  openedOn?: string
  lastSynced?: string
  live: boolean
}

export interface Template {
  /** legal-template.f.key — the record's own key, never shown or changed */
  id: string
  /** legal-template.f.title (Name) */
  name: string
  status: TemplateStatus
  type: ContractType
  /** blank when Clavia is unsure */
  language: string
  /** blank when unclear or left as a field */
  jurisdiction: string
  placeholderStyle: PlaceholderStyle
  /** `fieldList` */
  fields: TemplateField[]
  /** the DRAFT's wording; every change goes here, never into a version */
  blocks: TemplateBlock[]
  /** one line; read by search only */
  description: string
  /** user id; never changes */
  owner: string
  createdOn: string
  lastUpdated: string
  /** legal-template.f.conversation (`chatId`) */
  chatId?: string
  /** legal-template.f.shared-with — the conversation's chat share is the one list; kept here in memory. The owner is not an item. */
  sharedWith: { userId: string; role: ShareRole }[]
  /** newest LAST here (v1 first); screens show newest first */
  versions: TemplateVersion[]
  editorFile?: TemplateEditorFile
  /** set only on a row a server read wrote (LB-1544): the key Read get named it by. Such a row never opens from the store alone */
  serverKey?: string
  /** soft delete while the Undo message shows (legal-template.r.undo-messages-stay-ten-seconds); a deleted row is hidden everywhere */
  deleted?: { at: string; by: string; statusBefore: TemplateStatus }
}

/* ------------------------------------------------------------------ rows that hang off a template */

/** legal-template-comment: one thread, on selected words or the whole template. */
export interface TemplateCommentThread {
  id: string
  templateId: string
  /** the words it is on and where; absent for + Comment on the whole template */
  quote?: { blockId: string; text: string; start?: number }
  text: string
  authorId: string
  at: string
  replies: { id: string; authorId: string; text: string; at: string }[]
  status: 'open' | 'resolved'
}

/** legal-template-suggestion: a tracked change that waits (kinds-template-suggestion.md). */
export interface TemplateSuggestion {
  id: string
  templateId: string
  /** since 27 Nov always `wording` */
  kind: 'wording' | 'field' | 'detail'
  authorId: string
  viaClavia: boolean
  madeOn: string
  /** the words it inserts and deletes, at a paragraph and place */
  change: { blockId: string; insert?: string; delete?: string; at?: number; wordChangeId?: string }
  textChangedSince: boolean
  state: 'waiting' | 'accepted' | 'rejected'
}

/** One Activity line (kinds-legal-template-activity.md). Never holds a comment's words. */
export interface TemplateActivity {
  id: string
  templateId: string
  kind: TemplateActivityKind
  /** a user id, or 'clavia' */
  who: string
  at: string
  version?: number
  /** detail-changed: which detail and its new value; placeholder-style-changed: the style */
  detail?: string
  value?: string
  /** created: the file name; cloned: the original's name */
  from?: string
  /** change-accepted / change-rejected: whose change */
  aboutUserId?: string
  /** comment-*: the thread */
  threadId?: string
}

/** The company settings Templates reads. */
export interface TemplateSettings {
  templateEditMode: TemplateEditMode
  /** the company's one SharePoint connection is live */
  sharePointConnected: boolean
}

/* ------------------------------------------------------------------ worked out, never stored */

export const textOf = (b: TemplateBlock) => ('h' in b ? b.h : b.p)
export const isPublished = (t: Template) => t.status === 'published'
/** the version in use: the newest one a Publish put in use */
export const publishedVersion = (t: Template): TemplateVersion | undefined => [...t.versions].reverse().find((v) => v.publishedOn)
export const latestVersion = (t: Template): TemplateVersion | undefined => t.versions[t.versions.length - 1]
/** legal-template.c.has-unpublished-changes */
export function hasUnpublishedChanges(t: Template): boolean {
  const pub = publishedVersion(t)
  if (!pub) return false
  const latest = latestVersion(t)!
  return latest.number > pub.number || t.lastUpdated > (pub.publishedOn ?? '')
}
/** legal-template.r.the-version-cell: the number the list shows. */
export function versionNumber(t: Template): number {
  const latest = latestVersion(t)
  if (!latest) return 1
  return hasUnpublishedChanges(t) && latest.publishedOn ? latest.number + 1 : latest.number
}
/** what Use Template and Intake draft from: the last published version, else nothing */
export function wordingInUse(t: Template): { blocks: TemplateBlock[]; fields: TemplateField[]; details: TemplateDetails } | undefined {
  const v = publishedVersion(t)
  return v ? { blocks: v.blocks, fields: v.fields, details: v.details } : undefined
}
export const detailsOf = (t: Template): TemplateDetails => ({ name: t.name, type: t.type, language: t.language, jurisdiction: t.jurisdiction, placeholderStyle: t.placeholderStyle })
/** how many places of the wording use a field */
export const placesOf = (t: Pick<Template, 'blocks'>, key: string) => t.blocks.reduce((n, b) => n + textOf(b).split(`{{${key}}}`).length - 1, 0)

/* ------------------------------------------------------------------ seed */

/** The shape templateSeed.ts holds: a Template without its versions and sharing, plus how many versions to build. */
export type SeedRow = Omit<Template, 'versions' | 'sharedWith' | 'editorFile' | 'deleted' | 'chatId'> & { _published: number }

export const SEED_PEOPLE: TemplatePerson[] = [
  { id: 'u-roger', name: 'Roger Bennett', email: 'roger@clavia.example', level: 'Legal Admin', actor: 'legal-admin' },
  { id: 'u-lena', name: 'Lena Park', email: 'lena@clavia.example', level: 'Legal Admin', actor: 'legal-admin' },
  { id: 'u-grace', name: 'Grace Coleman', email: 'grace@clavia.example', level: 'Legal Senior', actor: 'lawyer' },
  { id: 'u-matt', name: 'Matt Rivera', email: 'matt@clavia.example', level: 'Legal Senior', actor: 'lawyer' },
  { id: 'u-ben', name: 'Ben Okafor', email: 'ben@clavia.example', level: 'Legal Junior', actor: 'lawyer' },
  { id: 'u-priya', name: 'Priya Nair', email: 'priya@clavia.example', level: 'Non-Legal Senior', actor: 'requester' },
  { id: 'u-sana', name: 'Sana Malik', email: 'sana@clavia.example', level: 'Non-Legal Junior', actor: 'requester' },
]
/** who the app is signed in as until there is a real session (Roger, a Legal Admin) */
export const SEED_ME = 'u-roger'

const day = (iso: string, plusDays: number) => new Date(Date.parse(iso) + plusDays * 86_400_000).toISOString()

function build(row: SeedRow): Template {
  const { _published, ...t } = row
  const versions: TemplateVersion[] = []
  for (let n = 1; n <= _published; n++) {
    const on = n === _published ? t.lastUpdated : day(t.createdOn, n * 9)
    versions.push({
      number: n,
      madeBy: 'publish',
      madeOn: on,
      blocks: structuredClone(t.blocks),
      fields: structuredClone(t.fields),
      details: detailsOf(t as Template),
      publishedBy: t.owner,
      publishedOn: on,
    })
  }
  return { ...t, versions, sharedWith: [] }
}

const built = SEED_ROWS.map(build)
const byId = (id: string) => built.find((t) => t.id === id)!

// Mutual NDA: Grace is an Editor and Sana a Commenter; Clavia saved v5 on Grace's ask, not yet in use.
{
  const nda = byId('mutual-nda')
  nda.sharedWith = [
    { userId: 'u-grace', role: 'editor' },
    { userId: 'u-sana', role: 'commenter' },
  ]
  const v5Blocks = structuredClone(nda.blocks)
  const term = v5Blocks.find((b) => 'p' in b && b.p.startsWith('This Agreement applies')) as { p: string } | undefined
  if (term) term.p = term.p.replace('twelve months', 'eighteen months')
  nda.versions.push({ number: 5, madeBy: 'clavia', madeOn: '2026-09-26T10:00:00Z', askedBy: 'u-grace', blocks: v5Blocks, fields: structuredClone(nda.fields), details: detailsOf(nda) })
  nda.blocks = structuredClone(v5Blocks)
  nda.lastUpdated = '2026-09-26T10:00:00Z'
  nda.editorFile = { provider: 'sharepoint', fileId: 'sp-file-mutual-nda', openedBy: [], lastSynced: '2026-09-25T15:00:00Z', live: true }
  nda.chatId = 'tpl-chat-mutual-nda'
}
// Reseller Agreement (draft): Priya, a Non-legal person, is an Editor.
byId('reseller').sharedWith = [{ userId: 'u-priya', role: 'editor' }]

// An archived template: kept for the record, read only, offered nowhere.
built.push({
  id: 'supplier-nda-2024',
  name: 'Supplier NDA (2024)',
  status: 'archived',
  type: 'one_way_nda',
  language: 'English',
  jurisdiction: 'United Kingdom — England and Wales',
  placeholderStyle: 'merge',
  owner: 'u-matt',
  createdOn: '2024-02-12T09:00:00Z',
  lastUpdated: '2026-07-01T12:00:00Z',
  description: 'The old supplier NDA, replaced by the One-way NDA.',
  fields: [
    { key: 'counterparty', name: 'Supplier', example: 'Brightline Hosting Ltd' },
    { key: 'effective_date', name: 'Effective date', example: '1 March 2024' },
  ],
  blocks: [
    { id: 'b1', p: 'This Agreement is made on {{effective_date}} between us and {{counterparty}}.' },
    { id: 'b2', h: 'Confidentiality' },
    { id: 'b3', p: 'The Supplier keeps our information confidential for five years.' },
  ],
  sharedWith: [],
  versions: [
    {
      number: 1,
      madeBy: 'publish',
      madeOn: '2024-02-20T09:00:00Z',
      blocks: [
        { id: 'b1', p: 'This Agreement is made on {{effective_date}} between us and {{counterparty}}.' },
        { id: 'b2', h: 'Confidentiality' },
        { id: 'b3', p: 'The Supplier keeps our information confidential for five years.' },
      ],
      fields: [
        { key: 'counterparty', name: 'Supplier', example: 'Brightline Hosting Ltd' },
        { key: 'effective_date', name: 'Effective date', example: '1 March 2024' },
      ],
      details: { name: 'Supplier NDA (2024)', type: 'one_way_nda', language: 'English', jurisdiction: 'United Kingdom — England and Wales', placeholderStyle: 'merge' },
      publishedBy: 'u-matt',
      publishedOn: '2024-02-20T09:00:00Z',
    },
  ],
})

export const SEED_TEMPLATES: Template[] = built

export const SEED_COMMENTS: TemplateCommentThread[] = [
  {
    id: 'c-nda-1',
    templateId: 'mutual-nda',
    quote: { blockId: 'b10', text: 'twelve months' },
    text: 'Should this be eighteen months for longer talks?',
    authorId: 'u-grace',
    at: '2026-09-25T09:10:00Z',
    replies: [{ id: 'c-nda-1-r1', authorId: 'u-roger', text: 'Asked Clavia for a version with eighteen.', at: '2026-09-25T09:40:00Z' }],
    status: 'open',
  },
  {
    id: 'c-nda-2',
    templateId: 'mutual-nda',
    text: 'Sales would like a plainer title.',
    authorId: 'u-sana',
    at: '2026-09-20T14:00:00Z',
    replies: [],
    status: 'resolved',
  },
  {
    id: 'c-res-1',
    templateId: 'reseller',
    quote: { blockId: 'b5', text: 'sets its own prices' },
    text: 'Do we need a price floor here?',
    authorId: 'u-priya',
    at: '2026-09-27T16:00:00Z',
    replies: [],
    status: 'open',
  },
]

export const SEED_SUGGESTIONS: TemplateSuggestion[] = [
  {
    id: 's-nda-1',
    templateId: 'mutual-nda',
    kind: 'wording',
    authorId: 'u-grace',
    viaClavia: false,
    madeOn: '2026-09-25T15:00:00Z',
    change: { blockId: 'b14', delete: 'exclusive', insert: 'non-exclusive', wordChangeId: 'w-1' },
    textChangedSince: false,
    state: 'waiting',
  },
]

const act = (templateId: string, kind: TemplateActivityKind, who: string, at: string, more: Partial<TemplateActivity> = {}): TemplateActivity => ({
  id: `a-${templateId}-${kind}-${at}`,
  templateId,
  kind,
  who,
  at,
  ...more,
})

export const SEED_ACTIVITY: TemplateActivity[] = [
  ...built.map((t) => act(t.id, 'created', t.owner, t.createdOn)),
  ...built.flatMap((t) => t.versions.filter((v) => v.publishedOn).map((v) => act(t.id, 'published', v.publishedBy!, v.publishedOn!, { version: v.number }))),
  act('mutual-nda', 'clavia-saved-a-version', 'clavia', '2026-09-26T10:00:00Z', { version: 5, aboutUserId: 'u-grace' }),
  act('mutual-nda', 'commented', 'u-grace', '2026-09-25T09:10:00Z', { threadId: 'c-nda-1' }),
  act('mutual-nda', 'comment-replied', 'u-roger', '2026-09-25T09:40:00Z', { threadId: 'c-nda-1' }),
  act('mutual-nda', 'commented', 'u-sana', '2026-09-20T14:00:00Z', { threadId: 'c-nda-2' }),
  act('mutual-nda', 'comment-resolved', 'u-roger', '2026-09-21T08:00:00Z', { threadId: 'c-nda-2' }),
  act('mutual-nda', 'change-suggested', 'u-grace', '2026-09-25T15:00:00Z'),
  act('reseller', 'commented', 'u-priya', '2026-09-27T16:00:00Z', { threadId: 'c-res-1' }),
  act('supplier-nda-2024', 'archived', 'u-matt', '2026-07-01T12:00:00Z'),
]

export const SEED_SETTINGS: TemplateSettings = { templateEditMode: 'clavia', sharePointConnected: true }
