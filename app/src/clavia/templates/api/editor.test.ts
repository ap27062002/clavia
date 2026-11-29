// Area C — the wording, the name, fields, placeholders and the placeholder style, against the in-memory store.
// Each test names the proof row (prd/proofs.md) whose expected result it checks, as far as the API and the pure
// rules reach without a browser.
import { beforeEach, describe, expect, it } from 'vitest'
import { useTemplateStore } from '@/clavia/data/templateStore'
import { publishedVersion, textOf, type Template } from '@/clavia/data/templates'
import { setLatency } from '@/clavia/templates/api/_shared'
import {
  addField,
  deleteField,
  deletePlaceholder,
  fieldKeyFor,
  renameField,
  renameTemplate,
  setPlaceholderStyle,
  undoFieldChange,
  updateBlock,
} from '@/clavia/templates/api/editor'
import { closedBracket, countOf, fieldsInOrder, listRows, openBracket, usedLabel } from '@/clavia/templates/page/placeholders/chips'

const s = () => useTemplateStore.getState()
const tpl = (id: string) => s().templates.find((t) => t.id === id)!
const as = (id: string) => s().signInAs(id)
const wordMode = () => useTemplateStore.setState((x) => ({ settings: { ...x.settings, templateEditMode: 'word' } }))
const texts = (id: string) => tpl(id).blocks.map(textOf)
const top = () => s().activity[0]!

/** A draft of Roger's: Customer in clauses 2, 9 and 14, Cure period in 12, Fee unused. Grace edits, Sana comments. */
function fixture(): Template {
  const t: Template = {
    id: 'tst',
    name: 'Vendor MSA',
    status: 'draft',
    type: 'msa',
    language: 'English',
    jurisdiction: 'United Kingdom — England and Wales',
    placeholderStyle: 'square',
    owner: 'u-roger',
    createdOn: '2026-11-01T09:00:00Z',
    lastUpdated: '2026-11-01T09:00:00Z',
    description: '',
    fields: [
      { key: 'customer', name: 'Customer', example: 'Northwind Ltd' },
      { key: 'cure', name: 'Cure period', example: '' },
      { key: 'fee', name: 'Fee', example: '' },
    ],
    blocks: [
      { id: 'c2', p: '2. Customer. The customer is named here {{customer}}.' },
      { id: 'c9', p: '9. Payment. The customer pays monthly {{customer}}.' },
      { id: 'c12', p: '12. Cure. Breach may be cured within {{cure}}.' },
      { id: 'c14', p: '14. Notices. Notices are given by email to {{customer}}.' },
    ],
    sharedWith: [
      { userId: 'u-grace', role: 'editor' },
      { userId: 'u-sana', role: 'commenter' },
    ],
    versions: [],
    chatId: undefined,
  } as unknown as Template
  s().add(t)
  return t
}

beforeEach(() => {
  setLatency(0)
  s().reset()
  fixture()
})

describe('LB-1474 legal-template.update: type in the wording, rename it', () => {
  it('proof.tp-typing-saves-a-moment-after-it-stops-into-the-draft-and-the-published-version-stays', async () => {
    const before = tpl('mutual-nda')
    const pub = structuredClone(publishedVersion(before)!.blocks)
    await updateBlock('mutual-nda', 0, 'thirty')
    const t = tpl('mutual-nda')
    expect(textOf(t.blocks[0]!)).toBe('thirty')
    expect(Date.parse(t.lastUpdated)).toBeGreaterThan(Date.parse(before.lastUpdated))
    expect(publishedVersion(t)!.blocks).toEqual(pub)
    expect(t).toMatchObject({ status: 'published', owner: before.owner, sharedWith: before.sharedWith, chatId: before.chatId })
  })

  it('proof.tp-an-editor-changes-the-draft-directly-everywhere-with-no-suggestion (typing, rename)', async () => {
    as('u-grace')
    const n = s().suggestions.length
    await updateBlock('tst', 0, 'thirty')
    await renameTemplate('tst', 'Cloud MSA')
    expect(texts('tst')[0]).toBe('thirty')
    expect(tpl('tst').name).toBe('Cloud MSA')
    expect(s().suggestions.length).toBe(n)
  })

  it('a save marks the waiting suggestions on that paragraph "text changed since" in the same write', async () => {
    useTemplateStore.setState((x) => ({
      suggestions: [...x.suggestions, { id: 'sg', templateId: 'tst', kind: 'wording', authorId: 'u-grace', viaClavia: false, madeOn: '2026-11-02T09:00:00Z', change: { blockId: 'c9', insert: 'x' }, textChangedSince: false, state: 'waiting' }],
    }))
    await updateBlock('tst', 0, 'other paragraph')
    expect(s().suggestions.find((g) => g.id === 'sg')!.textChangedSince).toBe(false)
    await updateBlock('tst', 1, 'changed')
    expect(s().suggestions.find((g) => g.id === 'sg')!.textChangedSince).toBe(true)
  })

  it('proof.tp-a-drafts-name-is-kept-and-checked-at-publish-escape-and-a-blank-put-the-old-one-back', async () => {
    expect(await renameTemplate('tst', 'mutual nda')).toBe('mutual nda') // a draft keeps a taken name until Publish
    expect(await renameTemplate('tst', '   ')).toBe('mutual nda') // blank: the old one back, nothing saved
    expect(tpl('tst').name).toBe('mutual nda')
  })

  it('proof.tp-a-64-character-title-typed-fast-renames-it-and-enter-moves-to-the-first-paragraph (the name kept whole)', async () => {
    const long = 'ab12cd Master Services Agreement for Northwind cloud hosting, UK 2027'
    await renameTemplate('tst', long)
    expect(tpl('tst').name).toBe(long)
  })
})

describe('LB-1475 legal-template.update edge: a Published template never takes another Published name', () => {
  it('proof.tp-a-published-template-is-never-renamed-to-another-published-name', async () => {
    const was = tpl('one-way-nda').name
    await expect(renameTemplate('one-way-nda', ' MUTUAL nda ')).rejects.toMatchObject({ code: 'name-taken', message: 'A template with that name already exists.' })
    expect(tpl('one-way-nda').name).toBe(was)
    expect(await renameTemplate('one-way-nda', 'One-way NDA (2027)')).toBe('One-way NDA (2027)')
    expect(publishedVersion(tpl('one-way-nda'))!.details.name).toBe(was) // listed under its published name until Publish
  })

  it('proof.tp-a-commenter-and-someone-with-no-share-change-nothing-and-the-server-refuses (wording, title)', async () => {
    as('u-sana')
    await expect(updateBlock('tst', 0, 'x')).rejects.toMatchObject({ code: 'not-allowed' })
    await expect(renameTemplate('tst', 'x')).rejects.toMatchObject({ code: 'not-allowed' })
    as('u-priya') // on no share list of this draft
    await expect(updateBlock('tst', 0, 'x')).rejects.toMatchObject({ code: 'not-found' })
    expect(texts('tst')[0]).not.toBe('x')
  })

  it('proof.tp-in-word-mode-the-content-is-read-only-in-clavia-but-details-and-rename-work', async () => {
    wordMode()
    await expect(updateBlock('tst', 0, 'x')).rejects.toMatchObject({ code: 'word-mode' })
    expect(await renameTemplate('tst', 'Mutual NDA (England)')).toBe('Mutual NDA (England)')
  })

  it('proof.tp-an-archived-template-takes-no-change-of-any-kind-and-the-server-refuses (wording, title)', async () => {
    await expect(updateBlock('supplier-nda-2024', 0, 'x')).rejects.toMatchObject({ code: 'read-only' })
    await expect(renameTemplate('supplier-nda-2024', 'x')).rejects.toMatchObject({ code: 'read-only' })
  })
})

describe('LB-1468 legal-template-field.add: a name in brackets makes a field', () => {
  it('proof.tp-a-closing-mark-of-any-style-makes-a-placeholder-in-the-templates-style (the rule)', () => {
    expect(closedBracket('within {Cure period}')).toEqual({ start: 7, name: 'Cure period' })
    expect(closedBracket('after (thirty days)')).toEqual({ start: 6, name: 'thirty days' })
    expect(closedBracket('to [Notice address]')).toEqual({ start: 3, name: 'Notice address' })
    expect(closedBracket('at «Notice address»')).toEqual({ start: 3, name: 'Notice address' })
    expect(closedBracket('at {{Notice address}}')).toEqual({ start: 3, name: 'Notice address' })
    expect(closedBracket('at {{Notice address}')).toBeNull() // waits for the second brace
    expect(closedBracket('[counterparty ]')).toEqual({ start: 0, name: 'counterparty' })
  })

  it('proof.tp-the-field-list-opens-on-a-bracket-tab-places-create-makes-escape-keeps-with-keys-only (the list)', () => {
    const fields = [
      { key: 'counterparty', name: 'Counterparty', example: '' },
      { key: 'effective_date', name: 'Effective date', example: '' },
    ]
    expect(openBracket('end of clause 9 [co')).toEqual({ start: 16, query: 'co' })
    expect(openBracket('end {{Cu')).toEqual({ start: 4, query: 'Cu' })
    expect(openBracket('end «Cure period')).toEqual({ start: 4, query: 'Cure period' })
    expect(openBracket('no bracket here')).toBeNull()
    expect(openBracket('closed [x] after')).toBeNull()
    expect(listRows(fields, 'co')).toEqual([{ field: fields[0] }, { create: 'co' }])
    expect(listRows(fields, 'counterparty ')).toEqual([{ field: fields[0] }]) // a field already has the name: no Create
    expect(listRows(fields, '')).toEqual([{ field: fields[0] }, { field: fields[1] }])
    expect(listRows(fields, 'Cure period').at(-1)).toEqual({ create: 'Cure period' })
  })

  it('makes the field, places it, writes "added a field" and moves Last updated', async () => {
    const was = tpl('tst').lastUpdated
    const key = fieldKeyFor(tpl('tst'), 'Notice address')
    expect(await addField('tst', { key, name: 'Notice address' }, { index: 3, text: `14. Notices. To {{${key}}}.` })).toBe(key)
    const t = tpl('tst')
    expect(t.fields.find((f) => f.key === key)).toEqual({ key, name: 'Notice address', example: '' })
    expect(texts('tst')[3]).toBe(`14. Notices. To {{${key}}}.`)
    expect(top()).toMatchObject({ kind: 'field-added', value: 'Notice address', who: 'u-roger' })
    expect(t.lastUpdated > was).toBe(true)
  })

  it('proof.tp-an-editor-adds-a-field-straight-in-the-draft-and-a-commenters-bracket-goes-nowhere', async () => {
    as('u-grace')
    await addField('tst', { name: 'Hosting region' })
    expect(tpl('tst').fields.some((f) => f.name === 'Hosting region')).toBe(true)
    expect(top()).toMatchObject({ kind: 'field-added', who: 'u-grace' })
    as('u-sana')
    await expect(addField('tst', { name: 'Region' })).rejects.toMatchObject({ code: 'not-allowed' })
  })
})

describe('LB-1469 legal-template-field.add edge: empty brackets, two at once, Word mode', () => {
  it('empty brackets or only spaces make no field', () => {
    expect(closedBracket('3. Start [ ]')).toBeNull()
    expect(closedBracket('3. Start [   ]')).toBeNull()
    expect(closedBracket('3. Start []')).toBeNull()
  })

  it('proof.tp-one-name-typed-by-two-people-at-once-makes-one-field', async () => {
    const a = await addField('tst', { key: 'fee_a', name: 'Region' }, { index: 0, text: 'Clause 3 {{fee_a}}' })
    as('u-grace')
    const b = await addField('tst', { key: 'fee_b', name: ' region ' }, { index: 1, text: 'Clause 5 {{fee_b}}' })
    expect(b).toBe(a)
    expect(tpl('tst').fields.filter((f) => f.name.toLowerCase() === 'region')).toHaveLength(1)
    expect(texts('tst').slice(0, 2)).toEqual([`Clause 3 {{${a}}}`, `Clause 5 {{${a}}}`])
    expect(s().activity.filter((x) => x.templateId === 'tst' && x.kind === 'field-added')).toHaveLength(1)
  })

  it('a blank name is refused', async () => {
    await expect(addField('tst', { name: '  ' })).rejects.toMatchObject({ code: 'empty' })
  })

  it('proof.tp-in-word-mode-a-field-comes-from-word-or-the-chat-never-from-the-page', async () => {
    wordMode()
    await expect(addField('tst', { name: 'Hosting region' })).rejects.toMatchObject({ code: 'word-mode' })
  })
})

describe('LB-1464 legal-template-field.rename: every placeholder at once', () => {
  it('proof.tp-a-rename-renames-every-placeholder-keeps-key-and-example-and-refuses-a-taken-or-empty-name (happy path)', async () => {
    const was = tpl('tst').lastUpdated
    await renameField('tst', 'customer', 'Client')
    const t = tpl('tst')
    expect(t.fields.find((f) => f.key === 'customer')).toEqual({ key: 'customer', name: 'Client', example: 'Northwind Ltd' })
    expect(countOf(t.blocks, 'customer')).toBe(3) // the wording keeps {{customer}}: every place reads the new name
    expect(top()).toMatchObject({ kind: 'field-renamed', detail: 'Customer', value: 'Client' })
    expect(t.lastUpdated > was).toBe(true)
  })

  it('proof.tp-a-fast-typed-64-character-field-rename-is-kept-whole', async () => {
    const long = 'Registered office of the customer named on the order form, in full'
    await renameField('tst', 'customer', long)
    expect(tpl('tst').fields.find((f) => f.key === 'customer')!.name).toBe(long)
  })
})

describe('LB-1465 legal-template-field.rename edge: no empty or duplicate name', () => {
  it('refuses a name another field has (case and end spaces ignored) and an empty name', async () => {
    await expect(renameField('tst', 'fee', ' cure PERIOD ')).rejects.toMatchObject({ code: 'name-taken' })
    await expect(renameField('tst', 'fee', '   ')).rejects.toMatchObject({ code: 'empty' })
    expect(tpl('tst').fields.find((f) => f.key === 'fee')!.name).toBe('Fee')
  })

  it('not in Word mode, not read only, not for a Commenter', async () => {
    as('u-sana')
    await expect(renameField('tst', 'fee', 'Fees')).rejects.toMatchObject({ code: 'not-allowed' })
    as('u-roger')
    wordMode()
    await expect(renameField('tst', 'fee', 'Fees')).rejects.toMatchObject({ code: 'word-mode' })
    useTemplateStore.setState((x) => ({ settings: { ...x.settings, templateEditMode: 'clavia' } }))
    await expect(renameField('supplier-nda-2024', 'counterparty', 'Vendor')).rejects.toMatchObject({ code: 'read-only' })
  })
})

describe('LB-1462 legal-template-field.delete: placeholders back into words, with Undo', () => {
  it('proof.tp-deleting-a-field-turns-its-placeholders-into-words-with-no-dialog-and-undo-brings-it-back', async () => {
    const undo = await deleteField('tst', 'customer')
    expect(tpl('tst').fields.map((f) => f.key)).toEqual(['cure', 'fee'])
    expect(texts('tst')[0]).toBe('2. Customer. The customer is named here Customer.')
    expect(texts('tst').join(' ')).not.toContain('{{customer}}')
    expect(top()).toMatchObject({ kind: 'field-deleted', value: 'Customer' })
    await undoFieldChange('tst', undo)
    expect(tpl('tst').fields.map((f) => f.key)).toEqual(['customer', 'cure', 'fee'])
    expect(countOf(tpl('tst').blocks, 'customer')).toBe(3)
    expect(s().activity.some((a) => a.id === undo.activityId)).toBe(false)
  })

  it('Undo keeps a paragraph typed in since', async () => {
    const undo = await deleteField('tst', 'customer')
    await updateBlock('tst', 1, 'typed since')
    await undoFieldChange('tst', undo)
    expect(texts('tst')[1]).toBe('typed since')
    expect(texts('tst')[0]).toContain('{{customer}}')
  })
})

describe('LB-1463 legal-template-field.delete edge: not in Word mode or read only', () => {
  it('refuses in Word mode, on an archived template and for a Commenter', async () => {
    wordMode()
    await expect(deleteField('tst', 'fee')).rejects.toMatchObject({ code: 'word-mode' })
    useTemplateStore.setState((x) => ({ settings: { ...x.settings, templateEditMode: 'clavia' } }))
    await expect(deleteField('supplier-nda-2024', 'counterparty')).rejects.toMatchObject({ code: 'read-only' })
    as('u-sana')
    await expect(deleteField('tst', 'fee')).rejects.toMatchObject({ code: 'not-allowed' })
    expect(tpl('tst').fields).toHaveLength(3)
  })
})

describe('LB-1470 legal-template-field.delete-placeholder: one place, and the field with its last', () => {
  it('proof.tp-delete-placeholder-takes-one-place-and-the-last-place-takes-the-field', async () => {
    const a = await deletePlaceholder('tst', 1, 'customer', 0)
    expect(a.fieldGone).toBe(false)
    expect(texts('tst')[1]).toBe('9. Payment. The customer pays monthly.') // the sentence closes up
    expect(countOf(tpl('tst').blocks, 'customer')).toBe(2)
    expect(s().activity.some((x) => x.templateId === 'tst' && x.kind === 'field-deleted')).toBe(false)
    const b = await deletePlaceholder('tst', 2, 'cure', 0)
    expect(b.fieldGone).toBe(true)
    expect(tpl('tst').fields.map((f) => f.key)).toEqual(['customer', 'fee'])
    expect(top()).toMatchObject({ kind: 'field-deleted', value: 'Cure period' })
    await undoFieldChange('tst', b)
    expect(tpl('tst').fields.map((f) => f.key)).toEqual(['customer', 'cure', 'fee'])
    expect(texts('tst')[2]).toContain('{{cure}}')
  })

  it('the second of two places in one paragraph', async () => {
    await updateBlock('tst', 0, 'A {{customer}} and B {{customer}} end')
    await deletePlaceholder('tst', 0, 'customer', 1)
    expect(texts('tst')[0]).toBe('A {{customer}} and B end')
    await expect(deletePlaceholder('tst', 0, 'customer', 1)).rejects.toMatchObject({ code: 'not-found' })
  })
})

describe('LB-1471 legal-template-field.delete-placeholder edge: not in Word mode or read only', () => {
  it('refuses in Word mode, on an archived template and for a Commenter', async () => {
    wordMode()
    await expect(deletePlaceholder('tst', 1, 'customer')).rejects.toMatchObject({ code: 'word-mode' })
    useTemplateStore.setState((x) => ({ settings: { ...x.settings, templateEditMode: 'clavia' } }))
    await expect(deletePlaceholder('supplier-nda-2024', 0, 'counterparty')).rejects.toMatchObject({ code: 'read-only' })
    as('u-sana')
    await expect(deletePlaceholder('tst', 1, 'customer')).rejects.toMatchObject({ code: 'not-allowed' })
    expect(countOf(tpl('tst').blocks, 'customer')).toBe(3)
  })
})

describe('LB-1466 legal-template.set-placeholder-style: five styles', () => {
  it('proof.tp-a-style-pick-restyles-every-placeholder-in-the-wording-and-the-downloaded-docx (stored, Activity)', async () => {
    const before = tpl('mutual-nda')
    await setPlaceholderStyle('mutual-nda', 'curly')
    expect(tpl('mutual-nda').placeholderStyle).toBe('curly')
    expect(top()).toMatchObject({ kind: 'placeholder-style-changed', value: 'Curly braces' })
    await setPlaceholderStyle('mutual-nda', 'merge')
    const t = tpl('mutual-nda')
    expect(top()).toMatchObject({ value: 'Merge fields' })
    expect(t).toMatchObject({ placeholderStyle: 'merge', status: 'published', owner: before.owner, sharedWith: before.sharedWith, chatId: before.chatId, fields: before.fields, blocks: before.blocks })
  })

  it('proof.tp-two-style-picks-at-once-keep-the-later', async () => {
    as('u-grace')
    const one = setPlaceholderStyle('mutual-nda', 'double')
    as('u-roger')
    const two = setPlaceholderStyle('mutual-nda', 'curly')
    await Promise.all([one, two])
    expect(tpl('mutual-nda').placeholderStyle).toBe('curly')
  })
})

describe('LB-1467 legal-template.set-placeholder-style edge: not in Word mode or read only', () => {
  it('refuses in Word mode, on an archived template and for a Commenter', async () => {
    wordMode()
    await expect(setPlaceholderStyle('tst', 'curly')).rejects.toMatchObject({ code: 'word-mode' })
    useTemplateStore.setState((x) => ({ settings: { ...x.settings, templateEditMode: 'clavia' } }))
    await expect(setPlaceholderStyle('supplier-nda-2024', 'square')).rejects.toMatchObject({ code: 'read-only' })
    as('u-sana')
    await expect(setPlaceholderStyle('tst', 'curly')).rejects.toMatchObject({ code: 'not-allowed' })
    expect(tpl('tst').placeholderStyle).toBe('square')
  })
})

describe('the Fields tab', () => {
  it('proof.tp-a-field-whose-places-are-renamed-in-word-reads-not-in-the-document-yet-and-sits-last', () => {
    const t = tpl('tst')
    const order = fieldsInOrder([{ p: 'x {{cure}} y {{customer}}' }, { p: '{{customer}}' }], t.fields)
    expect(order.map((f) => f.key)).toEqual(['cure', 'customer', 'fee'])
    expect(usedLabel(0)).toBe('Not in the document yet')
    expect(usedLabel(1)).toBe('Used once')
    expect(usedLabel(4)).toBe('Used in 4 places')
  })
})
