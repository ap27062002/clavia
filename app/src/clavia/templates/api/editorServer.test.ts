// Area C on the server (LB-1550): on a template the server read, the wording goes to the template's doc through
// Legal Template | Doc and the name, fields, placeholders and style through Legal Template | Change, per the wiring
// guide. The server is faked here only (__fixtures__/fakeTemplateServer.ts), in the guide's reply shapes.
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { useTemplateStore } from '@/clavia/data/templateStore'
import { textOf, type Template } from '@/clavia/data/templates'
import { setLatency } from '@/clavia/templates/api/_shared'
import {
  addField,
  deleteField,
  deletePlaceholder,
  insertBlockAfter,
  renameField,
  renameTemplate,
  replaceBlocks,
  setFieldExample,
  setPlaceholderStyle,
  undoFieldChange,
  updateBlock,
} from '@/clavia/templates/api/editor'
import {
  CHANGED_FIRST,
  clashSaid,
  mdForWords,
  wordsOf,
  FIXED_PART,
  bindTemplateDoc,
  fixedBlock,
  forgetServerTemplates,
  noteTyping,
  readWording,
  rememberServerTemplate,
  rereadWording,
  textToMd,
  useServerDrafts,
} from '@/clavia/templates/api/editorDoc'
import { fakeTemplateServer, hashOf, type FakeServer } from '@/clavia/templates/api/__fixtures__/fakeTemplateServer'
import { bindTemplateCalls } from '@/data/templateCall'
import { blockText } from '@/documentHost/web/docText'
import { publish, restoreAVersion } from '@/clavia/templates/api/publish'

const ID = 'e_6b0c1'
const s = () => useTemplateStore.getState()
const row = () => s().templates.find((t) => t.id === ID)!
const words = () => row().blocks.map(textOf)
let server: FakeServer
const docCalls = () => server.calls.filter((c) => c.to === 'doc')
const changeCalls = () => server.calls.filter((c) => c.to === 'change').map((c) => c.p)
const lastOps = () =>
  (
    docCalls()
      .filter((c) => c.p.method === 'POST')
      .pop()!.p.body as { ops: Record<string, unknown>[] }
  ).ops

function serverRow(more: Partial<Template> = {}): Template {
  return {
    id: ID,
    serverKey: 'tpl-6b0c9f',
    name: 'Server NDA',
    status: 'draft',
    type: 'mutual_nda',
    language: 'English',
    jurisdiction: '',
    placeholderStyle: 'square',
    fields: [{ key: 'counterparty', name: 'Counterparty', example: '' }],
    blocks: [],
    description: '',
    owner: '518514',
    createdOn: new Date(0).toISOString(),
    lastUpdated: new Date(0).toISOString(),
    sharedWith: [],
    versions: [],
    ...more,
  }
}

beforeEach(async () => {
  setLatency(0)
  s().reset()
  forgetServerTemplates()
  server = fakeTemplateServer([
    { id: 'b1', md: '## Confidentiality', type: 'heading', level: 2 },
    {
      id: 'b2',
      md: 'This agreement is made with {{counterparty}} on the date below.',
    },
    { id: 'b3', md: 'Each party keeps the other’s information secret.' },
  ])
  bindTemplateCalls({ send: (request) => server.send(request) })
  bindTemplateDoc((request) => server.send(request))
  s().add(serverRow())
  rememberServerTemplate(ID, {
    key: 'tpl-6b0c9f',
    artifactId: 'doc1',
    seeDraft: true,
  })
  await readWording(ID)
})
afterEach(() => {
  bindTemplateCalls(null)
  bindTemplateDoc(null)
})

describe('the draft wording is read from the template’s doc (template.artifactId)', () => {
  it('a heading becomes {h}, a paragraph {p}, in the doc’s order, with the doc’s ids; the read is the doc and its outline', () => {
    expect(row().blocks).toEqual([
      { id: 'b1', h: 'Confidentiality' },
      {
        id: 'b2',
        p: 'This agreement is made with {{counterparty}} on the date below.',
      },
      { id: 'b3', p: 'Each party keeps the other’s information secret.' },
    ])
    expect(
      docCalls()
        .map((c) => `${c.p.method} ${c.p.path}`)
        .sort(),
    ).toEqual(['GET /api/doc/doc1', 'GET /api/doc/doc1/outline'])
    expect(useServerDrafts.getState().wording[ID]).toEqual({ kind: 'ready' })
  })

  it('a doc that cannot be read says why and draws nothing of the stand-in', async () => {
    server.docDown = true
    s().update(ID, { blocks: [] })
    await expect(readWording(ID)).rejects.toMatchObject({
      message: 'The document service did not answer.',
    })
    expect(useServerDrafts.getState().wording[ID]).toEqual({
      kind: 'failed',
      why: 'The document service did not answer.',
    })
    expect(row().blocks).toEqual([])
  })
})

describe('legal-template.update on the server: typing is a guarded Doc op on its block', () => {
  it('a paragraph is one replace by block id, with the revision and the block’s hash as read; a placeholder is written as {{key}}', async () => {
    await updateBlock(ID, 1, 'This agreement is made with {{counterparty}} on {{effective_date}}.')
    expect(lastOps()).toEqual([
      {
        op: 'replace',
        target: { kind: 'blocks', ids: ['b2'] },
        with: {
          kind: 'markdown',
          content: 'This agreement is made with {{counterparty}} on {{effective\\_date}}.',
        },
        ifRev: 40,
        ifHash: 'h:This agreement is made with {{counterparty}} on the date below.',
      },
    ])
    expect(words()[1]).toBe('This agreement is made with {{counterparty}} on {{effective_date}}.')
    // the doc renamed the block; the page keeps its own id, so the paragraph is not drawn again under the caret
    expect(row().blocks[1]!.id).toBe('b2')
  })

  it('the next edit of the same paragraph goes with the hash the last write left, to the block’s new id', async () => {
    await updateBlock(ID, 1, 'First change.')
    const newId = server.doc.blocks[1]!.id
    await updateBlock(ID, 1, 'Second change.')
    expect(lastOps()[0]).toMatchObject({
      target: { ids: [newId] },
      ifHash: hashOf({ id: newId, md: 'First change.' }),
    })
    expect(server.doc.blocks[1]!.md).toBe('Second change.')
  })

  it('a heading keeps its level; a paragraph starting like a heading or a list is escaped; an empty one is a blank line', async () => {
    await updateBlock(ID, 0, 'Secrecy')
    expect(server.doc.blocks[0]!.md).toBe('## Secrecy')
    expect(textToMd('# not a heading')).toBe('\\# not a heading')
    expect(textToMd('1. not a list')).toBe('\\1. not a list')
    expect(textToMd('  ')).toBe('&nbsp;')
  })

  it('someone else changed the paragraph first: the op is refused, their words are read back and shown, and it says so', async () => {
    server.someoneTypes('b3', 'Their newer words.')
    await expect(updateBlock(ID, 2, 'My words.')).rejects.toMatchObject({ code: 'failed', message: `${CHANGED_FIRST} What you typed: “My words.”`, clash: true })
    expect(words()[2]).toBe('Their newer words.')
    expect(server.doc.blocks[2]!.md).toBe('Their newer words.')
  })

  it('in Word mode or archived the doc refuses with 423: the server’s words, and the page keeps the doc’s words', async () => {
    server.docRefusal = {
      ok: false,
      status: 423,
      error: 'Templates are edited in Word. Open it in Word, or ask Clavia in the chat.',
    }
    await expect(updateBlock(ID, 2, 'Typed in Word mode.')).rejects.toMatchObject({
      code: 'word-mode',
      message: 'Templates are edited in Word. Open it in Word, or ask Clavia in the chat. What you typed: “Typed in Word mode.”',
    })
    server.docRefusal = {
      ok: false,
      status: 423,
      error: 'This template is archived, so it is read only.',
    }
    await expect(updateBlock(ID, 2, 'Typed archived.')).rejects.toMatchObject({
      code: 'read-only',
      message: 'This template is archived, so it is read only. What you typed: “Typed archived.”',
    })
    expect(words()[2]).toBe('Each party keeps the other’s information secret.')
  })

  it('legal-template.update.r.enter-in-the-title-and-in-a-paragraph: Enter writes the paragraph again as itself and a new empty one after it, in one op', async () => {
    await insertBlockAfter(ID, 1)
    expect(lastOps()[0]).toMatchObject({
      op: 'replace',
      target: { ids: ['b2'] },
      with: {
        content: 'This agreement is made with {{counterparty}} on the date below.\n\n&nbsp;',
      },
    })
    expect(words()).toEqual([
      'Confidentiality',
      'This agreement is made with {{counterparty}} on the date below.',
      '',
      'Each party keeps the other’s information secret.',
    ])
    expect(row().blocks[1]!.id).toBe('b2')
    // and the new paragraph takes typing
    await updateBlock(ID, 2, 'A new clause.')
    expect(server.doc.blocks.map((b) => b.md)).toEqual([
      '## Confidentiality',
      'This agreement is made with {{counterparty}} on the date below.',
      'A new clause.',
      'Each party keeps the other’s information secret.',
    ])
  })

  it('two saves sent at once go one after the other, each with the hash the one before left (a save and Enter)', async () => {
    await Promise.all([updateBlock(ID, 1, 'Saved first.'), insertBlockAfter(ID, 1)])
    expect(server.doc.blocks.map((b) => b.md)).toEqual(['## Confidentiality', 'Saved first.', '&nbsp;', 'Each party keeps the other’s information secret.'])
  })

  it('replaceBlocks writes only what reads differently, removes what is gone, adds the rest at the end', async () => {
    await replaceBlocks(ID, [{ h: 'Confidentiality' }, { p: 'Changed.' }])
    expect(lastOps().map((o) => o.op)).toEqual(['replace', 'delete'])
    expect(words()).toEqual(['Confidentiality', 'Changed.'])
  })
})

describe('legal-template.update (rename) on the server: Change rename', () => {
  it('sends the name; a blank name or the same one sends nothing', async () => {
    server.change.rename = { ok: true, data: { name: 'Mutual NDA 2026' } }
    expect(await renameTemplate(ID, 'Mutual NDA 2026')).toBe('Mutual NDA 2026')
    expect(changeCalls()).toEqual([{ op: 'rename', templateId: ID, name: 'Mutual NDA 2026' }])
    expect(row().name).toBe('Mutual NDA 2026')
    expect(await renameTemplate(ID, '  ')).toBe('Mutual NDA 2026')
    expect(await renameTemplate(ID, 'Mutual NDA 2026')).toBe('Mutual NDA 2026')
    expect(changeCalls()).toHaveLength(1)
  })

  it('legal-template.update.r.renaming-a-published-template: a taken name is the server’s conflict, shown in its words, the old name kept', async () => {
    server.change.rename = {
      ok: false,
      code: 'conflict',
      error: 'Another published template is called Mutual NDA.',
    }
    await expect(renameTemplate(ID, 'Mutual NDA')).rejects.toMatchObject({
      code: 'name-taken',
      message: 'Another published template is called Mutual NDA.',
    })
    expect(row().name).toBe('Server NDA')
  })
})

describe('legal-template-field on the server: Change field ops, then the doc read again', () => {
  it('add: Change field-add makes the key; the placeholder is written into its paragraph with the server’s key', async () => {
    server.change['field-add'] = {
      ok: true,
      data: { key: 'effective_date', name: 'Effective Date' },
    }
    const key = await addField(
      ID,
      { key: 'effective_date_2', name: 'Effective Date' },
      {
        index: 2,
        text: 'Each party keeps it secret from {{effective_date_2}}.',
      },
    )
    expect(key).toBe('effective_date')
    expect(changeCalls()).toEqual([{ op: 'field-add', templateId: ID, name: 'Effective Date' }])
    expect(server.doc.blocks[2]!.md).toBe('Each party keeps it secret from {{effective\\_date}}.')
    expect(row().fields.map((f) => f.key)).toEqual(['counterparty', 'effective_date'])
  })

  it('add: a name a field already has places that field (existed), and makes no second one', async () => {
    server.change['field-add'] = {
      ok: true,
      data: { key: 'counterparty', existed: true },
    }
    await addField(ID, { key: 'counterparty_2', name: 'counterparty' }, { index: 2, text: 'Kept by {{counterparty_2}}.' })
    expect(server.doc.blocks[2]!.md).toBe('Kept by {{counterparty}}.')
    expect(row().fields).toHaveLength(1)
  })

  it('rename: Change field-rename; an empty name is refused before any call, a taken one by the server', async () => {
    await renameField(ID, 'counterparty', 'Other Party')
    expect(changeCalls()).toEqual([
      {
        op: 'field-rename',
        templateId: ID,
        key: 'counterparty',
        name: 'Other Party',
      },
    ])
    expect(row().fields[0]!.name).toBe('Other Party')
    await expect(renameField(ID, 'counterparty', '  ')).rejects.toMatchObject({
      code: 'empty',
    })
    server.change['field-rename'] = {
      ok: false,
      code: 'conflict',
      error: 'Another field is called Term.',
    }
    await expect(renameField(ID, 'counterparty', 'Term')).rejects.toMatchObject({ code: 'name-taken', message: 'Another field is called Term.' })
    expect(changeCalls()).toHaveLength(2)
  })

  it('delete, then Undo: the undo goes back exactly as it came, and the wording is read again each time', async () => {
    const undo = {
      key: 'counterparty',
      field: { key: 'counterparty', name: 'Counterparty' },
      index: 0,
      blocks: [{ id: 'b2' }],
      logName: 'tpl-log-1',
    }
    server.change['field-delete'] = () => {
      server.someoneTypes('b2', 'This agreement is made with Counterparty on the date below.')
      return { ok: true, data: { fieldDeleted: true, undo } }
    }
    const got = await deleteField(ID, 'counterparty')
    expect(changeCalls()[0]).toEqual({
      op: 'field-delete',
      templateId: ID,
      key: 'counterparty',
    })
    expect(words()[1]).toBe('This agreement is made with Counterparty on the date below.')
    expect(row().fields).toEqual([])
    server.change['field-delete-undo'] = () => {
      server.someoneTypes('b2', 'This agreement is made with {{counterparty}} on the date below.')
      return {
        ok: true,
        data: {
          restored: 1,
          field: { key: 'counterparty', name: 'Counterparty', example: '' },
        },
      }
    }
    await undoFieldChange(ID, got)
    expect(changeCalls()[1]).toEqual({
      op: 'field-delete-undo',
      templateId: ID,
      undo,
    })
    expect(words()[1]).toBe('This agreement is made with {{counterparty}} on the date below.')
    expect(row().fields.map((f) => f.key)).toEqual(['counterparty'])
  })

  it('delete-placeholder: by the doc’s block id and its place in the paragraph; the field goes with its last place', async () => {
    server.change['placeholder-delete'] = {
      ok: true,
      data: { fieldDeleted: true, undo: { logName: 'tpl-log-2' } },
    }
    const got = await deletePlaceholder(ID, 1, 'counterparty', 0)
    expect(changeCalls()[0]).toEqual({
      op: 'placeholder-delete',
      templateId: ID,
      key: 'counterparty',
      blockId: 'b2',
      nth: 0,
    })
    expect(got).toMatchObject({
      fieldGone: true,
      server: { op: 'placeholder-delete-undo', undo: { logName: 'tpl-log-2' } },
    })
    expect(row().fields).toEqual([])
  })

  it('set-placeholder-style: Change set-style; only the row changes, the wording keeps {{key}}', async () => {
    await setPlaceholderStyle(ID, 'curly')
    expect(changeCalls()).toEqual([{ op: 'set-style', templateId: ID, style: 'curly' }])
    expect(row().placeholderStyle).toBe('curly')
    expect(docCalls().filter((c) => c.p.method === 'POST')).toEqual([])
  })

  it('field-example (LB-1550, guide 30 Nov): Change field-example with the example trimmed; the row keeps the server’s answer; no Doc write', async () => {
    server.change['field-example'] = (p) => ({ ok: true, data: { key: p.key, example: p.example } })
    await setFieldExample(ID, 'counterparty', '  e.g. Northwind Ltd  ')
    expect(changeCalls()).toEqual([{ op: 'field-example', templateId: ID, key: 'counterparty', example: 'e.g. Northwind Ltd' }])
    expect(row().fields[0]!.example).toBe('e.g. Northwind Ltd')
    expect(docCalls().filter((c) => c.p.method === 'POST')).toEqual([])
  })

  it('field-example: an empty example clears it (sent as empty, not left out)', async () => {
    s().edit(ID, (x) => void (x.fields[0]!.example = 'e.g. Northwind Ltd'))
    server.change['field-example'] = (p) => ({ ok: true, data: { key: p.key, example: p.example } })
    await setFieldExample(ID, 'counterparty', '   ')
    expect(changeCalls()).toEqual([{ op: 'field-example', templateId: ID, key: 'counterparty', example: '' }])
    expect(row().fields[0]!.example).toBe('')
  })

  it('field-example: data.same changes nothing on the row', async () => {
    s().edit(ID, (x) => void (x.fields[0]!.example = 'e.g. Northwind Ltd'))
    server.change['field-example'] = { ok: true, data: { same: true } }
    await setFieldExample(ID, 'counterparty', 'e.g. Northwind Ltd')
    expect(changeCalls()).toHaveLength(1)
    expect(row().fields[0]!.example).toBe('e.g. Northwind Ltd')
  })

  it('field-example: a gone field is the server’s not_found, in its words, and the row is unchanged', async () => {
    server.change['field-example'] = { ok: false, code: 'not_found', error: 'That field is not there any more.' }
    await expect(setFieldExample(ID, 'gone_field', 'e.g. x')).rejects.toMatchObject({ code: 'not-found', message: 'That field is not there any more.' })
    expect(row().fields).toEqual([{ key: 'counterparty', name: 'Counterparty', example: '' }])
  })

  it('field-example: a refusal (forbidden, read_only) leaves the example as it was', async () => {
    server.change['field-example'] = { ok: false, code: 'read_only', error: 'This template is archived, so it is read only.' }
    await expect(setFieldExample(ID, 'counterparty', 'e.g. x')).rejects.toMatchObject({ code: 'read-only' })
    expect(row().fields[0]!.example).toBe('')
  })
})

describe('a template only the in-memory store holds keeps the stand-in', () => {
  it('editing it sends nothing', async () => {
    const before = server.calls.length
    await renameTemplate('mutual-nda', 'Mutual NDA (store)')
    expect(s().templates.find((t) => t.id === 'mutual-nda')!.name).toBe('Mutual NDA (store)')
    expect(server.calls).toHaveLength(before)
  })
})

describe('review of #1045: what a write keeps, and what it never loses', () => {
  const reread = async (blocks: { id: string; md: string; type?: 'paragraph' | 'heading'; level?: number }[]) => {
    server.doc.blocks = blocks.map((b) => ({ type: 'paragraph', ...b }))
    server.doc.revision++
    await readWording(ID)
  }

  it('a marked paragraph keeps its bold and its link; only the typed words change', async () => {
    await reread([{ id: 'm1', md: 'This is **bold** and [a link](https://example.com) here.' }])
    expect(words()[0]).toBe('This is bold and a link here.')
    await updateBlock(ID, 0, 'This is bold and a link over there.')
    expect(server.doc.blocks[0]!.md).toBe('This is **bold** and [a link](https://example.com) over there.')
    await updateBlock(ID, 0, 'This is very bold and a link over there.')
    expect(server.doc.blocks[0]!.md).toBe('This is very **bold** and [a link](https://example.com) over there.')
  })

  it('tracked changes (<ins>, <del>) stay where they are around typed words', async () => {
    await reread([{ id: 't1', md: 'Pay within <del data-by="1">30</del><ins data-by="1">45</ins> days.' }])
    expect(words()[0]).toBe('Pay within 45 days.')
    await updateBlock(ID, 0, 'Pay within 45 working days.')
    expect(server.doc.blocks[0]!.md).toBe('Pay within <del data-by="1">30</del><ins data-by="1">45</ins> working days.')
  })

  it('a list (or a quote, or a block of lines) is drawn as it is: never written from the page, and it says why', async () => {
    await reread([{ id: 'l1', md: '- one\n- two' }])
    expect(fixedBlock(ID, 'l1')).toBe(true)
    await expect(updateBlock(ID, 0, 'one two three')).rejects.toMatchObject({ message: `${FIXED_PART} What you typed: “one two three”` })
    expect(server.doc.blocks[0]!.md).toBe('- one\n- two')
  })

  it('an empty heading is written as a blank line, never "# "', async () => {
    await updateBlock(ID, 0, '')
    expect(server.doc.blocks[0]!.md).toBe('&nbsp;')
  })

  it('a write still going never paints its older words over newer typing', async () => {
    const seen: string[] = []
    const off = useTemplateStore.subscribe((st) => seen.push(textOf(st.templates.find((t) => t.id === ID)!.blocks[2]!)))
    const first = updateBlock(ID, 2, 'Older words.')
    const second = updateBlock(ID, 2, 'Newer words.')
    expect(words()[2]).toBe('Newer words.')
    await Promise.all([first, second])
    off()
    expect(seen.slice(seen.indexOf('Newer words.'))).not.toContain('Older words.')
    expect(words()[2]).toBe('Newer words.')
    expect(server.doc.blocks[2]!.md).toBe('Newer words.')
  })

  it('a refusal that is not a clash says its reason, and the paragraph shows the doc’s words again', async () => {
    server.refuseWith = 'too_large'
    await expect(updateBlock(ID, 2, 'Too much.')).rejects.toMatchObject({ message: 'The wording was not saved: the service refused it (too_large). What you typed: “Too much.”' })
    expect(words()[2]).toBe('Each party keeps the other’s information secret.')
  })

  it('a read of the doc keeps words typed and not yet sent, with their old guard, so their write is refused, never over someone else’s', async () => {
    noteTyping(ID, 'b3', true)
    s().edit(ID, (x) => void ((x.blocks[2] as { p: string }).p = 'Mine, still typing.'))
    server.someoneTypes('b3', 'Theirs.')
    await readWording(ID)
    expect(words()[2]).toBe('Mine, still typing.')
    noteTyping(ID, 'b3', false)
    await expect(updateBlock(ID, 2, 'Mine, still typing.')).rejects.toMatchObject({ clash: true, typed: 'Mine, still typing.' })
    expect(server.doc.blocks[2]!.md).toBe('Theirs.')
    expect(words()[2]).toBe('Theirs.')
  })

  it('Enter puts the new paragraph on the page at once, and typing in it before the doc answers lands in it', async () => {
    const enter = insertBlockAfter(ID, 1)
    expect(words()).toHaveLength(4)
    expect(words()[2]).toBe('')
    const typed = updateBlock(ID, 2, 'Typed at once.')
    await Promise.all([enter, typed])
    expect(server.doc.blocks.map((b) => b.md)[2]).toBe('Typed at once.')
    expect(words()[2]).toBe('Typed at once.')
  })

  it('the outline failing after a write reads the wording again; no guard is ever sent empty', async () => {
    server.outlineFails = 1
    await updateBlock(ID, 2, 'One.')
    await updateBlock(ID, 2, 'Two.')
    const hashes = docCalls()
      .filter((c) => c.p.method === 'POST')
      .flatMap((c) => (c.p.body as { ops: { ifHash?: string }[] }).ops.map((o) => o.ifHash))
    expect(hashes.every((h) => !!h)).toBe(true)
    expect(server.doc.blocks[2]!.md).toBe('Two.')
  })

  it('a field made but not placed says so, with a Retry that only places it', async () => {
    server.change['field-add'] = { ok: true, data: { key: 'term', name: 'Term' } }
    server.docRefusal = { ok: false, status: 502, error: 'The document service did not answer.' }
    const e = (await addField(ID, { key: 'term', name: 'Term' }, { index: 2, text: 'Each party keeps it secret for {{term}}.' }).catch((x) => x)) as Error & { retry?: () => Promise<void> }
    expect(e.message).toContain('The field “Term” was added but not placed in the wording.')
    expect(changeCalls().filter((c) => c.op === 'field-add')).toHaveLength(1)
    expect(docCalls().filter((c) => c.p.method === 'POST')).toHaveLength(2)
    server.docRefusal = null
    await e.retry!()
    expect(server.doc.blocks[2]!.md).toBe('Each party keeps the other’s information secret. {{term}}')
    expect(changeCalls().filter((c) => c.op === 'field-add')).toHaveLength(1)
  })

  it('delete-placeholder counts its place in the doc’s markdown, not among the placeholders the page shows', async () => {
    await reread([{ id: 'p1', md: 'For {{counterparty}}, <del data-by="1">{{counterparty}}</del> and {{counterparty}}.' }])
    server.change['placeholder-delete'] = { ok: true, data: { fieldDeleted: false, undo: {} } }
    await deletePlaceholder(ID, 0, 'counterparty', 1)
    expect(changeCalls()[0]).toMatchObject({ blockId: 'p1', nth: 2 })
  })

  it('rereadWording shows the wording as loading until it lands, and reads a new doc when given one', async () => {
    const again = rereadWording(ID, 'doc2')
    expect(useServerDrafts.getState().wording[ID]).toEqual({ kind: 'loading' })
    await again
    expect(docCalls().some((c) => c.p.path === '/api/doc/doc2')).toBe(true)
    expect(useServerDrafts.getState().wording[ID]).toEqual({ kind: 'ready' })
  })
})

describe('W2’s Publish and Restore this version read the wording again (LB-1546 with LB-1550)', () => {
  const settle = () => new Promise((r) => setTimeout(r, 0))
  it('restore-a-version answers a new doc: the editor reads the wording from it', async () => {
    server.change['restore-version'] = { ok: true, data: { artifactId: 'doc9', version: 3 } }
    await restoreAVersion(ID, 2)
    for (let i = 0; i < 5; i++) await settle()
    expect(docCalls().some((c) => c.p.path === '/api/doc/doc9')).toBe(true)
  })
  it('a publish reads the wording again', async () => {
    server.change.publish = { ok: true, data: { version: 2, made: true } }
    const before = docCalls().length
    await publish(ID)
    for (let i = 0; i < 5; i++) await settle()
    expect(docCalls().length).toBeGreaterThan(before)
  })
})

describe('second review of #1045', () => {
  const reread = async (blocks: { id: string; md: string }[]) => {
    server.doc.blocks = blocks.map((b) => ({ type: 'paragraph' as const, ...b }))
    server.doc.revision++
    await readWording(ID)
  }

  it('two writes of one paragraph in flight, the first refused as a clash: the second is refused too, never sent over their words, and says what was typed', async () => {
    const one = updateBlock(ID, 2, 'Each party keeps it secret. One')
    server.someoneTypes('b3', 'Theirs, newer.')
    const two = updateBlock(ID, 2, 'Each party keeps it secret. One Two')
    await expect(one).rejects.toMatchObject({ clash: true })
    await expect(two).rejects.toMatchObject({ clash: true, message: `${CHANGED_FIRST} What you typed: “Each party keeps it secret. One Two”` })
    expect(server.doc.blocks[2]!.md).toBe('Theirs, newer.')
    expect(words()[2]).toBe('Theirs, newer.')
    expect(docCalls().filter((c) => c.p.method === 'POST')).toHaveLength(1)
    // typing again after seeing their words goes through
    await updateBlock(ID, 2, 'Theirs, newer. And mine.')
    expect(server.doc.blocks[2]!.md).toBe('Theirs, newer. And mine.')
  })

  it('a blank line of underscores shows, and survives an edit elsewhere in the paragraph', async () => {
    await reread([{ id: 'u1', md: 'Date: ________ signed by **the Supplier** on time.' }])
    expect(words()[0]).toBe('Date: ________ signed by the Supplier on time.')
    await updateBlock(ID, 0, 'Date: ________ signed by the Supplier on timex')
    expect(server.doc.blocks[0]!.md).toBe('Date: ________ signed by **the Supplier** on timex')
    await updateBlock(ID, 0, 'Date: ________ signed by on timex')
    expect(server.doc.blocks[0]!.md).toBe('Date: ________ signed by on timex')
  })

  it('words typed at the end of a mark go after it, not into it', async () => {
    await reread([{ id: 'k1', md: 'Party **B**' }])
    await updateBlock(ID, 0, 'Party Bx')
    expect(server.doc.blocks[0]!.md).toBe('Party **B**x')
    await reread([{ id: 'k2', md: 'See [B](https://example.com) now' }])
    await updateBlock(ID, 0, 'See Bz now')
    expect(server.doc.blocks[0]!.md).toBe('See [B](https://example.com)z now')
    await reread([{ id: 'k3', md: 'a **b**' }])
    await updateBlock(ID, 0, 'a xb')
    expect(server.doc.blocks[0]!.md).toBe('a x**b**')
  })

  it('a paragraph Enter made stays on the page through a read of the doc while its write is going', async () => {
    const enter = insertBlockAfter(ID, 0)
    await readWording(ID)
    expect(words()).toHaveLength(4)
    await enter
    expect(words()).toHaveLength(4)
  })

  it('Enter refused: the new paragraph goes, and the words typed in it are said back', async () => {
    server.docRefusal = { ok: false, status: 502, error: 'The document service did not answer.' }
    const enter = insertBlockAfter(ID, 0)
    s().edit(ID, (x) => void ((x.blocks[1] as { p: string }).p = 'Typed in the new one.'))
    await expect(enter).rejects.toMatchObject({ message: 'The new paragraph was not added. The document service did not answer. What you typed: “Typed in the new one.”' })
    expect(words()).toHaveLength(3)
  })
})

describe('third review of #1045', () => {
  const reread = async (blocks: { id: string; md: string }[]) => {
    server.doc.blocks = blocks.map((b) => ({ type: 'paragraph' as const, ...b }))
    server.doc.revision++
    await readWording(ID)
  }

  it('words still waiting on the page when the clash lands are refused when they flush, never sent over their words', async () => {
    // the paragraph holds typing not yet sent while its first write goes
    noteTyping(ID, 'b3', true)
    const one = updateBlock(ID, 2, 'Each party keeps it secret. One')
    server.someoneTypes('b3', 'Theirs, newer.')
    await expect(one).rejects.toMatchObject({ clash: true })
    // the waiting words flush 700 ms later, with a fresh guard
    await expect(updateBlock(ID, 2, 'Each party keeps it secret. One Two')).rejects.toMatchObject({
      clash: true,
      message: `${CHANGED_FIRST} What you typed: “Each party keeps it secret. One Two”`,
    })
    expect(server.doc.blocks[2]!.md).toBe('Theirs, newer.')
    expect(words()[2]).toBe('Theirs, newer.')
    // once the editor lets go of them, typing on their words goes through
    noteTyping(ID, 'b3', false)
    await updateBlock(ID, 2, 'Theirs, newer. Mine.')
    expect(server.doc.blocks[2]!.md).toBe('Theirs, newer. Mine.')
  })

  it('taking words off after a blank line of underscores keeps the blank line', async () => {
    await reread([{ id: 'u2', md: 'Date: ________ x' }])
    await updateBlock(ID, 0, 'Date: ________')
    expect(server.doc.blocks[0]!.md).toBe('Date: ________')
  })

  it('___bold italic___ is left to the shared reader as emphasis; a blank line of underscores reads as underscores', () => {
    // the blank-line rule does not touch a run against a word: the text is what blockText reads
    expect(wordsOf('A ___bold italic___ word').text).toBe(blockText('A ___bold italic___ word').text)
    expect(wordsOf('Name: ______ here').text).toBe('Name: ______ here')
  })
})

describe('fourth review of #1045 (LB-1557 to LB-1560)', () => {
  const reread = async (blocks: { id: string; md: string }[]) => {
    server.doc.blocks = blocks.map((b) => ({ type: 'paragraph' as const, ...b }))
    server.doc.revision++
    await readWording(ID)
  }

  it('LB-1557: a clash says the refused save’s words and the newer words still waiting, and never quotes empty words', () => {
    expect(clashSaid('Kept for one year.', 'Kept for one year. Or two.')).toBe(`${CHANGED_FIRST} What you typed: “Kept for one year.”, and then: “Kept for one year. Or two.”`)
    expect(clashSaid('Kept for one year.', undefined)).toBe(`${CHANGED_FIRST} What you typed: “Kept for one year.”`)
    expect(clashSaid(undefined, 'Or two.')).toBe(`${CHANGED_FIRST} What you typed: “Or two.”`)
    expect(clashSaid(' Same. ', 'Same.')).toBe(`${CHANGED_FIRST} What you typed: “Same.”`)
    expect(clashSaid('', '  ')).toBe(CHANGED_FIRST)
    expect(clashSaid(undefined, undefined)).toBe(CHANGED_FIRST)
  })

  it('LB-1558: a letter typed right after a blank line of underscores is kept, and the blank line stays', async () => {
    await reread([{ id: 'u3', md: 'Date: ________' }])
    await updateBlock(ID, 0, 'Date: ________a')
    expect(server.doc.blocks[0]!.md).toBe('Date: ________a')
    expect(words()[0]).toBe('Date: ________a')
    await readWording(ID)
    expect(words()[0]).toBe('Date: ________a')
    await reread([{ id: 'u4', md: 'Signed ________ by' }])
    await updateBlock(ID, 0, 'Signed ________7 by')
    expect(server.doc.blocks[0]!.md).toBe('Signed ________7 by')
    // a run against a word on its other side too
    expect(wordsOf('Name: x______').text).toBe('Name: x______')
    // a run that does close an emphasis is still emphasis
    expect(wordsOf('A ___bold italic___ word').text).toBe('A bold italic word')
  })

  it('LB-1559: bold italic written with three marks reads with no extra mark, and words typed after it go after it', () => {
    expect(wordsOf('A ___bold italic___ word').text).toBe('A bold italic word')
    expect(wordsOf('A ***bold italic*** word').text).toBe('A bold italic word')
    expect(mdForWords({ md: 'A ***bold*** end' }, 'A boldy end')).toBe('A ***bold***y end')
    // an underscore mark cannot close against a letter, so a letter typed right after it goes inside it
    expect(mdForWords({ md: 'A ___bold___ end' }, 'A boldy end')).toBe('A ___boldy___ end')
    expect(mdForWords({ md: 'A ___bold___ end' }, 'A bold, end')).toBe('A ___bold___, end')
    expect(mdForWords({ md: 'A ***bold*** end' }, 'A bxld end')).toBe('A ***bxld*** end')
    // a blank line before a mark does not change how the mark closes
    expect(mdForWords({ md: 'Date: ________ and __bold__ end' }, 'Date: ________ and boldy end')).toBe('Date: ________ and __bold__y end')
  })

  it('LB-1560: words typed in the paragraph while the field is added are kept when it is placed', async () => {
    let typed: Promise<void> | undefined
    server.change['field-add'] = () => {
      // the person keeps typing after the closing bracket while Change field-add goes
      typed = updateBlock(ID, 2, 'Each party keeps it secret for {{term}} and a day.')
      return { ok: true, data: { key: 'term', name: 'Term' } }
    }
    await addField(ID, { key: 'term', name: 'Term' }, { index: 2, text: 'Each party keeps it secret for {{term}}.' })
    await typed
    expect(server.doc.blocks[2]!.md).toBe('Each party keeps it secret for {{term}} and a day.')
    expect(words()[2]).toBe('Each party keeps it secret for {{term}} and a day.')
  })

  it('LB-1560: words typed while the first try to place the field fails are kept by the second try', async () => {
    server.change['field-add'] = { ok: true, data: { key: 'term', name: 'Term' } }
    let typed: Promise<void> | undefined
    let failed = false
    bindTemplateDoc(async (request) => {
      const p = (request as { inputs: { parameters: { method?: string; path?: string } } }).inputs.parameters
      if (!failed && p.method === 'POST' && String(p.path).endsWith('/ops')) {
        failed = true
        typed = updateBlock(ID, 2, 'Each party keeps it secret for {{term}} and a day.')
        return { response: { ok: false, status: 502, error: 'The document service did not answer.' } }
      }
      return server.send(request)
    })
    await addField(ID, { key: 'term', name: 'Term' }, { index: 2, text: 'Each party keeps it secret for {{term}}.' })
    await typed
    expect(server.doc.blocks[2]!.md).toBe('Each party keeps it secret for {{term}} and a day.')
    expect(words()[2]).toBe('Each party keeps it secret for {{term}} and a day.')
  })

  it('LB-1560: the server’s key replaces the page’s key in the words typed meanwhile too', async () => {
    let typed: Promise<void> | undefined
    server.change['field-add'] = () => {
      typed = updateBlock(ID, 2, 'Each party keeps it secret for {{term_2}} and a day.')
      return { ok: true, data: { key: 'term', name: 'Term' } }
    }
    await addField(ID, { key: 'term_2', name: 'Term' }, { index: 2, text: 'Each party keeps it secret for {{term_2}}.' })
    await typed
    expect(words()[2]).toBe('Each party keeps it secret for {{term}} and a day.')
    expect(server.doc.blocks[2]!.md).toBe('Each party keeps it secret for {{term}} and a day.')
  })
})

describe('a refused save says what was typed in words a person reads (legal-template.update.r.a-save-and-its-suggestion-marks-land-together)', () => {
  it('a placeholder in the words said back is the field’s name in the template’s style, never its {{key}}', async () => {
    server.docRefusal = { ok: false, status: 502, error: 'The document service did not answer.' }
    await expect(updateBlock(ID, 1, 'Made with {{counterparty}} today.')).rejects.toMatchObject({
      message: 'The document service did not answer. What you typed: “Made with [Counterparty] today.”',
    })
    expect(clashSaid('With {{counterparty}}.', undefined, ID)).toBe(`${CHANGED_FIRST} What you typed: “With [Counterparty].”`)
  })

  it('a call that never reached the server (the browser’s “Failed to fetch”) says the service did not answer', async () => {
    bindTemplateDoc(() => Promise.reject(new TypeError('Failed to fetch')))
    const e = await updateBlock(ID, 2, 'My words.').catch((x: Error) => x)
    expect((e as Error).message).toBe('The template wording service did not answer. What you typed: “My words.”')
  })
})
