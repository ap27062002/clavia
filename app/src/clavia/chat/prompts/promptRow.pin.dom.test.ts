// @vitest-environment happy-dom
// A pinned prompt's row always shows its solid pin on the right, without hover, while edit and
// delete stay hover-only and an unpinned row shows nothing until it is hovered
// (chat-thread.use-the-prompt-library.r.using-a-prompt-selects-its-first-placeholder, LB-1754).
// The prototype draws it: `#plmenu .pr .acts [data-a="pin"].pinned{visibility:visible}` and
// `#plmenu .pr:has(.pinned) .t1{padding-right:30px}`.
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, describe, expect, it } from 'vitest'
import { TooltipProvider } from '@/components/ui/tooltip'

const { PromptRow } = await import('./PromptLibrary')
const sheet = readFileSync(resolve(__dirname, 'prompts.css'), 'utf8')

;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true

const roots: Root[] = []

function mount(pinned: boolean, divider = false) {
  const el = document.createElement('div')
  document.body.append(el)
  const root = createRoot(el)
  roots.push(root)
  const p = { id: 'p1', name: 'NDA review', body: 'Review the [counterparty] NDA', pinned } as never
  act(() =>
    root.render(
      createElement(
        TooltipProvider,
        null,
        createElement(PromptRow, {
          p,
          i: 0,
          id: 'row-0',
          active: false,
          divider,
          onHover: () => undefined,
          onUse: () => undefined,
          onEdit: () => undefined,
          onDelete: () => undefined,
          onPin: () => undefined,
        }),
      ),
    ),
  )
}

afterEach(() => {
  roots.splice(0).forEach((r) => act(() => r.unmount()))
  document.body.innerHTML = ''
})

describe('the prompt row pin', () => {
  it('marks a pinned row’s pin as on, pressed, and says Unpin', () => {
    mount(true)
    const pin = document.querySelector<HTMLButtonElement>('.prl-act.is-on')!
    expect(pin).not.toBeNull()
    expect(pin.getAttribute('aria-pressed')).toBe('true')
    expect(pin.getAttribute('aria-label')).toBe('Unpin NDA review')
    expect(pin.closest('.prl-acts')).not.toBeNull()
  })

  it('leaves an unpinned row’s pin unmarked and not pressed', () => {
    mount(false)
    const pin = document.querySelector<HTMLButtonElement>('.prl-act[aria-pressed="false"]')!
    expect(pin).not.toBeNull()
    expect(pin.classList.contains('is-on')).toBe(false)
    expect(pin.getAttribute('aria-label')).toBe('Pin NDA review')
  })

  it('draws the divider before the first unpinned row', () => {
    mount(false, true)
    const row = document.querySelector('.prl-row')!
    expect(row.previousElementSibling?.classList.contains('prl-rule')).toBe(true)
  })

  it('keeps the sheet showing the pinned pin without hover, and its 30px name padding', () => {
    // the pin itself leaves the hidden acts group visible
    expect(sheet).toMatch(/\.prl-act\.is-on\s*\{[^}]*visibility:\s*visible/)
    // the row's name leaves room for the pin alone when pinned, and 84px on hover
    expect(sheet).toMatch(/\.prl-row:where\(:has\(\.prl-act\.is-on\)\) \.prl-name\s*\{\s*padding-right:\s*30px/)
    expect(sheet).toMatch(/\.prl-row:hover \.prl-name[^{]*\{[^}]*padding-right:\s*84px/)
  })
})
