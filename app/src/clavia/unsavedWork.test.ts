import { describe, expect, it } from 'vitest'
import { registerUnsavedWork, saveAllUnsavedWork } from './unsavedWork'

describe('saving every open editor before sign out (LB-573)', () => {
  it('saves each open editor, and says so when all of them saved', async () => {
    const saved: string[] = []
    const a = registerUnsavedWork(async () => (saved.push('playbook'), true))
    const b = registerUnsavedWork(async () => (saved.push('document'), true))
    expect(await saveAllUnsavedWork()).toBe(true)
    expect(saved.sort()).toEqual(['document', 'playbook'])
    a()
    b()
  })

  it('says not saved when one editor fails or throws, and still saves the others', async () => {
    let other = false
    const a = registerUnsavedWork(async () => false)
    const b = registerUnsavedWork(async () => (other = true))
    expect(await saveAllUnsavedWork()).toBe(false)
    expect(other).toBe(true)
    a()
    const c = registerUnsavedWork(() => Promise.reject(new Error('offline')))
    expect(await saveAllUnsavedWork()).toBe(false)
    b()
    c()
  })

  it('leaves a closed editor out', async () => {
    const off = registerUnsavedWork(async () => false)
    off()
    expect(await saveAllUnsavedWork()).toBe(true)
  })
})
