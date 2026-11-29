// The in-memory Templates API: the seed loads, who_may refuses, and the main writes land.
// Feature agents add their own tests in api/<area>.test.ts, not here.
import { beforeEach, describe, expect, it } from 'vitest'
import { useTemplateStore } from '@/clavia/data/templateStore'
import { publishedVersion, versionNumber } from '@/clavia/data/templates'
import { setLatency } from '@/clavia/templates/api/_shared'
import { archiveTemplate, cloneNameFor, cloneTemplate, deleteTemplate, restoreTemplate, undoDelete } from '@/clavia/templates/api/list'
import { publish } from '@/clavia/templates/api/publish'
import { addField, deleteField, renameTemplate } from '@/clavia/templates/api/editor'
import { addComment, acceptSuggestion } from '@/clavia/templates/api/review'
import { answerTemplateCard, resetChatRuns, sendInTemplateChat, startDescribing, startEditingWithChat } from '@/clavia/templates/api/chat'

const s = () => useTemplateStore.getState()
const tpl = (id: string) => s().templates.find((t) => t.id === id)!
const as = (id: string) => s().signInAs(id)

beforeEach(() => {
  setLatency(0)
  s().reset()
})

describe('seed', () => {
  it('has Draft, Published and Archived templates, versions, comments and a waiting suggestion', () => {
    const st = new Set(s().templates.map((t) => t.status))
    expect([...st].sort()).toEqual(['archived', 'draft', 'published'])
    expect(publishedVersion(tpl('mutual-nda'))?.number).toBe(4)
    expect(versionNumber(tpl('mutual-nda'))).toBe(5)
    expect(s().comments.some((c) => c.templateId === 'mutual-nda')).toBe(true)
    expect(s().suggestions.some((x) => x.state === 'waiting')).toBe(true)
  })
})

describe('who may', () => {
  it('a Non-legal person may not clone, and the API refuses', async () => {
    as('u-priya')
    await expect(cloneTemplate('mutual-nda', 'x')).rejects.toMatchObject({ code: 'not-allowed' })
  })
  it('a Non-legal person does not see a draft not shared with them', async () => {
    as('u-sana')
    await expect(renameTemplate('reseller', 'x')).rejects.toMatchObject({ code: 'not-found' })
  })
  it('an Editor changes the draft directly', async () => {
    as('u-priya')
    await addField('reseller', { name: 'Region' })
    expect(tpl('reseller').fields.some((f) => f.name === 'Region')).toBe(true)
  })
  it('in Word mode content is read only in Clavia', async () => {
    useTemplateStore.setState((x) => ({ settings: { ...x.settings, templateEditMode: 'word' } }))
    await expect(deleteField('reseller', 'territory')).rejects.toMatchObject({ code: 'word-mode' })
  })
  it('an archived template takes no change', async () => {
    await expect(renameTemplate('supplier-nda-2024', 'x')).rejects.toMatchObject({ code: 'read-only' })
  })
})

describe('list', () => {
  it('clone makes a Draft owned by the cloner, named (copy) then (copy 2)', async () => {
    as('u-ben')
    expect(cloneNameFor('mutual-nda')).toBe('Mutual NDA (copy)')
    const c = await cloneTemplate('mutual-nda', cloneNameFor('mutual-nda'))
    expect(c).toMatchObject({ status: 'draft', owner: 'u-ben', versions: [], sharedWith: [] })
    expect(cloneNameFor('mutual-nda')).toBe('Mutual NDA (copy 2)')
  })
  it('archive, restore as a draft, delete and undo', async () => {
    await archiveTemplate('dpa')
    expect(tpl('dpa').status).toBe('archived')
    await restoreTemplate('dpa')
    expect(tpl('dpa').status).toBe('draft')
    await deleteTemplate('dpa')
    expect(tpl('dpa').deleted).toBeTruthy()
    await undoDelete('dpa')
    expect(tpl('dpa').deleted).toBeUndefined()
  })
})

describe('publish', () => {
  it('refuses a name another published template has', async () => {
    await renameTemplate('reseller', 'mutual nda ')
    await expect(publish('reseller')).rejects.toMatchObject({ code: 'name-taken' })
  })
  it('puts Clavia’s latest version in use without a new number', async () => {
    const v = await publish('mutual-nda')
    expect(v.number).toBe(5)
    expect(publishedVersion(tpl('mutual-nda'))?.number).toBe(5)
  })
})

describe('review and chat', () => {
  it('an empty comment is not sent; a Legal Admin accepts a suggestion into the draft', async () => {
    await expect(addComment('mutual-nda', '  ')).rejects.toMatchObject({ code: 'empty' })
    await acceptSuggestion('s-nda-1')
    expect(JSON.stringify(tpl('mutual-nda').blocks)).toContain('non-exclusive')
  })
  it('describe makes a Draft v1 owned by the person; edit with chat saves a Clavia version', async () => {
    resetChatRuns()
    // the book asks first (question card), then drafts: area F's flow
    const r = await startDescribing('A one-way NDA for demos')
    expect(r.templates).toEqual([])
    const done = await sendInTemplateChat(r.chatId, 'Go with your recommendations')
    const t = tpl(done.made[0]!)
    expect(t).toMatchObject({ status: 'draft', owner: 'u-roger', name: 'One-way NDA (2)' })
    expect(t.versions.map((v) => v.madeBy)).toEqual(['clavia'])
    const e = await startEditingWithChat(t.id, 'Add a notices clause.', r.chatId)
    const landed = await answerTemplateCard(r.chatId, { type: 'questions', answers: { clause: 'Market standard for this type' } })
    expect(e.card).toBeDefined()
    expect(landed.version).toBe(2)
  })
})
