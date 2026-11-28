// @vitest-environment happy-dom
// A playbook still opening can be closed (canvas.close.k.input-while-busy, LB-1167): the opening frame in
// the canvas shows Close; pressing it closes the canvas at once and, for one opened over the list, goes
// to the Playbooks list (canvas.close.r.a-canvas-opened-from-a-list-closes-back-to-the-list). The link
// page's frame has none: Home or Back is its way out.
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { useArtifactStore } from '@/clavia/artifact/artifactStore'
import { playbookArtifact } from '@/clavia/artifact/getArtifactState'
import PlaybookOpening from './PlaybookOpening'

let root: Root
let host: HTMLElement
let path = ''

function Where() {
  path = useLocation().pathname
  return null
}

const draw = (at: string, closable = true) =>
  act(async () =>
    root.render(
      createElement(
        MemoryRouter,
        { initialEntries: [at] },
        createElement(Where),
        createElement(Routes, null, createElement(Route, { path: '*', element: createElement(PlaybookOpening, { closable }, 'Opening the playbook…') })),
      ),
    ),
  )
const closeBtn = () => host.querySelector<HTMLButtonElement>('button[aria-label="Close"]')

beforeEach(() => {
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  host = document.createElement('div')
  document.body.appendChild(host)
  root = createRoot(host)
})
afterEach(async () => {
  await act(async () => root.unmount())
  document.body.innerHTML = ''
  useArtifactStore.getState().close()
})

describe('PlaybookOpening Close', () => {
  it('closes a playbook opened over the list at once and goes to the Playbooks list', async () => {
    useArtifactStore.getState().openArtifact(playbookArtifact('pb-1'), { route: '/playbooks/pb-1', full: true, fromList: true })
    await draw('/playbooks/pb-1')
    expect(closeBtn()).not.toBeNull()
    await act(async () => closeBtn()!.click())
    expect(useArtifactStore.getState().open).toBeNull()
    expect(path).toBe('/playbooks')
  })

  it('closes one beside a chat and stays on the chat', async () => {
    useArtifactStore.getState().openArtifact(playbookArtifact('pb-1'), { route: '/chat/c/x' })
    await draw('/chat/c/x')
    await act(async () => closeBtn()!.click())
    expect(useArtifactStore.getState().open).toBeNull()
    expect(path).toBe('/chat/c/x')
  })

  it('shows no Close on the link page, nor where the caller does not ask for one', async () => {
    useArtifactStore.getState().openArtifact(playbookArtifact('pb-1'), { route: '/playbooks/n/details', full: true, published: true, page: true })
    await draw('/playbooks/n/details')
    expect(closeBtn()).toBeNull()
    useArtifactStore.getState().openArtifact(playbookArtifact('pb-1'), { route: '/playbooks/pb-1', full: true, fromList: true })
    await draw('/playbooks/pb-1', false)
    expect(closeBtn()).toBeNull()
  })
})
