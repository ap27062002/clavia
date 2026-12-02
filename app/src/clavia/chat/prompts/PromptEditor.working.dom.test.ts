// @vitest-environment happy-dom
// Write with AI in the prompt window shows the chat box's own working look
// (chat-thread.use-the-prompt-library.r.the-prompt-window-turns-over-for-sharing, LB-1759,
// dec.2026-12-01.write-with-ai-shows-the-improve-prompt-animation): the prompt's words shimmer while
// it works, the box draws the ink at its foot, one wash lands with the written prompt, and none of
// the three under reduced motion. The classes are the chat box's own (composer-plus.css).
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const save = vi.fn()
const aiRun = vi.fn()
const toast = vi.fn()
vi.mock('sonner', () => ({ toast: Object.assign((m: string) => toast(m), { error: (m: string) => toast(m) }) }))
vi.mock('./usePromptAccess', () => ({
  usePromptAccess: () => ({ allowed: true, me: { userId: 'u1', name: 'Roger Bennett', email: 'roger@x.com', workspace: 'UnifyApps' } }),
}))
vi.mock('@/data/callable', () => ({ failureMessage: (_e: unknown, m: string) => m, useCallable: () => ({ call: vi.fn() }) }))
vi.mock('@/data/users', () => ({
  useUserNames: () => ({ names: new Map(), emails: new Map(), loading: false }),
  usePeoplePicker: () => ({ people: [], loading: false, error: null }),
}))
vi.mock('@/data/prompts', async (real) => {
  const React = await import('react')
  return {
    ...(await real<typeof import('@/data/prompts')>()),
    promptEvent: () => undefined,
    usePromptWrites: () => ({ save: (i: unknown) => save(i) }),
    // the real hook goes pending while the call runs, so the window re-renders with working true
    useWriteWithAi: () => {
      const [working, setWorking] = React.useState(false)
      return {
        working,
        run: async (i: unknown) => {
          setWorking(true)
          try {
            return await aiRun(i)
          } finally {
            setWorking(false)
          }
        },
      }
    },
  }
})

const { default: PromptEditor } = await import('./PromptEditor')

let root: Root
const onClose = vi.fn()
const q = <T extends Element = HTMLElement>(s: string) => document.querySelector<T>(s)
const body = () => q<HTMLTextAreaElement>('.prw-bd textarea')!
const ink = () => q('.prw-bd .ask-ink')!
const type = (el: HTMLInputElement | HTMLTextAreaElement, v: string) =>
  act(() => {
    const set = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(el), 'value')!.set!
    set.call(el, v)
    el.dispatchEvent(new Event('input', { bubbles: true }))
  })
const flush = () => act(async () => new Promise((r) => setTimeout(r, 0)))

function mount(motion: boolean) {
  Object.defineProperty(window, 'matchMedia', {
    configurable: true,
    writable: true,
    value: (query: string) => ({ matches: query.includes('prefers-reduced-motion') ? !motion : false, media: query, addEventListener() {}, removeEventListener() {} }),
  })
  const host = document.createElement('div')
  document.body.append(host)
  root = createRoot(host)
  act(() => root.render(createElement(PromptEditor, { startBody: 'Review the NDA.', onClose })))
}

beforeEach(() => {
  save.mockReset().mockResolvedValue({ name: 'x', prompt: null })
  aiRun.mockReset()
  toast.mockReset()
  onClose.mockReset()
})
afterEach(() => {
  act(() => root.unmount())
  document.body.innerHTML = ''
})

describe('the prompt window while Write with AI works', () => {
  it('shimmers the words, draws the ink at the foot, and washes once when they land', async () => {
    mount(true)
    let land: (v: string) => void = () => undefined
    aiRun.mockReturnValue(new Promise<string>((r) => (land = r)))
    act(() => q<HTMLButtonElement>('.prw-aib')!.click())
    type(q<HTMLInputElement>('.prw-pill input')!, 'make it shorter')
    act(() => q<HTMLButtonElement>('.prw-go')!.click())

    expect(body().className).toBe('is-improving')
    expect(ink().className).toBe('ask-ink on')
    expect(body().readOnly).toBe(true)

    await act(async () => {
      land('A shorter prompt.')
      await new Promise((r) => setTimeout(r, 0))
    })
    expect(body().value).toBe('A shorter prompt.')
    expect(body().className).toBe('is-landed')
    expect(ink().className).toBe('ask-ink')
  })

  it('shows none of the three under reduced motion', async () => {
    mount(false)
    let land: (v: string) => void = () => undefined
    aiRun.mockReturnValue(new Promise<string>((r) => (land = r)))
    act(() => q<HTMLButtonElement>('.prw-aib')!.click())
    type(q<HTMLInputElement>('.prw-pill input')!, 'make it shorter')
    act(() => q<HTMLButtonElement>('.prw-go')!.click())

    expect(body().className).toBe('')
    expect(ink().className).toBe('ask-ink')

    await act(async () => {
      land('A shorter prompt.')
      await new Promise((r) => setTimeout(r, 0))
    })
    await flush()
    expect(body().value).toBe('A shorter prompt.')
    expect(body().className).toBe('')
  })
})
