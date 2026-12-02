// Area A — the list's actions as calls to Legal Template | Manage (LB-1544): what each sends, what it reads from the
// answer, and how a refusal reaches the screen. The server is faked here and only here: the reply is the wiring
// guide's shape. Who may, what a clone copies, the Activity lines and the final erase are the server's rules now,
// proved by its own test rows, not by these.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { isTemplateError } from '@/clavia/templates/api/_shared'
import { archiveTemplate, cloneNameFor, cloneTemplate, deleteTemplate, restoreTemplate, undoArchive, undoDelete } from '@/clavia/templates/api/list'
import { UNDO_MS } from '@/clavia/templates/api/list'
import { afterDelete, archive, statusPick } from '@/clavia/templates/list/statusActions'
import { LEGAL_TEMPLATE_MANAGE } from '@/data/callables'
import { NOT_CONNECTED, bindTemplateCalls, type TemplateSend } from '@/data/templateCall'

vi.mock('sonner', () => ({ toast: Object.assign(vi.fn(), { dismiss: vi.fn() }) }))

type Sent = Parameters<TemplateSend>[0]
let sent: Sent[]
let written: number
let removed: number
/** The fake server: answers each request with what `reply` gives for its parameters. */
const serve = (reply: (p: Record<string, unknown>) => unknown) => {
  bindTemplateCalls({
    send: async (request) => {
      sent.push(request)
      return { response: reply(request.inputs.parameters as Record<string, unknown>) }
    },
    written: () => void written++,
    removed: () => void removed++,
  })
}
const ok = (data: unknown) => ({ ok: true, data })
const params = (i = 0) => {
  const { __internals__, ...rest } = sent[i]!.inputs.parameters as Record<string, unknown>
  void __internals__
  return rest
}

beforeEach(() => {
  sent = []
  written = 0
  removed = 0
})
afterEach(() => bindTemplateCalls(null))

describe('every list action is one Manage call (data/templateCall.ts)', () => {
  it('sends the binding whole, the op and the template, with __internals__, and re-reads the lists once it lands', async () => {
    serve(() => ok({ undo: { statusBefore: 'published' } }))
    await archiveTemplate('e_1')
    expect(sent).toHaveLength(1)
    expect(sent[0]).toMatchObject({ id: LEGAL_TEMPLATE_MANAGE.id, context: LEGAL_TEMPLATE_MANAGE.context, inputs: { automationId: LEGAL_TEMPLATE_MANAGE.automationId, version: '-1', synchronous: true } })
    expect((sent[0]!.inputs.parameters as Record<string, unknown>).__internals__).toMatchObject({ m: 'BUILDER', c: 'PLATFORM' })
    expect(params()).toEqual({ op: 'archive', templateId: 'e_1' })
    expect(written).toBe(1)
  })

  it('a refusal is a TemplateError with the server words, and re-reads nothing', async () => {
    serve(() => ({ ok: false, code: 'forbidden', error: 'Only the owner or a Legal Admin may archive this template.' }))
    const e = await archiveTemplate('e_1').catch((x: unknown) => x)
    expect(isTemplateError(e)).toBe(true)
    expect(e).toMatchObject({ code: 'not-allowed', message: 'Only the owner or a Legal Admin may archive this template.' })
    expect(written).toBe(0)
  })

  it('with no screen to bind the caller nothing is sent, and the refusal says so', async () => {
    bindTemplateCalls(null)
    await expect(deleteTemplate('e_1')).rejects.toMatchObject({ code: 'failed', message: NOT_CONNECTED })
  })
})

describe('clone (slice.legal-template-clone)', () => {
  it('the name starts as "<name> (copy)", then (copy 2), (copy 3) while the list has it, case and spaces ignored', () => {
    expect(cloneNameFor('Mutual NDA', ['Mutual NDA'])).toBe('Mutual NDA (copy)')
    expect(cloneNameFor('Mutual NDA', ['Mutual NDA', ' mutual nda (COPY) '])).toBe('Mutual NDA (copy 2)')
    expect(cloneNameFor('Mutual NDA', ['Mutual NDA (copy)', 'Mutual NDA (copy 2)'])).toBe('Mutual NDA (copy 3)')
    expect(cloneNameFor('', [])).toBe('Untitled template (copy)')
  })

  it('sends only the template and the typed name, trimmed, and opens the copy by the key the server gives', async () => {
    serve(() => ok({ key: 'tpl-9', name: 'Mutual NDA (copy)', artifactId: 'a-9' }))
    const copy = await cloneTemplate('e_1', '  Mutual NDA (copy) ')
    expect(params()).toEqual({ op: 'clone', templateId: 'e_1', name: 'Mutual NDA (copy)' })
    expect(copy).toEqual({ key: 'tpl-9', name: 'Mutual NDA (copy)', artifactId: 'a-9' })
  })

  it('an ok answer with no data still landed: no TypeError, so the dialog never sends a second clone', async () => {
    serve(() => ({ ok: true }))
    await expect(cloneTemplate('e_1', 'Copy')).resolves.toEqual({ key: '', name: 'Copy', artifactId: undefined })
    serve(() => ({ ok: true, data: null }))
    await expect(cloneTemplate('e_1', 'Copy')).resolves.toMatchObject({ key: '', name: 'Copy' })
    expect(sent).toHaveLength(2)
    expect(written).toBe(2)
  })

  it('an empty name is refused before any call', async () => {
    serve(() => ok({}))
    await expect(cloneTemplate('e_1', '   ')).rejects.toMatchObject({ code: 'empty' })
    expect(sent).toHaveLength(0)
  })

  it('a Non-legal person is refused by the server, with its words', async () => {
    serve(() => ({ ok: false, code: 'forbidden', error: 'Only Legal roles make templates.' }))
    await expect(cloneTemplate('e_1', 'x')).rejects.toMatchObject({ code: 'not-allowed', message: 'Only Legal roles make templates.' })
  })
})

describe('archive and its Undo (slice.legal-template-archive)', () => {
  it('keeps the server undo token and sends it back unchanged on Undo', async () => {
    const undo = { statusBefore: 'published', logName: 'tpl-log-1' }
    serve((p) => (p.op === 'archive' ? ok({ undo }) : ok({ status: 'published' })))
    const a = await archiveTemplate('e_1')
    expect(a.undo).toEqual(undo)
    await expect(undoArchive('e_1', a.undo)).resolves.toEqual({ status: 'published' })
    expect(params(1)).toEqual({ op: 'archive-undo', templateId: 'e_1', undo })
  })

  it('an archive answered with no undo token offers no Undo: it never sends an empty token back', async () => {
    serve(() => ({ ok: true }))
    await expect(archiveTemplate('e_1')).resolves.toEqual({ undo: null })
    serve(() => ok({ undo: 'not-an-object' }))
    await expect(archiveTemplate('e_1')).resolves.toEqual({ undo: null })
  })

  it('a restore answered with no data landed as asked', async () => {
    serve(() => ({ ok: true }))
    await expect(restoreTemplate('e_1')).resolves.toBe(true)
  })

  it('an archived template takes no change: read_only reaches the screen as read-only', async () => {
    serve(() => ({ ok: false, code: 'read_only', error: 'This template is archived, so it is read only.' }))
    await expect(undoArchive('e_1', {})).rejects.toMatchObject({ code: 'read-only' })
  })
})

describe('restore (slice.legal-template-restore)', () => {
  it('true when it restored, false (no error) when the server says nothing was archived', async () => {
    serve(() => ok({ status: 'draft' }))
    await expect(restoreTemplate('e_1')).resolves.toBe(true)
    serve(() => ok({ nothing: true, status: 'draft' }))
    await expect(restoreTemplate('e_1')).resolves.toBe(false)
    expect(params()).toEqual({ op: 'restore', templateId: 'e_1' })
  })

  it('proof.status-cell-and-details-offer-only-the-changes-that-make-sense', () => {
    expect(statusPick('draft', 'archived')).toEqual({ run: 'archive' })
    expect(statusPick('published', 'archived')).toEqual({ run: 'archive' })
    expect(statusPick('archived', 'draft')).toEqual({ run: 'restore' })
    expect(statusPick('draft', 'published')).toEqual({ refuse: 'Use Publish to publish this template.' })
    expect(statusPick('published', 'draft')).toEqual({ refuse: 'Archive it, then restore it as a draft.' })
    expect(statusPick('archived', 'published')).toEqual({ refuse: 'Restore it to a draft first.' })
    expect(statusPick('draft', 'draft')).toEqual({ same: true })
  })
})

describe('delete and its Undo (slice.legal-template-delete)', () => {
  it('a delete drops the cached page reads, then re-reads the lists; a refused one drops nothing', async () => {
    serve(() => ok({ undoUntil: 1_009_000 }))
    await expect(deleteTemplate('e_1')).resolves.toBeUndefined()
    expect(params()).toEqual({ op: 'delete', templateId: 'e_1' })
    expect([removed, written]).toEqual([1, 1])
    serve(() => ({ ok: false, code: 'forbidden', error: 'No.' }))
    await expect(deleteTemplate('e_1')).rejects.toMatchObject({ code: 'not-allowed' })
    expect([removed, written]).toEqual([1, 1])
  })

  it('Undo brings it back; a restored of 0 or false says it can no longer be brought back', async () => {
    serve(() => ok({ restored: 1 }))
    await expect(undoDelete('e_1')).resolves.toBeUndefined()
    expect(params()).toEqual({ op: 'delete-undo', templateId: 'e_1' })
    serve(() => ({ ok: true }))
    await expect(undoDelete('e_1')).resolves.toBeUndefined()
    serve(() => ok({ restored: 0 }))
    await expect(undoDelete('e_1')).rejects.toMatchObject({ code: 'not-found', message: 'This template can no longer be brought back.' })
  })

  it('a template already gone is not-found, in the server words', async () => {
    serve(() => ({ ok: false, code: 'deleted', error: 'This template has been deleted.' }))
    await expect(deleteTemplate('e_1')).rejects.toMatchObject({ code: 'not-found', message: 'This template has been deleted.' })
  })
})

describe('the Undo messages (list/statusActions.tsx, legal-template.r.undo-messages-stay-ten-seconds)', () => {
  const target = { id: 'e_1', name: 'Mutual NDA', status: 'published' as const }
  beforeEach(async () => vi.mocked((await import('sonner')).toast).mockClear())

  it('Archive offers Undo for 10 seconds with the server token, and no Undo when the server sent none', async () => {
    const { toast } = await import('sonner')
    serve(() => ok({ undo: { logName: 'l' } }))
    await archive(target)
    expect(vi.mocked(toast).mock.calls[0]).toEqual(['Mutual NDA is archived.', expect.objectContaining({ duration: UNDO_MS, action: expect.objectContaining({ label: 'Undo' }) })])
    serve(() => ({ ok: true }))
    await archive(target)
    expect(vi.mocked(toast).mock.calls[1]![1]).not.toHaveProperty('action')
  })

  it('Delete shows Undo for 10 seconds from when the call returned, whatever the server clock says', async () => {
    const { toast } = await import('sonner')
    afterDelete(target)
    expect(vi.mocked(toast).mock.calls[0]).toEqual(['Mutual NDA deleted.', expect.objectContaining({ duration: UNDO_MS })])
  })
})
