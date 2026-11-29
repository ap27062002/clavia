// Area A — the list's actions: clone, archive, restore, delete, and their Undo.
// Book: legal-template/clone.md, archive.md, restore.md, delete.md; feat.templates-list, feat.templates-library;
// legal-template/00-about.md (what-undo-takes-back, what-an-undo-writes, a-status-change-and-last-updated).
//
// This is the in-memory "server": each function is the one call its book action names, so the real
// automation replaces it one for one. Messages, Undo timers and highlights are the screen's (list/statusActions.tsx).
import { useTemplateStore } from '@/clavia/data/templateStore'
import type { Template, TemplateStatus } from '@/clavia/data/templates'
import { publishedVersion } from '@/clavia/data/templates'
import { TemplateError, allow, latency, logActivity, need, nowIso, sameName, store, touch, uid } from '@/clavia/templates/api/_shared'
import { reclaimIntoTheDraft } from '@/clavia/templates/api/word'
import { isOwner, mayManage, viewerNow } from '@/clavia/templates/who'

/** legal-template.r.undo-messages-stay-ten-seconds */
export const UNDO_MS = 10_000

/** The name the Clone dialog starts with: "<name> (copy)", then "(copy 2)", "(copy 3)" when taken (legal-template.clone.r.the-name-starts-as-a-copy). */
export function cloneNameFor(id: string): string {
  const t = need(id)
  const taken = (name: string) => store().templates.some((x) => !x.deleted && sameName(x.name, name))
  let name = `${t.name} (copy)`
  for (let k = 2; taken(name); k++) name = `${t.name} (copy ${k})`
  return name
}

/**
 * legal-template.clone: a new Draft at v1 owned by the cloner, with the wording, fields, details and
 * placeholder style, and no comments, activity, versions, sharing, conversation or Word file.
 * The owner copies the draft; anyone else copies the published version. The server sets the owner and
 * what is copied whatever the call says (proof.clone-the-server-sets-the-owner-and-the-version-copied-whatever-the-call-says):
 * the call carries only the template and the name. A name is never refused for being taken: a draft may hold
 * any name (legal-template.clone.r.two-clones-at-once-make-two-copies).
 */
export async function cloneTemplate(id: string, name: string): Promise<Template> {
  const t = need(id)
  allow('clone', t)
  if (!name.trim()) throw new TemplateError('empty', 'Give the copy a name.', 'legal-template.clone.r.the-name-starts-as-a-copy')
  const me = viewerNow().person!
  const pub = publishedVersion(t)
  const from = isOwner(t, me) || !pub ? { blocks: t.blocks, fields: t.fields, d: t } : { blocks: pub.blocks, fields: pub.fields, d: pub.details }
  const at = nowIso()
  const copy: Template = {
    id: uid('tpl'),
    name: name.trim(),
    status: 'draft',
    type: from.d.type,
    language: from.d.language,
    jurisdiction: from.d.jurisdiction,
    placeholderStyle: from.d.placeholderStyle,
    fields: structuredClone(from.fields),
    blocks: structuredClone(from.blocks),
    description: t.description,
    owner: me.id,
    createdOn: at,
    lastUpdated: at,
    sharedWith: [],
    versions: [],
  }
  store().add(copy)
  logActivity(copy.id, 'cloned', { from: t.name })
  await latency()
  return copy
}

/**
 * legal-template.archive: no dialog, set at once, with Undo. Returns the status to give back on Undo.
 * The Activity line is NOT written here: it is written by `finishArchive` once the message goes without
 * Undo (legal-template.r.what-an-undo-writes: "the line is never written first and removed after").
 * A Word session open at the archive comes into the draft first
 * (legal-template.archive.r.an-open-word-session-goes-into-the-draft-first).
 */
export async function archiveTemplate(id: string): Promise<{ statusBefore: TemplateStatus }> {
  const t = need(id)
  allow('archive', t)
  if (t.editorFile?.openedBy.length) await reclaimIntoTheDraft(id)
  const statusBefore = t.status
  store().update(id, { status: 'archived' })
  touch(id)
  pendingArchives.add(id)
  await latency()
  return { statusBefore }
}

/** Archives whose message still shows: their Activity line waits for it to go. */
const pendingArchives = new Set<string>()

/** Undo of Archive: puts back the status it had, logs nothing, moves Last updated again (legal-template.r.what-an-undo-writes). */
export async function undoArchive(id: string, statusBefore: TemplateStatus): Promise<void> {
  const t = need(id)
  if (!mayManage(t, viewerNow().person)) throw new TemplateError('not-allowed', 'You do not have permission to do this.', 'legal-template.r.the-server-checks-every-action')
  if (t.status !== 'archived') throw new TemplateError('bad-status', 'This template is no longer archived.', 'legal-template.r.what-undo-takes-back')
  pendingArchives.delete(id)
  store().update(id, { status: statusBefore })
  touch(id)
  await latency()
}

/** The archive's message went without Undo: write its one "archived" line (legal-template.archive.r.archive-with-no-dialog-and-undo). */
export async function finishArchive(id: string): Promise<void> {
  if (!pendingArchives.delete(id)) return
  const t = store().templates.find((x) => x.id === id && !x.deleted)
  if (!t || t.status !== 'archived') return
  logActivity(id, 'archived')
  await latency()
}

/**
 * legal-template.restore: only an Archived template; always back as a Draft, with its "restored" line.
 * A restore that arrives for a template that is not Archived (two people at once, a page that still showed
 * it Archived) changes nothing, writes no line, and is not an error: `false` back, and the page shows the
 * template as it is now (legal-template.restore.r.only-an-archived-template-is-restored).
 */
export async function restoreTemplate(id: string): Promise<boolean> {
  const t = need(id)
  // who may comes first: an Archived template is read only, but restore is how it stops being so
  if (!mayManage(t, viewerNow().person)) throw new TemplateError('not-allowed', 'You do not have permission to do this.', 'legal-template.r.the-server-checks-every-action')
  if (t.status !== 'archived') {
    await latency()
    return false
  }
  allow('restore', t)
  pendingArchives.delete(id)
  store().update(id, { status: 'draft' })
  touch(id)
  logActivity(id, 'restored')
  await latency()
  return true
}

/**
 * legal-template.delete: after the dialog, the template leaves Templates for everyone at once and comes back
 * on Undo while the message shows. It writes no Activity line: the template's own Activity goes with it.
 * A second delete of a template already deleted is refused as gone (need).
 */
export async function deleteTemplate(id: string): Promise<void> {
  const t = need(id)
  allow('delete', t)
  store().update(id, { deleted: { at: nowIso(), by: store().me, statusBefore: t.status } })
  await latency()
}

/** Undo of Delete: the template back where it was, as it was before; Last updated does not move (legal-template.r.what-undo-takes-back). */
export async function undoDelete(id: string): Promise<void> {
  const t = store().templates.find((x) => x.id === id)
  if (!t?.deleted || finishing.has(id)) throw new TemplateError('not-found', 'This template can no longer be brought back.', 'legal-template.r.what-undo-takes-back')
  store().update(id, { deleted: undefined })
  await latency()
}

/* ------------------------------------------------------------------ the final delete and its retries */

/** What a final delete erases, in order: the Word file first (the step that reaches outside), the row last. */
export type DeleteStep = 'word-file' | 'suggestions' | 'comments' | 'activity' | 'template'
const STEPS: DeleteStep[] = ['word-file', 'suggestions', 'comments', 'activity', 'template']

/**
 * legal-template.delete.r.a-delete-that-stops-part-way: retried by itself up to 3 times over 10 minutes
 * (q.legal-template-delete-retries-and-who-is-told, recommended): after 1, 3 and 6 more minutes.
 */
export const DELETE_RETRY_MS = [60_000, 180_000, 360_000]

/** A test seam: return true to make a step fail, as SharePoint not answering would. */
let fault: (step: DeleteStep, templateId: string) => boolean = () => false
export const setDeleteFault = (f: ((step: DeleteStep, templateId: string) => boolean) | null) => void (fault = f ?? (() => false))

/** Deletes being finished now (Undo is too late for them). */
const finishing = new Set<string>()

/** A delete that could not finish: the template came back, and the person who deleted it is told on the list. */
export interface DeleteNotice {
  templateId: string
  name: string
  userId: string
}
let notices: DeleteNotice[] = []

/** The notices for the signed-in person, taken (each shows once), for the Templates list to say when it opens. */
export function takeDeleteNotices(): DeleteNotice[] {
  const me = store().me
  const mine = notices.filter((n) => n.userId === me)
  notices = notices.filter((n) => n.userId !== me)
  return mine
}

/** Runs the steps not yet done; true when every step is done. */
function runSteps(id: string, done: Set<DeleteStep>): boolean {
  for (const step of STEPS) {
    if (done.has(step)) continue
    if (fault(step, id)) return false
    if (step === 'suggestions') useTemplateStore.setState((s) => ({ suggestions: s.suggestions.filter((x) => x.templateId !== id) }))
    if (step === 'comments') useTemplateStore.setState((s) => ({ comments: s.comments.filter((x) => x.templateId !== id) }))
    if (step === 'activity') useTemplateStore.setState((s) => ({ activity: s.activity.filter((x) => x.templateId !== id) }))
    if (step === 'template') store().remove(id)
    // word-file: the file in the library folder goes, and any open session with it (no Word in memory)
    done.add(step)
  }
  return true
}

/**
 * Once the "<name> deleted." message has gone: the template is gone for good with its versions, fields,
 * suggestions, threads, Activity and Word file (legal-template.delete.r.what-a-delete-takes). Its conversation
 * stays in History: nothing here touches the chat. A step that fails is retried by itself; while it retries the
 * template stays off every list and reads as deleted. When it still cannot finish, the template comes back, and
 * the person who deleted it gets a notice on the Templates list.
 *
 * Resolves with 'done', 'retrying' (a step failed and a retry is set), or 'gone' (nothing to do: undone or never deleted).
 * `onSettled` hears the end of the retries: 'done' or 'came-back'.
 */
export async function finishDelete(
  id: string,
  opts: { retryMs?: number[]; onSettled?: (end: 'done' | 'came-back') => void } = {},
): Promise<'done' | 'retrying' | 'gone'> {
  const t = store().templates.find((x) => x.id === id)
  if (!t?.deleted || finishing.has(id)) return 'gone'
  finishing.add(id)
  const retryMs = opts.retryMs ?? DELETE_RETRY_MS
  const done = new Set<DeleteStep>()
  const deleter = t.deleted.by
  const name = t.name
  await latency()
  if (runSteps(id, done)) {
    finishing.delete(id)
    opts.onSettled?.('done')
    return 'done'
  }
  let tries = 0
  const retry = () => {
    tries++
    if (runSteps(id, done)) {
      finishing.delete(id)
      opts.onSettled?.('done')
      return
    }
    if (tries < retryMs.length) return void setTimeout(retry, retryMs[tries])
    // could not finish: it comes back, so Delete can be pressed again
    finishing.delete(id)
    store().update(id, { deleted: undefined })
    notices.push({ templateId: id, name, userId: deleter })
    opts.onSettled?.('came-back')
  }
  setTimeout(retry, retryMs[0])
  return 'retrying'
}
