// @vitest-environment happy-dom
// A `{ head: string }` entry draws a small label over the rows after it (the Repository's
// Upload menu "Add from", above SharePoint and Google Drive) and is not itself pickable: it
// gets no `menuitem` role and no click handler, unlike every `{ label }` row around it.
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import PopMenu from './PopMenu'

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

describe('PopMenu, a { head } entry', () => {
  it('renders the label as a plain .menu-h div, not a menuitem, between the rows around it', async () => {
    const anchor = document.createElement('button')
    document.body.appendChild(anchor)
    const run = vi.fn()
    await act(async () => {
      root.render(
        createElement(PopMenu, {
          anchor,
          onClose: () => undefined,
          items: [
            { label: 'Upload Files', run },
            { head: 'Add from' },
            { label: 'SharePoint', disabled: true, why: 'Soon', run: () => undefined },
          ],
        }),
      )
    })
    const heads = [...document.querySelectorAll('.menu-h')]
    expect(heads.map((h) => h.textContent)).toEqual(['Add from'])
    expect(heads[0].getAttribute('role')).toBeNull()
    expect(heads[0].tagName).toBe('DIV')

    const items = [...document.querySelectorAll('[role="menuitem"]')]
    expect(items.map((b) => b.textContent)).toEqual(['Upload Files', 'SharePoint'])

    anchor.remove()
  })
})
