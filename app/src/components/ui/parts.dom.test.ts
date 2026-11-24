// @vitest-environment happy-dom
// The cases a review found broken in the design-system parts (prd-work/design-system-plan.md,
// step 2), kept here so they stay fixed.
import { act, createElement as h, useState, type ReactElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, describe, expect, it } from 'vitest'
import { Button } from '@/components/ui/button'
import { Combobox } from '@/components/ui/combobox'
import { DatePicker } from '@/components/ui/date-picker'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Field } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { TooltipProvider } from '@/components/ui/tooltip'

;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true

const roots: Root[] = []
const mount = (element: ReactElement) => {
  const div = document.createElement('div')
  document.body.appendChild(div)
  const root = createRoot(div)
  roots.push(root)
  act(() => root.render(h(TooltipProvider, null, element)))
  return root
}
const click = (el: Element) => act(() => void el.dispatchEvent(new MouseEvent('click', { bubbles: true })))
const key = (el: Element, k: string) => act(() => void el.dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true })))
const calendar = () => document.querySelector('[data-slot=popover-content]')

afterEach(() => {
  act(() => roots.splice(0).forEach((root) => root.unmount()))
  document.body.innerHTML = ''
})

/** A date cell as the request page draws it: the picker lives inside the cell that toggles it. */
function DueCell({ onRowClick }: { onRowClick: () => void }) {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null)
  return h(
    'div',
    { onClick: onRowClick },
    h(
      'button',
      {
        id: 'due',
        onClick: (e: { stopPropagation: () => void; currentTarget: HTMLElement }) => {
          e.stopPropagation()
          const el = e.currentTarget
          setAnchor((a) => (a === el ? null : el))
        },
      },
      'Fri 5 Dec',
      anchor ? h(DatePicker, { anchor, value: new Date(2026, 11, 5), onPick: () => {}, onClose: () => setAnchor(null) }) : null
    )
  )
}

describe('DatePicker', () => {
  it('closes on a press in the Word preview, which the page only sees as the window losing focus to a frame (LB-901)', async () => {
    mount(h(DueCell, { onRowClick: () => {} }))
    click(document.getElementById('due')!)
    expect(calendar()).not.toBeNull()
    // A real browser fires no focusin on the page for a press inside a frame: the page sees only
    // its window blur, with the frame as the active element. Fake exactly that.
    const frame = document.createElement('iframe')
    Object.defineProperty(document, 'activeElement', { configurable: true, get: () => frame })
    try {
      await act(async () => {
        window.dispatchEvent(new Event('blur'))
        await new Promise((resolve) => setTimeout(resolve, 0))
      })
    } finally {
      delete (document as { activeElement?: Element }).activeElement
    }
    expect(calendar()).toBeNull()
  })

  it('keeps its clicks to itself: paging a month neither closes it nor clicks the row behind it', () => {
    let rowClicks = 0
    mount(h(DueCell, { onRowClick: () => rowClicks++ }))
    click(document.getElementById('due')!)
    expect(calendar()).not.toBeNull()
    click(document.querySelector('[aria-label="Next month"]')!)
    expect(calendar()).not.toBeNull()
    expect(rowClicks).toBe(0)
  })

  it('tells screen readers the button opened it', () => {
    mount(h(DueCell, { onRowClick: () => {} }))
    const due = document.getElementById('due')!
    click(due)
    expect(due.getAttribute('aria-expanded')).toBe('true')
  })

  it('picking a day closes it once, without reopening', () => {
    mount(h(DueCell, { onRowClick: () => {} }))
    click(document.getElementById('due')!)
    click(document.querySelectorAll('[role=gridcell]')[10])
    expect(calendar()).toBeNull()
    expect(document.getElementById('due')!.getAttribute('aria-expanded')).toBe('false')
  })
})

describe('DatePicker focus', () => {
  it('after a press elsewhere, leaves focus where that press put it', async () => {
    const wait = () => act(() => new Promise((r) => setTimeout(r, 30)))
    mount(h('div', null, h(DueCell, { onRowClick: () => {} }), h('input', { id: 'other' })))
    const due = document.getElementById('due')!
    due.focus()
    click(due)
    await wait()
    const other = document.getElementById('other')!
    act(() => void other.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })))
    act(() => {
      other.focus()
      other.dispatchEvent(new FocusEvent('focusin', { bubbles: true }))
    })
    click(other)
    await wait()
    expect(calendar()).toBeNull()
    expect(document.activeElement).toBe(other)
  })
})

describe('DatePicker focus while the page saves', () => {
  it('gives focus back once its button is turned on again', async () => {
    const wait = (ms: number) => act(() => new Promise((r) => setTimeout(r, ms)))
    function SavingCell() {
      const [anchor, setAnchor] = useState<HTMLElement | null>(null)
      const [saving, setSaving] = useState(false)
      return h(
        'button',
        {
          id: 'due',
          disabled: saving,
          onClick: (e: { currentTarget: HTMLElement }) => {
            const el = e.currentTarget
            setAnchor((a) => (a === el ? null : el))
          },
        },
        'Due',
        anchor
          ? h(DatePicker, {
              anchor,
              onPick: () => {
                setSaving(true)
                setTimeout(() => setSaving(false), 120)
              },
              onClose: () => setAnchor(null),
            })
          : null
      )
    }
    mount(h(SavingCell))
    const due = document.getElementById('due')!
    due.focus()
    click(due)
    await wait(30)
    click(document.querySelectorAll('[role=gridcell]')[10])
    // short steps, so React commits the page's own update when its save ends
    for (let i = 0; i < 10; i++) await wait(50)
    expect(document.activeElement).toBe(due)
  })
})

describe('Field with a disabled reason', () => {
  it('turns the control off and gives the reason as its description', () => {
    mount(h(Field, { label: 'Counterparty', disabledReason: 'Locked while the review runs' }, h(Input, { id: 'cp' })))
    const input = document.getElementById('cp') as HTMLInputElement
    expect(input.disabled).toBe(true)
    expect(document.getElementById(input.getAttribute('aria-describedby')!)?.textContent).toBe('Locked while the review runs')
  })
})

describe('Menu item with a disabled reason', () => {
  it('is off and shows the reason under its name', () => {
    mount(
      h(
        DropdownMenu,
        { defaultOpen: true },
        h(DropdownMenuTrigger, null, 'Actions'),
        h(DropdownMenuContent, null, h(DropdownMenuItem, { disabledReason: 'Add a counterparty first' }, 'Send for signature'))
      )
    )
    const item = document.querySelector('[data-slot=dropdown-menu-item]')!
    expect(item.hasAttribute('data-disabled')).toBe(true)
    expect(item.textContent).toContain('Add a counterparty first')
  })
})

describe('Button with a disabled reason', () => {
  it('keeps the reason out of its name and reads it once, as the description', () => {
    mount(h(Button, { id: 'b', disabledReason: 'Add a signer first' }, 'Send for signature'))
    const b = document.getElementById('b')!
    expect(b.textContent).toBe('Send for signature')
    expect(document.getElementById(b.getAttribute('aria-describedby')!)?.textContent).toBe('Add a signer first')
    expect(b.getAttribute('aria-disabled')).toBe('true')
  })

  it('ignores clicks and Enter', () => {
    let clicks = 0
    mount(h(Button, { id: 'b', disabledReason: 'Add a signer first', onClick: () => clicks++ }, 'Send'))
    const b = document.getElementById('b')!
    click(b)
    key(b, 'Enter')
    expect(clicks).toBe(0)
  })

  it('does not open a menu on a press', () => {
    mount(
      h(
        DropdownMenu,
        null,
        h(DropdownMenuTrigger, { asChild: true }, h(Button, { id: 'm', disabledReason: 'Only the owner can do this' }, 'More')),
        h(DropdownMenuContent, null, h(DropdownMenuItem, null, 'Delete'))
      )
    )
    const m = document.getElementById('m')!
    act(() => void m.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, button: 0 })))
    expect(m.getAttribute('data-state')).not.toBe('open')
  })

  it('stays the same element, so keeps focus, when its reason comes and goes', () => {
    let setReason: (r?: string) => void = () => {}
    function Holder() {
      const [reason, set] = useState<string | undefined>(undefined)
      setReason = set
      return h(Button, { id: 'b', disabledReason: reason }, 'Send')
    }
    mount(h(Holder))
    const before = document.getElementById('b')!
    before.focus()
    act(() => setReason('Write something first'))
    expect(document.getElementById('b')).toBe(before)
    expect(document.activeElement).toBe(before)
  })
})

describe('Button tooltip', () => {
  it('does not take the tooltip\'s description away when there is no reason', () => {
    mount(h(Button, { id: 'b', tooltip: 'Copy link' }, 'Copy'))
    expect(document.getElementById('b')!.hasAttribute('aria-describedby')).toBe(false)
  })
})

describe('Combobox', () => {
  it('searches the labels people see, not the hidden values', () => {
    mount(
      h(Combobox, {
        options: [
          { value: 'usr-1', label: 'Priya Shah' },
          { value: 'usr-2', label: 'Matt Rivera' },
        ],
        onChange: () => {},
        searchLabel: 'Search people',
      })
    )
    click(document.querySelector('[role=combobox]')!)
    const input = document.querySelector('[cmdk-input]') as HTMLInputElement
    act(() => {
      const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!
      set.call(input, 'usr')
      input.dispatchEvent(new Event('input', { bubbles: true }))
    })
    expect(document.querySelectorAll('[cmdk-item]').length).toBe(0)
  })

  it('says it is required, and keeps two options with the same label apart', () => {
    let picked = ''
    mount(
      h(Combobox, {
        options: [
          { value: 'u1', label: 'Priya Shah' },
          { value: 'u2', label: 'Priya Shah' },
        ],
        onChange: (v: string) => (picked = v),
        searchLabel: 'Search people',
        required: true,
      })
    )
    const trigger = document.querySelector('[role=combobox]')!
    expect(trigger.getAttribute('aria-required')).toBe('true')
    expect(trigger.hasAttribute('aria-controls')).toBe(false)
    click(trigger)
    click(document.querySelectorAll('[cmdk-item]')[1])
    expect(picked).toBe('u2')
  })
})
