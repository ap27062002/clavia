// Area E — Open in Word, the Word session coming back into the draft, and Download.
// Book: legal-template/open-in-editor.md, reclaim-into-the-draft.md, download.md; feat.template-word-and-download.
//
// There is no SharePoint behind Templates yet: the library folder, the Word file and the session are kept
// on the store, and the editor connector / idle timer are simulated by calling reclaimIntoTheDraft with
// what "Word" gives back (page/word/WordSessionSim.tsx does it from the page).
//
// LB-1552: Download of a template the server knows (a list row, or a page the server read: `serverKey`) is one call to
// Legal Template | Word {op:'download', key}, then the made file's bytes through POST /api/file/signed-url (the wiring
// guide's row). The server picks the wording (the draft for the owner, Legal Admins and Editors; the published version
// for everyone else) and makes the file: one made from an uploaded .docx keeps that file's look (layout 'upload'), any
// other is made from its wording (layout 'plain'). buildWordFile and wordingToDownload stay only for a template the
// in-memory store alone holds, and for Use Template's filled file.
//   not built on the server: openInWord, reclaimIntoTheDraft, WordSessionSim (Word mode, phase 4).
//   the mode follows the setting, also while SharePoint is down (who.ts isWordMode,
//   legal-intake-settings.set-template-edit-mode.r.word-mode-needs-sharepoint).
import { useTemplateStore } from '@/clavia/data/templateStore'
import {
  PLACEHOLDER_STYLES,
  drawPlaceholder,
  publishedVersion,
  textOf,
  type PlaceholderStyle,
  type Template,
  type TemplateBlock,
  type TemplateCommentThread,
  type TemplateField,
  type TemplateSuggestion,
} from '@/clavia/data/templates'
import { TemplateError, allow, latency, logActivity, need, nowIso, store, uid } from '@/clavia/templates/api/_shared'
import type { LegalTemplateWordInput } from '@/data/automationTypes'
import { LEGAL_TEMPLATE_WORD } from '@/data/callables'
import { signedFileBlob } from '@/data/signedFile'
import { callTemplate, templateRemoved } from '@/data/templateCall'
import { safeFileName } from '@/lib/saveFile'
import { makeDocx, type DocxPara } from '@/clavia/templates/page/word/docxFile'
import type { FromWord, TemplateLibraryFolder, WordPara, WordSettings } from '@/clavia/templates/page/word/types-word'
import { isReadOnly, mayChangeRole, viewerNow } from '@/clavia/templates/who'

/* ------------------------------------------------------------------ edit mode */

/**
 * legal-template.c.wording-is-edited-in-word: the mode always follows the setting. While it is `word` and the
 * company's SharePoint connection has dropped, the templates stay in Word mode: the content stays read only in Clavia
 * with a nudge to reconnect, and Open in Word asks the person to sign in to SharePoint
 * (legal-intake-settings.set-template-edit-mode.r.word-mode-needs-sharepoint,
 * dec.2026-11-30.the-word-file-is-kept-in-clavia-and-editing-follows-the-toggle). An empty setting counts as Clavia.
 */
export const wordModeLive = (s: WordSettings = store().settings) => s.templateEditMode === 'word'
/** Word mode with the company's SharePoint connection down: Open in Word asks to sign in, and nothing opens. */
export const sharePointDown = (s: WordSettings = store().settings) => wordModeLive(s) && !s.sharePointConnected
const settings = () => store().settings as WordSettings

/** legal-template.open-in-editor.r.with-no-sharepoint-open-in-word-asks-to-sign-in: the nudge. */
export const SIGN_IN_TO_SHAREPOINT = 'Sign in to SharePoint to open this template in Word.'

/* ------------------------------------------------------------------ the file's text */

const label = (fields: TemplateField[], k: string) => fields.find((f) => f.key === k)?.name || k
/** A paragraph as the Word file holds it: each `{{key}}` drawn as its name in the template's style, filled where `vals` has a value. */
export const drawText = (text: string, fields: TemplateField[], style: PlaceholderStyle, vals: Record<string, string> = {}) =>
  text.replace(/\{\{([a-z0-9_]+)\}\}/gi, (_, k: string) => vals[k]?.trim() || drawPlaceholder(style, label(fields, k)))

/** The template's Word file as paragraphs: the draft as it stands, placeholders in its style (legal-template.open-in-editor.r.a-templates-file-is-made-once). */
export function wordParasOf(t: Pick<Template, 'blocks' | 'fields' | 'placeholderStyle'>): WordPara[] {
  return t.blocks.map((b) => ({ kind: 'h' in b ? 'heading' : 'body', text: drawText(textOf(b), t.fields, t.placeholderStyle) }))
}

/* ------------------------------------------------------------------ Open in Word */

/** Word opened the one file; `url` is where Word for the web opens it. There is no download in its place any more
 *  (legal-template.open-in-editor.r.the-fallback-writes-no-activity-line, removed 2026-11-30). */
export type OpenInWordResult = { kind: 'word'; url: string; fileName: string }

/**
 * legal-template.open-in-editor. Word mode only (legal-template.open-in-editor.r.open-in-word-follows-the-edit-mode),
 * the owner, Legal Admins and Editors (r.who-may-and-in-which-mode), never a Commenter (r.a-commenter-is-not-offered-open-in-word)
 * nor a read-only template (r.not-for-a-read-only-template). The library folder is made once
 * (r.the-library-folder-is-made-once), the template's file is made once from the draft and reused
 * (r.a-templates-file-is-made-once), the person joins who has it open, and "opened in Word" is written.
 * With no SharePoint connected it is refused with the nudge to sign in to SharePoint: no download in its place, no
 * folder, no file and no "opened in Word" line (r.with-no-sharepoint-open-in-word-asks-to-sign-in).
 */
export async function openInWord(id: string): Promise<OpenInWordResult> {
  const t = need(id)
  if (sharePointDown(settings())) {
    // who may is asked first, as it would be with SharePoint up: the owner, a Legal Admin or an Editor, on a template
    // that is not read only (r.who-may-and-in-which-mode, r.a-commenter-is-not-offered-open-in-word, r.not-for-a-read-only-template)
    const v = viewerNow()
    if (!v.person || !mayChangeRole(t, v.person)) throw new TemplateError('not-allowed', 'You do not have permission to do this.', 'legal-template.open-in-editor.r.a-commenter-is-not-offered-open-in-word')
    if (isReadOnly(t)) throw new TemplateError('read-only', 'This template is archived, so it is read only.', 'legal-template.open-in-editor.r.not-for-a-read-only-template')
    await latency()
    throw new TemplateError('not-connected', SIGN_IN_TO_SHAREPOINT, 'legal-template.open-in-editor.r.with-no-sharepoint-open-in-word-asks-to-sign-in')
  }
  allow('open-in-editor', t)
  const me = store().me
  const at = nowIso()
  if (!settings().templateLibraryFolder) {
    // PM: a real SharePoint site and folder id come from the company's one connection; these are made up.
    const folder: TemplateLibraryFolder = { provider: 'sharepoint', siteId: 'sp-site-company', folderId: uid('sp-folder'), createdOn: at }
    useTemplateStore.setState((s) => ({ settings: { ...s.settings, templateLibraryFolder: folder } as WordSettings }))
  }
  const already = !!t.editorFile?.openedBy.includes(me)
  store().edit(id, (x) => {
    x.editorFile ??= { provider: 'sharepoint', fileId: `sp-file-${x.id}`, openedBy: [], live: true }
    if (!x.editorFile.openedBy.includes(me)) x.editorFile.openedBy.push(me)
    x.editorFile.openedOn = at
  })
  // a second press while the person is already in the file joins the same session (legal-template.open-in-editor.x.roger-joins-graces-file)
  // PM: does a second press by someone already in Word write a second "opened in Word"? Here it writes one per session.
  if (!already) logActivity(id, 'opened-in-word')
  await latency()
  const file = need(id).editorFile!
  // PM: a real Word for the web address needs the SharePoint file; this placeholder opens nothing.
  return { kind: 'word', url: `https://sharepoint.example/word/${encodeURIComponent(file.fileId)}`, fileName: fileNameFor(t.name) }
}

/* ------------------------------------------------------------------ back into the draft */

/** Every bracket style a name can be typed in, longest open first, so {{Name}} is not read as {Name}. */
const BRACKETS = [...PLACEHOLDER_STYLES].sort((a, b) => b.open.length - a.open.length)
const reEsc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
const NAME_RE = new RegExp(BRACKETS.map((s) => `${reEsc(s.open)}([^\\[\\](){}«»\\n]{1,60}?)${reEsc(s.close)}`).join('|'), 'g')

/**
 * legal-template.reclaim-into-the-draft.r.placeholders-typed-in-word: a name typed in any bracket style is a
 * placeholder; it places the field of that name, or makes one. Returns the paragraph in `{{key}}` form.
 */
function parseNames(text: string, fields: TemplateField[], keep: Set<string> = new Set()): string {
  return text.replace(NAME_RE, (whole: string, ...groups: unknown[]) => {
    // words in brackets the paragraph already had as plain text ("(each a party)") are not typed names
    if (keep.has(whole)) return whole
    const name = (groups.slice(0, BRACKETS.length).find((g) => typeof g === 'string') as string | undefined)?.trim()
    if (!name) return whole
    let f = fields.find((x) => x.name.trim().toLowerCase() === name.toLowerCase())
    if (!f) {
      let n = fields.length + 1
      let key = ''
      do key = `field_${n++}`
      while (fields.some((x) => x.key === key))
      f = { key, name, example: '' }
      fields.push(f)
    }
    return `{{${f.key}}}`
  })
}

/**
 * `refused`: the people whose work from this session was refused because they may no longer change the template
 * (taken off the share list or made a Commenter while in Word); nothing of theirs came back.
 */
export type ReclaimResult = { closed: boolean; changed: boolean; newFields: string[]; suggestions: number; comments: number; refused: string[] }

/** What a person taken off the list, or made a Commenter, is told when their Word work comes back (same words as api/review.ts's createSuggestion). */
export const NO_LONGER_MAY_CHANGE = 'You can no longer change this template.'

/**
 * legal-template.reclaim-into-the-draft (actor.editor-connector, timer.editor-idle; no person calls it).
 * A closed session's changes go into the DRAFT, make no version and write no Activity line of its own; Last
 * updated moves to the last change (r.a-closed-session-goes-into-the-draft). Changes Word tracked come back as
 * their authors' suggestions (r.tracked-changes-come-back-as-suggestions). Names typed in brackets make fields;
 * a field emptied in Word stays (r.placeholders-typed-in-word). Word comments come back as threads; a file
 * that cannot be read keeps the session open and brings nothing in (r.word-comments-and-a-failed-read).
 * `keepOpen`: the file changed while the session goes on (feat.template-word-and-download.work.file-changed,
 * legal-template.open-in-editor.r.the-page-follows-word): the changes come in, the session stays.
 */
export async function reclaimIntoTheDraft(id: string, fromWord: FromWord = {}, opts: { keepOpen?: boolean } = {}): Promise<ReclaimResult> {
  const none: ReclaimResult = { closed: false, changed: false, newFields: [], suggestions: 0, comments: 0, refused: [] }
  // a timer or the connector, not a person: no who_may; a gone template has nothing to bring back (legal-template.delete.r.what-a-delete-takes)
  const t = store().templates.find((x) => x.id === id && !x.deleted)
  if (!t?.editorFile) return none
  if (fromWord.unreadable) {
    await latency()
    return none
  }
  const at = nowIso()
  // an Editor removed, or moved to Commenter, while in Word has their next change refused, tracked or not, and
  // nothing of theirs comes back: the same check api/review.ts's createSuggestion and addCommentsFromWord make
  // (legal-template.share.r.a-removed-editors-work-in-progress, legal-template-suggestion.create.r.an-editor-taken-off-the-list-suggests-no-more,
  // legal-template-comment.add.r.a-comment-made-in-word). What came back before the removal stays as it is.
  const people = store().people
  const mayNow = (who: string) => mayChangeRole(t, people.find((p) => p.id === who))
  const refused = new Set<string>()
  const editedBy = fromWord.editedBy ?? (t.editorFile.openedBy.length === 1 ? t.editorFile.openedBy[0] : undefined)
  if (fromWord.paras && editedBy && !mayNow(editedBy)) {
    refused.add(editedBy)
    fromWord = { ...fromWord, paras: undefined }
  }
  for (const c of [...(fromWord.tracked ?? []), ...(fromWord.comments ?? [])]) if (!mayNow(c.authorId)) refused.add(c.authorId)
  const fields = structuredClone(t.fields)
  const before = new Set(fields.map((f) => f.key))
  let changed = false
  let blocks = t.blocks
  const changedIds = new Set<string>()
  if (fromWord.paras) {
    const drawn = wordParasOf(t)
    blocks = fromWord.paras.map((p, i) => {
      const old = t.blocks[i]
      // a paragraph Word left as it was keeps its own text, so its plain brackets are not read as names
      if (old && drawn[i]?.text === p.text && drawn[i]?.kind === p.kind) return old
      changed = true
      const plain = new Set(old ? [...textOf(old).replace(/\{\{[a-z0-9_]+\}\}/gi, '').matchAll(NAME_RE)].map((m) => m[0]) : [])
      const text = parseNames(p.text, fields, plain)
      const blockId = old?.id ?? uid('b')
      if (old?.id) changedIds.add(old.id)
      return p.kind === 'heading' ? { h: text, id: blockId } : { p: text, id: blockId }
    })
    if (fromWord.paras.length !== t.blocks.length) changed = true
    for (const b of t.blocks.slice(fromWord.paras.length)) if (b.id) changedIds.add(b.id)
  }
  const idAt = (i: number) => blocks[i]?.id
  const tracked: TemplateSuggestion[] = (fromWord.tracked ?? [])
    .filter((c) => idAt(c.para) && !refused.has(c.authorId))
    .map((c) => ({
      id: uid('s'),
      templateId: id,
      kind: 'wording',
      authorId: c.authorId,
      viaClavia: false,
      madeOn: at,
      change: { blockId: idAt(c.para)!, insert: c.insert, delete: c.delete, at: c.at, wordChangeId: c.wordChangeId },
      textChangedSince: false,
      state: 'waiting',
    }))
  const threads: TemplateCommentThread[] = (fromWord.comments ?? [])
    .filter((c) => c.text.trim() && !refused.has(c.authorId))
    .map((c) => ({
      id: uid('c'),
      templateId: id,
      quote: idAt(c.para) ? { blockId: idAt(c.para)!, text: c.quote ?? '' } : undefined,
      text: c.text.trim(),
      authorId: c.authorId,
      at,
      replies: [],
      status: 'open',
    }))
  const closed = !opts.keepOpen
  store().edit(id, (x) => {
    if (changed) {
      x.blocks = structuredClone(blocks)
      x.fields = fields
    }
    // a refused person's access went at once, so their Word session does not go on
    x.editorFile = { ...x.editorFile!, lastSynced: at, openedBy: closed ? [] : x.editorFile!.openedBy.filter((u) => !refused.has(u)) }
  })
  if (changed) {
    // Last updated is the time of the last change in Word, not the time the session closes
    store().update(id, { lastUpdated: fromWord.lastChangeAt ?? at })
    // ripple legal-template.reclaim-into-the-draft~legal-template-suggestion.l.template: a waiting suggestion on changed words stays, marked
    useTemplateStore.setState((s) => ({
      suggestions: s.suggestions.map((x) => (x.templateId === id && x.state === 'waiting' && changedIds.has(x.change.blockId) ? { ...x, textChangedSince: true } : x)),
    }))
  }
  if (tracked.length) useTemplateStore.setState((s) => ({ suggestions: [...tracked, ...s.suggestions] }))
  if (threads.length) useTemplateStore.setState((s) => ({ comments: [...threads, ...s.comments] }))
  // each tracked change is its author's suggestion and writes the line a suggestion writes (legal-template-suggestion.create)
  for (const s of tracked) logActivity(id, 'change-suggested', { who: s.authorId, at })
  // PM: does a Word comment write "commented" in Activity, as a comment added in Clavia does? Here it does, by its author.
  for (const c of threads) logActivity(id, 'commented', { who: c.authorId, at, threadId: c.id })
  await latency()
  return { closed, changed, newFields: fields.filter((f) => !before.has(f.key)).map((f) => f.name), suggestions: tracked.length, comments: threads.length, refused: [...refused] }
}

/* ------------------------------------------------------------------ Download */

/** The wording as a .docx: the name as its title, placeholders in the template's style, filled where `vals` has a value. Accepted text only. */
export function buildWordFile(name: string, blocks: TemplateBlock[], fields: TemplateField[], style: PlaceholderStyle, vals: Record<string, string> = {}): Promise<Blob> {
  const paras: DocxPara[] = [
    { kind: 'title', text: name || 'Untitled template' },
    ...blocks.filter((b) => textOf(b).trim()).map((b): DocxPara => ({ kind: 'h' in b ? 'heading' : 'body', text: drawText(textOf(b), fields, style, vals) })),
  ]
  return makeDocx(paras)
}

/** "<name>.docx", the whole name kept; only the characters a file name cannot hold are taken out. */
export const fileNameFor = (name: string, ext = 'docx') => `${(name || 'Untitled template').replace(/[\\/:*?"<>|]+/g, ' ').trim()}.${ext}`

/** What a person gets from Download (legal-template.download.r.who-gets-which-version, r.when-there-is-no-version-for-them). */
export function wordingToDownload(t: Template, person = viewerNow().person) {
  const v = publishedVersion(t)
  if (mayChangeRole(t, person) || !v) return { which: 'draft' as const, name: t.name, blocks: t.blocks, fields: t.fields, style: t.placeholderStyle }
  return { which: 'published' as const, version: v.number, name: v.details.name, blocks: v.blocks, fields: v.fields, style: v.details.placeholderStyle }
}

/** What Legal Template | Word download answers in `data` (the wiring guide, 30 Nov). */
export interface ServerDownload {
  /** "<name>.docx", as the browser saves it */
  fileName?: string
  /** the made file's details, sent as they are to /api/file/signed-url */
  file?: unknown
  /** 'upload': written into the .docx the template was made from, so its headers, footers, styles and page setup stay; 'plain': made from the wording */
  layout?: string
  /** which wording the server gave this person: 'draft' or 'published' */
  which?: string
  version?: number
  why?: string
}

/** What a download hands the browser. `layout` and `which` are the server's, for a server template. */
export type Downloaded = { fileName: string; blob: Blob; layout?: string; which?: string; version?: number }

/** The words when the server made no file, or answered none. */
export const NO_FILE = 'The Word file could not be made. Try again.'

/** The key a server template is named by: the one given, or the key of the row a page read wrote. Undefined for a store-only template. */
const serverKeyOf = (id: string, key?: string) => key || store().templates.find((x) => x.id === id && !x.deleted && !!x.serverKey)?.serverKey

/**
 * Download on the server: Word {op:'download', key}, then the file's bytes through the signed-url call. Who may, which
 * wording and the file's look are the server's (legal-template.download.r.who-may, r.who-gets-which-version,
 * r.a-docx-with-placeholders-in-the-style). A gone template is dropped from what the screens hold, as the guide's
 * not_found says, so the list and an open page read it again.
 */
async function downloadFromServer(name: string | undefined, key: string): Promise<Downloaded> {
  const input: LegalTemplateWordInput = { op: 'download', key }
  let data: ServerDownload | null | undefined
  try {
    data = await callTemplate<ServerDownload | null | undefined>(LEGAL_TEMPLATE_WORD, input)
  } catch (e) {
    if (e instanceof TemplateError && e.code === 'not-found') templateRemoved()
    throw e
  }
  if (!data?.file) throw new TemplateError('failed', data?.why || NO_FILE)
  const blob = await signedFileBlob(data.file)
  // the server's name, kept whole; the file is always a .docx, so a name not ending in .docx gets it ("Mutual.NDA" →
  // "Mutual.NDA.docx", never left as a ".NDA" file)
  const named = safeFileName(data.fileName, '')
  const fileName = named ? (/\.docx$/i.test(named) ? named : `${named}.docx`) : fileNameFor(name ?? '')
  return { fileName, blob, layout: data.layout, which: data.which, version: data.version }
}

/**
 * legal-template.download: everyone who can see the template (r.who-may); the owner, Legal Admins and Editors get
 * the draft, everyone else the last published version, or the draft when it was never published. A .docx named
 * "<name>.docx" with the placeholders in the style; accepted text only (r.what-a-download-holds); nothing is stored
 * and no Activity line is written (r.a-docx-with-placeholders-in-the-style).
 * `key`: a list row's key; a page passes none, and its row's key is used. A template the server knows goes to the
 * server (LB-1552); one the in-memory store alone holds keeps the stand-in below.
 */
export async function downloadTemplate(id: string, key?: string): Promise<Downloaded> {
  const k = serverKeyOf(id, key)
  if (k) return downloadFromServer(store().templates.find((x) => x.id === id)?.name, k)
  const t = need(id)
  allow('download', t)
  const w = wordingToDownload(t)
  const blob = await buildWordFile(w.name, w.blocks, w.fields, w.style)
  await latency()
  return { fileName: fileNameFor(w.name), blob }
}

/** Saves a file in the browser (UI helper shared by Download and Download filled). */
export function saveFile(blob: Blob, fileName: string) {
  const a = document.createElement('a')
  a.href = URL.createObjectURL(blob)
  a.download = fileName
  document.body.append(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(a.href), 4000)
}

/** A refusal's words; a gone template says so (proof.template-download-and-open-in-word-on-a-deleted-template-say-so). */
export function refusalWords(e: unknown): string {
  // need()'s gone-template refusal is already in the book's words ("This template has been deleted.")
  if (e instanceof TemplateError) return e.message
  return 'That did not work. Try again.'
}
