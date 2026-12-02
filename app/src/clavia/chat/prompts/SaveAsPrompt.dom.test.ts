// @vitest-environment happy-dom
// Save as prompt on the first-turn bar (proto:chat-input-v1/chat-input.html "Save as prompt"): drawn
// from 20 characters, never docked, gone once the words are a prompt; a click opens the create
// window with the box's words.
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import type { Prompt } from '@/data/prompts'

let library: { body: string }[] = []
let asked: { search: string; enabled: boolean }[] = []
let reading = false
let editor: { startBody?: string; onSaved?: (p: Prompt | null) => void; onClose: () => void } | null = null
vi.mock('./usePromptAccess', () => ({ usePromptAccess: () => ({ allowed: true }) }))
vi.mock('./PromptEditor', () => ({
  default: (props: NonNullable<typeof editor>) => {
    editor = props
    return null
  },
}))
vi.mock('@/data/prompts', async (real) => ({
  ...(await real<typeof import('@/data/prompts')>()),
  usePromptList: (search: string, enabled: boolean) => {
    asked.push({ search, enabled })
    return { pinned: [], rest: library, loading: reading && enabled }
  },
}))

const { default: SaveAsPrompt } = await import('./SaveAsPrompt')
const { SAVE_AS_PROMPT_SEARCH_MS } = await import('./savePromptRules')

const LONG = 'Review the indemnity clause in the attached MSA'
let root: Root
let host: HTMLElement
const draw = (props: { text: string; docked?: boolean; disabled?: boolean; onSaved?: (p: Prompt | null) => void }) =>
  act(() => root.render(createElement('div', { className: 'askbar' }, createElement(SaveAsPrompt, { docked: false, ...props }))))
const button = () => host.querySelector<HTMLButtonElement>('.ask-savep')
// the words rest, and the library is searched for them
const settle = () => act(() => vi.advanceTimersByTime(SAVE_AS_PROMPT_SEARCH_MS))

beforeEach(() => {
  library = []
  asked = []
  reading = false
  editor = null
  vi.useFakeTimers()
  host = document.createElement('div')
  document.body.append(host)
  root = createRoot(host)
})
afterEach(() => {
  act(() => root.unmount())
  document.body.innerHTML = ''
  vi.useRealTimers()
})

describe('Save as prompt', () => {
  it('waits for 20 characters, then shows with the prototype tooltip', () => {
    draw({ text: 'Review the NDA' })
    expect(button()!.classList.contains('is-shown')).toBe(false)
    expect(button()!.getAttribute('aria-hidden')).toBe('true')
    expect(button()!.tabIndex).toBe(-1)

    draw({ text: LONG })
    // hidden until the library was searched for these words
    expect(button()!.classList.contains('is-shown')).toBe(false)
    settle()
    expect(button()!.classList.contains('is-shown')).toBe(true)
    expect(button()!.getAttribute('data-tip')).toBe('Save as prompt')
    expect(button()!.getAttribute('aria-label')).toBe('Save as prompt')
    expect(button()!.tabIndex).toBe(0)
  })

  it('is not drawn on the docked bar', () => {
    draw({ text: LONG, docked: true })
    expect(button()).toBeNull()
  })

  it('stays hidden when the words are already a prompt in the library', () => {
    library = [{ body: LONG }]
    draw({ text: `  ${LONG}  ` })
    expect(button()!.classList.contains('is-shown')).toBe(false)
  })

  it('searches the whole library for the box words, and stays hidden while that read is pending', () => {
    reading = true
    draw({ text: `  ${LONG}  ` })
    expect(asked.at(-1)).toEqual({ search: LONG, enabled: true })
    expect(button()!.classList.contains('is-shown')).toBe(false)
    reading = false
    draw({ text: `  ${LONG}  ` })
    expect(button()!.classList.contains('is-shown')).toBe(true)
  })

  it('shows its tooltip by itself once, after a short wait, for two seconds', () => {
    draw({ text: LONG })
    expect(button()!.classList.contains('is-tip')).toBe(false)
    act(() => vi.advanceTimersByTime(250))
    expect(button()!.classList.contains('is-tip')).toBe(true)
    act(() => vi.advanceTimersByTime(2000))
    expect(button()!.classList.contains('is-tip')).toBe(false)
    // under 20 and back, the box never emptied: no second show
    draw({ text: 'Review the NDA' })
    settle()
    draw({ text: LONG })
    settle()
    act(() => vi.advanceTimersByTime(300))
    expect(button()!.classList.contains('is-tip')).toBe(false)
  })

  it('opens the create window with the words, and goes once they are saved', () => {
    const onSaved = vi.fn()
    draw({ text: `${LONG}  `, onSaved })
    act(() => button()!.click())
    expect(editor?.startBody).toBe(LONG)

    const saved = { id: 'p1', body: LONG } as Prompt
    act(() => editor!.onSaved!(saved))
    expect(onSaved).toHaveBeenCalledWith(saved)
    act(() => editor!.onClose())
    expect(button()!.classList.contains('is-shown')).toBe(false)
  })

  it('does nothing while disabled', () => {
    draw({ text: LONG, disabled: true })
    expect(button()!.disabled).toBe(true)
    act(() => button()!.click())
    expect(editor).toBeNull()
  })
})
