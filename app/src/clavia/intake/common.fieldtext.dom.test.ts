// @vitest-environment happy-dom
// LB-872: FieldText's `allowEmpty` is an opt-in only the Repository's custom fields use — a
// cleared box can be saved, clearing the field. Intake's own fields never pass it, and must keep
// refusing an empty save exactly as before (common.tsx's "NO CLEAR" doc comment on FieldText).
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { FieldText } from './common'

let root: Root
let host: HTMLElement
beforeEach(() => {
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  host = document.createElement('div')
  document.body.appendChild(host)
  root = createRoot(host)
})
afterEach(async () => {
  await act(async () => root.unmount())
  host.remove()
  document.body.innerHTML = ''
})

const saveBtn = () => document.querySelector<HTMLButtonElement>('.cv-txm-ok')
const input = () => document.querySelector<HTMLInputElement>('.cv-txm-in')
const setValue = (el: HTMLInputElement, text: string) => {
  const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!
  setter.call(el, text)
  el.dispatchEvent(new Event('input', { bubbles: true }))
}

async function openAndEmpty(onSave: (v: string) => void, allowEmpty?: boolean) {
  await act(async () => {
    root.render(createElement(FieldText, { value: 'Software', label: 'Purpose', allowEmpty, onSave }))
  })
  const open = host.querySelector<HTMLButtonElement>('button')!
  await act(async () => open.click())
  await act(async () => setValue(input()!, ''))
}

describe('FieldText: Intake keeps no-clear, the Repository can opt into allowEmpty (LB-872)', () => {
  it('without allowEmpty (every Intake field): Save stays off for an emptied box, exactly as before', async () => {
    const onSave = vi.fn()
    await openAndEmpty(onSave)
    expect(saveBtn()!.disabled).toBe(true)
    await act(async () => saveBtn()!.click())
    expect(onSave).not.toHaveBeenCalled()
  })

  it('with allowEmpty: Save turns on for an emptied box, and saves the empty value', async () => {
    const onSave = vi.fn()
    await openAndEmpty(onSave, true)
    expect(saveBtn()!.disabled).toBe(false)
    await act(async () => saveBtn()!.click())
    expect(onSave).toHaveBeenCalledWith('')
  })

  it('with allowEmpty: Save still stays off for an UNCHANGED value, same as always', async () => {
    const onSave = vi.fn()
    await act(async () => {
      root.render(createElement(FieldText, { value: 'Software', label: 'Purpose', allowEmpty: true, onSave }))
    })
    const open = host.querySelector<HTMLButtonElement>('button')!
    await act(async () => open.click())
    // no change at all
    expect(saveBtn()!.disabled).toBe(true)
  })
})
