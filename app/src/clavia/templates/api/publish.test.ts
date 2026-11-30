// Area B: Publish box, Publish, Restore this version, Details and the edit-mode setting.
// Each test is named after the proof row (prd/proofs.md) or the book rule it checks.
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { useTemplateStore } from '@/clavia/data/templateStore'
import { publishedVersion, versionNumber } from '@/clavia/data/templates'
import { setLatency } from '@/clavia/templates/api/_shared'
import { draftIsAhead, numberToPublish, publish, publishBoxOf, publishButtonState, publishHover, restoreAVersion, setDetail, setTemplateEditMode } from '@/clavia/templates/api/publish'
import { can, isWordMode, viewerNow } from '@/clavia/templates/who'
// LB-1544: the list's actions call the server now; these tests set up the store the way they did
import { cloneInStore, setStatusInStore } from '@/clavia/templates/api/__fixtures__/storeList'
const cloneTemplate = async (id: string, name: string) => cloneInStore(id, name)
const archiveTemplate = async (id: string) => setStatusInStore(id, 'archived')
const restoreTemplate = async (id: string) => setStatusInStore(id, 'draft')

const s = () => useTemplateStore.getState()
const tpl = (id: string) => s().templates.find((t) => t.id === id)!
const as = (id: string) => s().signInAs(id)
const typeInto = (id: string, words: string) =>
  s().edit(id, (x) => {
    const b = x.blocks.find((b) => 'p' in b) as { p: string }
    b.p += words
    x.lastUpdated = new Date(Date.now() + 1000).toISOString()
  })
const lines = (id: string) => s().activity.filter((a) => a.templateId === id)
const box = (id: string) => publishBoxOf(tpl(id), s().suggestions)

beforeEach(() => {
  setLatency(0)
  s().reset()
})

describe('open the Publish box (LB-1452, LB-1453)', () => {
  it('proof.publish-the-button-reads-each-state-and-a-press-only-opens-the-box', () => {
    // never published
    expect(publishButtonState(tpl('reseller'))).toBe('never')
    expect(publishHover(tpl('reseller'))).toBe('Publish this template so people can create documents from it')
    // published, nothing changed since
    expect(publishButtonState(tpl('msa-short'))).toBe('published')
    expect(publishHover(tpl('msa-short'))).toBe('New documents are created from v3')
    expect(box('msa-short')).toMatchObject({ case: 'already-published', title: 'v3 is published', lines: ['New documents are created from this version. Change it here and publish again when it is ready.'] })
    // published with changes since
    typeInto('msa-short', ' or by courier')
    expect(publishButtonState(tpl('msa-short'))).toBe('changes')
    expect(publishHover(tpl('msa-short'))).toBe('v4 has changes. New documents are still created from v3')
    // drawing the box writes nothing
    expect(tpl('msa-short').versions).toHaveLength(3)
  })

  it('a newer version Clavia saved counts as a change: Mutual NDA reads Publish v5 over v4', () => {
    expect(publishButtonState(tpl('mutual-nda'))).toBe('changes')
    expect(box('mutual-nda')).toMatchObject({
      case: 'replacing',
      title: 'Publish v5',
      lines: ['New documents are created from v4 today. v5 replaces it; v4 stays in the history.', '1 suggested change is still waiting. It won’t be in the published version.'],
    })
  })

  it('proof.publish-typing-saves-no-version-and-cancel-changes-nothing: typing after a publish reads Publish v(N+1)', () => {
    typeInto('one-way-nda', ' A new sentence.')
    expect(box('one-way-nda')).toMatchObject({ case: 'replacing', title: 'Publish v3' })
    expect(tpl('one-way-nda').versions).toHaveLength(2)
  })

  it('a clone holds no version and reads Publish v1 with the first-time words', async () => {
    const c = await cloneTemplate('dpa', 'DPA (UK)')
    expect(box(c.id)).toMatchObject({ case: 'first', number: 1, title: 'Publish v1', lines: ['Once v1 is published, everyone can use it in Intake and Use Template.'] })
  })

  it('proof.publish-one-suggestion-waiting-says-one, and the plural for more', () => {
    expect(box('mutual-nda').lines[1]).toBe('1 suggested change is still waiting. It won’t be in the published version.')
    useTemplateStore.setState((x) => ({
      suggestions: [...x.suggestions, { ...x.suggestions[0]!, id: 's2' }, { ...x.suggestions[0]!, id: 's3' }],
    }))
    expect(box('mutual-nda').lines[1]).toBe('3 suggested changes are still waiting. They won’t be in the published version.')
  })

  it('open-publish-box.r.the-words-for-a-restored-draft: a Draft brought back from the archive reads Publish v4 with the first-time words', async () => {
    await archiveTemplate('msa-short')
    await restoreTemplate('msa-short')
    const t = tpl('msa-short')
    expect(t.status).toBe('draft')
    expect(publishButtonState(t)).toBe('never')
    expect(publishHover(t)).toBe('Publish this template so people can create documents from it')
    expect(box('msa-short')).toMatchObject({ case: 'first', title: 'Publish v4', lines: ['Once v4 is published, everyone can use it in Intake and Use Template.'] })
  })
})

describe('publish (LB-1454, LB-1455)', () => {
  it('proof.publish-puts-clavias-v3-in-use-with-no-new-number: Clavia’s v5 goes in use as it stands', async () => {
    const v = await publish('mutual-nda')
    expect(v).toMatchObject({ number: 5, madeBy: 'clavia', publishedBy: 'u-roger' })
    expect(tpl('mutual-nda').versions).toHaveLength(5)
    expect(publishedVersion(tpl('mutual-nda'))?.number).toBe(5)
    expect(lines('mutual-nda')[0]).toMatchObject({ kind: 'published', version: 5 })
    expect(publishButtonState(tpl('mutual-nda'))).toBe('published')
    expect(versionNumber(tpl('mutual-nda'))).toBe(5)
  })

  it('proof.publish-typing-after-a-clavia-version-makes-the-next-number', async () => {
    typeInto('mutual-nda', ' One more sentence.')
    expect(numberToPublish(tpl('mutual-nda'))).toBe(6)
    const v = await publish('mutual-nda')
    expect(v).toMatchObject({ number: 6, madeBy: 'publish' })
    expect(tpl('mutual-nda').versions[4]).toMatchObject({ number: 5, madeBy: 'clavia' })
    expect(tpl('mutual-nda').versions[4]!.publishedOn).toBeUndefined()
  })

  it('proof.publish-v2-takes-accepted-wording-and-leaves-three-suggestions-waiting: waiting suggestions stay out and waiting', async () => {
    typeInto('mutual-nda', ' Liability is capped at fees paid.')
    const v = await publish('mutual-nda')
    expect(JSON.stringify(v.blocks)).toContain('Liability is capped')
    expect(JSON.stringify(v.blocks)).not.toContain('non-exclusive')
    expect(s().suggestions.find((x) => x.id === 's-nda-1')?.state).toBe('waiting')
  })

  it('a first publish sets the template Published and writes one line; the status and version land together', async () => {
    const v = await publish('reseller')
    expect(v.number).toBe(1)
    expect(tpl('reseller')).toMatchObject({ status: 'published' })
    expect(tpl('reseller').lastUpdated).toBe(v.publishedOn)
    expect(lines('reseller').filter((a) => a.kind === 'published')).toHaveLength(1)
  })

  it('proof.publish-a-taken-name-is-refused-and-an-archived-name-does-not-count', async () => {
    s().update('reseller', { name: ' mutual nda ' })
    await expect(publish('reseller')).rejects.toMatchObject({ code: 'name-taken', message: 'Another published template is called Mutual NDA. Rename this one before publishing.' })
    expect(tpl('reseller')).toMatchObject({ status: 'draft', versions: [] })
    expect(lines('reseller').some((a) => a.kind === 'published')).toBe(false)
    // the archived template's name does not count
    s().update('reseller', { name: 'Supplier NDA (2024)' })
    await expect(publish('reseller')).resolves.toMatchObject({ number: 1 })
  })

  it('proof.publish-two-same-name-publishes-at-once-only-the-first-lands', async () => {
    const a = await cloneTemplate('dpa', 'Same name')
    const b = await cloneTemplate('dpa', 'Same name')
    const [ra, rb] = await Promise.allSettled([publish(a.id), publish(b.id)])
    expect(ra.status).toBe('fulfilled')
    expect(rb).toMatchObject({ status: 'rejected', reason: { code: 'name-taken' } })
    expect(tpl(b.id)).toMatchObject({ status: 'draft', versions: [] })
  })

  it('proof.publish-two-presses-at-once-make-one-version', async () => {
    typeInto('msa-short', ' A change.')
    const [x, y] = await Promise.all([publish('msa-short'), publish('msa-short')])
    expect(x.number).toBe(4)
    expect(y.number).toBe(4)
    expect(tpl('msa-short').versions).toHaveLength(4)
    expect(lines('msa-short').filter((a) => a.kind === 'published' && a.version === 4)).toHaveLength(1)
  })

  it('proof.publish-takes-the-draft-as-it-stands-at-the-press', async () => {
    const opened = box('msa-short')
    expect(opened.case).toBe('already-published')
    typeInto('msa-short', ' Typed while the box was open.')
    const v = await publish('msa-short')
    expect(JSON.stringify(v.blocks)).toContain('Typed while the box was open.')
  })

  it('proof.publish-an-archived-template-has-no-publish-then-restored-publishes-as-v4', async () => {
    await archiveTemplate('msa-short')
    expect(can('publish', tpl('msa-short'), viewerNow())).toBe(false)
    await expect(publish('msa-short')).rejects.toMatchObject({ code: 'read-only' })
    expect(tpl('msa-short').versions).toHaveLength(3)
    await restoreTemplate('msa-short')
    const v = await publish('msa-short')
    expect(v.number).toBe(4)
    expect(tpl('msa-short')).toMatchObject({ status: 'published' })
    expect(tpl('msa-short').versions.map((x) => x.number)).toEqual([1, 2, 3, 4])
  })

  it('proof.publish-is-stopped-while-someone-is-in-word', async () => {
    typeInto('msa-short', ' by courier')
    s().update('msa-short', { editorFile: { provider: 'sharepoint', fileId: 'f', openedBy: ['u-matt'], live: true } })
    await expect(publish('msa-short')).rejects.toMatchObject({ code: 'busy', message: expect.stringContaining('Word editing is still going on') })
    expect(tpl('msa-short').versions).toHaveLength(3)
    s().update('msa-short', { editorFile: { provider: 'sharepoint', fileId: 'f', openedBy: [], live: true } })
    await expect(publish('msa-short')).resolves.toMatchObject({ number: 4 })
  })

  it('proof.publish-the-owner-and-a-legal-admin-only-an-editor-sees-no-publish', async () => {
    as('u-grace') // Editor of Mutual NDA, owned by Roger
    expect(can('publish', tpl('mutual-nda'), viewerNow())).toBe(false)
    await expect(publish('mutual-nda')).rejects.toMatchObject({ code: 'not-allowed' })
    expect(publishedVersion(tpl('mutual-nda'))?.number).toBe(4)
  })

  it('publish.r.the-version-and-the-status-land-together: a failed write leaves no version and the old status', async () => {
    const st = s()
    const spy = vi.spyOn(st, 'log').mockImplementation(() => {
      throw new Error('store down')
    })
    await expect(publish('reseller')).rejects.toMatchObject({ code: 'busy', message: 'The publish did not go through. Try again.' })
    spy.mockRestore()
    expect(tpl('reseller')).toMatchObject({ status: 'draft', versions: [] })
  })
})

describe('restore this version (LB-1472, LB-1473)', () => {
  const withV3Different = () => {
    // make v4 and the draft hold a clause v3 lacks
    s().edit('mutual-nda', (x) => {
      x.blocks.push({ id: 'b99', p: 'Non-solicitation: neither party hires the other’s staff.' })
      x.fields.push({ key: 'notice_address', name: 'Notice address', example: '' })
      x.versions[3]!.blocks = structuredClone(x.blocks)
      x.versions[3]!.fields = structuredClone(x.fields)
    })
  }

  it('proof.tp-restore-this-version-writes-it-into-the-draft-and-publishes-nothing', async () => {
    withV3Different()
    const before = tpl('mutual-nda')
    await restoreAVersion('mutual-nda', 3)
    const t = tpl('mutual-nda')
    expect(JSON.stringify(t.blocks)).not.toContain('Non-solicitation')
    expect(t.fields.some((f) => f.key === 'notice_address')).toBe(false)
    expect(t.versions).toEqual(before.versions)
    expect(publishedVersion(t)?.number).toBe(4)
    expect(t).toMatchObject({ status: 'published', owner: before.owner, sharedWith: before.sharedWith, chatId: before.chatId, name: before.name })
    expect(lines('mutual-nda')[0]).toMatchObject({ kind: 'version-restored', version: 3, who: 'u-roger' })
    expect(t.lastUpdated > before.lastUpdated).toBe(true)
    // the next Publish makes the next number after the newest, Clavia's v5 counting
    expect(numberToPublish(t)).toBe(6)
  })

  it('restore-a-version.r.writes-the-version-into-the-draft: the details are not written back', async () => {
    s().update('mutual-nda', { jurisdiction: 'Germany' })
    await restoreAVersion('mutual-nda', 3)
    expect(tpl('mutual-nda').jurisdiction).toBe('Germany')
  })

  it('a waiting suggestion whose paragraph the restore changes is marked as changed since', async () => {
    s().edit('mutual-nda', (x) => {
      const b = x.blocks.find((b) => b.id === 'b14') as { p: string }
      b.p += ' Changed.'
    })
    await restoreAVersion('mutual-nda', 3)
    expect(s().suggestions.find((x) => x.id === 's-nda-1')?.textChangedSince).toBe(true)
  })

  it('proof.tp-an-editor-sees-no-restore-this-version-and-the-server-refuses', async () => {
    as('u-grace')
    expect(can('restore-a-version', tpl('mutual-nda'), viewerNow(), true)).toBe(false)
    await expect(restoreAVersion('mutual-nda', 3)).rejects.toMatchObject({ code: 'not-allowed' })
  })

  it('restore-a-version.r.not-on-an-archived-template', async () => {
    await expect(restoreAVersion('supplier-nda-2024', 1)).rejects.toMatchObject({ code: 'read-only' })
  })

  it('proof.tp-a-restore-while-someone-is-in-word-syncs-into-the-open-file: a restore is not stopped', async () => {
    s().update('mutual-nda', { editorFile: { provider: 'sharepoint', fileId: 'f', openedBy: ['u-grace'], live: true } })
    await restoreAVersion('mutual-nda', 3)
    expect(tpl('mutual-nda').blocks).toEqual(tpl('mutual-nda').versions[2]!.blocks)
    expect(tpl('mutual-nda').editorFile?.lastSynced).toBe(tpl('mutual-nda').lastUpdated)
  })

  it('proof.tp-a-restore-that-fails-leaves-everything-as-it-was', async () => {
    withV3Different()
    const before = structuredClone({ t: tpl('mutual-nda'), g: s().suggestions, a: s().activity })
    const spy = vi.spyOn(s(), 'log').mockImplementation(() => {
      throw new Error('activity write failed')
    })
    await expect(restoreAVersion('mutual-nda', 3)).rejects.toMatchObject({ message: 'v3 was not restored. Try again.' })
    spy.mockRestore()
    expect(tpl('mutual-nda')).toEqual(before.t)
    expect(s().suggestions).toEqual(before.g)
    expect(s().activity).toEqual(before.a)
  })
})

describe('set a detail (LB-1460, LB-1461)', () => {
  it('proof.tp-jurisdiction-is-picked-from-a-searchable-list-with-flags-and-saves-at-once', async () => {
    const before = tpl('msa-short')
    await setDetail('msa-short', 'jurisdiction', 'Germany')
    const t = tpl('msa-short')
    expect(t.jurisdiction).toBe('Germany')
    expect(t).toMatchObject({ owner: before.owner, status: before.status })
    expect(lines('msa-short')[0]).toMatchObject({ kind: 'detail-changed', detail: 'Jurisdiction', value: 'Germany' })
    // a detail on a Published template waits in the draft for the next Publish
    expect(draftIsAhead(t)).toBe(true)
  })

  it('proof.tp-type-offers-the-contract-types-and-language-the-languages-searchable', async () => {
    await setDetail('reseller', 'type', 'dpa')
    expect(tpl('reseller').type).toBe('dpa')
    expect(lines('reseller')[0]).toMatchObject({ detail: 'Type', value: 'DPA' })
    await setDetail('reseller', 'language', 'German')
    expect(tpl('reseller').language).toBe('German')
    await expect(setDetail('reseller', 'language', 'Klingon')).rejects.toMatchObject({ code: 'not-found' })
  })

  it('proof.tp-two-detail-changes-at-once-keep-the-later-a-cleared-jurisdiction-is-blank-and-type-cannot-be-cleared', async () => {
    await Promise.all([setDetail('dpa', 'jurisdiction', 'United States — California'), setDetail('dpa', 'jurisdiction', 'United States — Delaware')])
    expect(tpl('dpa').jurisdiction).toBe('United States — Delaware')
    expect(lines('dpa').filter((a) => a.kind === 'detail-changed')).toHaveLength(2)
    await setDetail('dpa', 'jurisdiction', '')
    expect(tpl('dpa').jurisdiction).toBe('')
    expect(lines('dpa')[0]).toMatchObject({ detail: 'Jurisdiction', value: '' })
    await expect(setDetail('dpa', 'type', '')).rejects.toMatchObject({ code: 'empty' })
  })

  it('proof.tp-an-editor-changes-the-draft-directly-everywhere-with-no-suggestion', async () => {
    as('u-priya') // Editor of Reseller
    const n = s().suggestions.length
    await setDetail('reseller', 'language', 'French')
    expect(tpl('reseller').language).toBe('French')
    expect(s().suggestions).toHaveLength(n)
  })

  it('proof.tp-a-commenter-and-someone-with-no-share-change-nothing-and-the-server-refuses', async () => {
    as('u-sana') // Commenter on Mutual NDA
    await expect(setDetail('mutual-nda', 'language', 'French')).rejects.toMatchObject({ code: 'not-allowed' })
    expect(tpl('mutual-nda').language).toBe('English')
  })

  it('proof.tp-in-word-mode-the-content-is-read-only-in-clavia-but-details-and-rename-work', async () => {
    useTemplateStore.setState((x) => ({ settings: { ...x.settings, templateEditMode: 'word' } }))
    await setDetail('reseller', 'jurisdiction', 'Ireland')
    expect(tpl('reseller').jurisdiction).toBe('Ireland')
  })

  it('set-detail.r.read-only-details-take-no-change: archived, and an older version on show', async () => {
    await expect(setDetail('supplier-nda-2024', 'type', 'msa')).rejects.toMatchObject({ code: 'read-only' })
    expect(can('set-detail', tpl('dpa'), viewerNow(), true)).toBe(false)
  })
})

describe('Settings › Templates edit mode (LB-1450, LB-1451)', () => {
  it('proof.settings-a-legal-admin-picks-word-and-every-template-follows', async () => {
    await setTemplateEditMode('word')
    expect(s().settings.templateEditMode).toBe('word')
    expect(isWordMode(s().settings)).toBe(true)
    expect(can('update', tpl('reseller'), viewerNow())).toBe(false)
  })

  it('proof.settings-only-a-legal-admin-sets-the-mode', async () => {
    as('u-grace')
    await expect(setTemplateEditMode('word')).rejects.toMatchObject({ code: 'not-allowed' })
    expect(s().settings.templateEditMode).toBe('clavia')
  })

  it('proof.settings-with-no-mode-set-templates-are-edited-in-clavia', () => {
    useTemplateStore.setState((x) => ({ settings: { ...x.settings, templateEditMode: '' } }))
    expect(isWordMode(s().settings)).toBe(false)
    expect(can('update', tpl('reseller'), viewerNow())).toBe(true)
  })

  it('proof.settings-word-mode-needs-sharepoint: refused while not connected; a drop counts as Clavia', async () => {
    useTemplateStore.setState((x) => ({ settings: { ...x.settings, sharePointConnected: false } }))
    await expect(setTemplateEditMode('word')).rejects.toMatchObject({ code: 'not-connected', message: 'Connect SharePoint first' })
    expect(s().settings.templateEditMode).toBe('clavia')
    useTemplateStore.setState((x) => ({ settings: { ...x.settings, templateEditMode: 'word' } }))
    expect(isWordMode(s().settings)).toBe(false)
    useTemplateStore.setState((x) => ({ settings: { ...x.settings, sharePointConnected: true } }))
    expect(isWordMode(s().settings)).toBe(true)
  })

  it('proof.settings-switching-while-someone-is-in-word-or-typing-in-clavia: what was saved stays; the Word session goes on', async () => {
    useTemplateStore.setState((x) => ({ settings: { ...x.settings, templateEditMode: 'word' } }))
    s().update('mutual-nda', { editorFile: { provider: 'sharepoint', fileId: 'f', openedBy: ['u-roger'], live: true } })
    const blocks = tpl('mutual-nda').blocks
    await setTemplateEditMode('clavia')
    expect(tpl('mutual-nda').editorFile?.openedBy).toEqual(['u-roger'])
    expect(tpl('mutual-nda').blocks).toEqual(blocks)
  })

  it('picking the mode already set saves nothing', async () => {
    const before = s().settings
    await setTemplateEditMode('clavia')
    expect(s().settings).toBe(before)
  })
})
