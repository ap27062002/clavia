// @vitest-environment happy-dom
// The Publish box on screen (legal-template-version.open-publish-box, legal-template-version.publish).
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { useTemplateStore } from '@/clavia/data/templateStore'
import { publishedVersion } from '@/clavia/data/templates'
import { setLatency } from '@/clavia/templates/api/_shared'
import PublishBox from '@/clavia/templates/page/publish/PublishBox'

const s = () => useTemplateStore.getState()
const tpl = (id: string) => s().templates.find((t) => t.id === id)!
let root: Root
let host: HTMLElement
let anchor: HTMLButtonElement
const onClose = vi.fn()

const open = (id: string) => act(() => root.render(createElement(PublishBox, { t: tpl(id), anchor, onClose })))
const card = () => document.querySelector('.tpl-pub')!
const buttons = () => [...card().querySelectorAll('button')].map((b) => b.textContent)

beforeEach(() => {
  setLatency(0)
  s().reset()
  onClose.mockReset()
  host = document.createElement('div')
  anchor = document.createElement('button')
  document.body.append(host, anchor)
  root = createRoot(host)
})
afterEach(() => {
  act(() => root.unmount())
  host.remove()
  anchor.remove()
})

describe('the Publish box (LB-1452 … LB-1455)', () => {
  it('legal-template-version.open-publish-box.x.nothing-to-publish: "v3 is published" with no button', async () => {
    await open('msa-short')
    expect(card().textContent).toContain('v3 is published')
    expect(card().textContent).toContain('New documents are created from this version. Change it here and publish again when it is ready.')
    expect(buttons()).toEqual([])
  })

  it('Cancel closes the box and changes nothing', async () => {
    await open('mutual-nda')
    expect(buttons()).toEqual(['Cancel', 'Publish v5'])
    await act(async () => card().querySelector<HTMLButtonElement>('button')!.click())
    expect(onClose).toHaveBeenCalled()
    expect(publishedVersion(tpl('mutual-nda'))?.number).toBe(4)
  })

  it('Publish v5 puts v5 in use and closes', async () => {
    await open('mutual-nda')
    expect(card().textContent).toContain('1 suggested change is still waiting. It won’t be in the published version.')
    await act(async () => [...card().querySelectorAll<HTMLButtonElement>('button')][1]!.click())
    await act(async () => {})
    expect(publishedVersion(tpl('mutual-nda'))?.number).toBe(5)
    expect(onClose).toHaveBeenCalled()
  })

  it('a taken name shows the refusal in the box, and the box stays open', async () => {
    s().update('reseller', { name: 'Mutual NDA' })
    await open('reseller')
    await act(async () => [...card().querySelectorAll<HTMLButtonElement>('button')][1]!.click())
    await act(async () => {})
    expect(card().querySelector('[role="alert"]')!.textContent).toBe('Another published template is called Mutual NDA. Rename this one before publishing.')
    expect(onClose).not.toHaveBeenCalled()
    expect(tpl('reseller').status).toBe('draft')
  })
})
