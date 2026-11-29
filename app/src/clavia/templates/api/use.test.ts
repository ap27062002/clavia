// Area E — Use Template and Intake's template offer (feat.use-template), against the in-memory store.
import { beforeEach, describe, expect, it } from 'vitest'
import { useTemplateStore } from '@/clavia/data/templateStore'
import { setLatency, type TemplateError } from '@/clavia/templates/api/_shared'
import { NO_LONGER_AVAILABLE, checkCanMakeADraft, choicesOnAForm, downloadFilled, goneLine, offeredTemplates, wordingToUse } from '@/clavia/templates/api/use'
import { readDocxText } from '@/clavia/templates/page/word/docxFile'

const s = () => useTemplateStore.getState()
const tpl = (id: string) => s().templates.find((t) => t.id === id)!
const refusal = async (p: Promise<unknown>) => {
  try {
    await p
  } catch (e) {
    return e as TemplateError
  }
  throw new Error('expected a refusal')
}

beforeEach(() => {
  setLatency(0)
  s().reset()
})

describe('drafts come from the last published version (legal-template.r.drafts-come-from-the-published-version)', () => {
  it('Use Template shows v4, never the draft’s unpublished change', () => {
    const w = wordingToUse('mutual-nda')
    const text = w.blocks.map((b) => ('h' in b ? b.h : b.p)).join('\n')
    expect(text).toContain('twelve months')
    expect(text).not.toContain('eighteen months')
  })

  it('a template never published, or archived, is not offered', async () => {
    expect(() => wordingToUse('reseller')).toThrow(NO_LONGER_AVAILABLE)
    expect(() => wordingToUse('supplier-nda-2024')).toThrow(NO_LONGER_AVAILABLE)
    expect((await refusal(checkCanMakeADraft('reseller'))).message).toBe(NO_LONGER_AVAILABLE)
  })

  it('a template archived or deleted while Use Template is open refuses Create Draft with "This template is no longer available."', async () => {
    await checkCanMakeADraft('msa-short')
    s().update('msa-short', { status: 'archived' })
    expect((await refusal(checkCanMakeADraft('msa-short'))).message).toBe(NO_LONGER_AVAILABLE)
    s().update('one-way-nda', { deleted: { at: new Date().toISOString(), by: 'u-roger', statusBefore: 'published' } })
    expect((await refusal(checkCanMakeADraft('one-way-nda'))).message).toBe(NO_LONGER_AVAILABLE)
  })

  it('Open in Word on Use Template downloads the filled published version as a .docx and records nothing', async () => {
    const before = structuredClone(tpl('mutual-nda'))
    const acts = s().activity.length
    const { fileName, blob } = await downloadFilled('mutual-nda', { counterparty: 'Northwind Ltd' })
    expect(fileName).toBe('Mutual NDA.docx')
    const text = (await readDocxText(blob)).join('\n')
    expect(text).toContain('Northwind Ltd')
    expect(text).not.toContain('[Counterparty]')
    expect(text).toContain('[Purpose]')
    expect(text).toContain('twelve months')
    expect(tpl('mutual-nda')).toEqual(before)
    expect(s().activity).toHaveLength(acts)
  })
})

describe('Intake offers every published template (feat.use-template.scope.intake)', () => {
  it('offers Published templates only, never a Draft, an Archived or a deleted one', () => {
    s().update('one-way-nda', { deleted: { at: new Date().toISOString(), by: 'u-roger', statusBefore: 'published' } })
    const ids = offeredTemplates(s().templates).map((t) => t.id)
    expect(ids).toContain('mutual-nda')
    expect(ids).not.toContain('reseller')
    expect(ids).not.toContain('supplier-nda-2024')
    expect(ids).not.toContain('one-way-nda')
  })

  it('proof.archive-takes-it-out-of-intake-and-a-picked-form-says-no-longer-available', () => {
    const names = { 'msa-short': tpl('msa-short').name, 'mutual-nda': 'Mutual NDA' }
    s().update('msa-short', { status: 'archived' })
    const { live, gone } = choicesOnAForm(['mutual-nda', 'msa-short'], s().templates, names)
    expect(live.map((t) => t.id)).toEqual(['mutual-nda'])
    expect(gone).toEqual([{ id: 'msa-short', name: 'Master Services Agreement — short form' }])
    expect(goneLine(gone)).toBe('Master Services Agreement — short form is no longer available. Remove it to submit.')
  })

  it('proof.use-template-a-template-deleted-after-it-was-picked-on-the-form: named by the name it had when picked', () => {
    s().remove('one-way-nda') // deleted for good: the row is gone
    const { live, gone } = choicesOnAForm(['one-way-nda'], s().templates, { 'one-way-nda': 'One-way NDA' })
    expect(live).toEqual([])
    expect(gone).toEqual([{ id: 'one-way-nda', name: 'One-way NDA' }])
  })
})
