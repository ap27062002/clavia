// Area B — Publish, versions, Details and the company's edit-mode setting.
// Book: legal-template-version/ (00-about, open-publish-box, publish), legal-template/restore-a-version.md,
// legal-template/set-detail.md, part-9-settings/legal-intake-settings/set-template-edit-mode.md;
// feat.templates-library.scope.publish, feat.template-page.scope.versions/details.
//
// LB-1546: the server does the work. The button's state, its hover words and Details' Version row are read off
// Read get (the wiring guide's "no call" row: hasUnpublishedChanges, publish {nothing, next, makesNew, firstTime},
// template.status / publishedVersion / latestVersion), so the stand-in's draftIsAsVersion, draftIsAhead,
// numberToPublish and nothingToPublish are gone, and so is a call for the box: it is drawn from Read get too (the
// book: opening the box makes no call). Publish vN is Manage publish;
// Restore this version is Manage restore-version; a detail is Change set-detail; the Versions menu reads Read
// versions and Read version. The server checks who may, puts a half-done publish back
// (dec.2026-11-29.a-half-done-publish-is-undone) and words every refusal; the screen shows those words. After each
// write every Templates read is read again. Who may is the server's rights, through pageRead.ts's serverMay.
//
// Not built on the server (the guide's "not built" row): the edit-mode setting stays on the stand-in.
import { useTemplateStore } from '@/clavia/data/templateStore'
import { CONTRACT_TYPES, detailsOf, type Template, type TemplateDetails, type TemplateEditMode, type TemplateVersion } from '@/clavia/data/templates'
import { TemplateError, allow, latency, store } from '@/clavia/templates/api/_shared'
import { JURISDICTIONS, LANGUAGES } from '@/clavia/templates/page/details/lists'
import { blockOf, type GetAnswer, type ServerBlock, type ServerTemplate } from '@/clavia/templates/page/pageRead'
import type { LegalTemplateChangeInput, LegalTemplateManageInput, LegalTemplateReadInput } from '@/data/automationTypes'
import { LEGAL_TEMPLATE_CHANGE, LEGAL_TEMPLATE_MANAGE, LEGAL_TEMPLATE_READ } from '@/data/callables'
import { backendCodeOf, callTemplate, isNoAnswer, templateWritten, type TemplateSendOptions } from '@/data/templateCall'
import { queued, rereadWording } from '@/clavia/templates/api/editorDoc'
import { flushAll } from '@/clavia/templates/page/editor/editorUi'

/* ------------------------------------------------------------------ read off Read get (no call) */

/** The button's three states (legal-template-version.open-publish-box.r.the-button-follows-the-state). */
export type PublishButtonState = 'never' | 'published' | 'changes'

const inUseOf = (a: GetAnswer) => a.template?.publishedVersion || undefined

export function publishButtonState(a: GetAnswer): PublishButtonState {
  // a Draft brought back from the archive is in use nowhere, so it reads as never published
  // (open-publish-box.r.a-restored-draft-is-published-with-publish)
  if (a.template?.status !== 'published' || !inUseOf(a)) return 'never'
  return nothingToPublish(a) ? 'published' : 'changes'
}

/** Nothing changed since the last Publish: the server's own word, else no unpublished changes. */
const nothingToPublish = (a: GetAnswer) => a.publish?.nothing ?? !a.hasUnpublishedChanges

/** The number the next Publish puts in use, as the server says. */
const nextOf = (a: GetAnswer) => a.publish?.next ?? (a.template?.latestVersion || 1)

/** The hover words of each state (open-publish-box.t.never-published-hover, t.published-hover, t.changes-since-hover). */
export function publishHover(a: GetAnswer): string {
  const s = publishButtonState(a)
  if (s === 'never') return 'Publish this template so people can create documents from it'
  if (s === 'published') return `New documents are created from v${inUseOf(a)}`
  return `v${nextOf(a)} has changes. New documents are still created from v${inUseOf(a)}`
}

/**
 * legal-template.r.the-version-detail: Details' Version row. "v4" when nothing changed since v4 was published;
 * "vN · v4 published" with changes since, N being the number Publish would put in use; for a template never
 * published, the newest version, or "v1". Someone who sees only the published version reads only it.
 */
export function versionDetail(a: GetAnswer): string {
  const pub = inUseOf(a) ?? a.published?.n
  if (!a.rights?.seeDraft) return pub ? `v${pub}` : ''
  if (!pub) return `v${a.template?.latestVersion || 1}`
  // PM: a Draft brought back from the archive is in use nowhere; it reads the number its Publish would make
  if (a.template?.status !== 'published') return `v${nextOf(a)}`
  return nothingToPublish(a) ? `v${pub}` : `v${nextOf(a)} · v${pub} published`
}

/* ------------------------------------------------------------------ the box */

/** What Publish would do now: Read get's `publish`, and its waiting suggestions. */
export interface PublishBoxAnswer {
  nothing?: boolean
  next?: number
  makesNew?: boolean
  firstTime?: boolean
  waitingSuggestions?: number
}

/** first: never published, or a Draft brought back from the archive; replacing: a published version is replaced; already: nothing to publish. */
export type PublishBoxCase = 'first' | 'replacing' | 'already-published'

export interface PublishBoxInfo {
  case: PublishBoxCase
  /** the number Publish will put in use (for already-published: the one in use) */
  number: number
  /** the number in use now, if any */
  inUse?: number
  waitingSuggestions: number
  /** the box's words, line by line, as the book gives them */
  title: string
  lines: string[]
}

/** The warning line for waiting suggestions (open-publish-box.r.publish-with-suggestions-waiting-warns, r.one-suggestion-waiting-words). */
export const waitingLine = (n: number) =>
  n === 1 ? '1 suggested change is still waiting. It won’t be in the published version.' : `${n} suggested changes are still waiting. They won’t be in the published version.`

/**
 * legal-template-version.open-publish-box.r.the-box-says-what-publishing-does: the box's words (kept in the UI),
 * drawn from what the page has already read (Read get's `publish`, its status and the version in use). Opening the
 * box makes no call of its own, as the book says; the guide's Manage publish-box is not called (a finding).
 */
export function publishBoxOf(a: GetAnswer, box: PublishBoxAnswer = a.publish ?? {}): PublishBoxInfo {
  const inUse = inUseOf(a)
  const waiting = box.waitingSuggestions ?? a.waitingSuggestions ?? 0
  const n = box.next ?? nextOf(a)
  const warn = waiting ? [waitingLine(waiting)] : []
  if (box.nothing && inUse)
    return { case: 'already-published', number: inUse, inUse, waitingSuggestions: waiting, title: `v${inUse} is published`, lines: ['New documents are created from this version. Change it here and publish again when it is ready.'] }
  // never published, and a Draft brought back from the archive (open-publish-box.r.the-words-for-a-restored-draft)
  if (box.firstTime || !inUse || a.template?.status !== 'published')
    return { case: 'first', number: n, inUse: undefined, waitingSuggestions: waiting, title: `Publish v${n}`, lines: [`Once v${n} is published, everyone can use it in Intake and Use Template.`, ...warn] }
  return { case: 'replacing', number: n, inUse, waitingSuggestions: waiting, title: `Publish v${n}`, lines: [`New documents are created from v${inUse} today. v${n} replaces it; v${inUse} stays in the history.`, ...warn] }
}

/* ------------------------------------------------------------------ the calls */

const read = <T>(input: LegalTemplateReadInput, options?: TemplateSendOptions) => callTemplate<T>(LEGAL_TEMPLATE_READ, input, options)

/** One write; every Templates read is read again once it lands. */
async function write<T>(binding: typeof LEGAL_TEMPLATE_MANAGE | typeof LEGAL_TEMPLATE_CHANGE, input: LegalTemplateManageInput | LegalTemplateChangeInput): Promise<T> {
  try {
    const data = await callTemplate<T>(binding, input)
    templateWritten()
    return data
  } catch (e) {
    // conflict: someone changed the template first. No answer: the write may have landed. Either way read again, so
    // the screen shows the template as it is now. A plain refusal changed nothing, so it re-reads nothing.
    if (backendCodeOf(e) === 'conflict' || isNoAnswer(e)) templateWritten()
    throw e
  }
}

/** What Publish answers: the version in use after it, and whether this press made it. */
export interface Published {
  number: number
  made: boolean
}

/** The longest Publish waits for the saves before it. */
export const PUBLISH_WAIT_MS = 20_000
const capped = (p: Promise<unknown>) =>
  Promise.race([p.catch(() => undefined), new Promise<void>((done) => setTimeout(done, PUBLISH_WAIT_MS))])

/**
 * legal-template-version.publish: the server puts the latest version in use, making the next number only when the
 * draft holds changes no version has, and refuses an archived template (read_only) and a taken name (conflict). A
 * second press with nothing changed since makes nothing and answers the version in use. When one of its two writes
 * fails, the server undoes the other and says the publish did not go through.
 */
export async function publish(templateId: string, { flush = flushAll }: { flush?: () => Promise<void> } = {}): Promise<Published> {
  // r.the-draft-as-it-stands-at-the-press: words typed a moment ago and not yet saved are sent first, and the publish
  // waits behind every save to this template still going, so it takes the draft with them in it. Each wait is capped,
  // so a save that never answers cannot leave the Publish box stuck on "Publishing…"
  await capped(flush())
  await capped(queued(templateId, async () => undefined))
  const data = await write<{ version?: number; made?: boolean; nothing?: boolean }>(LEGAL_TEMPLATE_MANAGE, { op: 'publish', templateId })
  // the editor reads the draft's wording again, as the server has it now (LB-1550)
  void rereadWording(templateId).catch(() => undefined)
  return { number: data.version ?? 0, made: !!data.made && !data.nothing }
}

/**
 * legal-template.restore-a-version: the server writes the version's wording and fields into the draft, publishes
 * nothing and saves no version. It answers the draft's new doc (artifactId), which the next Read get carries.
 */
export async function restoreAVersion(templateId: string, n: number): Promise<{ artifactId?: string }> {
  const data = await write<{ artifactId?: string; version?: number }>(LEGAL_TEMPLATE_MANAGE, { op: 'restore-version', templateId, n })
  // the draft is a new doc now: the editor reads its wording from it at once (LB-1550)
  void rereadWording(templateId, data.artifactId).catch(() => undefined)
  return { artifactId: data.artifactId }
}

export type TemplateDetailKey = 'type' | 'language' | 'jurisdiction'
export const DETAIL_LABEL: Record<TemplateDetailKey, string> = { type: 'Type', language: 'Language', jurisdiction: 'Jurisdiction' }

/**
 * legal-template.set-detail: Type, Jurisdiction or Language, saved at once by the server, which writes the Activity
 * line and checks who may. Type is never blank; Jurisdiction and Language may be cleared; only a value of the
 * book's lists is sent. Picking the value already set sends nothing. Once saved, the page shows it at once.
 */
export async function setDetail(templateId: string, key: TemplateDetailKey, value: string, current: string): Promise<void> {
  if (key === 'type' && !value) throw new TemplateError('empty', 'A template always has a type.', 'legal-template.set-detail.r.two-changes-at-once-and-a-cleared-detail')
  const listed = key === 'type' ? CONTRACT_TYPES.some((x) => x.value === value) : !value || (key === 'language' ? LANGUAGES : JURISDICTIONS).some((x) => x.name === value)
  if (!listed) throw new TemplateError('not-found', `${value} is not on the list.`, key === 'language' ? 'legal-template.set-detail.r.the-language-list' : 'legal-template.set-detail.r.jurisdiction-list-with-flags-and-regions')
  if (current === value) return // PM: picking the value already set saves nothing and writes no line
  await write(LEGAL_TEMPLATE_CHANGE, { op: 'set-detail', templateId, detail: key, value })
  // the re-read brings the server's row; until it lands the page shows what was saved
  store().update(templateId, { [key]: value })
}

/* ------------------------------------------------------------------ the Versions menu (Read versions, Read version) */

/** One row of Read versions. Times are epoch ms; people are user ids. */
export interface ServerVersionRow {
  n: number
  madeBy?: string
  askedBy?: string
  madeOn?: number
  publishedBy?: string
  publishedOn?: number
  inUse?: boolean
}

/** Read version adds the version's wording, fields and details. */
export type ServerVersion = ServerVersionRow & {
  blocks?: ServerBlock[]
  fields?: ServerTemplate['fields']
  details?: Partial<TemplateDetails>
}

const iso = (ms: number | undefined) => (typeof ms === 'number' && Number.isFinite(ms) ? new Date(ms).toISOString() : undefined)

/** A server version as the page draws it: `n` read as `number`, times as ISO. Missing wording stays empty. */
export function versionOf(v: ServerVersion, details: TemplateDetails): TemplateVersion {
  const publishedOn = iso(v.publishedOn)
  return {
    number: v.n,
    madeBy: v.madeBy === 'clavia' ? 'clavia' : 'publish',
    madeOn: iso(v.madeOn) ?? publishedOn ?? '',
    ...(v.askedBy ? { askedBy: v.askedBy } : {}),
    blocks: (v.blocks ?? []).map(blockOf),
    fields: (v.fields ?? []).map((f) => ({ key: f.key, name: f.name, example: f.example ?? '', ...(f.from ? { from: f.from } : {}) })),
    details: { ...details, ...v.details },
    ...(publishedOn ? { publishedBy: v.publishedBy ?? '', publishedOn } : {}),
  }
}

/** The versions, oldest first (as the page keeps them). Someone who sees only the published version gets only those. */
export async function readVersions(templateId: string, seeDraft: boolean, options?: TemplateSendOptions): Promise<ServerVersionRow[]> {
  const data = await read<{ rows?: ServerVersionRow[]; versions?: ServerVersionRow[] } | ServerVersionRow[]>({ op: 'versions', templateId }, options)
  const rows = Array.isArray(data) ? data : (data?.rows ?? data?.versions ?? [])
  return rows.filter((v) => typeof v.n === 'number' && (seeDraft || v.publishedOn)).sort((a, b) => a.n - b.n)
}

/** Opens one version: Read version n, with its wording, fields and details. What it leaves out is the template's own. */
export async function openVersion(templateId: string, n: number, t: Template): Promise<TemplateVersion> {
  const data = await read<ServerVersion>({ op: 'version', templateId, n })
  return versionOf({ ...data, n: data?.n ?? n }, detailsOf(t))
}

/* ------------------------------------------------------------------ not built on the server: the stand-in */

/**
 * legal-intake-settings.set-template-edit-mode: Settings › Templates, by a Legal Admin, one value for every
 * template. Word needs the company's SharePoint connection; picking the mode already set saves nothing.
 * The server does not keep this yet (the guide: phase 4), so it stays on the stand-in.
 */
export async function setTemplateEditMode(mode: Exclude<TemplateEditMode, ''>): Promise<void> {
  allow('set-template-edit-mode')
  const s = store().settings
  if (mode === 'word' && !s.sharePointConnected) throw new TemplateError('not-connected', 'Connect SharePoint first', 'legal-intake-settings.set-template-edit-mode.r.word-mode-needs-sharepoint')
  if ((s.templateEditMode || 'clavia') !== mode) useTemplateStore.setState((x) => ({ settings: { ...x.settings, templateEditMode: mode } }))
  await latency()
}
