// Area C — the wording, the name, fields, placeholders and the placeholder style.
// Book: legal-template/update.md, legal-template/set-placeholder-style.md, legal-template-field/ (add, rename,
// delete, delete-placeholder); feat.template-page.scope.wording/placeholders/fields/placeholder-style/rename.
//
// The stored wording names a blank as `{{key}}` (see data/templates.ts); a rename or a style change never
// rewrites the wording.
import { useTemplateStore } from '@/clavia/data/templateStore'
import { PLACEHOLDER_STYLES, textOf, type PlaceholderStyle, type Template, type TemplateBlock, type TemplateField } from '@/clavia/data/templates'
import { TemplateError, allow, latency, logActivity, nameIsFree, need, store, touch, uid } from '@/clavia/templates/api/_shared'
import { fieldNamed } from '@/clavia/templates/page/placeholders/chips'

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
  const t = need(id)
  allow('update', t)
  store().edit(id, (x) => void x.blocks.splice(index + 1, 0, { id: uid('b'), ...block }))
  touch(id)
  await latency()
}

/** Replaces the whole draft wording (the .docx editor's save). */
export async function replaceBlocks(id: string, blocks: TemplateBlock[]): Promise<void> {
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

/** legal-template-field.rename: renames every placeholder, keeps the key and the example. Refuses an empty name and one another field has. */
export async function renameField(id: string, key: string, name: string): Promise<void> {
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

/**
 * A field's example. Not offered on the template page: the book names no action that edits an example after
 * Clavia set it (legal-template-field.r.a-field-is-a-name-and-an-example-only). Kept for Clavia's own flows.
 */
export async function setFieldExample(id: string, key: string, example: string): Promise<void> {
  const t = need(id)
  allow('field-rename', t)
  store().edit(id, (x) => {
    const f = x.fields.find((y) => y.key === key)
    if (f) f.example = example
  })
  touch(id)
  await latency()
}

/** What an Undo puts back: each changed paragraph's text before and after, and the fields that went. */
export interface FieldUndo {
  blocks: { index: number; before: string; after: string }[]
  fields: { at: number; field: TemplateField }[]
  activityId?: string
}

/** legal-template-field.delete: each placeholder goes back to plain words (the field's name). No dialog; the screen offers Undo. */
export async function deleteField(id: string, key: string): Promise<FieldUndo> {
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

/**
 * Undo on "Field deleted", "Placeholder deleted" and "Placeholder and its field deleted": puts the paragraphs
 * back that nobody has typed in since, the fields that went (unless a field of that name came back meanwhile),
 * and takes back the Activity line the delete wrote.
 */
export async function undoFieldChange(id: string, undo: FieldUndo): Promise<void> {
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
