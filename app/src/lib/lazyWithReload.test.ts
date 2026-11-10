// LB-462: a page left open across a publish asked for an old chunk that was gone, and showed
// "Something went wrong" until the person pressed Reload. The page now reloads once by itself,
// and only once per chunk, so a chunk that is really missing still reaches the error screen.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { STALE_CHUNK_RELOAD_KEY, isStaleChunkError, reloadOnceFor } from './lazyWithReload'

const ASK_CHUNK = new TypeError(
  'Failed to fetch dynamically imported module: https://app.test/assets/AskAboutRequest-H5ObT85f.js',
)

function memoryStore() {
  const data = new Map<string, string>()
  return {
    getItem: (k: string) => data.get(k) ?? null,
    setItem: (k: string, v: string) => void data.set(k, v),
  }
}

describe('isStaleChunkError', () => {
  it('knows each browser’s wording for a missing chunk', () => {
    expect(isStaleChunkError(ASK_CHUNK)).toBe(true)
    expect(isStaleChunkError(new TypeError('error loading dynamically imported module: https://app.test/a.js'))).toBe(true)
    expect(isStaleChunkError(new TypeError('Importing a module script failed.'))).toBe(true)
  })
  it('leaves every other error alone', () => {
    expect(isStaleChunkError(new TypeError("Cannot read properties of undefined (reading 'foo')"))).toBe(false)
    expect(isStaleChunkError('Failed to fetch dynamically imported module')).toBe(false)
    expect(isStaleChunkError(undefined)).toBe(false)
  })
})

describe('reloadOnceFor', () => {
  it('reloads the first time a chunk fails, and marks it', () => {
    const store = memoryStore()
    const reload = vi.fn()
    expect(reloadOnceFor(ASK_CHUNK, store, reload)).toBe(true)
    expect(reload).toHaveBeenCalledTimes(1)
    expect(store.getItem(STALE_CHUNK_RELOAD_KEY)).toBe(ASK_CHUNK.message)
  })
  it('does not reload for the same chunk again, so a missing chunk cannot loop', () => {
    const store = memoryStore()
    const reload = vi.fn()
    reloadOnceFor(ASK_CHUNK, store, reload)
    expect(reloadOnceFor(ASK_CHUNK, store, reload)).toBe(false)
    expect(reload).toHaveBeenCalledTimes(1)
  })
  it('reloads again for a different chunk, as after a later publish', () => {
    const store = memoryStore()
    const reload = vi.fn()
    reloadOnceFor(ASK_CHUNK, store, reload)
    const next = new TypeError('Failed to fetch dynamically imported module: https://app.test/assets/AskAboutRequest-Zx81.js')
    expect(reloadOnceFor(next, store, reload)).toBe(true)
    expect(reload).toHaveBeenCalledTimes(2)
  })
  it('does not reload when it cannot remember that it did', () => {
    const reload = vi.fn()
    expect(reloadOnceFor(ASK_CHUNK, null, reload)).toBe(false)
    const broken = {
      getItem: () => null,
      setItem: () => {
        throw new Error('QuotaExceededError')
      },
    }
    expect(reloadOnceFor(ASK_CHUNK, broken, reload)).toBe(false)
    expect(reload).not.toHaveBeenCalled()
  })
})

describe('importWithReload', () => {
  let reload: ReturnType<typeof vi.fn>
  let store: ReturnType<typeof memoryStore>

  beforeEach(() => {
    vi.resetModules()
    reload = vi.fn()
    store = memoryStore()
    vi.stubGlobal('window', { sessionStorage: store, location: { reload } })
  })
  afterEach(() => vi.unstubAllGlobals())

  it('hands back the module when the chunk loads', async () => {
    const { importWithReload } = await import('./lazyWithReload')
    await expect(importWithReload(() => Promise.resolve({ default: 'page' }))).resolves.toEqual({ default: 'page' })
    expect(reload).not.toHaveBeenCalled()
  })

  it('reloads once on a stale chunk and keeps the screen waiting instead of failing', async () => {
    const { importWithReload } = await import('./lazyWithReload')
    const settled = vi.fn()
    importWithReload(() => Promise.reject(ASK_CHUNK)).then(settled, settled)
    await new Promise((r) => setTimeout(r, 0))
    expect(reload).toHaveBeenCalledTimes(1)
    expect(settled).not.toHaveBeenCalled()
  })

  it('lets the second failure of the same chunk reach the error screen', async () => {
    store.setItem(STALE_CHUNK_RELOAD_KEY, ASK_CHUNK.message)
    const { importWithReload } = await import('./lazyWithReload')
    await expect(importWithReload(() => Promise.reject(ASK_CHUNK))).rejects.toBe(ASK_CHUNK)
    expect(reload).not.toHaveBeenCalled()
  })

  it('never reloads for an ordinary error', async () => {
    const { importWithReload } = await import('./lazyWithReload')
    const bug = new TypeError('x is not a function')
    await expect(importWithReload(() => Promise.reject(bug))).rejects.toBe(bug)
    expect(reload).not.toHaveBeenCalled()
  })
})
