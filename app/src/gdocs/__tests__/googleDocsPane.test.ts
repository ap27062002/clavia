// @vitest-environment happy-dom
// The Google Docs sidebar's two pages and its tab bar (LB-1077), as the Word pane has them:
// /gdocs is Ask Clavia, /gdocs/playbook the playbook review, the tab bar at the foot switches.
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { sampleDoc } from '../dev/fakeDocs'

const transport = sampleDoc().transport()

vi.mock('@/review/PlaybookReviewScreen', () => ({ default: () => createElement('p', { 'data-screen': 'playbook' }, 'Playbook review') }))
vi.mock('../ask/GoogleAsk', () => ({
  default: ({ transport: given }: { transport: unknown }) => createElement('p', { 'data-screen': 'ask', 'data-has-transport': String(Boolean(given)) }, 'Ask Clavia'),
}))
let sidebarState: { status: string; transport?: unknown } = { status: 'ready', transport }
vi.mock('../useSidebar', () => ({ useSidebar: () => sidebarState }))

const { default: GoogleDocsPane, isPanePath, isPlaybookPath } = await import('../GoogleDocsPane')

;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true

let root: Root
let container: HTMLElement
let path = ''

function Where() {
  path = useLocation().pathname
  return null
}

async function settle() {
  for (let i = 0; i < 5; i++) {
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 0))
    })
  }
}

async function open(at: string) {
  await act(async () => {
    root.render(
      createElement(
        MemoryRouter,
        { initialEntries: [at] },
        createElement(Where),
        createElement(Routes, null, createElement(Route, { path: '/gdocs/*', element: createElement(GoogleDocsPane) })),
      ),
    )
  })
  await settle()
}

const screen = () => container.querySelector('[data-screen]')?.getAttribute('data-screen')
const tabs = () => container.querySelector('nav.word-tabs')
const tab = (name: string) => [...container.querySelectorAll('nav.word-tabs button')].find((button) => button.textContent?.includes(name)) as HTMLButtonElement

beforeEach(() => {
  sidebarState = { status: 'ready', transport }
  container = document.createElement('div')
  document.body.appendChild(container)
  root = createRoot(container)
})

afterEach(() => {
  act(() => root.unmount())
  container.remove()
})

describe('the Google Docs sidebar’s pages', () => {
  it('knows /gdocs and /gdocs/playbook as its own, and nothing else', () => {
    expect(isPanePath('/gdocs')).toBe(true)
    expect(isPanePath('/gdocs/')).toBe(true)
    expect(isPanePath('/gdocs/playbook')).toBe(true)
    expect(isPanePath('/gdocs/elsewhere')).toBe(false)
    expect(isPlaybookPath('/gdocs')).toBe(false)
    expect(isPlaybookPath('/gdocs/playbook/')).toBe(true)
  })

  it('/gdocs is Ask Clavia, on the sidebar’s document, with the tab bar at the foot', async () => {
    await open('/gdocs')
    expect(screen()).toBe('ask')
    expect(container.querySelector('[data-screen]')?.getAttribute('data-has-transport')).toBe('true')
    expect(tabs()?.getAttribute('aria-label')).toBe('Google Docs sidebar')
    expect(tab('Ask Clavia').getAttribute('aria-current')).toBe('page')
    expect(tab('Playbook').getAttribute('aria-current')).toBeNull()
    // the bar sits under the screen, as in the Word pane
    expect(tabs()?.previousElementSibling?.contains(container.querySelector('[data-screen]'))).toBe(true)
  })

  it('the tab bar switches to the playbook review at /gdocs/playbook, and back', async () => {
    await open('/gdocs')
    await act(async () => tab('Playbook').click())
    await settle()
    expect(path).toBe('/gdocs/playbook')
    expect(screen()).toBe('playbook')
    expect(tab('Playbook').getAttribute('aria-current')).toBe('page')
    await act(async () => tab('Ask Clavia').click())
    await settle()
    expect(path).toBe('/gdocs')
    expect(screen()).toBe('ask')
  })

  it('/gdocs/playbook opens on the review', async () => {
    await open('/gdocs/playbook')
    expect(screen()).toBe('playbook')
  })

  it('an unknown /gdocs url goes back to Ask, never out of the sidebar', async () => {
    await open('/gdocs/somewhere')
    expect(path).toBe('/gdocs')
    expect(screen()).toBe('ask')
  })
})

// no listed sidebar said hello (an unlisted parent, or not framed): no token went out, and the
// pane draws neither screen, so a page framing this one cannot drive Clavia through it
describe('the pane with no listed sidebar', () => {
  it('shows the not-connected state, not Ask or the playbook review', async () => {
    sidebarState = { status: 'no-sidebar' }
    for (const at of ['/gdocs', '/gdocs/playbook']) {
      await open(at)
      expect(screen()).toBeUndefined()
      expect(tabs()).toBeNull()
      expect(container.querySelector('[data-gdocs-state="not-connected"]')?.textContent).toMatch(/not connected to Google Docs|not on Clavia.s allowed list/)
    }
  })

  it('draws nothing but the wait while the hello is on its way', async () => {
    sidebarState = { status: 'connecting' }
    await open('/gdocs')
    expect(screen()).toBeUndefined()
    expect(container.querySelector('.cv-ring-words[role="status"]')?.textContent).toBe('Connecting to Google Docs…')
  })
})

describe('the sidebar origin shown when it is not allowed yet', () => {
  it('names the Google sidebar that framed the page when it is not on the list, and nothing otherwise', async () => {
    const { unlistedSidebarOrigin } = await import('../GoogleDocsPane')
    const framedBy = (origin?: string) => ({ location: { ancestorOrigins: origin ? { length: 1, 0: origin } : { length: 0 } } })
    const google = 'https://n-abc123-0lu-script.googleusercontent.com'
    expect(unlistedSidebarOrigin(framedBy(google), [])).toBe(google)
    expect(unlistedSidebarOrigin(framedBy(google), [google])).toBeNull()
    expect(unlistedSidebarOrigin(framedBy('https://evil.example'), [])).toBeNull()
    expect(unlistedSidebarOrigin(framedBy(), [])).toBeNull()
  })
})

describe('any Apps Script sidebar on testing hosts only (2026-11-27)', () => {
  it('QA and localhost take any *-script.googleusercontent.com; production never does', async () => {
    const { sidebarOrigins, ANY_APPS_SCRIPT_SIDEBAR } = await import('../config')
    const { isSidebarOrigin } = await import('../bridge/protocol')
    const someone = 'https://n-abc123-0lu-script.googleusercontent.com'
    const qa = sidebarOrigins({ MODE: 'production' }, 'app-7d0745e1e831-qa.tensor-qa.unifyapps.com')
    expect(qa).toContain(ANY_APPS_SCRIPT_SIDEBAR)
    expect(isSidebarOrigin(someone, qa)).toBe(true)
    expect(isSidebarOrigin('https://evil.example', qa)).toBe(false)
    expect(isSidebarOrigin('https://docs.google.com', qa)).toBe(false)
    expect(isSidebarOrigin(someone, sidebarOrigins({ MODE: 'development' }, 'localhost'))).toBe(true)
    for (const host of ['app-7d0745e1e831.tensor.unifyapps.com', 'legal.example.com', 'tensor-qa.unifyapps.com.evil.example']) {
      const prod = sidebarOrigins({ MODE: 'production' }, host)
      expect(prod).not.toContain(ANY_APPS_SCRIPT_SIDEBAR)
      expect(isSidebarOrigin(someone, prod)).toBe(false)
    }
  })
})
