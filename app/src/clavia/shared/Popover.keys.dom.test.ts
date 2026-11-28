// @vitest-environment happy-dom
// The keys of a card hung from a chip (legal-repository-document.r.the-keys-the-request-does-not-give,
// LB-1404, the Repository's End date menu): with the card open and the focus on its chip, ↓ and ↑ go
// into it; inside, they move between the rows that can be picked, wrapping round; Escape closes it
// and gives the focus back to the chip.
import { act, createElement, useState } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { Popover } from './Menus'

let root: Root
let host: HTMLElement
let chip: HTMLButtonElement

function Harness() {
  const [open, setOpen] = useState(true)
  return open
    ? createElement(
        Popover,
        { anchor: chip, onClose: () => setOpen(false), className: 'mx-fpop', label: 'End date' },
        createElement('button', { className: 'mx-fpop-opt', type: 'button' }, 'Next 30 days'),
        createElement('button', { className: 'mx-fpop-opt', type: 'button', disabled: true }, 'Off'),
        createElement('button', { className: 'mx-fpop-opt', type: 'button' }, 'Custom range…'),
        createElement('input', { 'aria-label': 'box' }),
      )
    : null
}

beforeEach(async () => {
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  chip = document.createElement('button')
  chip.textContent = 'End date'
  document.body.appendChild(chip)
  host = document.createElement('div')
  document.body.appendChild(host)
  root = createRoot(host)
  await act(async () => root.render(createElement(Harness)))
  chip.focus()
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

describe('Popover keys', () => {
  it('↓ from the chip goes to the first row, then past a turned-off row, wrapping round', () => {
    press('ArrowDown')
    expect(focused()).toBe('Next 30 days')
    press('ArrowDown')
    expect(focused()).toBe('Custom range…')
    press('ArrowDown')
    expect(focused()).toBe('Next 30 days')
    press('ArrowUp')
    expect(focused()).toBe('Custom range…')
  })

  it('↑ from the chip goes to the last row', () => {
    press('ArrowUp')
    expect(focused()).toBe('Custom range…')
  })

  it('Escape inside the card closes it and gives the focus back to the chip', () => {
    press('ArrowDown')
    press('Escape')
    expect(document.querySelector('[role="dialog"]')).toBeNull()
    expect(document.activeElement).toBe(chip)
  })

  it('arrows in a text box inside the card stay its own', () => {
    const box = document.querySelector<HTMLInputElement>('input[aria-label="box"]')!
    box.focus()
    press('ArrowDown')
    expect(document.activeElement).toBe(box)
  })
})
