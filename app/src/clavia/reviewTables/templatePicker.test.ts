// The Start-from-a-template picker's own logic (LB-1987, screen.review-template-picker), each against
// the book row that decides it: ticks kept per template, N of M counting the open template only, Add
// columns putting every ticked field on the Create page template by template in the order the
// templates were ticked (legal-review-table.start-from-a-template.r.the-picked-fields-become-a-chip,
// .r.fields-of-several-templates), and the book's seven answer types with Clause text gone
// (dec.2026-12-02.seven-answer-types-with-yes-no).
import { describe, expect, it } from 'vitest'
import type { ReviewTableTemplate } from '@/data/reviewTables'
import {
  ANSWER_TYPES,
  addColumnsLabel,
  allFieldsTicked,
  answerTypeLabel,
  anyFieldsTicked,
  columnsOfChips,
  emptyTemplateTicks,
  fieldsSelected,
  promptFor,
  setAllTemplateFields,
  templateChips,
  tickedFieldCount,
  toggleTemplateField,
} from './templatePicker'

const RENEWALS: ReviewTableTemplate = {
  id: 'tpl-renewals',
  name: 'Renewal basics',
  fields: [
    { name: 'Expiry', question: 'When does the current term end?', type: 'date' },
    { name: 'Auto-renewal', question: 'Does it renew on its own?', type: 'text' },
    { name: 'Notice period', question: 'How much notice stops it?', type: 'text' },
  ],
}
const SUPPLIER: ReviewTableTemplate = {
  id: 'tpl-supplier',
  name: 'Supplier basics',
  fields: [
    { name: 'Liability cap', question: 'What is the cap?', type: 'text' },
    { name: 'Data protection', question: 'Is there a DPA?', type: 'yes-no' },
  ],
}
const TEMPLATES = [RENEWALS, SUPPLIER]

describe('the answer types', () => {
  it('are the book’s seven, in the design’s order, with no Clause text', () => {
    expect(ANSWER_TYPES.map(([, label]) => label)).toEqual([
      'Free text',
      'Single select',
      'Multi-select',
      'Yes / No',
      'Date',
      'Number',
      'Currency',
    ])
    expect(ANSWER_TYPES.some(([, label]) => label === 'Clause text' || label === 'Classify')).toBe(false)
  })

  it('names the type a field holds', () => {
    expect(answerTypeLabel('yes-no')).toBe('Yes / No')
    expect(answerTypeLabel('text')).toBe('Free text')
  })
})

describe('the picker’s ticks', () => {
  it('keeps each template’s ticks and counts N of M for the open template only', () => {
    let ticks = emptyTemplateTicks()
    ticks = toggleTemplateField(ticks, 'tpl-renewals', 'Expiry')
    ticks = toggleTemplateField(ticks, 'tpl-supplier', 'Liability cap')

    expect(fieldsSelected(RENEWALS, ticks)).toBe(1)
    expect(fieldsSelected(SUPPLIER, ticks)).toBe(1)
    ticks = toggleTemplateField(ticks, 'tpl-renewals', 'Notice period')
    expect(fieldsSelected(RENEWALS, ticks)).toBe(2)
    expect(fieldsSelected(SUPPLIER, ticks)).toBe(1)
  })

  it('unticking a template’s last field takes it off the order', () => {
    let ticks = emptyTemplateTicks()
    ticks = toggleTemplateField(ticks, 'tpl-supplier', 'Data protection')
    ticks = toggleTemplateField(ticks, 'tpl-supplier', 'Data protection')
    expect(ticks.byTemplate['tpl-supplier']).toBeUndefined()
    expect(ticks.order).toEqual([])
    expect(anyFieldsTicked(ticks)).toBe(false)
  })

  it('Select all ticks every field of the open template, leaving the other template’s ticks', () => {
    let ticks = emptyTemplateTicks()
    ticks = toggleTemplateField(ticks, 'tpl-supplier', 'Liability cap')
    ticks = setAllTemplateFields(ticks, 'tpl-renewals', RENEWALS.fields.map((f) => f.name), true)

    expect(fieldsSelected(RENEWALS, ticks)).toBe(3)
    expect(allFieldsTicked(RENEWALS, ticks)).toBe(true)
    expect(ticks.byTemplate['tpl-supplier']).toEqual(['Liability cap'])
    // Select all again unticks them all
    ticks = setAllTemplateFields(ticks, 'tpl-renewals', RENEWALS.fields.map((f) => f.name), false)
    expect(fieldsSelected(RENEWALS, ticks)).toBe(0)
    expect(ticks.byTemplate['tpl-supplier']).toEqual(['Liability cap'])
  })
})

describe('Add columns', () => {
  it('is off while no field is ticked, and reads Add N columns once several are', () => {
    expect(anyFieldsTicked(emptyTemplateTicks())).toBe(false)
    expect(addColumnsLabel(0)).toBe('Add columns')
    expect(addColumnsLabel(1)).toBe('Add column')
    expect(addColumnsLabel(3)).toBe('Add 3 columns')
  })

  it('puts every ticked field on the Create page, template by template, in the order the templates were ticked', () => {
    let ticks = emptyTemplateTicks()
    ticks = toggleTemplateField(ticks, 'tpl-supplier', 'Liability cap')
    ticks = toggleTemplateField(ticks, 'tpl-renewals', 'Expiry')

    expect(tickedFieldCount(ticks)).toBe(2)
    const chips = templateChips(ticks, TEMPLATES)
    expect(chips.map((c) => c.templateId)).toEqual(['tpl-supplier', 'tpl-renewals'])
    expect(chips.map((c) => c.name)).toEqual(['Supplier basics', 'Renewal basics'])

    const columns = columnsOfChips(chips, TEMPLATES)
    expect(columns.map((c) => c.name)).toEqual(['Liability cap', 'Expiry'])
    expect(columns.map((c) => c.type)).toEqual(['text', 'date'])
  })

  it('adds a column of the same name once', () => {
    const shared: ReviewTableTemplate = { id: 'b', name: 'B', fields: [{ name: 'Expiry', question: 'B’s?', type: 'date' }] }
    const chips = [
      { templateId: 'tpl-renewals', name: 'Renewal basics', fields: ['Expiry'] },
      { templateId: 'b', name: 'B', fields: ['Expiry'] },
    ]
    expect(columnsOfChips(chips, [RENEWALS, shared]).map((c) => c.question)).toEqual(['When does the current term end?'])
  })
})

describe('Write with AI', () => {
  it('writes a question naming the field', () => {
    expect(promptFor('Auto-renewal')).toBe('What does each document say about auto-renewal? Quote the clause and give its number.')
  })
})
