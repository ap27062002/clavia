// Area E — Open in Word, a Word session coming back into the draft, and Download, against the in-memory store.
// Each test is named after the proof row it stands for (prd/proofs.md, feat.template-word-and-download).
import JSZip from 'jszip'
import { beforeEach, describe, expect, it } from 'vitest'
import { useTemplateStore } from '@/clavia/data/templateStore'
import { placesOf, publishedVersion, textOf, type Template } from '@/clavia/data/templates'
import { TemplateError, setLatency } from '@/clavia/templates/api/_shared'
import { shareTemplate } from '@/clavia/templates/api/review'
import {
  NO_LONGER_MAY_CHANGE,
  SIGN_IN_TO_SHAREPOINT,
  downloadTemplate,
  fileNameFor,
  openInWord,
  reclaimIntoTheDraft,
  refusalWords,
  sharePointDown,
  wordModeLive,
  wordParasOf,
} from '@/clavia/templates/api/word'
import { readDocxText } from '@/clavia/templates/page/word/docxFile'
import type { WordSettings } from '@/clavia/templates/page/word/types-word'
import { headerWordKind, openInWordLine, parasToText, textToParas, wordButtonKind } from '@/clavia/templates/page/word/wordLines'
import { can, isReadOnly, mayChangeRole, viewerNow } from '@/clavia/templates/who'

const s = () => useTemplateStore.getState()
const tpl = (id: string) => s().templates.find((t) => t.id === id)!
const as = (id: string) => s().signInAs(id)
const setMode = (templateEditMode: 'word' | 'clavia', sharePointConnected = true) => useTemplateStore.setState((x) => ({ settings: { ...x.settings, templateEditMode, sharePointConnected } }))
const folder = () => (s().settings as WordSettings).templateLibraryFolder
const activityOf = (id: string) => s().activity.filter((a) => a.templateId === id)
const textOfFile = async (blob: Blob) => (await readDocxText(blob)).join('\n')
const refusal = async (p: Promise<unknown>) => {
  try {
    await p
  } catch (e) {
    return e as TemplateError
  }
  throw new Error('expected a refusal')
}
/** the index of the draft paragraph that starts with `start` */
const paraAt = (t: Template, start: string) => t.blocks.findIndex((b) => textOf(b).startsWith(start))

beforeEach(() => {
  setLatency(0)
  s().reset()
})

describe('Download (legal-template.download)', () => {
  it('proof.template-download-gives-priya-the-published-version-in-its-style', async () => {
    // the published version uses Curly braces; the draft has a change v4 does not
    s().edit('mutual-nda', (t) => {
      publishedVersion(t)!.details.placeholderStyle = 'curly'
    })
    as('u-priya')
    const before = structuredClone(s().templates)
    const acts = activityOf('mutual-nda').length
    const { fileName, blob } = await downloadTemplate('mutual-nda')
    expect(fileName).toBe('Mutual NDA.docx')
    const text = await textOfFile(blob)
    expect(text).toContain('twelve months')
    expect(text).not.toContain('eighteen months')
    expect(text).toContain('{Counterparty}')
    expect(text).not.toContain('[Counterparty]')
    expect(text).not.toContain('{{')
    // nothing stored, no Activity line
    expect(s().templates).toEqual(before)
    expect(activityOf('mutual-nda')).toHaveLength(acts)
  })

  it('proof.template-download-gives-the-draft-to-the-owner-admin-and-editor-and-v1-to-a-commenter', async () => {
    for (const who of ['u-roger', 'u-lena', 'u-grace']) {
      as(who)
      expect(await textOfFile((await downloadTemplate('mutual-nda')).blob)).toContain('eighteen months')
    }
    as('u-sana') // the Commenter
    const text = await textOfFile((await downloadTemplate('mutual-nda')).blob)
    expect(text).toContain('twelve months')
    expect(text).not.toContain('eighteen months')
  })

  it('a download holds accepted text only: no waiting suggestion, no comment (legal-template.download.r.what-a-download-holds)', async () => {
    const waiting = s().suggestions.filter((x) => x.templateId === 'mutual-nda' && x.state === 'waiting')
    const threads = s().comments.filter((c) => c.templateId === 'mutual-nda')
    const { blob } = await downloadTemplate('mutual-nda')
    const zip = await JSZip.loadAsync(await new Response(blob).arrayBuffer())
    const xml = await zip.file('word/document.xml')!.async('string')
    expect(xml).not.toMatch(/<w:ins|<w:del|commentReference/)
    expect(zip.file('word/comments.xml')).toBeNull()
    const text = await textOfFile(blob)
    for (const w of waiting) if (w.change.insert?.trim()) expect(text).not.toContain(w.change.insert)
    for (const c of threads) expect(text).not.toContain(c.text)
  })

  it('proof.template-download-of-a-draft-nora-may-not-see-is-refused', async () => {
    as('u-sana') // not on the share list of the Draft "Reseller Agreement"
    const e = await refusal(downloadTemplate('reseller'))
    expect(e.code).toBe('not-found')
  })

  it('proof.template-download-of-a-never-published-draft-gives-lena-its-accepted-wording', async () => {
    s().edit('reseller', (t) => t.sharedWith.push({ userId: 'u-sana', role: 'commenter' }))
    as('u-sana')
    const { fileName, blob } = await downloadTemplate('reseller')
    expect(fileName).toBe('Reseller Agreement.docx')
    expect(await textOfFile(blob)).toContain(textOf(tpl('reseller').blocks.at(-1)!))
  })

  it('proof.template-header-download-in-clavia-mode-gives-each-their-version', async () => {
    setMode('clavia')
    for (const who of ['u-priya', 'u-sana', 'u-grace']) {
      as(who)
      expect(wordButtonKind(wordModeLive(), (a) => can(a, tpl('mutual-nda'), viewerNow()))).toBe('download')
    }
    as('u-roger')
    const e = await refusal(openInWord('mutual-nda'))
    expect(e.code).toBe('not-allowed')
    expect(activityOf('mutual-nda').some((a) => a.kind === 'opened-in-word')).toBe(false)
  })

  it('proof.template-download-a-long-name-in-the-list-fits-at-two-widths: the file name keeps all 150 characters', () => {
    const long = 'N'.repeat(150)
    expect(fileNameFor(long)).toBe(`${long}.docx`)
  })

  it('proof.template-download-and-open-in-word-on-a-deleted-template-say-so', async () => {
    setMode('word')
    s().update('mutual-nda', { deleted: { at: new Date().toISOString(), by: 'u-roger', statusBefore: 'published' } })
    as('u-priya')
    expect(refusalWords(await refusal(downloadTemplate('mutual-nda')))).toBe('This template has been deleted.')
    as('u-roger')
    expect(refusalWords(await refusal(openInWord('mutual-nda')))).toBe('This template has been deleted.')
    expect(folder()).toBeUndefined()
  })
})

describe('Open in Word (legal-template.open-in-editor)', () => {
  beforeEach(() => setMode('word'))

  it('proof.template-first-open-in-word-makes-the-one-folder-and-the-file', async () => {
    as('u-roger')
    expect(folder()).toBeUndefined()
    expect(tpl('one-way-nda').editorFile).toBeUndefined()
    const r = await openInWord('one-way-nda')
    expect(r.kind).toBe('word')
    expect(folder()?.provider).toBe('sharepoint')
    expect(tpl('one-way-nda').editorFile).toMatchObject({ provider: 'sharepoint', fileId: 'sp-file-one-way-nda', openedBy: ['u-roger'] })
    const top = activityOf('one-way-nda')[0]!
    expect(top).toMatchObject({ kind: 'opened-in-word', who: 'u-roger' })
    // the file is made from the draft, placeholders in the template's style
    expect(wordParasOf(tpl('one-way-nda')).some((p) => p.text.includes('[Recipient]'))).toBe(true)
  })

  it('proof.template-a-second-template-reuses-the-library-folder', async () => {
    await openInWord('one-way-nda')
    const first = folder()
    await openInWord('msa-short')
    expect(folder()).toEqual(first)
  })

  it('proof.template-two-quick-opens-in-word-join-the-one-file', async () => {
    as('u-grace')
    await openInWord('mutual-nda')
    as('u-roger')
    await Promise.all([openInWord('mutual-nda'), openInWord('mutual-nda')])
    const f = tpl('mutual-nda').editorFile!
    expect(f.fileId).toBe('sp-file-mutual-nda')
    expect(f.openedBy).toEqual(['u-grace', 'u-roger'])
    expect(activityOf('mutual-nda').filter((a) => a.kind === 'opened-in-word' && a.who === 'u-roger')).toHaveLength(1)
  })

  it('proof.template-open-in-word-for-owner-admin-and-editor-and-never-for-a-commenter', async () => {
    const kindFor = (who: string, id = 'mutual-nda') => {
      as(who)
      return wordButtonKind(wordModeLive(), (a) => can(a, tpl(id), viewerNow()))
    }
    expect(kindFor('u-roger')).toBe('open') // owner
    expect(kindFor('u-lena')).toBe('open') // Legal Admin
    expect(kindFor('u-grace')).toBe('open') // Editor
    expect(kindFor('u-sana')).toBeNull() // Commenter: hidden, not greyed
    expect(kindFor('u-priya')).toBeNull() // sees the published template only
    as('u-sana')
    expect((await refusal(openInWord('mutual-nda'))).code).toBe('not-allowed')
    as('u-priya')
    expect((await refusal(openInWord('mutual-nda'))).code).toBe('not-allowed')
    expect(tpl('mutual-nda').editorFile!.openedBy).not.toContain('u-sana')
    // Matt's untracked change, as an Editor would make it, lands in the draft with no suggestion
    as('u-grace')
    await openInWord('mutual-nda')
    const t = tpl('mutual-nda')
    const paras = wordParasOf(t)
    const i = paraAt(t, 'This Agreement applies')
    paras[i] = { ...paras[i]!, text: 'Each party keeps the other party’s information secret for five years.' }
    const waiting = s().suggestions.filter((x) => x.templateId === 'mutual-nda' && x.state === 'waiting').length
    await reclaimIntoTheDraft('mutual-nda', { paras })
    expect(textOf(tpl('mutual-nda').blocks[i]!)).toBe('Each party keeps the other party’s information secret for five years.')
    expect(s().suggestions.filter((x) => x.templateId === 'mutual-nda' && x.state === 'waiting')).toHaveLength(waiting)
  })

  // legal-template.open-in-editor.r.with-no-sharepoint-open-in-word-asks-to-sign-in (replaces the removed fallback rule
  // that proof.template-open-in-word-with-no-sharepoint-downloads-and-writes-nothing stood for; that proof row is stale)
  it('legal-template.open-in-editor.x.no-sharepoint-asks-to-sign-in: Word mode stays, Open in Word asks to sign in, nothing downloads', async () => {
    setMode('word', false)
    as('u-grace') // owner of "Mutual NDA" in the example; here an Editor of it
    // the mode follows the setting: still Word mode, so no Download in the header
    expect(wordModeLive()).toBe(true)
    expect(sharePointDown()).toBe(true)
    const acts = activityOf('mutual-nda').length
    const fileBefore = structuredClone(tpl('mutual-nda').editorFile)
    const e = await refusal(openInWord('mutual-nda'))
    expect(e.code).toBe('not-connected')
    expect(e.message).toBe(SIGN_IN_TO_SHAREPOINT)
    expect(folder()).toBeUndefined()
    expect(tpl('mutual-nda').editorFile).toEqual(fileBefore) // nobody joins a Word session
    expect(activityOf('mutual-nda')).toHaveLength(acts)
    // a Commenter, or someone who sees the published version only, is refused as before, never nudged
    as('u-sana')
    expect((await refusal(openInWord('mutual-nda'))).code).toBe('not-allowed')
    as('u-priya')
    expect((await refusal(openInWord('mutual-nda'))).code).toBe('not-allowed')
    // an Archived template is read only, SharePoint or not
    as('u-roger')
    expect((await refusal(openInWord('supplier-nda-2024'))).code).toBe('read-only')
  })

  it('legal-template.open-in-editor.r.with-no-sharepoint-open-in-word-asks-to-sign-in: the header keeps Open in Word for who may, and no Download', () => {
    setMode('word', false)
    const kindFor = (who: string, id = 'mutual-nda', older = false) => {
      as(who)
      const t = tpl(id)
      const readOnlyForMe = !mayChangeRole(t, viewerNow().person) || isReadOnly(t, older)
      return headerWordKind(wordModeLive(), sharePointDown(), readOnlyForMe, (a) => can(a, t, viewerNow(), older))
    }
    expect(kindFor('u-roger')).toBe('open')
    expect(kindFor('u-grace')).toBe('open') // Editor
    expect(kindFor('u-sana')).toBeNull() // Commenter: hidden, not greyed, and no Download in its place
    expect(kindFor('u-priya')).toBeNull()
    expect(kindFor('u-roger', 'supplier-nda-2024')).toBeNull() // Archived
    expect(kindFor('u-roger', 'mutual-nda', true)).toBeNull() // an older version on show
    // back up: the same people, the same button
    setMode('word', true)
    expect(kindFor('u-roger')).toBe('open')
    expect(kindFor('u-sana')).toBeNull()
  })

  it('an empty setting is Clavia mode: Download in the header, and Open in Word refused', async () => {
    useTemplateStore.setState((x) => ({ settings: { ...x.settings, templateEditMode: '' } }))
    as('u-roger')
    expect(wordModeLive()).toBe(false)
    expect(wordButtonKind(wordModeLive(), (a) => can(a, tpl('mutual-nda'), viewerNow()))).toBe('download')
    expect((await refusal(openInWord('mutual-nda'))).code).toBe('not-allowed')
  })

  it('proof.template-no-open-in-word-on-an-archived-template-or-an-older-version', async () => {
    as('u-roger')
    const old = tpl('supplier-nda-2024')
    expect(can('open-in-editor', old, viewerNow())).toBe(false)
    expect(can('download', old, viewerNow())).toBe(true)
    expect((await refusal(openInWord('supplier-nda-2024'))).code).toBe('read-only')
    expect(tpl('supplier-nda-2024').editorFile).toBeUndefined()
    // an older version on show: no Open in Word; back to latest: Open in Word again
    expect(can('open-in-editor', tpl('mutual-nda'), viewerNow(), true)).toBe(false)
    expect(can('open-in-editor', tpl('mutual-nda'), viewerNow(), false)).toBe(true)
  })

  it('names who has it open in Word on the band', () => {
    const nameOf = (id: string) => s().people.find((p) => p.id === id)!.name
    expect(openInWordLine([], 'u-roger', nameOf)).toBe('')
    expect(openInWordLine(['u-roger'], 'u-roger', nameOf)).toBe('You have it open in Word')
    expect(openInWordLine(['u-grace'], 'u-roger', nameOf)).toBe('Grace Coleman has it open in Word')
    expect(openInWordLine(['u-grace', 'u-roger'], 'u-roger', nameOf)).toBe('You and Grace Coleman have it open in Word')
  })
})

describe('Back into the draft (legal-template.reclaim-into-the-draft)', () => {
  beforeEach(() => {
    setMode('word')
    as('u-grace')
  })

  it('proof.template-a-closed-word-session-goes-into-the-draft-and-makes-no-version', async () => {
    await openInWord('mutual-nda')
    const t = tpl('mutual-nda')
    const versions = t.versions.length
    const acts = activityOf('mutual-nda').length
    const paras = wordParasOf(t)
    const i = paraAt(t, 'This Agreement applies')
    paras[i] = { kind: 'body', text: 'This agreement lasts three years.' }
    const T = '2026-11-03T10:00:00.000Z'
    const r = await reclaimIntoTheDraft('mutual-nda', { paras, lastChangeAt: T })
    expect(r).toMatchObject({ closed: true, changed: true })
    const after = tpl('mutual-nda')
    expect(textOf(after.blocks[i]!)).toBe('This agreement lasts three years.')
    expect(after.blocks[i]!.id).toBe(t.blocks[i]!.id)
    expect(after.versions).toHaveLength(versions)
    expect(activityOf('mutual-nda')).toHaveLength(acts)
    expect(after.lastUpdated).toBe(T)
    expect(after.editorFile!.openedBy).toEqual([])
    expect([after.owner, after.status, after.sharedWith, after.chatId]).toEqual([t.owner, t.status, t.sharedWith, t.chatId])
  })

  it('proof.template-two-word-sessions-on-one-file-come-back-once-each', async () => {
    await openInWord('mutual-nda')
    as('u-roger')
    await openInWord('mutual-nda')
    const t = tpl('mutual-nda')
    const paras = wordParasOf(t)
    paras[0] = { ...paras[0]!, text: `${paras[0]!.text} Grace's definition.` }
    paras[paras.length - 1] = { ...paras.at(-1)!, text: `${paras.at(-1)!.text} Notices go by email.` }
    await reclaimIntoTheDraft('mutual-nda', { paras })
    const all = tpl('mutual-nda').blocks.map(textOf).join('\n')
    expect(all.split("Grace's definition.").length - 1).toBe(1)
    expect(all.split('Notices go by email.').length - 1).toBe(1)
    expect(tpl('mutual-nda').editorFile!.openedBy).toEqual([])
  })

  it('proof.template-tracked-changes-come-back-as-their-authors-suggestions', async () => {
    await openInWord('mutual-nda')
    const t = tpl('mutual-nda')
    const i = paraAt(t, 'This Agreement applies')
    const before = textOf(t.blocks[i]!)
    const r = await reclaimIntoTheDraft('mutual-nda', { tracked: [{ para: i, delete: 'eighteen', insert: 'twenty-four', authorId: 'u-grace' }] }) // an Editor of Mutual NDA
    expect(r.suggestions).toBe(1)
    expect(textOf(tpl('mutual-nda').blocks[i]!)).toBe(before)
    const sug = s().suggestions.find((x) => x.templateId === 'mutual-nda' && x.change.insert === 'twenty-four')!
    expect(sug).toMatchObject({ authorId: 'u-grace', state: 'waiting', change: { blockId: t.blocks[i]!.id, delete: 'eighteen' } })
    expect(activityOf('mutual-nda')[0]).toMatchObject({ kind: 'change-suggested', who: 'u-grace' })
  })

  it('proof.template-names-in-brackets-and-word-comments-come-back-from-word', async () => {
    await openInWord('mutual-nda')
    const t = tpl('mutual-nda')
    const counterpartyPlaces = placesOf(t, 'counterparty')
    expect(counterpartyPlaces).toBeGreaterThan(0)
    const last = t.blocks.length - 1
    const paras = wordParasOf(t).map((p) => ({ ...p, text: p.text.replaceAll('[Counterparty]', '[Other party]') }))
    paras[last] = { ...paras[last]!, text: `${paras[last]!.text} Notices go to [Notice address] on notice of (thirty days).` }
    const r = await reclaimIntoTheDraft('mutual-nda', { paras, comments: [{ para: last, quote: 'Notice address', text: 'Who signs notices?', authorId: 'u-grace' }] })
    expect(r.newFields.sort()).toEqual(['Notice address', 'Other party', 'thirty days'])
    const after = tpl('mutual-nda')
    const byName = (n: string) => after.fields.find((f) => f.name === n)!
    // Counterparty stays, not in the document yet; Other party is a new field, not a rename
    expect(placesOf(after, 'counterparty')).toBe(0)
    expect(placesOf(after, byName('Other party').key)).toBe(counterpartyPlaces)
    expect(byName('Other party').key).not.toBe('counterparty')
    expect(placesOf(after, byName('Notice address').key)).toBe(1)
    expect(placesOf(after, byName('thirty days').key)).toBe(1)
    // brackets the paragraph already had as plain text are not read as typed names
    expect(after.fields.some((f) => f.name.includes('party”'))).toBe(false)
    const thread = s().comments.find((c) => c.templateId === 'mutual-nda' && c.text === 'Who signs notices?')!
    expect(thread).toMatchObject({ authorId: 'u-grace', status: 'open', quote: { blockId: after.blocks[last]!.id } })
  })

  it('proof.template-an-unreadable-word-file-keeps-the-session-open-for-the-next-try', async () => {
    await openInWord('mutual-nda')
    const t = tpl('mutual-nda')
    const paras = wordParasOf(t)
    const i = paraAt(t, 'This Agreement applies')
    paras[i] = { kind: 'body', text: 'Term ends on notice.' }
    const run1 = await reclaimIntoTheDraft('mutual-nda', { paras, unreadable: true })
    expect(run1.closed).toBe(false)
    expect(tpl('mutual-nda').blocks).toEqual(t.blocks)
    expect(tpl('mutual-nda').editorFile!.openedBy).toEqual(['u-grace'])
    const run2 = await reclaimIntoTheDraft('mutual-nda', { paras })
    expect(run2.closed).toBe(true)
    expect(tpl('mutual-nda').blocks.map(textOf).filter((x) => x === 'Term ends on notice.')).toHaveLength(1)
  })

  it('proof.template-page-follows-a-change-made-in-word-without-a-reload: a change while the session is open lands, the session stays', async () => {
    await openInWord('mutual-nda')
    const t = tpl('mutual-nda')
    const paras = wordParasOf(t)
    const i = paraAt(t, 'This Agreement applies')
    paras[i] = { kind: 'body', text: 'This agreement lasts three years.' }
    const r = await reclaimIntoTheDraft('mutual-nda', { paras }, { keepOpen: true })
    expect(r.closed).toBe(false)
    expect(textOf(tpl('mutual-nda').blocks[i]!)).toBe('This agreement lasts three years.')
    expect(tpl('mutual-nda').editorFile!.openedBy).toEqual(['u-grace'])
    expect(tpl('mutual-nda').versions).toHaveLength(t.versions.length)
  })

  it('a waiting suggestion on words changed in Word stays, marked (ripple ~legal-template-suggestion.l.template)', async () => {
    await openInWord('mutual-nda')
    const w = s().suggestions.find((x) => x.templateId === 'mutual-nda' && x.state === 'waiting')!
    const t = tpl('mutual-nda')
    const i = t.blocks.findIndex((b) => b.id === w.change.blockId)
    const paras = wordParasOf(t)
    paras[i] = { ...paras[i]!, text: `${paras[i]!.text} Changed in Word.` }
    await reclaimIntoTheDraft('mutual-nda', { paras })
    expect(s().suggestions.find((x) => x.id === w.id)).toMatchObject({ state: 'waiting', textChangedSince: true })
  })

  it('a session whose file did not change is only stamped closed; a gone template brings nothing back', async () => {
    await openInWord('mutual-nda')
    const t = tpl('mutual-nda')
    const r = await reclaimIntoTheDraft('mutual-nda', { paras: wordParasOf(t) })
    expect(r).toMatchObject({ closed: true, changed: false })
    expect(tpl('mutual-nda').blocks).toEqual(t.blocks)
    expect(tpl('mutual-nda').lastUpdated).toBe(t.lastUpdated)
    s().update('mutual-nda', { deleted: { at: new Date().toISOString(), by: 'u-roger', statusBefore: 'published' } })
    expect((await reclaimIntoTheDraft('mutual-nda', { paras: [] })).closed).toBe(false)
  })

  for (const how of ['removed', 'moved to Commenter'] as const)
    it(`proof.template-review-an-editor-removed-while-in-word: an Editor ${how} while in Word gets nothing back from Word; what came back before stays`, async () => {
      await openInWord('mutual-nda') // Grace, an Editor
      const t = tpl('mutual-nda')
      const i = paraAt(t, 'This Agreement applies')
      // before the removal: an untracked rewording and one tracked change come back
      const paras = wordParasOf(t)
      paras[i] = { kind: 'body', text: 'Grace reworded this before the removal.' }
      await reclaimIntoTheDraft('mutual-nda', { paras, tracked: [{ para: 0, insert: ' early', authorId: 'u-grace' }] }, { keepOpen: true })
      const earlier = s().suggestions.filter((x) => x.templateId === 'mutual-nda' && x.authorId === 'u-grace' && x.state === 'waiting').map((x) => x.id)
      expect(earlier.length).toBeGreaterThan(0)
      as('u-roger')
      await shareTemplate('mutual-nda', 'u-grace', how === 'removed' ? null : 'commenter')
      const draft = structuredClone(tpl('mutual-nda').blocks)
      const sugs = s().suggestions.length
      const threads = s().comments.length
      const lines = activityOf('mutual-nda').length
      // after it: she types, tracks a change and comments in Word
      const later = wordParasOf(tpl('mutual-nda'))
      later[i] = { kind: 'body', text: 'Typed after the removal.' }
      const r = await reclaimIntoTheDraft('mutual-nda', {
        paras: later,
        editedBy: 'u-grace',
        tracked: [{ para: i, insert: ' late', authorId: 'u-grace' }],
        comments: [{ para: i, text: 'A late comment', authorId: 'u-grace' }],
      }, { keepOpen: true })
      expect(r).toMatchObject({ changed: false, suggestions: 0, comments: 0, refused: ['u-grace'] })
      expect(tpl('mutual-nda').blocks).toEqual(draft)
      expect(textOf(tpl('mutual-nda').blocks[i]!)).toBe('Grace reworded this before the removal.')
      expect(s().suggestions.length).toBe(sugs)
      expect(s().comments.length).toBe(threads)
      expect(activityOf('mutual-nda')).toHaveLength(lines)
      // her earlier tracked change still waits, named as hers
      expect(s().suggestions.filter((x) => earlier.includes(x.id)).every((x) => x.state === 'waiting' && x.authorId === 'u-grace')).toBe(true)
      // her session does not go on
      expect(tpl('mutual-nda').editorFile!.openedBy).not.toContain('u-grace')
      expect(NO_LONGER_MAY_CHANGE).toBe('You can no longer change this template.')
    })

  it('proof.template-comment-a-comment-made-in-word: a Word comment by someone who may no longer change the template is not made; an Editor’s is', async () => {
    await openInWord('mutual-nda')
    as('u-roger')
    await shareTemplate('mutual-nda', 'u-grace', 'commenter')
    const r = await reclaimIntoTheDraft('mutual-nda', {
      comments: [
        { para: 0, text: 'From Grace, now a Commenter', authorId: 'u-grace' },
        { para: 0, text: 'From Roger, the owner', authorId: 'u-roger' },
      ],
    })
    expect(r).toMatchObject({ comments: 1, refused: ['u-grace'] })
    expect(s().comments.some((c) => c.text === 'From Grace, now a Commenter')).toBe(false)
    expect(s().comments.some((c) => c.text === 'From Roger, the owner' && c.authorId === 'u-roger')).toBe(true)
  })

  it('the simulated Word file round-trips as text', () => {
    const paras = wordParasOf(tpl('mutual-nda'))
    expect(textToParas(parasToText(paras))).toEqual(paras.filter((p) => p.text.trim()))
  })
})
