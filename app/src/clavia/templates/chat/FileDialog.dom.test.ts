// @vitest-environment happy-dom
// The Upload dialog's file name (feat.template-upload.scope.dialog), LB-1662: as the prototype's fileRow
// (template-new.js), a click on the name selects all of it, so typing replaces it, in a box that hugs it.
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { TooltipProvider } from '@/components/ui/tooltip'
import FileDialog from '@/clavia/templates/chat/FileDialog'

vi.mock('sonner', () => ({ toast: Object.assign(vi.fn(), { dismiss: vi.fn() }) }))

let root: Root
let host: HTMLElement

beforeEach(() => {
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  host = document.createElement('div')
  document.body.append(host)
  root = createRoot(host)
})
afterEach(() => {
  act(() => root.unmount())
  document.body.replaceChildren()
})

const onClose = vi.fn()
const open = () => {
  const file = new File(['x'], 'Mutual NDA 2024.docx')
  act(() => root.render(createElement(TooltipProvider, null, createElement(FileDialog, { mode: 'upload', initial: [file], onClose, onGo: () => {} }))))
}
const name = () => document.querySelector<HTMLButtonElement>('.tc-nm')
const box = () => document.querySelector<HTMLInputElement>('.tc-nm-in')
const startEdit = async () => {
  await act(async () => name()!.click())
  return box()!
}
const type = (el: HTMLInputElement, v: string) => {
  const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!
  act(() => {
    set.call(el, v)
    el.dispatchEvent(new Event('input', { bubbles: true }))
  })
}
const key = async (el: HTMLElement, k: string) => {
  await act(async () => {
    el.dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true }))
  })
  await act(async () => {
    await new Promise((r) => setTimeout(r, 200))
  })
}

describe('FileDialog rename', () => {
  it('selects the whole name on a click, in a box sized to the name', async () => {
    open()
    expect(name()!.textContent).toBe('Mutual NDA 2024')
    expect(name()!.getAttribute('title')).toBeNull()
    const b = await startEdit()
    expect(document.activeElement).toBe(b)
    expect([b.selectionStart, b.selectionEnd]).toEqual([0, 'Mutual NDA 2024'.length])
    expect(b.size).toBe('Mutual NDA 2024'.length)
  })

  it('shows the Rename tip when the name is focused by the keyboard', async () => {
    open()
    await act(async () => {
      name()!.focus()
      await new Promise((r) => setTimeout(r, 300))
    })
    const tip = document.querySelector('[data-slot="tooltip-content"]')
    expect(tip?.textContent).toContain('Rename')
  })

  it('Enter keeps the new name', async () => {
    open()
    const b = await startEdit()
    type(b, 'Partner NDA')
    await key(b, 'Enter')
    expect(box()).toBeNull()
    expect(name()!.textContent).toBe('Partner NDA')
  })

  it('Escape puts the old name back and the dialog stays open with its file', async () => {
    onClose.mockClear()
    open()
    const b = await startEdit()
    type(b, 'Partner NDA')
    await key(b, 'Escape')
    expect(box()).toBeNull()
    expect(name()!.textContent).toBe('Mutual NDA 2024')
    expect(document.querySelector('.tc-dlg')).not.toBeNull()
    expect(document.querySelectorAll('.tc-f')).toHaveLength(1)
    expect(onClose).not.toHaveBeenCalled()
    // editing again starts from the old name, not what was typed
    expect((await startEdit()).value).toBe('Mutual NDA 2024')
    await key(box()!, 'Escape')
    // the next Escape, with no name being edited, is the dialog's own
    await key(document.body, 'Escape')
    expect(onClose).toHaveBeenCalledTimes(1)
  })

  it('an empty name puts the old one back', async () => {
    open()
    const b = await startEdit()
    type(b, '   ')
    await key(b, 'Enter')
    expect(name()!.textContent).toBe('Mutual NDA 2024')
    expect((await startEdit()).value).toBe('Mutual NDA 2024')
  })
})
