import { describe, expect, it } from 'vitest'
import { AUTO, caseSendParams, composerSendParams, isStaleModelPick, modelIdForSend, modelPickKey, modelSendParams, readModelPick, resolveModelPick, writeModelPick } from './modelPick'

const memory = () => {
  const m = new Map<string, string>()
  return {
    m,
    getItem: (k: string) => m.get(k) ?? null,
    setItem: (k: string, v: string) => void m.set(k, v),
    removeItem: (k: string) => void m.delete(k),
  }
}
const broken = {
  getItem: () => {
    throw new Error('blocked')
  },
  setItem: () => {
    throw new Error('blocked')
  },
  removeItem: () => {
    throw new Error('blocked')
  },
}

describe('the model pick', () => {
  it('is kept under a key that names the signed-in person', () => {
    expect(modelPickKey('u1')).toBe('lb.chat.model.u1')
    expect(modelPickKey('u1')).not.toBe(modelPickKey('u2'))
  })

  it('defaults to Auto', () => {
    expect(resolveModelPick(null, ['m1'])).toBe(AUTO)
    expect(resolveModelPick(undefined, [])).toBe(AUTO)
  })

  it('keeps a remembered model the tenant still enables', () => {
    expect(resolveModelPick('m2', ['m1', 'm2'])).toBe('m2')
  })

  it('falls back to Auto when the remembered model is no longer enabled', () => {
    expect(resolveModelPick('gone', ['m1'])).toBe(AUTO)
    expect(resolveModelPick('m1', [])).toBe(AUTO)
  })

  it('clears a kept model only once a read list does not hold it', () => {
    const read = { loading: false, failed: false }
    expect(isStaleModelPick('gone', ['m1'], read)).toBe(true)
    expect(isStaleModelPick('gone', [], read)).toBe(true)
    expect(isStaleModelPick('m1', ['m1'], read)).toBe(false)
    expect(isStaleModelPick('gone', [], { loading: true, failed: false })).toBe(false)
    expect(isStaleModelPick('gone', [], { loading: false, failed: true })).toBe(false)
    expect(isStaleModelPick(null, [], read)).toBe(false)
    expect(isStaleModelPick(AUTO, [], read)).toBe(false)
  })

  it('sends no model for Auto and the id for a picked one', () => {
    expect(modelIdForSend(AUTO)).toBeUndefined()
    expect(modelIdForSend('m1')).toBe('m1')
  })

  it('rides as the request settings the backend reads: the id for a pick, none for Auto', () => {
    expect(modelSendParams('m1')).toEqual({ createCaseParams: { settings: { taskExecutionModel: 'm1' } } })
    // Auto overrides the hidden composer's model with nothing, so the request carries no settings
    const auto = modelSendParams(null)
    expect(auto).toEqual({ createCaseParams: { settings: undefined } })
    expect(JSON.parse(JSON.stringify({ settings: { taskExecutionModel: 'x' }, ...auto.createCaseParams }))).toEqual({})
    // no picker: the send is left as it was
    expect(modelSendParams(undefined)).toEqual({})
  })

  it('merges the model pick and a Create mode into one createCaseParams (LB-1750)', () => {
    // the trap: modelSendParams already returns createCaseParams, so writing a second one keeps only
    // the last and drops the model pick. Both picks land in the SAME object.
    expect(caseSendParams('m1', 'DOCUMENT')).toEqual({
      createCaseParams: { settings: { taskExecutionModel: 'm1' }, messageContext: { create: { type: 'DOCUMENT' } } },
    })
    // auto (null) still clears the model while the Create mode rides
    expect(caseSendParams(null, 'SHEET')).toEqual({
      createCaseParams: { settings: undefined, messageContext: { create: { type: 'SHEET' } } },
    })
    // one pick at a time
    expect(caseSendParams('m1', undefined)).toEqual({ createCaseParams: { settings: { taskExecutionModel: 'm1' } } })
    expect(caseSendParams(undefined, 'PRESENTATION')).toEqual({ createCaseParams: { messageContext: { create: { type: 'PRESENTATION' } } } })
    // neither: the send keeps no createCaseParams at all
    expect(caseSendParams(undefined, undefined)).toEqual({})
  })

  it('builds the same one createCaseParams from a send extra, tools included (LB-1764)', () => {
    const tools = { webSearch: true, deepResearch: false, documentVision: false, enableKnowledge: false, generateImageTool: false }
    // the tool tick rides whether or not a model pick came with it: Build with AI's box has no picker
    expect(composerSendParams({ defaultTools: tools })).toEqual({ createCaseParams: { defaultTools: tools } })
    expect(composerSendParams({ modelId: 'm1', create: 'DOCUMENT', defaultTools: tools })).toEqual({
      createCaseParams: { settings: { taskExecutionModel: 'm1' }, messageContext: { create: { type: 'DOCUMENT' } }, defaultTools: tools },
    })
    // no model picker (the key is absent), so Auto never clears a model that was not picked
    expect(composerSendParams({ create: 'SHEET' })).toEqual({ createCaseParams: { messageContext: { create: { type: 'SHEET' } } } })
    // nothing to carry: the send is left as it was, with no createCaseParams at all
    expect(composerSendParams(undefined)).toEqual({})
    expect(composerSendParams({})).toEqual({})
  })

  it('is remembered per person, and Auto clears it', () => {
    const s = memory()
    writeModelPick('u1', 'm1', s)
    expect(readModelPick('u1', s)).toBe('m1')
    expect(readModelPick('u2', s)).toBeNull()
    writeModelPick('u1', AUTO, s)
    expect(readModelPick('u1', s)).toBeNull()
  })

  it('remembers nothing with no person or a store that throws', () => {
    const s = memory()
    writeModelPick(undefined, 'm1', s)
    expect(s.m.size).toBe(0)
    expect(readModelPick(undefined, s)).toBeNull()
    expect(() => writeModelPick('u1', 'm1', broken)).not.toThrow()
    expect(readModelPick('u1', broken)).toBeNull()
    expect(readModelPick('u1', null)).toBeNull()
  })
})
