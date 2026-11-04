// A change made by hand on the request card beside a Submit with AI chat (LB-425).
//
// `Legal Intake | Show Request` marks each row the person may change with
// `edit: {field, input, options?}`, and only while the request is a draft. The screen draws
// such a row as an input of that kind and saves it through `Legal Intake | Update Draft`
// with `{requestId, byForm: true, fields: {<field>: <value>}}`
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
  /** the Update Draft field it is sent as; `counterparty.name` goes as `{counterparty: {name}}` */
  field: string
  input: 'choice' | 'date' | 'text'
  /** a choice's options, with their values in the type Update Draft takes (`urgent` is a boolean) */
  options?: { value: string | boolean; label: string }[]
}

/** The row's `edit`, when it carries a usable one; anything else stays text. */
export function cardEditOf(row: CardRow): CardEdit | null {
  const e = (row as { edit?: unknown }).edit as Partial<CardEdit> | undefined
  if (!e || typeof e.field !== 'string' || !e.field) return null
  if (e.input === 'choice') return Array.isArray(e.options) && e.options.length ? (e as CardEdit) : null
  return e.input === 'date' || e.input === 'text' ? (e as CardEdit) : null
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

/** Update Draft's `fields` for one change. */
export function cardEditFields(field: string, value: string | boolean): Record<string, unknown> {
  return field === 'counterparty.name' ? { counterparty: { name: value } } : { [field]: value }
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
