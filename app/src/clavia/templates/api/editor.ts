// Area C — the wording, the name, fields, placeholders and the placeholder style.
// Book: legal-template/update.md, legal-template/set-placeholder-style.md, legal-template-field/ (add, rename,
// delete, delete-placeholder); feat.template-page.scope.wording/placeholders/fields/placeholder-style/rename.
//
// The stored wording names a blank as `{{key}}` (see data/templates.ts); a rename or a style change never
// rewrites the wording.
//
// LB-1550: on a template the server read (`serverKey`, pageRead.ts) each function is the wiring guide's call, and
// the server decides who may, what is kept and what Activity says; a refusal comes back as a TemplateError in the
// server's own words. The wording goes to the template's doc through Legal Template | Doc (editorDoc.ts); the name,
// the fields, the placeholders and the style through Legal Template | Change. After each Change every Templates read
// is read again. A template only the in-memory store holds (made by an area not wired yet) keeps the stand-in below.
//   keep in UI: nextFieldKey, fieldKeyFor (display only: the server makes the key on field-add, and data.key wins).
//   setFieldExample: Change field-example (the guide, 30 Nov). The page still offers no control for it: the book's
//               Fields tab offers only Rename and Delete, and no screen changes an example after Clavia set it
//               (legal-template-field.f.example).
import { useTemplateStore } from '@/clavia/data/templateStore'
import { PLACEHOLDER_STYLES, textOf, type PlaceholderStyle, type Template, type TemplateBlock, type TemplateField } from '@/clavia/data/templates'
import { TemplateError, allow, latency, logActivity, nameIsFree, need, store, touch, uid } from '@/clavia/templates/api/_shared'
import { docPlaceOf, isClash, pageIdAt, queued, readWording, rememberSuggestedField, writeAllBlocks, writeBlock, writeBlockAfter, writeBlockById, writeTrackedJoin, writeTrackedSplit } from '@/clavia/templates/api/editorDoc'
import type { Typist } from '@/clavia/templates/api/trackedDoc'
import { fieldNamed } from '@/clavia/templates/page/placeholders/chips'
import type { LegalTemplateChangeInput } from '@/data/automationTypes'
import { LEGAL_TEMPLATE_CHANGE } from '@/data/callables'
import { backendCodeOf, callTemplate, templateRefused, templateWritten } from '@/data/templateCall'

/* ------------------------------------------------------------------ the server's template */

/** The template the server read, or undefined for one only the in-memory store holds. */
const serverRow = (id: string) => store().templates.find((x) => x.id === id && !x.deleted && !!x.serverKey)

/** A server template's row, or the book's words for a gone one. */
function needServer(id: string): Template {
  const t = serverRow(id)
  if (!t) throw new TemplateError('not-found', 'This template has been deleted.', 'legal-template.r.a-deleted-templates-link-says-so')
  return t
}

/** One Change call; every Templates read is read again once it lands. */
async function change<T>(input: LegalTemplateChangeInput): Promise<T> {
  try {
    const data = await callTemplate<T>(LEGAL_TEMPLATE_CHANGE, input)
    templateWritten()
    return data
  } catch (e) {
    // a template already gone drops the cached page reads, so an open page reads it again and says deleted
    // (legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends)
    templateRefused(e)
    throw e
  }
}

/** Rename and field-rename answer `conflict` when the name is taken (the guide's Errors table). */
const takenOr = (e: unknown, rule: string) => (backendCodeOf(e) === 'conflict' && e instanceof Error ? new TemplateError('name-taken', e.message, rule) : e)

/** A field as the server sends it back. */
const fieldFrom = (f: TemplateField): TemplateField => ({ key: f.key, name: f.name, example: f.example ?? '', ...(f.from ? { from: f.from } : {}) })

const setText = (b: TemplateBlock, text: string) => {
  if ('h' in b) b.h = text
  else b.p = text
}

/** The Activity line just written (logActivity puts it first), so an Undo can take it back. */
const lastActivityId = () => store().activity[0]?.id

/**
 * legal-template.update: typing into one paragraph or heading of the draft. Waiting suggestions on that
 * paragraph get "The text changed since this was suggested" in the same write
 * (legal-template.update.r.a-save-and-its-suggestion-marks-land-together).
 */
export async function updateBlock(id: string, index: number, text: string): Promise<void> {
  if (serverRow(id)) return writeBlock(id, index, text)
  const t = need(id)
  allow('update', t)
  const b = t.blocks[index]
  if (!b) throw new TemplateError('not-found', 'That paragraph is not there any more.')
  if (textOf(b) === text) return
  useTemplateStore.setState((s) => ({
    templates: s.templates.map((x) => {
      if (x.id !== id) return x
      const next = structuredClone(x)
      setText(next.blocks[index]!, text)
      return next
    }),
    suggestions: b.id
      ? s.suggestions.map((g) => (g.templateId === id && g.state === 'waiting' && g.change.blockId === b.id && !g.textChangedSince ? { ...g, textChangedSince: true } : g))
      : s.suggestions,
  }))
  touch(id)
  await latency()
}

/** legal-template.update.r.enter-in-the-title-and-in-a-paragraph: Enter starts a new paragraph after this one. */
export async function insertBlockAfter(id: string, index: number, block: TemplateBlock = { p: '' }): Promise<void> {
  if (serverRow(id)) return writeBlockAfter(id, index, block)
  const t = need(id)
  allow('update', t)
  store().edit(id, (x) => void x.blocks.splice(index + 1, 0, { id: uid('b'), ...block }))
  touch(id)
  await latency()
}

/* ------------------------------------------------------------------ Track changes on a server template (LB-1491) */

/**
 * legal-template-suggestion.create on a server template: a paragraph typed with Track changes on, written into the
 * doc as the person's tracked change (trackedDoc.ts), with logSuggestion so the server writes "suggested a change" on
 * Activity and leaves Last updated alone (r.writes-a-suggested-a-change-line, r.a-suggestion-leaves-the-template-as-it-was).
 * The server refuses a Commenter's, a stranger's and an archived template's (r.only-who-may-change-makes-one,
 * r.no-suggestion-while-read-only); the refusal comes back in its words. A placeholder whose field is new
 * (r.how-much-is-one-suggestion): Change field-add with `suggested: true` first; the field joins the template's fields
 * only when the suggestion is accepted, so the page only remembers its name for the placeholder.
 */
export async function suggestBlock(id: string, index: number, text: string, me: Typist, placed?: { key: string; name: string; made: boolean }): Promise<void> {
  needServer(id)
  // the paragraph, by the page's id: one added above while the field is added must not move the words
  const pageId = pageIdAt(id, index)
  if (!placed?.made) return writeBlockById(id, pageId, text, me)
  const name = placed.name.trim()
  const data = await queued(id, () => change<{ key?: string; name?: string }>({ op: 'field-add', templateId: id, name, suggested: true })).catch((e: unknown) => {
    // refused: said with what was typed, so no words go silently
    const typed = text.split(`{{${placed.key}}}`).join(`[${name}]`).trim()
    throw new TemplateError(e instanceof TemplateError ? e.code : 'failed', `${e instanceof Error && e.message ? e.message : 'The field was not suggested.'} What you typed: “${typed}”`)
  })
  const key = data.key || placed.key
  rememberSuggestedField(id, key, data.name ?? name)
  return writeBlockById(id, pageId, text.split(`{{${placed.key}}}`).join(`{{${key}}}`), me)
}

/** Enter at shown offset `offset` of paragraph `index` with Track changes on (editorDoc.ts writeTrackedSplit). */
export function splitTracked(id: string, index: number, offset: number, me: Typist): Promise<void> {
  try {
    needServer(id)
    return writeTrackedSplit(id, pageIdAt(id, index), offset, me)
  } catch (e) {
    return Promise.reject(e)
  }
}

/** Backspace at the start of paragraph `index` with Track changes on: joined to the one above (editorDoc.ts writeTrackedJoin). */
export function joinTracked(id: string, index: number, me: Typist): Promise<void> {
  try {
    needServer(id)
    return writeTrackedJoin(id, pageIdAt(id, index - 1), pageIdAt(id, index), me)
  } catch (e) {
    return Promise.reject(e)
  }
}

/** Replaces the whole draft wording (the .docx editor's save). */
export async function replaceBlocks(id: string, blocks: TemplateBlock[]): Promise<void> {
  if (serverRow(id)) return writeAllBlocks(id, blocks)
  const t = need(id)
  allow('update', t)
  store().update(id, { blocks: structuredClone(blocks) })
  touch(id)
  await latency()
}

/**
 * legal-template.update (rename): typing in the title or Name ▾ → Rename. A blank name puts the old one back
 * (returns the name kept). A Published template's new name is checked at once; a draft's at Publish
 * (legal-template.update.r.when-a-new-name-is-checked).
 */
export async function renameTemplate(id: string, name: string): Promise<string> {
  if (serverRow(id)) return renameOnServer(id, name)
  const t = need(id)
  allow('rename', t)
  const next = name.replace(/\n/g, ' ')
  if (!next.trim()) return t.name // legal-template.update.r.a-blank-name-puts-the-old-one-back
  if (next === t.name) return t.name
  if (t.status === 'published' && !nameIsFree(next, id))
    throw new TemplateError('name-taken', 'A template with that name already exists.', 'legal-template.update.r.renaming-a-published-template')
  store().update(id, { name: next })
  touch(id)
  await latency()
  return next
}

/** Change rename: a Published template's taken name is refused by the server (conflict); a draft's waits for Publish. */
async function renameOnServer(id: string, name: string): Promise<string> {
  const t = needServer(id)
  const next = name.replace(/\n/g, ' ')
  if (!next.trim()) return t.name // legal-template.update.r.a-blank-name-puts-the-old-one-back
  if (next === t.name) return t.name
  const data = await change<{ name?: string; same?: boolean }>({ op: 'rename', templateId: id, name: next }).catch((e) => {
    throw takenOr(e, 'legal-template.update.r.renaming-a-published-template')
  })
  const kept = data.same ? t.name : (data.name ?? next)
  store().update(id, { name: kept })
  return kept
}

/** A key no field of this template has yet. */
export function nextFieldKey(t: Pick<Template, 'fields'>): string {
  let n = t.fields.length + 1
  let key = ''
  do key = `field_${n++}`
  while (t.fields.some((f) => f.key === key))
  return key
}

/** A key made from the field's name (Counterparty → counterparty), one no field of this template has. A key never changes after. */
export function fieldKeyFor(t: Pick<Template, 'fields'>, name: string): string {
  const base = name.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '').slice(0, 40) || 'field'
  let key = base
  let i = 2
  while (t.fields.some((f) => f.key === key)) key = `${base}_${i++}`
  return key
}

/**
 * legal-template-field.add: a placeholder typed in brackets, or Create “<words>” in the field list. `place` is the
 * paragraph's new text, holding `{{key}}`; without it the placeholder goes at the end of the last paragraph.
 * A name a field already has places that field again (legal-template-field.r.one-field-per-name), so two people
 * making one name at once get one field (legal-template-field.add.r.empty-brackets-and-two-at-once).
 * Returns the key placed and whether a field was made.
 */
export async function addField(id: string, field: { key?: string; name: string; example?: string }, place?: { index: number; text: string }): Promise<string> {
  if (serverRow(id)) return addFieldOnServer(id, field, place)
  const t = need(id)
  allow('field-add', t)
  const name = field.name.trim()
  if (!name) throw new TemplateError('empty', 'A field needs a name.', 'legal-template-field.add.r.empty-brackets-and-two-at-once')
  const asked = field.key ?? fieldKeyFor(t, name)
  const same = fieldNamed(t.fields, name)
  const key = same ? same.key : t.fields.some((f) => f.key === asked) ? fieldKeyFor(t, name) : asked
  store().edit(id, (x) => {
    if (!same) x.fields.push({ key, name, example: field.example ?? '' })
    if (place && x.blocks[place.index]) setText(x.blocks[place.index]!, place.text.split(`{{${asked}}}`).join(`{{${key}}}`))
    else {
      const last = [...x.blocks].reverse().find((b) => 'p' in b) as { p: string } | undefined
      if (last) last.p = `${last.p} {{${key}}}`
      else x.blocks.push({ id: uid('b'), p: `{{${key}}}` })
    }
  })
  touch(id)
  if (!same) logActivity(id, 'field-added', { value: name })
  await latency()
  return key
}

/**
 * Change field-add, then the placeholder written into its paragraph with a Doc op. The server makes the key
 * (`data.key`; `existed` when a field already has that name), so the `{{key}}` the page put in the paragraph is
 * swapped for it before the paragraph is written.
 */
async function addFieldOnServer(id: string, field: { key?: string; name: string; example?: string }, place?: { index: number; text: string }): Promise<string> {
  const t = needServer(id)
  const name = field.name.trim()
  if (!name) throw new TemplateError('empty', 'A field needs a name.', 'legal-template-field.add.r.empty-brackets-and-two-at-once')
  // the paragraph, by the page's id: a paragraph added above while the call goes must not move the placeholder
  const blocks = t.blocks
  const at = place ? place.index : blocks.map((b, i) => ({ b, i })).filter(({ b }) => 'p' in b).pop()?.i
  const pageId = at === undefined ? undefined : pageIdAt(id, at)
  const textHere = () => {
    const b = pageId ? store().templates.find((x) => x.id === id)?.blocks.find((y) => y.id === pageId) : undefined
    return b ? textOf(b) : undefined
  }
  // the paragraph's words as the add starts (should it go meanwhile, its write says so)
  const start = textHere()
  const data = await queued(id, () => change<{ key?: string; name?: string; existed?: boolean }>({ op: 'field-add', templateId: id, name, ...(field.example ? { example: field.example } : {}) }))
  const key = data.key || field.key || fieldKeyFor(t, name)
  const has = store().templates.find((x) => x.id === id)?.fields.some((f) => f.key === key)
  if (!data.existed && !has) store().edit(id, (x) => void x.fields.push({ key, name: data.name ?? name, example: field.example ?? '' }))
  const asked = field.key ?? key
  const withKey = (text: string) => text.split(`{{${asked}}}`).join(`{{${key}}}`)
  if (!pageId) {
    await writeAllBlocks(id, [{ p: `{{${key}}}` }])
    return key
  }
  /* LB-1560: the paragraph's words are read again right before each try, never kept from the moment the bracket
     closed. Words typed there while the field was added went to the page (their write queued behind the add) with
     the typed placeholder in them: those words are placed, the placeholder taking the server's key. With no typed
     placeholder in the paragraph (nothing typed meanwhile, or the doc's words came back after a failed try) the words
     the bracket closed in go. */
  const words = () => {
    const now = textHere()
    if (!place) return `${now ?? start ?? ''} {{${key}}}`
    return withKey(now?.includes(`{{${asked}}}`) ? now : place.text)
  }
  try {
    await writeBlockById(id, pageId, words()).catch((e) => {
      // tried once more, unless someone else's newer words are in that paragraph now
      if (isClash(e)) throw e
      return writeBlockById(id, pageId, words())
    })
  } catch (e) {
    // the field is made; only its place is missing. Retry puts it at the end of that paragraph as it is now.
    const retry = () => {
      const b = store().templates.find((x) => x.id === id)?.blocks.find((y) => y.id === pageId)
      if (!b) return Promise.reject(new TemplateError('not-found', 'That paragraph is not there any more.'))
      return writeBlockById(id, pageId, `${textOf(b)} {{${key}}}`)
    }
    throw Object.assign(new TemplateError('failed', `The field “${data.name ?? name}” was added but not placed in the wording. ${e instanceof Error ? e.message : ''}`.trim()), { retry })
  }
  return key
}

/** legal-template-field.rename: renames every placeholder, keeps the key and the example. Refuses an empty name and one another field has. */
export async function renameField(id: string, key: string, name: string): Promise<void> {
  if (serverRow(id)) return renameFieldOnServer(id, key, name)
  const t = need(id)
  allow('field-rename', t)
  const f = t.fields.find((x) => x.key === key)
  if (!f) throw new TemplateError('not-found', 'That field is not there any more.')
  const next = name.replace(/\s*\n\s*/g, ' ').trim()
  if (!next) throw new TemplateError('empty', 'A field needs a name.', 'legal-template-field.rename.r.a-taken-or-empty-name')
  if (t.fields.some((x) => x.key !== key && x.name.trim().toLowerCase() === next.toLowerCase()))
    throw new TemplateError('name-taken', `Another field is called “${next}”.`, 'legal-template-field.rename.r.a-taken-or-empty-name')
  if (next === f.name) return
  store().edit(id, (x) => void (x.fields.find((y) => y.key === key)!.name = next))
  touch(id)
  logActivity(id, 'field-renamed', { detail: f.name, value: next })
  await latency()
}

/** Change field-rename: the key and the example stay; an empty name is refused here, a taken one by the server. */
async function renameFieldOnServer(id: string, key: string, name: string): Promise<void> {
  const t = needServer(id)
  const f = t.fields.find((x) => x.key === key)
  if (!f) throw new TemplateError('not-found', 'That field is not there any more.')
  const next = name.replace(/\s*\n\s*/g, ' ').trim()
  if (!next) throw new TemplateError('empty', 'A field needs a name.', 'legal-template-field.rename.r.a-taken-or-empty-name')
  if (next === f.name) return
  await change({ op: 'field-rename', templateId: id, key, name: next }).catch((e) => {
    throw takenOr(e, 'legal-template-field.rename.r.a-taken-or-empty-name')
  })
  store().edit(id, (x) => {
    const y = x.fields.find((z) => z.key === key)
    if (y) y.name = next
  })
}

/**
 * A field's example. Not offered on the template page: the book names no action that edits an example after
 * Clavia set it (legal-template-field.r.a-field-is-a-name-and-an-example-only, legal-template-field.f.example).
 * Kept for Clavia's own flows. On a server template it is Change field-example.
 */
export async function setFieldExample(id: string, key: string, example: string): Promise<void> {
  if (serverRow(id)) return setFieldExampleOnServer(id, key, example)
  const t = need(id)
  allow('field-rename', t)
  store().edit(id, (x) => {
    const f = x.fields.find((y) => y.key === key)
    if (f) f.example = example
  })
  touch(id)
  await latency()
}

/**
 * Change field-example (the wiring guide, 30 Nov): the example is trimmed, and an empty one clears it. The server
 * answers data {key, example}, or data.same when nothing changed, and not_found for a gone field; it writes no
 * Activity line, as the stand-in writes none. Who may is the server's (it checks every write); the row keeps the
 * example the server answers.
 */
async function setFieldExampleOnServer(id: string, key: string, example: string): Promise<void> {
  // the field is looked for by the server, not in the row: a field another person just added is not in it yet
  needServer(id)
  const next = example.trim()
  const data = await change<{ key?: string; example?: string; same?: boolean } | null | undefined>({ op: 'field-example', templateId: id, key, example: next })
  if (data?.same) return
  const kept = typeof data?.example === 'string' ? data.example : next
  store().edit(id, (x) => {
    const y = x.fields.find((z) => z.key === key)
    if (y) y.example = kept
  })
}

/** What an Undo puts back: each changed paragraph's text before and after, and the fields that went. */
export interface FieldUndo {
  blocks: { index: number; before: string; after: string }[]
  fields: { at: number; field: TemplateField }[]
  activityId?: string
  /** a server template's undo: sent back to Change exactly as the delete answered it */
  server?: { op: 'field-delete-undo' | 'placeholder-delete-undo'; undo: Record<string, unknown> }
}

/** legal-template-field.delete: each placeholder goes back to plain words (the field's name). No dialog; the screen offers Undo. */
export async function deleteField(id: string, key: string): Promise<FieldUndo> {
  if (serverRow(id)) return deleteFieldOnServer(id, key)
  const t = need(id)
  allow('field-delete', t)
  const at = t.fields.findIndex((x) => x.key === key)
  const f = t.fields[at]
  if (!f) throw new TemplateError('not-found', 'That field is not there any more.')
  const undo: FieldUndo = { blocks: [], fields: [{ at, field: structuredClone(f) }] }
  t.blocks.forEach((b, index) => {
    const before = textOf(b)
    const after = before.split(`{{${key}}}`).join(f.name)
    if (after !== before) undo.blocks.push({ index, before, after })
  })
  store().edit(id, (x) => {
    x.fields = x.fields.filter((y) => y.key !== key)
    for (const c of undo.blocks) if (x.blocks[c.index]) setText(x.blocks[c.index]!, c.after)
  })
  touch(id)
  logActivity(id, 'field-deleted', { value: f.name })
  undo.activityId = lastActivityId()
  await latency()
  return undo
}

/** Change field-delete: the server turns each placeholder into the field's name and keeps the undo; the wording is read again. */
async function deleteFieldOnServer(id: string, key: string): Promise<FieldUndo> {
  const t = needServer(id)
  if (!t.fields.some((x) => x.key === key)) throw new TemplateError('not-found', 'That field is not there any more.')
  const data = await queued(id, async () => {
    const answer = await change<{ fieldDeleted?: boolean; undo?: Record<string, unknown> }>({ op: 'field-delete', templateId: id, key })
    // the server rewrote the paragraphs: read them before any later write goes
    await readWording(id).catch(() => undefined)
    return answer
  })
  store().edit(id, (x) => void (x.fields = x.fields.filter((y) => y.key !== key)))
  return { blocks: [], fields: [], ...(data.undo ? { server: { op: 'field-delete-undo' as const, undo: data.undo } } : {}) }
}

/** The sentence closes up where a placeholder came out: no double space, no space before a stop. */
function closeUp(before: string, after: string): string {
  if (/ $/.test(before) && /^[ ,.;:)”’]/.test(after)) return before.slice(0, -1) + after
  return before + after
}

/**
 * legal-template-field.delete-placeholder: one placeholder goes; the field goes with its last one
 * (legal-template-field.delete-placeholder.r.the-last-place-takes-the-field). `occurrence` counts from 0 within the paragraph.
 */
export async function deletePlaceholder(id: string, index: number, key: string, occurrence = 0): Promise<FieldUndo & { fieldGone: boolean }> {
  if (serverRow(id)) return deletePlaceholderOnServer(id, index, key, occurrence)
  const t = need(id)
  allow('field-delete-placeholder', t)
  const b = t.blocks[index]
  if (!b) throw new TemplateError('not-found', 'That paragraph is not there any more.')
  const before = textOf(b)
  const parts = before.split(`{{${key}}}`)
  if (occurrence < 0 || occurrence >= parts.length - 1) throw new TemplateError('not-found', 'That placeholder is not there any more.')
  const after = closeUp(parts.slice(0, occurrence + 1).join(`{{${key}}}`), parts.slice(occurrence + 1).join(`{{${key}}}`))
  const fieldGone = !t.blocks.some((y, i) => (i === index ? after : textOf(y)).includes(`{{${key}}}`))
  const at = t.fields.findIndex((f) => f.key === key)
  const undo: FieldUndo & { fieldGone: boolean } = { blocks: [{ index, before, after }], fields: fieldGone && at >= 0 ? [{ at, field: structuredClone(t.fields[at]!) }] : [], fieldGone }
  store().edit(id, (x) => {
    setText(x.blocks[index]!, after)
    if (fieldGone) x.fields = x.fields.filter((f) => f.key !== key)
  })
  touch(id)
  if (fieldGone && at >= 0) {
    logActivity(id, 'field-deleted', { value: t.fields[at]!.name })
    undo.activityId = lastActivityId()
  }
  await latency()
  return undo
}

/** Change placeholder-delete, by the doc's block id and the placeholder's place in it; the field goes with its last one. */
async function deletePlaceholderOnServer(id: string, index: number, key: string, occurrence: number): Promise<FieldUndo & { fieldGone: boolean }> {
  needServer(id)
  const pageId = pageIdAt(id, index)
  const data = await queued(id, async () => {
    const answer = await change<{ fieldDeleted?: boolean; undo?: Record<string, unknown> }>({ op: 'placeholder-delete', templateId: id, key, ...docPlaceOf(id, pageId, key, occurrence) })
    await readWording(id).catch(() => undefined)
    return answer
  })
  const fieldGone = !!data.fieldDeleted
  if (fieldGone) store().edit(id, (x) => void (x.fields = x.fields.filter((y) => y.key !== key)))
  return { blocks: [], fields: [], fieldGone, ...(data.undo ? { server: { op: 'placeholder-delete-undo' as const, undo: data.undo } } : {}) }
}

/**
 * Undo on "Field deleted", "Placeholder deleted" and "Placeholder and its field deleted": puts the paragraphs
 * back that nobody has typed in since, the fields that went (unless a field of that name came back meanwhile),
 * and takes back the Activity line the delete wrote.
 */
export async function undoFieldChange(id: string, undo: FieldUndo): Promise<void> {
  if (serverRow(id)) {
    if (!undo.server) throw new TemplateError('failed', 'This can no longer be undone.')
    const back = undo.server
    const data = await queued(id, async () => {
      const answer = await change<{ restored?: number; field?: TemplateField }>({ op: back.op, templateId: id, undo: back.undo })
      await readWording(id).catch(() => undefined)
      return answer
    })
    const f = data.field
    if (f?.key && !store().templates.find((x) => x.id === id)?.fields.some((y) => y.key === f.key)) store().edit(id, (x) => void x.fields.push(fieldFrom(f)))
    return
  }
  const t = need(id)
  allow('field-delete', t)
  store().edit(id, (x) => {
    for (const c of undo.blocks) {
      const b = x.blocks[c.index]
      if (b && textOf(b) === c.after) setText(b, c.before)
    }
    for (const { at, field } of [...undo.fields].sort((a, b) => a.at - b.at))
      if (!x.fields.some((f) => f.key === field.key) && !fieldNamed(x.fields, field.name)) x.fields.splice(Math.min(at, x.fields.length), 0, structuredClone(field))
  })
  // PM: the book says nothing of the Activity line after Undo; the delete is taken back, so its line goes too
  if (undo.activityId) useTemplateStore.setState((s) => ({ activity: s.activity.filter((a) => a.id !== undo.activityId) }))
  touch(id)
  await latency()
}

/** legal-template.set-placeholder-style: restyles every placeholder (the wording keeps `{{key}}`). Two picks at once: the later stays. */
export async function setPlaceholderStyle(id: string, style: PlaceholderStyle): Promise<void> {
  if (serverRow(id)) {
    const t = needServer(id)
    if (!PLACEHOLDER_STYLES.some((s) => s.value === style)) throw new TemplateError('not-found', 'That style is not one of the five.')
    if (t.placeholderStyle === style) return
    // only the row changes: the wording keeps {{key}}, and the page draws the style
    await change({ op: 'set-style', templateId: id, style })
    store().update(id, { placeholderStyle: style })
    return
  }
  const t = need(id)
  allow('set-placeholder-style', t)
  const label = PLACEHOLDER_STYLES.find((s) => s.value === style)?.label
  if (!label) throw new TemplateError('not-found', 'That style is not one of the five.')
  if (t.placeholderStyle === style) return
  store().update(id, { placeholderStyle: style })
  touch(id)
  logActivity(id, 'placeholder-style-changed', { value: label })
  await latency()
}
