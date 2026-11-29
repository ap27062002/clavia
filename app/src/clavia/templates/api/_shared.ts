// What every api/<area>.ts file uses: the fake latency, the typed refusals, and the helpers that
// read and write the in-memory store. SHARED: owned by the foundation, not by a feature agent.
//
// The pattern each API function follows, so the real automation can replace it one for one:
//   1. `const t = need(id)`            — refuses a gone template (not-found)
//   2. `allow('<action>', t)`          — refuses who may not (not-allowed / read-only / word-mode)
//   3. check the action's own cases    — throw `new TemplateError(code, message, ruleId)`
//   4. write through the store, `touch` Last updated when the book says so, `logActivity`
//   5. `await latency()` and return
import { useTemplateStore } from '@/clavia/data/templateStore'
import type { Template, TemplateActivity, TemplateActivityKind } from '@/clavia/data/templates'
import { can, isReadOnly, isWordMode, maySee, viewerNow, type TemplateAction } from '@/clavia/templates/who'

export type TemplateErrorCode =
  | 'not-found' // the template (or thread, suggestion, field) is gone
  | 'not-allowed' // who_may does not hold
  | 'read-only' // Archived, or an older version on show
  | 'word-mode' // content is changed in Word in Word mode
  | 'name-taken' // another Published template has this name
  | 'empty' // empty input where the book refuses it
  | 'bad-status' // a status change the book does not offer
  | 'already-settled' // a suggestion already accepted or rejected
  | 'not-connected' // the company's SharePoint connection is down
  | 'busy' // one at a time (e.g. one fill at a time)
  | 'not-built' // a TODO stub
  | 'failed' // a write that did not go through, all of it put back (area D: legal-template-suggestion.accept.r.an-accept-lands-whole-or-not-at-all)

/** A refusal, as the server would send it: a code, the words the screen shows, and the book rule it comes from. */
export class TemplateError extends Error {
  code: TemplateErrorCode
  rule?: string
  constructor(code: TemplateErrorCode, message: string, rule?: string) {
    super(message)
    this.name = 'TemplateError'
    this.code = code
    this.rule = rule
  }
}
export const isTemplateError = (e: unknown): e is TemplateError => e instanceof TemplateError

/** Fake network time. Tests set it to 0 with `setLatency(0)`. */
let LATENCY_MS = 180
export const setLatency = (ms: number) => void (LATENCY_MS = ms)
export const latency = () => new Promise<void>((r) => setTimeout(r, LATENCY_MS))

export const store = () => useTemplateStore.getState()
export const nowIso = () => new Date().toISOString()
let n = 0
export const uid = (prefix: string) => `${prefix}-${Date.now().toString(36)}-${(n++).toString(36)}`

/** The book's words for a gone template (legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends). */
export const DELETED_WORDS = 'This template has been deleted.'

/** The template, or a not-found refusal (legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends). */
export function need(id: string): Template {
  const t = store().templates.find((x) => x.id === id && !x.deleted)
  if (!t || !maySee(t, viewerNow().person)) throw new TemplateError('not-found', DELETED_WORDS, 'legal-template.r.a-deleted-templates-link-says-so')
  return t
}

/** Refuses an action the viewer may not do, with the most useful reason. */
export function allow(action: TemplateAction, t?: Template) {
  const v = viewerNow()
  if (can(action, t, v)) return
  if (t && isReadOnly(t)) throw new TemplateError('read-only', 'This template is archived, so it is read only.', 'legal-template.c.is-read-only')
  if (t && isWordMode(v.settings) && can(action, t, { ...v, settings: { ...v.settings, templateEditMode: 'clavia' } }))
    throw new TemplateError('word-mode', 'Templates are edited in Word. Open it in Word, or ask Clavia in the chat.', 'legal-template.r.in-word-mode-the-content-is-read-only-in-clavia')
  throw new TemplateError('not-allowed', 'You do not have permission to do this.', 'legal-template.r.the-server-checks-every-action')
}

/** Moves Last updated (legal-template.r.last-updated-moves-on-every-change-and-never-on-use). */
export const touch = (id: string) => store().update(id, { lastUpdated: nowIso() })

export function logActivity(templateId: string, kind: TemplateActivityKind, more: Partial<TemplateActivity> = {}) {
  store().log({ id: uid('a'), templateId, kind, who: store().me, at: nowIso(), ...more })
}

/** Name compare for legal-template.c.name-is-free: case and end spaces ignored. */
export const sameName = (a: string, b: string) => a.trim().toLowerCase() === b.trim().toLowerCase()
export function nameIsFree(name: string, exceptId?: string) {
  return !store().templates.some((x) => !x.deleted && x.id !== exceptId && x.status === 'published' && sameName(x.name, name))
}

/** A stub's refusal: the feature agent replaces the body. */
export function notBuilt(area: string, action: string): never {
  throw new TemplateError('not-built', `${action} is not built yet.`, `TODO(${area})`)
}
