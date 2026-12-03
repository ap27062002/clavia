// The Start-from-a-template picker's own logic, away from React (LB-1987,
// screen.review-template-picker): the fields ticked per template, Select all, N of M fields
// selected, and what Add columns puts on the Create page. The book decides all of it —
// legal-review-table.start-from-a-template.r.the-picked-fields-become-a-chip (each field with its
// answer type, Select all ticking every field of the open template, N of M counting the ticks,
// Add columns off while no field is ticked) and .r.fields-of-several-templates (ticks kept per
// template, N of M for the open template only, Add columns putting every ticked field on the
// Create page template by template, in the order the templates were ticked).
import type { ReviewTableColumn, ReviewTableTemplate } from '@/data/reviewTables'

/**
 * The seven answer types, in the design's order, with the book's own names
 * (kind.legal-review-answer-type, dec.2026-12-02.seven-answer-types-with-yes-no: Clause text is
 * no longer a type).
 */
export const ANSWER_TYPES = [
  ['text', 'Free text'],
  ['single', 'Single select'],
  ['multi', 'Multi-select'],
  ['yes-no', 'Yes / No'],
  ['date', 'Date'],
  ['number', 'Number'],
  ['currency', 'Currency'],
] as const

export type AnswerTypeKey = (typeof ANSWER_TYPES)[number][0]

/** One field's answer type as the Create page's column stores it. */
export function columnTypeOf(type: ReviewTableColumn['type']): AnswerTypeKey {
  return (ANSWER_TYPES.find(([k]) => k === type)?.[0] ?? 'text') as AnswerTypeKey
}

/** The words shown for one answer type. */
export function answerTypeLabel(type: ReviewTableColumn['type']): string {
  return ANSWER_TYPES.find(([k]) => k === type)?.[1] ?? 'Free text'
}

/** What one template's ticks are: the field names ticked, in the template. */
export interface TemplateTicks {
  byTemplate: Record<string, string[]>
  /** The templates ticked, in the order they were first ticked. */
  order: string[]
}

export function emptyTemplateTicks(): TemplateTicks {
  return { byTemplate: {}, order: [] }
}

/** Tick or untick one field of one template, keeping the template's place in the order. */
export function toggleTemplateField(ticks: TemplateTicks, templateId: string, field: string): TemplateTicks {
  const have = ticks.byTemplate[templateId] ?? []
  const next = have.includes(field) ? have.filter((f) => f !== field) : [...have, field]
  const byTemplate = { ...ticks.byTemplate }
  let order = ticks.order
  if (next.length) {
    byTemplate[templateId] = next
    if (!order.includes(templateId)) order = [...order, templateId]
  } else {
    delete byTemplate[templateId]
    order = order.filter((id) => id !== templateId)
  }
  return { byTemplate, order }
}

/** Select all, or untick all, of one template's fields; the other templates' ticks stay. */
export function setAllTemplateFields(ticks: TemplateTicks, templateId: string, fields: string[], on: boolean): TemplateTicks {
  let out: TemplateTicks = { byTemplate: { ...ticks.byTemplate }, order: [...ticks.order] }
  if (!on) {
    for (const f of fields) out = toggleTemplateField(out, templateId, f)
    return out
  }
  for (const f of fields) {
    const have = out.byTemplate[templateId] ?? []
    if (!have.includes(f)) out = toggleTemplateField(out, templateId, f)
  }
  return out
}

/** N of M fields selected: the ticks of the open template only. */
export function fieldsSelected(template: ReviewTableTemplate, ticks: TemplateTicks): number {
  return (ticks.byTemplate[template.id] ?? []).filter((f) => template.fields.some((x) => x.name === f)).length
}

/** Whether every field of the open template that can be ticked is ticked. */
export function allFieldsTicked(template: ReviewTableTemplate, ticks: TemplateTicks): boolean {
  return template.fields.length > 0 && fieldsSelected(template, ticks) === template.fields.length
}

/** Whether any field anywhere is ticked; Add columns is off while none is. */
export function anyFieldsTicked(ticks: TemplateTicks): boolean {
  return ticks.order.length > 0
}

/** How many fields are ticked across every template, for the Add columns button's words. */
export function tickedFieldCount(ticks: TemplateTicks): number {
  return ticks.order.reduce((n, id) => n + (ticks.byTemplate[id]?.length ?? 0), 0)
}

/** One template's ticked fields, as the Create page's chip holds them. */
export interface TemplateChip {
  templateId: string
  name: string
  fields: string[]
  /**
   * The picked fields with their question and answer type, as the picker's Edit field card left
   * them. The Create page makes its columns from these when they are here.
   */
  columns?: { name: string; question: string; type: ReviewTableColumn['type'] }[]
}

/**
 * Add columns: every ticked field of every ticked template, template by template, in the order the
 * templates were ticked (.r.fields-of-several-templates).
 */
export function templateChips(ticks: TemplateTicks, templates: ReviewTableTemplate[]): TemplateChip[] {
  return ticks.order.flatMap((id) => {
    const template = templates.find((t) => t.id === id)
    const fields = ticks.byTemplate[id] ?? []
    if (!template || !fields.length) return []
    return [{ templateId: id, name: template.name, fields: [...fields] }]
  })
}

/** The columns the chosen fields make, in the order they were ticked, without repeating a name. */
export function columnsOfChips(chips: readonly TemplateChip[], templates: ReviewTableTemplate[]): ReviewTableColumn[] {
  const out: ReviewTableColumn[] = []
  for (const chip of chips) {
    const template = templates.find((t) => t.id === chip.templateId)
    if (!template) continue
    for (const name of chip.fields) {
      const field = template.fields.find((f) => f.name === name)
      if (!field || out.some((c) => c.name === field.name)) continue
      out.push({ id: `${chip.templateId}-${out.length}`, tableId: '', name: field.name, question: field.question, type: field.type })
    }
  }
  return out
}

/** What the Add columns button reads (the design's own three forms). */
export function addColumnsLabel(count: number): string {
  return count > 1 ? `Add ${count} columns` : count ? 'Add column' : 'Add columns'
}

/** The name of a table made from templates: the one template's name, else the design's own words. */
export function tableNameOfChips(chips: readonly TemplateChip[]): string {
  return chips.length === 1 ? chips[0]!.name : 'Supplier contracts'
}

/**
 * The words Write with AI writes into a field's prompt when the field has none
 * (the design's own fallback: "What does each document say about <name>?").
 */
export function promptFor(field: string): string {
  return `What does each document say about ${field.toLowerCase()}? Quote the clause and give its number.`
}
