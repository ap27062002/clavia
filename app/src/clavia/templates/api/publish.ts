// Area B — Publish, versions, Details and the company's edit-mode setting.
// Book: legal-template-version/ (00-about, open-publish-box, publish), legal-template/restore-a-version.md,
// legal-template/set-detail.md, part-9-settings/legal-intake-settings/set-template-edit-mode.md;
// feat.templates-library.scope.publish, feat.template-page.scope.versions/details.
import { useTemplateStore, personName, type TemplateStore } from '@/clavia/data/templateStore'
import {
  CONTRACT_TYPES,
  detailsOf,
  latestVersion,
  publishedVersion,
  textOf,
  type ContractType,
  type Template,
  type TemplateEditMode,
  type TemplateSuggestion,
  type TemplateVersion,
} from '@/clavia/data/templates'
import { TemplateError, allow, latency, need, nowIso, store, uid } from '@/clavia/templates/api/_shared'
import { JURISDICTIONS, LANGUAGES } from '@/clavia/templates/page/details/lists'

/* ------------------------------------------------------------------ worked out, never stored */

const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b)
/** The draft is exactly as this version stands: wording, fields and details. */
export const draftIsAsVersion = (t: Template, v: TemplateVersion) => same(t.blocks, v.blocks) && same(t.fields, v.fields) && same(detailsOf(t), v.details)

/**
 * Does the next Publish make a new number (legal-template-version.publish.r.publish-makes-the-next-version-and-puts-it-in-use,
 * r.changes-by-hand-after-a-clavia-version)? Yes for a draft that holds no version (a clone); for a version
 * Clavia saved and nobody has put in use, only when the draft holds changes it does not have; for the version
 * in use, when the draft was saved since that Publish, or the template is a Draft again (brought back from the
 * archive: legal-template-version.open-publish-box.r.a-restored-draft-is-published-with-publish).
 */
export function draftIsAhead(t: Template): boolean {
  const latest = latestVersion(t)
  if (!latest) return true
  if (!latest.publishedOn) return !draftIsAsVersion(t, latest)
  return t.status !== 'published' || t.lastUpdated > latest.publishedOn
}

/** The number Publish vN puts in use (legal-template-version.r.version-numbers-are-never-reused). */
export const numberToPublish = (t: Template) => {
  const latest = latestVersion(t)
  return draftIsAhead(t) ? (latest?.number ?? 0) + 1 : latest!.number
}

/** The button's three states (legal-template-version.open-publish-box.r.the-button-follows-the-state). */
export type PublishButtonState = 'never' | 'published' | 'changes'
/** Published with nothing changed since its last Publish: the version in use is the newest, and the draft is as it. */
export const nothingToPublish = (t: Template) => t.status === 'published' && !!latestVersion(t)?.publishedOn && !draftIsAhead(t)
export function publishButtonState(t: Template): PublishButtonState {
  if (t.status !== 'published' || !publishedVersion(t)) return 'never'
  return nothingToPublish(t) ? 'published' : 'changes'
}

/** The hover words of each state (open-publish-box.t.never-published-hover, t.published-hover, t.changes-since-hover). */
export function publishHover(t: Template): string {
  const s = publishButtonState(t)
  const pub = publishedVersion(t)
  if (s === 'never') return 'Publish this template so people can create documents from it'
  if (s === 'published') return `New documents are created from v${pub!.number}`
  return `v${numberToPublish(t)} has changes. New documents are still created from v${pub!.number}`
}

/**
 * legal-template.r.the-version-detail: Details' Version row. "v4" when nothing changed since v4 was published;
 * "vN · v4 published" with changes since, N being the number Publish would put in use; for a template never
 * published, the newest version Clavia saved, or "v1". Someone who sees only the published version reads only it.
 */
export function versionDetail(t: Template, seesDraft: boolean): string {
  const pub = publishedVersion(t)
  if (!seesDraft) return pub ? `v${pub.number}` : ''
  if (!pub) return `v${latestVersion(t)?.number ?? 1}`
  // PM: a Draft brought back from the archive is in use nowhere; it reads the number its Publish would make
  if (t.status !== 'published') return `v${numberToPublish(t)}`
  return nothingToPublish(t) ? `v${pub.number}` : `v${numberToPublish(t)} · v${pub.number} published`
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

/** How many suggestions wait on the template (every Word tracked change still waiting, whoever made it). */
export const waitingOn = (id: string, suggestions: TemplateSuggestion[]) => suggestions.filter((s) => s.templateId === id && s.state === 'waiting').length

/** The warning line for waiting suggestions (open-publish-box.r.publish-with-suggestions-waiting-warns, r.one-suggestion-waiting-words). */
export const waitingLine = (n: number) =>
  n === 1 ? '1 suggested change is still waiting. It won’t be in the published version.' : `${n} suggested changes are still waiting. They won’t be in the published version.`

/**
 * legal-template-version.open-publish-box.r.the-box-says-what-publishing-does: the box drawn from what the page
 * has already read. Opening the box makes no call of its own, so the screen uses this directly.
 */
export function publishBoxOf(t: Template, suggestions: TemplateSuggestion[]): PublishBoxInfo {
  const pub = publishedVersion(t)
  const waiting = waitingOn(t.id, suggestions)
  const state = publishButtonState(t)
  const n = numberToPublish(t)
  const warn = waiting ? [waitingLine(waiting)] : []
  if (state === 'published')
    return { case: 'already-published', number: pub!.number, inUse: pub!.number, waitingSuggestions: waiting, title: `v${pub!.number} is published`, lines: ['New documents are created from this version. Change it here and publish again when it is ready.'] }
  if (state === 'changes')
    return { case: 'replacing', number: n, inUse: pub!.number, waitingSuggestions: waiting, title: `Publish v${n}`, lines: [`New documents are created from v${pub!.number} today. v${n} replaces it; v${pub!.number} stays in the history.`, ...warn] }
  // never published, and a Draft brought back from the archive (open-publish-box.r.the-words-for-a-restored-draft)
  return { case: 'first', number: n, inUse: undefined, waitingSuggestions: waiting, title: `Publish v${n}`, lines: [`Once v${n} is published, everyone can use it in Intake and Use Template.`, ...warn] }
}

/* ------------------------------------------------------------------ all or nothing */

type Rows = Pick<TemplateStore, 'templates' | 'suggestions' | 'activity'>
/** Runs several writes as one step: when any of them throws, every row is put back as it was. */
function allOrNothing(write: () => void, failed: () => TemplateError) {
  const before: Rows = (({ templates, suggestions, activity }) => ({ templates, suggestions, activity }))(store())
  try {
    write()
  } catch (e) {
    useTemplateStore.setState(before)
    if (e instanceof TemplateError) throw e
    throw failed()
  }
}

/* ------------------------------------------------------------------ actions */

/** legal-template-version.open-publish-box: what the small box says. Reads only, writes nothing. */
export async function openPublishBox(id: string): Promise<PublishBoxInfo> {
  const t = need(id)
  allow('publish', t)
  const info = publishBoxOf(t, store().suggestions)
  await latency()
  return info
}

/**
 * legal-template-version.publish: puts the latest version in use, making the next number only when the
 * draft holds changes no version has. Refuses an archived template, a name another published template has,
 * and a template someone has open in Word. The version, the status, Last updated and the Activity line land
 * as one write (r.the-version-and-the-status-land-together), and the name check sits in that same step
 * (r.two-same-name-publishes-at-once). A second press with nothing changed since makes nothing
 * (r.two-publishes-at-once-make-one-version) and returns the version in use.
 */
export async function publish(id: string): Promise<TemplateVersion> {
  const t = need(id)
  if (t.status === 'archived') throw new TemplateError('read-only', 'An archived template is not published. Restore it first.', 'legal-template-version.publish.r.an-archived-template-is-not-published')
  allow('publish', t)
  const inWord = t.editorFile?.openedBy ?? []
  if (inWord.length) {
    const who = inWord.map((u) => personName(store(), u)).join(', ')
    // PM: the exact words; the book says only "tell them that Word editing is still going on"
    throw new TemplateError('busy', `Word editing is still going on: ${who} has this template open in Word. Publish once Word is closed.`, 'legal-template-version.publish.r.word-changes-not-yet-back-stay-in-the-draft')
  }
  if (nothingToPublish(t)) {
    // nothing changed since the last Publish: the later of two presses makes none
    await latency()
    return publishedVersion(t)!
  }
  const at = nowIso()
  const me = store().me
  let version!: TemplateVersion
  allOrNothing(
    () => {
      // the name check and the status change in one step
      const other = store().templates.find((x) => !x.deleted && x.id !== t.id && x.status === 'published' && x.name.trim().toLowerCase() === t.name.trim().toLowerCase())
      if (other) throw new TemplateError('name-taken', `Another published template is called ${other.name.trim()}. Rename this one before publishing.`, 'legal-template-version.publish.r.a-taken-name-is-refused')
      const now = need(id) // the draft as it stands at the press (r.the-draft-as-it-stands-at-the-press)
      const latest = latestVersion(now)
      if (draftIsAhead(now)) {
        version = { number: (latest?.number ?? 0) + 1, madeBy: 'publish', madeOn: at, blocks: structuredClone(now.blocks), fields: structuredClone(now.fields), details: detailsOf(now), publishedBy: me, publishedOn: at }
      } else {
        // the version Clavia saved, as it stands: only who published it and when are written on it
        version = { ...latest!, publishedBy: me, publishedOn: at }
      }
      store().edit(id, (x) => {
        if (version.number > (latestVersion(x)?.number ?? 0)) x.versions.push(version)
        else x.versions[x.versions.length - 1] = version
        x.status = 'published'
        x.lastUpdated = at
      })
      store().log({ id: uid('a'), templateId: id, kind: 'published', who: me, at, version: version.number })
    },
    () => new TemplateError('busy', 'The publish did not go through. Try again.', 'legal-template-version.publish.r.the-version-and-the-status-land-together'),
  )
  await latency()
  return version
}

/**
 * legal-template.restore-a-version: writes an older version's wording and fields back into the draft. It
 * publishes nothing and saves no version; a waiting suggestion whose paragraph changes is marked "The text
 * changed since this was suggested". Not stopped by someone in Word: the open file takes the restored
 * wording (r.others-at-work-on-the-draft). Lands whole or not at all (r.a-restore-lands-whole-or-not-at-all).
 */
export async function restoreAVersion(id: string, number: number): Promise<void> {
  const t = need(id)
  if (t.status === 'archived') throw new TemplateError('read-only', 'No version is restored into an archived template.', 'legal-template.restore-a-version.r.not-on-an-archived-template')
  allow('restore-a-version', t)
  const v = t.versions.find((x) => x.number === number)
  if (!v) throw new TemplateError('not-found', `v${number} is not there any more.`)
  const at = nowIso()
  const before = new Map(t.blocks.filter((b) => b.id).map((b) => [b.id!, textOf(b)]))
  const after = new Map(v.blocks.filter((b) => b.id).map((b) => [b.id!, textOf(b)]))
  allOrNothing(
    () => {
      store().edit(id, (x) => {
        x.blocks = structuredClone(v.blocks)
        x.fields = structuredClone(v.fields)
        x.lastUpdated = at
        // an open Word file takes the restored wording at once, as a change Clavia makes is synced
        if (x.editorFile?.openedBy.length) x.editorFile.lastSynced = at
      })
      useTemplateStore.setState((s) => ({
        suggestions: s.suggestions.map((g) => (g.templateId === id && g.state === 'waiting' && before.get(g.change.blockId) !== after.get(g.change.blockId) ? { ...g, textChangedSince: true } : g)),
      }))
      store().log({ id: uid('a'), templateId: id, kind: 'version-restored', who: store().me, at, version: number })
    },
    () => new TemplateError('busy', `v${number} was not restored. Try again.`, 'legal-template.restore-a-version.r.a-restore-lands-whole-or-not-at-all'),
  )
  await latency()
}

export type TemplateDetailKey = 'type' | 'language' | 'jurisdiction'
export const DETAIL_LABEL: Record<TemplateDetailKey, string> = { type: 'Type', language: 'Language', jurisdiction: 'Jurisdiction' }

/**
 * legal-template.set-detail: Type, Jurisdiction or Language; saves at once with an Activity line; works in
 * Word mode too. Type is never blank; Jurisdiction and Language may be cleared. Only a value of the book's
 * lists is taken. The later of two changes is kept, each writing its line.
 */
export async function setDetail(id: string, key: TemplateDetailKey, value: string): Promise<void> {
  const t = need(id)
  allow('set-detail', t)
  if (key === 'type' && !value) throw new TemplateError('empty', 'A template always has a type.', 'legal-template.set-detail.r.two-changes-at-once-and-a-cleared-detail')
  const listed = key === 'type' ? CONTRACT_TYPES.some((x) => x.value === value) : !value || (key === 'language' ? LANGUAGES : JURISDICTIONS).some((x) => x.name === value)
  if (!listed) throw new TemplateError('not-found', `${value} is not on the list.`, key === 'language' ? 'legal-template.set-detail.r.the-language-list' : 'legal-template.set-detail.r.jurisdiction-list-with-flags-and-regions')
  if (t[key] === value) return // PM: picking the value already set saves nothing and writes no line
  const at = nowIso()
  const shown = key === 'type' ? CONTRACT_TYPES.find((x) => x.value === value)!.label : value
  store().update(id, { ...(key === 'type' ? { type: value as ContractType } : { [key]: value }), lastUpdated: at })
  store().log({ id: uid('a'), templateId: id, kind: 'detail-changed', who: store().me, at, detail: DETAIL_LABEL[key], value: shown })
  await latency()
}

/**
 * legal-intake-settings.set-template-edit-mode: Settings › Templates, by a Legal Admin, one value for every
 * template. Word needs the company's SharePoint connection; picking the mode already set saves nothing.
 */
export async function setTemplateEditMode(mode: Exclude<TemplateEditMode, ''>): Promise<void> {
  allow('set-template-edit-mode')
  const s = store().settings
  if (mode === 'word' && !s.sharePointConnected) throw new TemplateError('not-connected', 'Connect SharePoint first', 'legal-intake-settings.set-template-edit-mode.r.word-mode-needs-sharepoint')
  if ((s.templateEditMode || 'clavia') !== mode) useTemplateStore.setState((x) => ({ settings: { ...x.settings, templateEditMode: mode } }))
  await latency()
}
