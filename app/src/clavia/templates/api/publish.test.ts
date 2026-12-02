// Area B — Publish, Restore this version, Details and the Versions menu as calls to the Legal Template automations
// (LB-1546): what the screen reads off Read get, what each call sends, and how a refusal reaches the screen. The
// server is faked here and only here, with the wiring guide's reply shapes. Which version Publish makes, the name
// check, a half-done publish put back and who may are the server's rules now, proved by its own test rows.
// The edit-mode setting lives on the server; the end of this file proves the store follows what it answers (adoptEditSettings).
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { useTemplateStore } from '@/clavia/data/templateStore'
import { isTemplateError, setLatency } from '@/clavia/templates/api/_shared'
import {
  openVersion,
  publish,
  publishBoxOf,
  publishButtonState,
  publishHover,
  readVersions,
  readVersionsPage,
  restoreAVersion,
  setDetail,
  versionDetail,
  versionOf,
  waitingLine,
} from '@/clavia/templates/api/publish'
import { versionRowWords } from '@/clavia/templates/page/versions/versionsEntries'
import { bandWords } from '@/clavia/templates/page/versions/VersionBand'
import { adoptEditSettings } from '@/clavia/templates/api/editSettings'
import { queued } from '@/clavia/templates/api/editorDoc'
import { serverMay, type GetAnswer } from '@/clavia/templates/page/pageRead'
import { can, isWordMode, viewerNow } from '@/clavia/templates/who'
import { LEGAL_TEMPLATE_CHANGE, LEGAL_TEMPLATE_MANAGE, LEGAL_TEMPLATE_READ } from '@/data/callables'
import { bindTemplateCalls, isNoAnswer, type TemplateSend } from '@/data/templateCall'

type Sent = Parameters<TemplateSend>[0]
let sent: Sent[]
let written: number
/** The fake server: answers each request with what `reply` gives for its parameters. */
const serve = (reply: (p: Record<string, unknown>) => unknown) =>
  bindTemplateCalls({
    send: async (request) => {
      sent.push(request)
      return { response: reply(request.inputs.parameters as Record<string, unknown>) }
    },
    written: () => void written++,
  })
const ok = (data: unknown) => ({ ok: true, data })
const params = (i = 0) => {
  const { __internals__, ...rest } = sent[i]!.inputs.parameters as Record<string, unknown>
  void __internals__
  return rest
}

/** Read get as the guide gives it (someone who sees the draft), with `more` laid over it. */
const get = (more: { template?: Partial<NonNullable<GetAnswer['template']>> } & Omit<Partial<GetAnswer>, 'template'> = {}): GetAnswer => ({
  rights: { owner: true, seeDraft: true, change: true, editContent: true, manage: true, comment: true, readOnly: false, clone: true, share: true, publish: true },
  mode: 'clavia',
  hasUnpublishedChanges: true,
  waitingSuggestions: 0,
  publish: { nothing: false, next: 3, makesNew: true, firstTime: false },
  ...more,
  template: { id: 'e_1', key: 'tpl-1', name: 'Mutual NDA', status: 'published', version: 2, latestVersion: 3, publishedVersion: 2, ...more.template },
})
const NEVER = get({ template: { status: 'draft', latestVersion: 1, publishedVersion: 0 }, hasUnpublishedChanges: false, publish: { nothing: false, next: 1, makesNew: false, firstTime: true } })
const PUBLISHED = get({ template: { latestVersion: 3, publishedVersion: 3 }, hasUnpublishedChanges: false, publish: { nothing: true, next: 3, makesNew: false, firstTime: false } })
const CHANGES = get()
/** brought back from the archive: a Draft, with v3 published before it was archived */
const RESTORED = get({ template: { status: 'draft', latestVersion: 3, publishedVersion: 3 }, hasUnpublishedChanges: true, publish: { nothing: false, next: 4, makesNew: true, firstTime: false } })

const s = () => useTemplateStore.getState()

beforeEach(() => {
  sent = []
  written = 0
  setLatency(0)
  s().reset()
})
afterEach(() => bindTemplateCalls(null))

describe('the button and the Version row, read off Read get (no call)', () => {
  it('proof.publish-the-button-reads-each-state-and-a-press-only-opens-the-box', () => {
    expect(publishButtonState(NEVER)).toBe('never')
    expect(publishHover(NEVER)).toBe('Publish this template so people can create documents from it')
    expect(publishButtonState(PUBLISHED)).toBe('published')
    expect(publishHover(PUBLISHED)).toBe('New documents are created from v3')
    expect(publishButtonState(CHANGES)).toBe('changes')
    expect(publishHover(CHANGES)).toBe('v3 has changes. New documents are still created from v2')
    expect(sent).toEqual([])
  })

  it('open-publish-box.r.a-restored-draft-is-published-with-publish: a Draft brought back from the archive reads Publish, never published', () => {
    expect(publishButtonState(RESTORED)).toBe('never')
  })

  it('legal-template.r.the-version-detail: "v3 · v2 published" with changes since, "v3" with none, "v1" never published', () => {
    expect(versionDetail(CHANGES)).toBe('v3 · v2 published')
    expect(versionDetail(PUBLISHED)).toBe('v3')
    expect(versionDetail(NEVER)).toBe('v1')
    // PM: a Draft brought back from the archive reads the number its Publish would make
    expect(versionDetail(RESTORED)).toBe('v4')
  })

  it('someone who sees only the published version reads only it, from the server’s rights', () => {
    const reader = get({ rights: { seeDraft: false }, template: { latestVersion: undefined, publishedVersion: undefined }, published: { n: 2 } })
    expect(versionDetail(reader)).toBe('v2')
  })
})

describe('the Publish box, drawn from Read get (open-publish-box.r.the-box-says-what-publishing-does)', () => {
  it('nothing to publish: "v3 is published" and no button', () => {
    expect(publishBoxOf(PUBLISHED)).toMatchObject({ case: 'already-published', title: 'v3 is published', lines: ['New documents are created from this version. Change it here and publish again when it is ready.'] })
  })

  it('replacing: names the version it replaces', () => {
    expect(publishBoxOf(CHANGES)).toMatchObject({ case: 'replacing', number: 3, inUse: 2, title: 'Publish v3', lines: ['New documents are created from v2 today. v3 replaces it; v2 stays in the history.'] })
  })

  it('first time, and a Draft brought back from the archive, take the first-time words', () => {
    expect(publishBoxOf(NEVER)).toMatchObject({ case: 'first', title: 'Publish v1', lines: ['Once v1 is published, people can create documents from it in Templates. Earlier versions stay in the history.'] })
    expect(publishBoxOf(RESTORED)).toMatchObject({ case: 'first', title: 'Publish v4', lines: ['Once v4 is published, people can create documents from it in Templates. Earlier versions stay in the history.'] })
  })

  it('proof.publish-one-suggestion-waiting-says-one, and the plural for more, from the server’s count', () => {
    expect(publishBoxOf({ ...CHANGES, waitingSuggestions: 1 }).lines[1]).toBe('1 suggested change is still waiting. It won’t be in the published version.')
    expect(publishBoxOf({ ...CHANGES, waitingSuggestions: 3 }).lines[1]).toBe(waitingLine(3))
    expect(waitingLine(3)).toBe('3 suggested changes are still waiting. They won’t be in the published version.')
  })
})

describe('who may, from the server’s rights (never the stand-in viewer)', () => {
  it('publish: rights.publish, never on an Archived template', () => {
    expect(serverMay('publish', { publish: true }, 'draft')).toBe(true)
    expect(serverMay('publish', { publish: false, change: true }, 'draft')).toBe(false)
    expect(serverMay('publish', { publish: true }, 'archived')).toBe(false)
    expect(serverMay('publish', undefined, 'draft')).toBe(false)
  })
  it('restore a version: rights.manage, never on an Archived template', () => {
    expect(serverMay('restore-a-version', { manage: true }, 'published')).toBe(true)
    expect(serverMay('restore-a-version', { manage: false, change: true }, 'published')).toBe(false)
    expect(serverMay('restore-a-version', { manage: true }, 'archived')).toBe(false)
  })
  it('set a detail: rights.change (an Editor too), never on an Archived template', () => {
    expect(serverMay('set-detail', { change: true }, 'draft')).toBe(true)
    expect(serverMay('set-detail', { comment: true }, 'draft')).toBe(false)
    expect(serverMay('set-detail', { change: true }, 'archived')).toBe(false)
  })
})

describe('Publish is one Manage call (legal-template-version.publish)', () => {
  it('sends op publish with the template, answers the version in use, and re-reads every Templates read', async () => {
    serve(() => ok({ version: 3, made: true }))
    expect(await publish('e_1')).toEqual({ number: 3, made: true })
    expect(sent[0]).toMatchObject({ id: LEGAL_TEMPLATE_MANAGE.id, inputs: { automationId: LEGAL_TEMPLATE_MANAGE.automationId } })
    expect(params()).toEqual({ op: 'publish', templateId: 'e_1' })
    expect(written).toBe(1)
  })

  it('r.the-draft-as-it-stands-at-the-press: typing not yet saved is sent first, and the publish waits behind saves still going', async () => {
    const order: string[] = []
    serve(() => (order.push('publish'), ok({ version: 3, made: true })))
    // a save to this template that is still going when Publish vN is pressed
    let landSave = () => {}
    void queued('e_1', () => new Promise<void>((r) => (landSave = () => (order.push('save'), r()))))
    const press = publish('e_1', { flush: async () => void order.push('flush') })
    await new Promise((r) => setTimeout(r, 0))
    expect(order).toEqual(['flush'])
    landSave()
    expect(await press).toEqual({ number: 3, made: true })
    expect(order).toEqual(['flush', 'save', 'publish'])
  })

  it('proof.publish-two-presses-at-once-make-one-version: the later press finds nothing changed and makes none', async () => {
    serve(() => ok({ nothing: true, version: 3 }))
    expect(await publish('e_1')).toEqual({ number: 3, made: false })
  })

  it('proof.publish-a-taken-name-is-refused-and-an-archived-name-does-not-count: the server’s words, and the page reads again', async () => {
    serve(() => ({ ok: false, code: 'conflict', error: 'Another published template is called Mutual NDA. Rename this one before publishing.' }))
    const e = await publish('e_1').catch((x: unknown) => x)
    expect(isTemplateError(e)).toBe(true)
    expect(e).toMatchObject({ message: 'Another published template is called Mutual NDA. Rename this one before publishing.', backendCode: 'conflict' })
    // conflict may also mean someone changed it first: the page reads again before a retry
    expect(written).toBe(1)
  })

  it('publish.r.an-archived-template-is-not-published: read_only comes back as read-only, nothing re-read', async () => {
    serve(() => ({ ok: false, code: 'read_only', error: 'An archived template is not published. Restore it first.' }))
    await expect(publish('e_1')).rejects.toMatchObject({ code: 'read-only', message: 'An archived template is not published. Restore it first.' })
    expect(written).toBe(0)
  })

  it('a call with no answer (it never landed, or came back empty) is not a refusal: the page reads again', async () => {
    bindTemplateCalls({ send: async () => '', written: () => void written++ })
    const empty = await publish('e_1').catch((x: unknown) => x)
    expect(isNoAnswer(empty)).toBe(true)
    expect(written).toBe(1)
    bindTemplateCalls({ send: async () => Promise.reject(new Error('[UAFetchError] Failed to fetch')), written: () => void written++ })
    const lost = await publish('e_1').catch((x: unknown) => x)
    expect(isNoAnswer(lost)).toBe(true)
    expect(written).toBe(2)
  })

  it('dec.2026-11-29.a-half-done-publish-is-undone: the server put it back and says so; the screen gets its words as they are', async () => {
    serve(() => ({ ok: false, code: 'failed', error: 'The publish did not go through. Try again.' }))
    await expect(publish('e_1')).rejects.toMatchObject({ code: 'failed', message: 'The publish did not go through. Try again.' })
  })
})

describe('Restore this version is one Manage call (legal-template.restore-a-version)', () => {
  it('sends op restore-version with n as a number, and re-reads', async () => {
    serve(() => ok({ artifactId: 'doc-2', version: 3 }))
    expect(await restoreAVersion('e_1', 2)).toEqual({ artifactId: 'doc-2' })
    expect(params()).toEqual({ op: 'restore-version', templateId: 'e_1', n: 2 })
    expect(written).toBe(1)
  })

  it('proof.tp-a-restore-that-fails-leaves-everything-as-it-was: the server’s words reach the screen', async () => {
    serve(() => ({ ok: false, code: 'failed', error: 'v2 was not restored. Try again.' }))
    await expect(restoreAVersion('e_1', 2)).rejects.toMatchObject({ message: 'v2 was not restored. Try again.' })
    expect(written).toBe(0)
  })
})

describe('a detail is one Change call (legal-template.set-detail)', () => {
  it('proof.tp-jurisdiction-is-picked-from-a-searchable-list-with-flags-and-saves-at-once: set-detail with detail and value, shown at once', async () => {
    serve(() => ok({}))
    await setDetail('msa-short', 'jurisdiction', 'Germany', 'England and Wales')
    expect(sent[0]!.id).toBe(LEGAL_TEMPLATE_CHANGE.id)
    expect(params()).toEqual({ op: 'set-detail', templateId: 'msa-short', detail: 'jurisdiction', value: 'Germany' })
    expect(written).toBe(1)
    expect(s().templates.find((t) => t.id === 'msa-short')!.jurisdiction).toBe('Germany')
  })

  it('a cleared jurisdiction is sent blank; the type cannot be cleared and nothing is sent', async () => {
    serve(() => ok({}))
    await setDetail('e_1', 'jurisdiction', '', 'Germany')
    expect(params()).toEqual({ op: 'set-detail', templateId: 'e_1', detail: 'jurisdiction', value: '' })
    await expect(setDetail('e_1', 'type', '', 'mutual_nda')).rejects.toMatchObject({ code: 'empty', message: 'A template always has a type.' })
    expect(sent).toHaveLength(1)
  })

  it('a value off the book’s lists is refused before any call; the value already set sends nothing', async () => {
    serve(() => ok({}))
    await expect(setDetail('e_1', 'language', 'Klingon', 'English')).rejects.toMatchObject({ code: 'not-found', message: 'Klingon is not on the list.' })
    await setDetail('e_1', 'language', 'English', 'English')
    expect(sent).toEqual([])
  })

  it('proof.tp-a-commenter-and-someone-with-no-share-change-nothing-and-the-server-refuses', async () => {
    serve(() => ({ ok: false, code: 'forbidden', error: 'You do not have permission to do this.' }))
    await expect(setDetail('msa-short', 'jurisdiction', 'Germany', 'England and Wales')).rejects.toMatchObject({ code: 'not-allowed' })
    expect(s().templates.find((t) => t.id === 'msa-short')!.jurisdiction).not.toBe('Germany')
  })
})

describe('the Versions menu: Read versions and Read version', () => {
  const ROWS = [
    { n: 1, madeBy: 'publish', madeOn: 1793000000000, publishedBy: '518514', publishedOn: 1793000000000, inUse: false },
    { n: 3, madeBy: 'clavia', askedBy: '518515', madeOn: 1796000000000 },
    { n: 2, madeBy: 'publish', madeOn: 1795000000000, publishedBy: '518514', publishedOn: 1795000000000, inUse: true },
  ]
  it('reads the rows oldest first; someone who sees only the published version gets no Clavia version', async () => {
    serve(() => ok({ rows: ROWS }))
    expect((await readVersions('e_1', true)).map((r) => r.n)).toEqual([1, 2, 3])
    expect(sent[0]!.id).toBe(LEGAL_TEMPLATE_READ.id)
    expect(params()).toEqual({ op: 'versions', templateId: 'e_1' })
    expect((await readVersions('e_1', false)).map((r) => r.n)).toEqual([1, 2])
  })

  it('LB-1571: a later page sends its offset (no limit: the server keeps its own page size) and says if more are left', async () => {
    serve(() => ok({ versions: [ROWS[2], ROWS[0]], total: 5, hasMore: true, draft: false }))
    // someone who sees only the published version: the server filters too, the next offset counts what it sent
    expect(await readVersionsPage('e_1', false, 3)).toEqual({ rows: [ROWS[0], ROWS[2]], got: 2, hasMore: true })
    expect(params()).toEqual({ op: 'versions', templateId: 'e_1', offset: 3 })
    serve(() => ok({ versions: [], total: 3, hasMore: false }))
    expect(await readVersionsPage('e_1', true, 3)).toEqual({ rows: [], got: 0, hasMore: false })
  })

  it('opens one version by n: its wording ({t, v} blocks), fields and details, times as ISO', async () => {
    serve(() =>
      ok({ n: 2, madeBy: 'publish', madeOn: 1795000000000, publishedBy: '518514', publishedOn: 1795000000000, blocks: [{ id: 'b1', t: 'h1', v: 'NDA' }, { id: 'b2', t: 'p', v: 'Keep it secret.' }], fields: [{ key: 'party', name: 'Party' }], details: { jurisdiction: 'Germany' } }),
    )
    const t = s().templates.find((x) => x.id === 'msa-short')!
    const v = await openVersion('e_1', 2, t)
    expect(params()).toEqual({ op: 'version', templateId: 'e_1', n: 2 })
    expect(v).toMatchObject({
      number: 2,
      madeBy: 'publish',
      publishedBy: '518514',
      publishedOn: new Date(1795000000000).toISOString(),
      blocks: [{ id: 'b1', h: 'NDA' }, { id: 'b2', p: 'Keep it secret.' }],
      fields: [{ key: 'party', name: 'Party', example: '' }],
      details: { name: t.name, type: t.type, jurisdiction: 'Germany' },
    })
    // the page keeps the version on show itself; the stored row is not changed
    expect(s().templates.find((x) => x.id === 'msa-short')!.versions).toBe(t.versions)
  })
})

describe('Settings › Templates edit mode (LB-1450, LB-1451, LB-1545): the store follows the server', () => {
  const tpl = (id: string) => s().templates.find((t) => t.id === id)!
  it('proof.settings-a-legal-admin-picks-word-and-every-template-follows: the mode the server says reaches every template', () => {
    adoptEditSettings({ templateEditMode: 'word', sharePointConnected: true })
    expect(s().settings.templateEditMode).toBe('word')
    expect(isWordMode(s().settings)).toBe(true)
    expect(can('update', tpl('reseller'), viewerNow())).toBe(false)
  })

  it('proof.settings-with-no-mode-set-templates-are-edited-in-clavia', () => {
    adoptEditSettings({ templateEditMode: '' })
    expect(s().settings.templateEditMode).toBe('')
    expect(isWordMode(s().settings)).toBe(false)
    expect(can('update', tpl('reseller'), viewerNow())).toBe(true)
  })

  it('proof.settings-word-mode-needs-sharepoint: a drop keeps Word mode (r.word-mode-needs-sharepoint); the refusal itself is the server’s', () => {
    adoptEditSettings({ templateEditMode: 'word', sharePointConnected: false })
    // the mode follows the setting while the connection is down: the content stays read only in Clavia
    expect(isWordMode(s().settings)).toBe(true)
    adoptEditSettings({ sharePointConnected: true })
    expect(isWordMode(s().settings)).toBe(true)
  })

  it('proof.settings-switching-while-someone-is-in-word-or-typing-in-clavia: what was saved stays; the Word session goes on', () => {
    adoptEditSettings({ templateEditMode: 'word' })
    s().update('mutual-nda', { editorFile: { provider: 'sharepoint', fileId: 'f', openedBy: ['u-roger'], live: true } })
    const blocks = tpl('mutual-nda').blocks
    adoptEditSettings({ templateEditMode: 'clavia' })
    expect(tpl('mutual-nda').editorFile?.openedBy).toEqual(['u-roger'])
    expect(tpl('mutual-nda').blocks).toEqual(blocks)
  })

  it('the SharePoint connection the server reports is kept; a value it did not send, or an unknown mode, changes nothing', () => {
    adoptEditSettings({ sharePointConnected: false })
    expect(s().settings).toMatchObject({ templateEditMode: 'clavia', sharePointConnected: false })
    const before = s().settings
    adoptEditSettings({ templateEditMode: 'Word', sharePointConnected: 'yes' })
    adoptEditSettings({})
    adoptEditSettings(undefined)
    expect(s().settings).toBe(before)
  })

  it('the mode already held leaves the store as it was', () => {
    const before = s().settings
    adoptEditSettings({ templateEditMode: 'clavia', sharePointConnected: true })
    expect(s().settings).toBe(before)
  })
})

describe('a version no Publish put in use (legal-template-version.f.published-on, r.the-words-for-a-clavia-version)', () => {
  // QA, 1 Dec 2026: Read versions answers publishedOn 0 and publishedBy "" for a version Clavia saved
  const details = { name: 'Mutual NDA', type: 'nda', language: '', jurisdiction: '', placeholderStyle: 'square' } as const
  const row = { n: 2, madeBy: 'clavia', askedBy: '518555', madeOn: Date.UTC(2026, 11, 1, 12), publishedBy: '', publishedOn: 0, inUse: false }

  it('publishedOn 0 is no publish: no publishedOn or publishedBy, and madeOn is the time Clavia saved it', () => {
    const v = versionOf(row, details)
    expect(v.publishedOn).toBeUndefined()
    expect(v.publishedBy).toBeUndefined()
    expect(v.madeOn).toBe(new Date(row.madeOn).toISOString())
    expect(v.madeBy).toBe('clavia')
  })

  it('Versions ▸ reads "v2 · 01 Dec 2026 · by Clavia", never 1 Jan 1970', () => {
    const words = versionRowWords(versionOf(row, details), undefined)
    expect(words).toBe('v2 · 01 Dec 2026 · by Clavia')
    expect(words).not.toContain('1970')
    expect(bandWords(versionOf(row, details), () => '')).toBe('v2 · 01 Dec 2026 · saved by Clavia, not published')
  })

  it('a madeOn of 0 is no time either; a published version keeps its publish', () => {
    expect(versionOf({ ...row, madeOn: 0 }, details).madeOn).toBe('')
    const pub = versionOf({ ...row, madeBy: 'publish', publishedBy: 'u-roger', publishedOn: Date.UTC(2026, 8, 5, 12) }, details)
    expect(pub).toMatchObject({ publishedBy: 'u-roger', publishedOn: new Date(Date.UTC(2026, 8, 5, 12)).toISOString() })
  })
})
