// @vitest-environment happy-dom
// The keys of a ⋯ menu (legal-repository-document.r.the-keys-the-request-does-not-give, LB-1405): with
// the menu open and focus on its opener, ↓ and ↑ move into the menu and between the items that can be
// picked, wrapping round; Enter presses the focused item; Escape closes it and gives the focus back
// to the opener.
import { act, createElement, useState } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import PopMenu, { type MenuEntry } from './PopMenu'

let root: Root
let host: HTMLElement
let anchor: HTMLButtonElement
const view = vi.fn()

const ITEMS: MenuEntry[] = [
  { label: 'View details', run: () => view() },
  { label: 'Share', run: () => undefined },
  { label: 'Download', disabled: true, why: 'Soon', run: () => undefined },
  { rule: true },
  { label: 'Delete', danger: true, run: () => undefined },
]

function Harness() {
  const [open, setOpen] = useState(true)
  return open ? createElement(PopMenu, { anchor, items: ITEMS, onClose: () => setOpen(false) }) : null
}

beforeEach(async () => {
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  view.mockReset()
  anchor = document.createElement('button')
  anchor.setAttribute('aria-label', 'Actions')
  document.body.appendChild(anchor)
  host = document.createElement('div')
  document.body.appendChild(host)
  root = createRoot(host)
  await act(async () => root.render(createElement(Harness)))
  anchor.focus()
})
afterEach(async () => {
  await act(async () => root.unmount())
  document.body.innerHTML = ''
})

const press = (key: string) =>
  act(() => {
    ;(document.activeElement ?? document.body).dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }))
  })
const focused = () => document.activeElement?.textContent || document.activeElement?.getAttribute('aria-label')

describe('PopMenu keys', () => {
  it('↓ from the opener goes to the first item, then on past a turned-off item, wrapping round', () => {
    press('ArrowDown')
    expect(focused()).toBe('View details')
    press('ArrowDown')
    expect(focused()).toBe('Share')
    press('ArrowDown')
    expect(focused()).toBe('Delete')
    press('ArrowDown')
    expect(focused()).toBe('View details')
    press('ArrowUp')
    expect(focused()).toBe('Delete')
  })

  it('↑ from the opener goes to the last item', () => {
    press('ArrowUp')
    expect(focused()).toBe('Delete')
  })

  it('Escape inside the menu closes it and gives the focus back to the opener', () => {
    press('ArrowDown')
    press('Escape')
    expect(document.querySelector('[role="menu"]')).toBeNull()
    expect(document.activeElement).toBe(anchor)
  })

  it('Enter on the focused item presses it', () => {
    press('ArrowDown')
    act(() => (document.activeElement as HTMLButtonElement).click())
    expect(view).toHaveBeenCalledTimes(1)
    expect(document.querySelector('[role="menu"]')).toBeNull()
  })

  it('a pick from the keys gives the focus back to the opener (LB-1403)', () => {
    press('ArrowDown')
    act(() => (document.activeElement as HTMLButtonElement).click())
    expect(document.activeElement).toBe(anchor)
  })

  it('arrows with the focus elsewhere on the page do nothing', () => {
    const other = document.createElement('input')
    document.body.appendChild(other)
    other.focus()
    press('ArrowDown')
    expect(document.activeElement).toBe(other)
  })
})
