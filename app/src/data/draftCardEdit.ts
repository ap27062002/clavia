// A change made by hand on the request card beside a Submit with AI chat (LB-425).
//
// `Legal Intake | Show Request` marks each row the person may change with
// `edit: {field, input, options?}`, and only while the request is a draft. The screen draws
// such a row as an input of that kind and saves it through `Legal Intake | Update Draft`
// with `{requestId, byForm: true, fields: {<field>: <value>}}`
// (legal-request.legal-intake-update-draft.r.the-person-who-started-it-changes-the-card-by-hand).
// Every other row of a draft is changed by hand too (pm:answers.md:324 "Everything should be
// editable in the requeast"): Show Request does not mark those yet, so `cardEditOf` falls back
// to this file's own map from the row's key to the Update Draft field it is sent as
// (legal-request.legal-intake-update-draft.r.the-person-who-started-it-changes-the-card-by-hand).
// Only the person who started the request may: the automation refuses anyone else with
// "Only the person who started this request can change it.", and the card draws no input
// for them in the first place.
//
// Pure: the call itself is `useUpdateDraftCard` in ./intakeActions.

import type { IntakeCardView } from './intakeRecords'

export type CardRow = NonNullable<NonNullable<IntakeCardView['sections']>[number]['rows']>[number]

/** How a row is changed by hand, as Show Request words it. */
export interface CardEdit {
  /**
   * the Update Draft field it is sent as; a dotted one goes nested, `counterparty.name` as
   * `{counterparty: {name}}` and `templateFields.term` as `{templateFields: {term}}`
   */
  field: string
  input: 'choice' | 'date' | 'text' | 'number'
  /** a choice's options, with their values in the type Update Draft takes (`urgent` is a boolean) */
  options?: { value: string | boolean; label: string }[]
  /** the value the input starts from, when it is not the row's own `value` (a deal's amount, a contact's name) */
  current?: string
  /** the rest of the object a nested field is sent inside, when Update Draft replaces that object whole (the contact) */
  base?: Record<string, unknown>
  /** a date sent as words ("1 December 2026"), as a document blank reads, not as `YYYY-MM-DD` */
  words?: boolean
}

/** A value as text for an input, or undefined when it is none. */
const asText = (v: unknown): string | undefined => (typeof v === 'string' ? v : typeof v === 'number' && Number.isFinite(v) ? String(v) : undefined)

/**
 * The rows Show Request leaves unmarked, by key, and how each is changed by hand. Update Draft's
 * byForm path takes each of these fields (`counterparty` kind/number/address are added to the same
 * company, `deal` fields to the deal, `templateFields` to the document's blanks). The Documents
 * and held-files rows are files, attached in the chat, so they have no entry and stay text.
 */
function fallbackEdit(row: CardRow): CardEdit | null {
  const v = row.value
  switch (row.key) {
    case 'companyType':
      return { field: 'counterparty.kind', input: 'text' }
    case 'companyNumber':
      return { field: 'counterparty.number', input: 'text' }
    case 'registeredOffice':
      return { field: 'counterparty.address', input: 'text' }
    case 'dealName':
      return { field: 'deal.name', input: 'text' }
    case 'dealValue': {
      const amount = v && typeof v === 'object' ? (v as { value?: unknown }).value : v
      return { field: 'deal.value', input: 'number', current: asText(amount) }
    }
    case 'dealStage':
      return { field: 'deal.stage', input: 'text' }
    case 'expectedClose':
      return { field: 'deal.expectedClose', input: 'date' }
    case 'dealOwner':
      return { field: 'deal.ownerName', input: 'text' }
    case 'contact': {
      // Update Draft keeps only the contact it is sent, so the name goes with the rest of it (the role, the email)
      const base = v && typeof v === 'object' && !Array.isArray(v) ? (v as Record<string, unknown>) : {}
      return { field: 'contact.name', input: 'text', current: asText(base.name), base }
    }
  }
  if (row.key.startsWith('doc_') && row.key.length > 4) {
    const blank = row.key.slice(4)
    const isDate = /date/i.test(blank) || /\bdate\b/i.test(row.label ?? '')
    return isDate ? { field: `templateFields.${blank}`, input: 'date', words: true } : { field: `templateFields.${blank}`, input: 'text' }
  }
  return null
}

/**
 * How the row is changed by hand: the `edit` Show Request marks it with, when it carries a usable
 * one, else this file's own entry for its key. A row neither knows stays text.
 */
export function cardEditOf(row: CardRow): CardEdit | null {
  const e = (row as { edit?: unknown }).edit as Partial<CardEdit> | undefined
  if (e && typeof e === 'object') {
    if (typeof e.field !== 'string' || !e.field) return null
    if (e.input === 'choice') return Array.isArray(e.options) && e.options.length ? (e as CardEdit) : null
    return e.input === 'date' || e.input === 'text' ? (e as CardEdit) : null
  }
  return fallbackEdit(row)
}

/** What the input starts from: the edit's own start, else the row's value when it is text, else the row's words. */
export function cardEditCurrent(row: CardRow, edit: CardEdit): string | undefined {
  return edit.current ?? asText(row.value) ?? row.text ?? undefined
}

/**
 * A number typed for a number row, as Update Draft takes it: "1,250,000" and "1250000.50" read,
 * anything else (letters, an empty box) is null and is not sent.
 */
export function cardNumberOf(typed: string): number | null {
  const t = typed.trim().replace(/[,\s]/g, '')
  if (!/^\d+(\.\d+)?$/.test(t)) return null
  const n = Number(t)
  return Number.isFinite(n) ? n : null
}

/**
 * Whether the signed-in person may change this card. Show Request already leaves `edit` off a
 * submitted request; this also keeps the inputs from anybody but the person who started it,
 * by platform user id as the automation compares it, and from everybody while they are not
 * known yet.
 */
export function mayEditCard(
  view: IntakeCardView | undefined,
  me: { userId?: string },
  row: { submitter_user_id?: string } | undefined,
): boolean {
  return view?.state === 'draft' && !!me.userId && !!row?.submitter_user_id && me.userId === row.submitter_user_id
}

/**
 * Update Draft's `fields` for one change: a plain field under its own name, a dotted one nested in
 * its object (`deal.value` as `{deal: {value}}`), inside `base` when the object is sent whole.
 */
export function cardEditFields(field: string, value: string | boolean | number, base?: Record<string, unknown>): Record<string, unknown> {
  const dot = field.indexOf('.')
  if (dot < 0) return { [field]: value }
  return { [field.slice(0, dot)]: { ...(base ?? {}), [field.slice(dot + 1)]: value } }
}

/** A choice's value as a picker's code, and back: `true` and `"true"` must not collide. */
export const choiceCode = (v: unknown): string => JSON.stringify(v ?? null)

/** A `YYYY-MM-DD` day as the local noon of that day, for the calendar; undefined when it is not one. */
export function dayToMs(day: unknown): number | undefined {
  const m = typeof day === 'string' ? /^(\d{4})-(\d{2})-(\d{2})$/.exec(day) : null
  return m ? new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]), 12).getTime() : undefined
}

/** The local day the calendar picked, as Update Draft takes `neededBy`. */
export function msToDay(ms: number): string {
  const d = new Date(ms)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

/** The local day the calendar picked, in words as a document reads it: "1 December 2026". */
export function msToWords(ms: number): string {
  const d = new Date(ms)
  return `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`
}

/** A day in words ("1 December 2026", "1 Dec 2026") or as `YYYY-MM-DD`, as the local noon of that day; undefined when it is neither. */
export function wordsToMs(day: unknown): number | undefined {
  const iso = dayToMs(day)
  if (iso !== undefined || typeof day !== 'string') return iso
  const m = /^(\d{1,2})\s+([A-Za-z]{3,})\.?\s+(\d{4})$/.exec(day.trim())
  const month = m ? MONTHS.findIndex((name) => name.toLowerCase().startsWith(m[2].toLowerCase().slice(0, 3))) : -1
  if (!m || month < 0) return undefined
  const d = new Date(Number(m[3]), month, Number(m[1]), 12)
  return d.getMonth() === month ? d.getTime() : undefined
}

/** What Update Draft answers to a change from the card (its `n_stopForm` and `n_nk4fs` stops). */
export interface UpdateDraftResult {
  success?: boolean
  message?: string
  /** a refusal: no such draft, already submitted, or not the person who started it */
  error?: string
  /** the values it did not take, in the agent's words (`type Foo`, `neededBy 2026-13-01`) */
  rejected?: string[]
  changed?: string[]
  /** the draft as saved; every answer that saved anything carries it */
  draft?: Record<string, unknown>
  view?: IntakeCardView
}

/** Why a change was not saved, for the person; null when it was. */
export function cardEditRefusal(r: UpdateDraftResult): string | null {
  if (r.error) return r.error.charAt(0).toUpperCase() + r.error.slice(1)
  if (r.rejected?.length) return 'That value was not taken, so nothing was changed.'
  // an answer with no draft is one that could not be read, not a save
  if (!r.draft) return 'The change was not saved. Try again.'
  return null
}
