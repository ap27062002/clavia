// @vitest-environment happy-dom
// No key confirms a prompt delete: Return does nothing anywhere on the card, Space presses nothing
// on Delete, and Space on Cancel still presses Cancel
// (feat.chat-composer.scope.delete-takes-no-key, chat-thread.use-the-prompt-library.r.no-key-confirms-a-prompt-delete).
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, describe, expect, it, vi } from 'vitest'

const remove = vi.fn(() => Promise.resolve(true))
vi.mock('@/data/prompts', async (real) => ({
  ...(await real<typeof import('@/data/prompts')>()),
  promptEvent: () => undefined,
  usePromptWrites: () => ({ remove }),
}))

const { default: DeletePromptCard } = await import('./DeletePromptCard')

const roots: Root[] = []
const mount = () => {
  const el = document.createElement('div')
  document.body.append(el)
  const root = createRoot(el)
  roots.push(root)
  const prompt = { id: 'p1', name: 'NDA review', body: 'Review the NDA', kind: 'own' } as never
  act(() => root.render(createElement(DeletePromptCard, { prompt, onClose: () => undefined })))
}
const buttons = () => {
  const all = [...document.querySelectorAll<HTMLButtonElement>('.prd-r button')]
  return { cancel: all[0], del: all[1] }
}
const press = (el: HTMLElement, key: string) => {
  const e = new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true })
  act(() => void el.dispatchEvent(e))
  return e.defaultPrevented
}

afterEach(() => {
  roots.splice(0).forEach((r) => act(() => r.unmount()))
  document.body.innerHTML = ''
  remove.mockClear()
})

describe('the delete card keys', () => {
  it('blocks Return on both buttons', () => {
    mount()
    const { cancel, del } = buttons()
    expect(cancel.textContent).toContain('Cancel')
    expect(press(cancel, 'Enter')).toBe(true)
    expect(press(del, 'Enter')).toBe(true)
    expect(remove).not.toHaveBeenCalled()
  })

  it('blocks Space on Delete only, so Space can still press Cancel', () => {
    mount()
    const { cancel, del } = buttons()
    expect(press(del, ' ')).toBe(true)
    expect(press(cancel, ' ')).toBe(false)
    expect(remove).not.toHaveBeenCalled()
  })
})
