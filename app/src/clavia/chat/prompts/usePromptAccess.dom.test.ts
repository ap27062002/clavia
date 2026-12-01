// @vitest-environment happy-dom
// Prompts are for every signed-in person, whatever their role (the PM, 2026-12-01: "any role can
// create and edit prompts"); a NOT_ALLOWED from the server still hides them.
import { act, createElement } from 'react'
import { createRoot } from 'react-dom/client'
import { describe, expect, it, vi } from 'vitest'

let me: { loading: boolean; userId?: string; access?: string } = { loading: false }
let refused = false
vi.mock('@/data/signedInUser', () => ({ useSignedInUser: () => me }))
vi.mock('@/data/prompts', () => ({ useLibraryRefused: () => refused }))

const { usePromptAccess } = await import('./usePromptAccess')

function allowedFor(): boolean {
  let out = false
  function Probe() {
    out = usePromptAccess().allowed
    return null
  }
  const root = createRoot(document.createElement('div'))
  act(() => root.render(createElement(Probe)))
  act(() => root.unmount())
  return out
}

;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true

describe('who sees Prompts', () => {
  it('is every signed-in person, on the business side too', () => {
    me = { loading: false, userId: 'u1', access: 'non-legal' }
    refused = false
    expect(allowedFor()).toBe(true)
  })
  it('is nobody while the person is still loading, or with no person', () => {
    me = { loading: true, userId: 'u1' }
    expect(allowedFor()).toBe(false)
    me = { loading: false }
    expect(allowedFor()).toBe(false)
  })
  it('is nobody once the server refused the library', () => {
    me = { loading: false, userId: 'u1' }
    refused = true
    expect(allowedFor()).toBe(false)
  })
})
