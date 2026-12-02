// @vitest-environment happy-dom
// The standard window keys (LB-1331, LB-1640): Tab and Shift+Tab go round the open window and never
// leave it, and on close the focus goes back to the control that opened it, never the page body.
import { act, createElement, useRef, useState, type RefObject } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { useFocusTrap } from './useFocusTrap'

function Win({ onClose, returnTo }: { onClose: () => void; returnTo?: RefObject<HTMLElement | null> }) {
  const ref = useRef<HTMLDivElement>(null)
  useFocusTrap(ref, { returnTo })
  return createElement(
    'div',
    { ref, role: 'dialog', 'aria-label': 'Win' },
    createElement('input', { 'aria-label': 'Search', autoFocus: true }),
    createElement('button', { type: 'button', disabled: true }, 'Dead'),
    createElement('button', { type: 'button', tabIndex: -1 }, 'Row'),
    createElement('button', { type: 'button', onClick: onClose }, 'Cancel'),
  )
}

/** A bar with an opener, and a menu whose row opens the window and then shuts. */
function Bar() {
  const [open, setOpen] = useState(false)
  const [menu, setMenu] = useState(false)
  const back = useRef<HTMLButtonElement>(null)
  return createElement(
    'div',
    null,
    createElement('button', { type: 'button', onClick: () => setOpen(true) }, 'Open'),
    createElement('button', { type: 'button', ref: back }, 'Back here'),
    createElement(
      'span',
      { className: 'plus' },
      createElement('button', { type: 'button', onClick: () => setMenu(true) }, 'Add files'),
      createElement(
        'div',
        { hidden: !menu },
        createElement(
          'button',
          {
            type: 'button',
            onClick: () => {
              setMenu(false)
              setOpen(true)
            },
          },
          'Add from Repository',
        ),
      ),
    ),
    open && createElement(Win, { onClose: () => setOpen(false), returnTo: undefined }),
  )
}

let root: Root
let host: HTMLElement
beforeEach(() => {
  host = document.createElement('div')
  document.body.append(host)
  root = createRoot(host)
})
afterEach(() => {
  vi.restoreAllMocks()
  act(() => root.unmount())
  document.body.innerHTML = ''
})

const button = (name: string) => [...document.querySelectorAll('button')].find((b) => b.textContent === name)!
const tab = (shift = false) => act(() => void document.activeElement!.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab', shiftKey: shift, bubbles: true, cancelable: true })))
const click = (el: HTMLElement) =>
  act(() => {
    el.focus()
    el.click()
  })

describe('useFocusTrap', () => {
  it('keeps Tab and Shift+Tab inside the window, skipping dead and -1 controls', () => {
    act(() => root.render(createElement(Bar)))
    click(button('Open'))
    const search = document.querySelector<HTMLInputElement>('[aria-label="Search"]')!
    search.focus()
    tab(true)
    expect(document.activeElement).toBe(button('Cancel'))
    tab()
    expect(document.activeElement).toBe(search)
  })

  it('brings a focus that fell outside back in on Tab', () => {
    act(() => root.render(createElement(Bar)))
    click(button('Open'))
    button('Back here').focus()
    tab()
    expect(document.activeElement).toBe(document.querySelector('[aria-label="Search"]'))
  })

  it('gives the focus back to the control that opened it on close', () => {
    act(() => root.render(createElement(Bar)))
    click(button('Open'))
    click(button('Cancel'))
    expect(document.querySelector('[role="dialog"]')).toBeNull()
    expect(document.activeElement).toBe(button('Open'))
  })

  it('a menu row whose menu shut gives the focus to the button near it', () => {
    act(() => root.render(createElement(Bar)))
    click(button('Add files'))
    click(button('Add from Repository'))
    expect(button('Add from Repository').closest('[hidden]')).not.toBeNull()
    click(button('Cancel'))
    expect(document.activeElement).toBe(button('Add files'))
  })

  it('a gone opener gives the focus to returnTo', () => {
    function Lib() {
      const [list, setList] = useState(true)
      const [open, setOpen] = useState(false)
      const btn = useRef<HTMLButtonElement>(null)
      return createElement(
        'div',
        null,
        createElement('button', { type: 'button', ref: btn }, 'Prompts'),
        list &&
          createElement(
            'button',
            {
              type: 'button',
              onClick: () => {
                setList(false)
                setOpen(true)
              },
            },
            'Edit',
          ),
        open && createElement(Win, { onClose: () => setOpen(false), returnTo: btn }),
      )
    }
    act(() => root.render(createElement(Lib)))
    click(button('Edit'))
    click(button('Cancel'))
    expect(document.activeElement).toBe(button('Prompts'))
  })

  it('leaves the focus where the host put it on close (the box, after Add to chat)', () => {
    function Host() {
      const [open, setOpen] = useState(false)
      const box = useRef<HTMLButtonElement>(null)
      return createElement(
        'div',
        null,
        createElement('button', { type: 'button', onClick: () => setOpen(true) }, 'Open'),
        createElement('button', { type: 'button', ref: box }, 'Box'),
        open &&
          createElement(Win, {
            onClose: () => {
              box.current!.focus()
              setOpen(false)
            },
          }),
      )
    }
    act(() => root.render(createElement(Host)))
    click(button('Open'))
    click(button('Cancel'))
    expect(document.activeElement).toBe(button('Box'))
  })

  it('opened with no click, the control that had the focus is the opener, not the autoFocus inside', () => {
    let show: (v: boolean) => void = () => {}
    function Keys() {
      const [open, setOpen] = useState(false)
      show = setOpen
      return createElement(
        'div',
        null,
        createElement('button', { type: 'button' }, 'View all'),
        open && createElement(Win, { onClose: () => setOpen(false) }),
      )
    }
    act(() => root.render(createElement(Keys)))
    button('View all').focus()
    const later = Date.now() + 5000
    vi.spyOn(Date, 'now').mockReturnValue(later)
    act(() => show(true))
    expect(document.activeElement).toBe(document.querySelector('[aria-label="Search"]'))
    click(button('Cancel'))
    expect(document.activeElement).toBe(button('View all'))
  })
})
