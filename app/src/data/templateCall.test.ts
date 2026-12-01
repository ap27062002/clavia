import { afterEach, describe, expect, it } from 'vitest'
import { TemplateError, isTemplateError } from '@/clavia/templates/api/_shared'
import { LEGAL_TEMPLATE_READ } from '@/data/callables'
import {
  NOT_CONNECTED,
  NO_ANSWER,
  TEMPLATE_CODE,
  backendCodeOf,
  bindTemplateCalls,
  callTemplate,
  isNoAnswer,
  templateOutcome,
  templateRefused,
  templateRetry,
  type TemplateSendOptions,
} from './templateCall'

const answer = (response: unknown) => ({ response })

const refusal = (envelope: unknown) => {
  try {
    templateOutcome(envelope)
  } catch (e) {
    return e
  }
  throw new Error('expected a refusal')
}

describe('templateOutcome: a Legal Template automation answers {ok, code, error, data}', () => {
  it('returns data when ok is true', () => {
    expect(templateOutcome(answer({ ok: true, data: { rows: [], total: 0 } }))).toEqual({ rows: [], total: 0 })
  })

  it('refuses ok: false with the screens code and the backend words', () => {
    const e = refusal(answer({ ok: false, code: 'forbidden', error: 'Only the owner or a Legal Admin may archive this template.' }))
    expect(isTemplateError(e)).toBe(true)
    expect(e).toMatchObject({ code: 'not-allowed', message: 'Only the owner or a Legal Admin may archive this template.', backendCode: 'forbidden' })
  })

  // callable.ts's unwrap only throws on success === false: a {success, message} test here
  // would let every one of these refusals through as a success
  it('refuses an answer with no ok at all, so a gateway page or an empty body is never a success', () => {
    expect(refusal(answer({}))).toMatchObject({ code: 'failed', message: NO_ANSWER })
    expect(refusal(null)).toMatchObject({ code: 'failed', message: NO_ANSWER })
    expect(refusal(answer({ success: true }))).toMatchObject({ code: 'failed' })
  })

  it.each(Object.entries(TEMPLATE_CODE))('maps the backend code %s to %s', (backend, screen) => {
    expect(refusal(answer({ ok: false, code: backend, error: 'x' }))).toMatchObject({ code: screen })
  })

  it('maps an unknown code to failed, and keeps the backend code for the screen', () => {
    const e = refusal(answer({ ok: false, code: 'brand_new', error: 'x' }))
    expect(e).toMatchObject({ code: 'failed' })
    expect(backendCodeOf(e)).toBe('brand_new')
  })

  // a taken name and a lost race both come back as conflict; the screen reads backendCode
  it('keeps conflict as the backend code, so a screen can tell its causes apart', () => {
    const taken = refusal(answer({ ok: false, code: 'conflict', error: 'Another Published template has this name.' }))
    expect(taken).toMatchObject({ code: 'failed', backendCode: 'conflict' })
  })
})

describe('the bound caller (LB-1544)', () => {
  afterEach(() => bindTemplateCalls(null))

  it('a read hands its own meta and signal to send; a write hands none, so the binding takes the mutations meta', async () => {
    const seen: TemplateSendOptions[] = []
    bindTemplateCalls({ send: async (_r, o) => (seen.push(o), { response: { ok: true, data: 1 } }) })
    const signal = new AbortController().signal
    await callTemplate(LEGAL_TEMPLATE_READ, { op: 'get' }, { signal, meta: { apiDomain: 'x' } })
    await callTemplate(LEGAL_TEMPLATE_READ, { op: 'list' })
    expect(seen).toEqual([{ signal, meta: { apiDomain: 'x' } }, {}])
  })

  it('templateRetry: a refusal is an answer and is never retried; a call that did not land is tried once more', () => {
    const refused = new TemplateError('not-found', 'gone')
    expect(templateRetry(0, refused)).toBe(false)
    expect(templateRetry(0, new TemplateError('failed', NOT_CONNECTED))).toBe(false)
    expect(templateRetry(0, new Error('network'))).toBe(true)
    expect(templateRetry(1, new Error('network'))).toBe(false)
  })

  // LB-1714: a refused write must leave the page that sent it reading the template again, so it shows the book's
  // gone-template words with the way back (legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends)
  it('templateRefused: a template the server says is gone re-reads the page, so it reads it again and says deleted', () => {
    const seen: string[] = []
    bindTemplateCalls({ send: async () => '', written: () => void seen.push('written'), removed: () => void seen.push('removed') })
    templateRefused(refusal(answer({ ok: false, code: 'not_found', error: 'This template has been deleted.' })))
    templateRefused(refusal(answer({ ok: false, code: 'deleted', error: 'This template has been deleted.' })))
    templateRefused(refusal(answer({ ok: false, code: 'not_available', error: 'This template has been deleted.' })))
    expect(seen).toEqual(['written', 'written', 'written'])
  })

  it('templateRefused: a refusal this app made, or one about a paragraph, re-reads nothing', () => {
    const seen: string[] = []
    bindTemplateCalls({ send: async () => '', written: () => void seen.push('written'), removed: () => void seen.push('removed') })
    // a value off the book's lists is refused here, before any call: no backend code, so it is not a gone template
    templateRefused(new TemplateError('not-found', 'Klingon is not on the list.'))
    templateRefused(refusal(answer({ ok: false, code: 'forbidden', error: 'No.' })))
    expect(seen).toEqual([])
  })

  it('templateRefused: a conflict and a call that never answered re-read the lists, as before', () => {
    const seen: string[] = []
    bindTemplateCalls({ send: async () => '', written: () => void seen.push('written'), removed: () => void seen.push('removed') })
    templateRefused(refusal(answer({ ok: false, code: 'conflict', error: 'Someone else got there first.' })))
    templateRefused(new Error('[UAFetchError] Failed to fetch'))
    expect(seen).toEqual(['written', 'written'])
  })

  it('isNoAnswer: an empty envelope or a call that never landed is no answer; a refusal is an answer, and its code is unchanged', () => {
    const empty = (() => { try { return templateOutcome('') } catch (e) { return e } })()
    expect(empty).toMatchObject({ code: 'failed', message: NO_ANSWER })
    expect(isNoAnswer(empty)).toBe(true)
    const refused = (() => { try { return templateOutcome({ response: { ok: false, code: 'conflict', error: 'Taken.' } }) } catch (e) { return e } })()
    expect(isNoAnswer(refused)).toBe(false)
    expect(isNoAnswer(new Error('[UAFetchError] 504'))).toBe(true)
    expect(isNoAnswer(new TemplateError('failed', NOT_CONNECTED))).toBe(false)
  })
})
