// @vitest-environment happy-dom
// LB-1369. The sign-in page's wait, screen.login.k.before-first-answer: "until the platform says
// which ways in the app has, the right half is one spinning circle labelled Loading, and the brand
// is drawn at once". A `role="status"` element takes its accessible name from aria-label, never
// from its own text, so the visible "Loading…" left the circle with no name at all for a screen
// reader. This test reads the name a screen reader would: the one status in the right half must be
// named Loading, and the card's boxes and Continue must not be there yet.
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

// While the app's sign-in ways are being read, as the SDK reports it.
vi.mock('@unifyapps/app-builder-sdk', () => ({
  useIdentityProviders: () => ({ data: undefined, isLoading: true, isError: false }),
  useIdentityProviderLogin: () => ({
    mutate: () => undefined,
    error: undefined,
    reset: () => undefined,
    isPending: false,
  }),
}))
// The Word pane's and the Google Docs sidebar's own sign-in screens are not this page.
vi.mock('@/word/WordSignIn', () => ({ default: () => null }))
vi.mock('@/gdocs/signIn/GoogleDocsSignIn', () => ({
  default: () => null,
  isGoogleDocsPane: () => false,
}))

import Login from '../Login'

let host: HTMLDivElement
let root: Root
beforeEach(() => {
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  host = document.createElement('div')
  document.body.append(host)
  root = createRoot(host)
})
afterEach(() => {
  act(() => root.unmount())
  host.remove()
})

describe('the sign-in page while it reads the ways in (LB-1369)', () => {
  it('names its one spinner Loading in the right half, with no boxes and no Continue', () => {
    act(() => root.render(createElement(MemoryRouter, null, createElement(Login))))

    // the brand is drawn at once, so the half that waits is the right one
    expect(host.querySelector('.lg-brand')).not.toBeNull()
    const right = host.querySelector('.lg-auth')!
    expect(right).not.toBeNull()

    const statuses = right.querySelectorAll('[role="status"]')
    expect(statuses).toHaveLength(1)
    // what a screen reader hears for a status is its aria-label, not its text
    expect(statuses[0].getAttribute('aria-label')).toBe('Loading')
    // the visible words are kept as they are
    expect(statuses[0].textContent).toBe('Loading…')

    expect(right.querySelector('input')).toBeNull()
    expect(right.textContent).not.toContain('Continue')
    // nothing has failed yet, so no reason is drawn while the ways in are read
    expect(right.querySelector('[role="alert"]')).toBeNull()
  })
})
