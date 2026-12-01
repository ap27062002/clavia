import { describe, expect, it } from 'vitest'
import { AUTO, modelIdForSend, modelPickKey, readModelPick, resolveModelPick, writeModelPick } from './modelPick'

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

  it('sends no model for Auto and the id for a picked one', () => {
    expect(modelIdForSend(AUTO)).toBeUndefined()
    expect(modelIdForSend('m1')).toBe('m1')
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
