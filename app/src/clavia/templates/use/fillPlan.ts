// Area E — what a fill with Clavia does to the boxes on Use Template, worked out before anything changes
// (legal-template.fill-with-clavia, as the page stood before 2026-11-27; the page is kept until Intake's replaces it).
// Pure, so every rule is asserted in ./fillPlan.test.ts.
import type { TemplateField } from '@/clavia/data/templates'

/** A box typed by hand that Clavia read another value for: asked, never changed without the person's pick. */
export interface FillAsk {
  key: string
  name: string
  typed: string
  read: string
}

export interface FillPlan {
  /** the values to put in the boxes now */
  put: Record<string, string>
  /** boxes typed by hand that Clavia read another value for (r.never-overwrites-a-typed-value-without-asking) */
  asks: FillAsk[]
  /** what Clavia says (r.says-what-it-filled-and-what-is-empty); null when it only asks */
  message: string | null
  /** nothing at all was found */
  none: boolean
}

/** r.says-what-it-filled-and-what-is-empty, when it found none. */
export const FOUND_NONE = "I couldn't find any of these fields in what you gave me."

const isDate = (key: string) => /(^|_)date$/.test(key)
const nameOf = (f: TemplateField) => f.name || f.key

/**
 * `vals`: the boxes now; `typed`: the keys typed by hand; `got`: what Clavia read; `fromDocument`: it came from an
 * attached document, which is a precedent, so no date is copied from it and Clavia asks for it instead
 * (r.a-precedents-effective-date-is-asked). Only what was read is filled, never a guess (r.fills-only-what-is-stated).
 */
export function planFill(fields: TemplateField[], vals: Record<string, string>, typed: ReadonlySet<string>, got: Record<string, string>, fromDocument = false): FillPlan {
  const put: Record<string, string> = {}
  const asks: FillAsk[] = []
  const datesAsked: TemplateField[] = []
  for (const f of fields) {
    const read = got[f.key]?.trim()
    if (!read) continue
    if (fromDocument && isDate(f.key)) {
      if (!vals[f.key]?.trim()) datesAsked.push(f)
      continue
    }
    const now = vals[f.key]?.trim()
    if (now && typed.has(f.key) && now !== read) asks.push({ key: f.key, name: nameOf(f), typed: now, read })
    else put[f.key] = read
  }
  const filled = fields.filter((f) => put[f.key])
  if (!filled.length && !asks.length) {
    const ask = datesAsked.map((f) => ` What should ${nameOf(f)} be?`).join('')
    return { put, asks, message: FOUND_NONE + ask, none: !datesAsked.length }
  }
  if (!filled.length) return { put, asks, message: null, none: false }
  const empty = fields.filter((f) => !put[f.key] && !vals[f.key]?.trim())
  const message =
    `Filled ${filled.length} of ${fields.length}: ${filled.map(nameOf).join(', ')}.` +
    (empty.length ? ` Still empty: ${empty.map(nameOf).join(', ')}.` : '') +
    datesAsked.map((f) => ` What should ${nameOf(f)} be?`).join('')
  return { put, asks, message, none: false }
}
