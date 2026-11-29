// @vitest-environment happy-dom
// The blocked page's words and its one button (screen.artifact-blocked, screen.artifact-blocked.back,
// LB-1254): the no-access page says the person has no access to this list of rules and asks its owner
// to share it, and the button both kinds draw reads Back to Playbooks and goes to the Playbooks list.
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import ArtifactBlocked from './ArtifactBlocked'

let root: Root
let host: HTMLElement
let path = ''

function Where() {
  path = useLocation().pathname
  return null
}

const draw = (kind: 'access' | 'broken') =>
  act(async () =>
    root.render(
      createElement(
        MemoryRouter,
        { initialEntries: ['/playbooks/some-playbook/details'] },
        createElement(Where),
        createElement(
          Routes,
          null,
          createElement(Route, { path: '*', element: createElement(ArtifactBlocked, { kind }) }),
        ),
      ),
    ),
  )

beforeEach(() => {
  host = document.createElement('div')
  document.body.appendChild(host)
  root = createRoot(host)
  path = ''
})

afterEach(() => {
  act(() => root.unmount())
  host.remove()
})

describe('the blocked page', () => {
  it('says the no-access words and draws Back to Playbooks', async () => {
    await draw('access')
    expect(host.textContent).toContain('You need access to this artifact')
    expect(host.textContent).toContain('You do not have access to this list of rules. Ask its owner to share it.')
    const button = host.querySelector('button')
    expect(button?.textContent?.trim()).toBe('Back to Playbooks')
  })

  it('goes to the Playbooks list when the button is pressed', async () => {
    await draw('broken')
    expect(host.textContent).toContain('This artifact link is broken')
    const button = host.querySelector('button')
    expect(button?.textContent?.trim()).toBe('Back to Playbooks')
    await act(async () => button?.dispatchEvent(new MouseEvent('click', { bubbles: true })))
    expect(path).toBe('/playbooks')
  })
})
