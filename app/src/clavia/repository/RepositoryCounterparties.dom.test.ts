// @vitest-environment happy-dom
// LB-893: an editable Counterparty with no names yet must read as a greyed "Set" placeholder,
// the same way every other empty Document Field does — not the blue "Add counterparty" link,
// which the PM (Hitansh Chandra) called out as the wrong look for an empty value. Clicking it
// opens the same free-form box the field always had, so the first name is typed and saved the
// same way a later one is. There is never an "Add counterparty" (Hitansh Chandra, 17 Nov: "we
// should not see the Add Counterparty button at all"). A Viewer (readOnly) keeps the plain "—" with no action at all.
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { CounterpartyNames } from './RepositoryCounterparties'

let root: Root
let host: HTMLElement
const onSave = vi.fn()

async function render(props: Partial<Parameters<typeof CounterpartyNames>[0]> = {}) {
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  host = document.createElement('div')
  document.body.appendChild(host)
  root = createRoot(host)
  await act(async () => {
    root.render(createElement(CounterpartyNames, { names: [], onSave, ...props }))
  })
}

beforeEach(() => {
  onSave.mockClear()
})
afterEach(async () => {
  await act(async () => root.unmount())
  host.remove()
  document.body.innerHTML = ''
})

describe('an editable Counterparty: one name, a greyed Set when empty (LB-893)', () => {
  it('reads as a greyed "Set" placeholder, not the "Add counterparty" link', async () => {
    await render()
    expect(host.textContent).toBe('Set')
    expect(host.querySelector('.rp-cpn-add')).toBeNull()
    const none = host.querySelector<HTMLElement>('.rqv-none')!
    expect(none.textContent).toBe('Set')
    expect(none.closest('button')).not.toBeNull()
  })

  it('opens the same free-form box on click, and Save adds the first name', async () => {
    await render()
    const btn = host.querySelector<HTMLButtonElement>('button')!
    await act(async () => btn.click())
    const input = document.querySelector<HTMLInputElement>('.cv-txm input[aria-label="Counterparty"]')!
    expect(input).not.toBeNull()
    const setValue = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!
    await act(async () => {
      setValue.call(input, 'Acme Co')
      input.dispatchEvent(new Event('input', { bubbles: true }))
    })
    const save = document.querySelector<HTMLButtonElement>('.cv-txm-ok')!
    await act(async () => save.click())
    expect(onSave).toHaveBeenCalledWith(['Acme Co'])
  })

  it('with one name, or several already saved, there is no "Add counterparty" and no "Set"', async () => {
    await render({ names: ['Acme Co'] })
    for (const names of [['Acme Co'], ['Acme Co', 'Beta LLC']]) {
      await act(async () => root.render(createElement(CounterpartyNames, { names, onSave })))
      expect(host.textContent).not.toMatch(/Add counterparty/)
      expect(host.querySelector('.rp-cpn-add')).toBeNull()
      expect(host.querySelector('.rqv-none')).toBeNull()
      expect(host.querySelectorAll('.rp-cpn-name')).toHaveLength(names.length)
    }
  })

  it('the × on the only name leaves the greyed "Set" again', async () => {
    await render({ names: ['Acme Co'] })
    await act(async () => host.querySelector<HTMLButtonElement>('.rp-cpn-x')!.click())
    expect(onSave).toHaveBeenCalledWith([])
    await act(async () => root.render(createElement(CounterpartyNames, { names: [], onSave })))
    expect(host.textContent).toBe('Set')
  })

  it('a Viewer sees plain words, never a placeholder action, however many names there are', async () => {
    await render({ readOnly: true })
    expect(host.querySelector('button')).toBeNull()
    expect(host.textContent).toBe('—')
  })
})
