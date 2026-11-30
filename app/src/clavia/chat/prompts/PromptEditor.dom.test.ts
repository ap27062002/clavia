// @vitest-environment happy-dom
// The prompt window as the chat input prototype draws it (proto:chat-input-v1/chat-input.html
// "function openEditor(p,body)"): its words, the share screens in the same window, Escape stepping
// back, the AI pill, and one Save carrying the words, the scope and the people.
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
  useUserNames: () => ({ names: new Map([['u2', 'Matt Rivera']]), emails: new Map([['u2', 'matt@x.com']]), loading: false }),
  usePeoplePicker: () => ({ people: [{ id: 'u2', name: 'Matt Rivera', subtitle: 'matt@x.com' }], loading: false, error: null }),
}))
vi.mock('@/data/prompts', async (real) => ({
  ...(await real<typeof import('@/data/prompts')>()),
  promptEvent: () => undefined,
  usePromptWrites: () => ({ save: (i: unknown) => save(i) }),
  useWriteWithAi: () => ({ working: false, run: (i: unknown) => aiRun(i) }),
}))

const { default: PromptEditor } = await import('./PromptEditor')

let root: Root
const onClose = vi.fn()
const q = <T extends Element = HTMLElement>(s: string) => document.querySelector<T>(s)
const text = (s: string) => q(s)?.textContent ?? ''
const esc = () => act(() => void window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })))
const type = (el: HTMLInputElement | HTMLTextAreaElement, v: string) =>
  act(() => {
    const set = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(el), 'value')!.set!
    set.call(el, v)
    el.dispatchEvent(new Event('input', { bubbles: true }))
  })
const flush = () => act(async () => new Promise((r) => setTimeout(r, 0)))

beforeEach(() => {
  save.mockReset().mockResolvedValue({ name: 'x', prompt: null })
  aiRun.mockReset()
  toast.mockReset()
  onClose.mockReset()
  const host = document.createElement('div')
  document.body.append(host)
  root = createRoot(host)
  act(() => root.render(createElement(PromptEditor, { startBody: 'Review the NDA. Then list the risks.', onClose })))
})
afterEach(() => {
  act(() => root.unmount())
  document.body.innerHTML = ''
})

describe('the prompt window', () => {
  it('opens as New prompt with the prototype words', () => {
    expect(text('.prw-ttl')).toBe('New prompt')
    expect(q<HTMLInputElement>('.prw-nm')!.placeholder).toBe('Name')
    expect(q<HTMLTextAreaElement>('.prw-bd textarea')!.placeholder).toBe('Write the prompt. Use [square brackets] for the parts that change each time.')
    expect(text('.prw-aib')).toBe('Edit with AI')
    expect(text('.prw-shr')).toBe('Only me')
    expect(q('.prw-shr')!.getAttribute('title')).toBe('Nobody else can see it')
    expect([...document.querySelectorAll('.prw-f .prw-cbtn')].map((b) => b.textContent)).toEqual(['Cancel', 'Create'])
  })

  it('turns over to the share screens, and Escape steps back one at a time', () => {
    act(() => q<HTMLButtonElement>('.prw-shr')!.click())
    expect(text('.prw-ttl')).toBe('Who can use this prompt?')
    expect([...document.querySelectorAll('.prw-opt-t b')].map((b) => b.textContent)).toEqual(['Only me', 'Restricted', 'Everyone at UnifyApps'])
    expect(text('.prw-f .prw-cbtn')).toBe('Done')

    act(() => document.querySelectorAll<HTMLButtonElement>('.prw-opt')[1]!.click())
    expect(text('.prw-ttl')).toBe('Restricted')
    expect(text('.prw-gh')).toBe('Who has access')
    expect(text('.prw-acc')).toContain('Roger Bennett (you)')
    expect(text('.prw-acc')).toContain('Owner')
    expect(text('.prw-only')).toBe('Only you can use this prompt for now. Add the people who should have it.')

    esc()
    expect(text('.prw-ttl')).toBe('Who can use this prompt?')
    expect(text('.prw-opt.on b')).toBe('Restricted')
    esc()
    expect(text('.prw-ttl')).toBe('New prompt')
    expect(text('.prw-shr')).toBe('Restricted')
    expect(q('.prw-shr')!.getAttribute('title')).toBe('Nobody yet — choose who')
  })

  it('adds a person from the picker, shows them with a remove, and saves scope and people in one Save', async () => {
    act(() => q<HTMLButtonElement>('.prw-shr')!.click())
    act(() => document.querySelectorAll<HTMLButtonElement>('.prw-opt')[1]!.click())
    act(() => q<HTMLInputElement>('.prw-add input')!.focus())
    act(() => q<HTMLButtonElement>('.prw-dd .prw-pr2')!.click())
    expect(text('.prw-acc')).toContain('Matt Rivera')
    expect(q('.prw-rm')!.getAttribute('aria-label')).toBe('Remove Matt Rivera')

    act(() => q<HTMLButtonElement>('.prw-f .prw-cbtn.pri')!.click()) // Done
    act(() => q<HTMLButtonElement>('.prw-f .prw-cbtn.pri')!.click()) // Done
    expect(text('.prw-shr')).toBe('Restricted · 1')
    type(q<HTMLInputElement>('.prw-nm')!, 'Review the NDA')
    await act(async () => q<HTMLButtonElement>('.prw-f .prw-cbtn.pri')!.click())
    await flush()
    expect(save).toHaveBeenCalledWith(expect.objectContaining({ id: '', name: 'Review the NDA', scope: 'RESTRICTED', people: ['u2'] }))
    expect(toast).toHaveBeenCalledWith('Prompt created.')
    expect(onClose).toHaveBeenCalled()
  })

  it('opens the AI pill in the box, and Escape closes the pill before the window', async () => {
    act(() => q<HTMLButtonElement>('.prw-aib')!.click())
    const ask = q<HTMLInputElement>('.prw-pill input')!
    expect(ask.placeholder).toBe('What should change?')
    aiRun.mockResolvedValue('A shorter prompt.')
    type(ask, 'make it shorter')
    await act(async () => q<HTMLButtonElement>('.prw-go')!.click())
    await flush()
    expect(aiRun).toHaveBeenCalledWith({ mode: 'edit', text: 'make it shorter', body: 'Review the NDA. Then list the risks.' })
    expect(q<HTMLTextAreaElement>('.prw-bd textarea')!.value).toBe('A shorter prompt.')
    expect(toast).toHaveBeenCalledWith('Prompt updated')
    expect(q('.prw-pill')).toBeNull()

    act(() => q<HTMLButtonElement>('.prw-aib')!.click())
    esc()
    expect(q('.prw-pill')).toBeNull()
    expect(onClose).not.toHaveBeenCalled()
  })

  it('Create waits for a name: greyed while the Name is empty, live once one is typed', () => {
    const create = q<HTMLButtonElement>('.prw-f .prw-cbtn.pri')!
    expect(create.disabled).toBe(true)
    type(q<HTMLInputElement>('.prw-nm')!, '   ')
    expect(create.disabled).toBe(true)
    type(q<HTMLInputElement>('.prw-nm')!, 'NDA check')
    expect(create.disabled).toBe(false)
  })

  it('will not save an empty prompt: the box shakes and nothing is sent', async () => {
    type(q<HTMLInputElement>('.prw-nm')!, 'NDA check')
    type(q<HTMLTextAreaElement>('.prw-bd textarea')!, '  ')
    await act(async () => q<HTMLButtonElement>('.prw-f .prw-cbtn.pri')!.click())
    expect(save).not.toHaveBeenCalled()
    expect(q('.prw-bd')!.classList.contains('is-nudged')).toBe(true)
  })
})
