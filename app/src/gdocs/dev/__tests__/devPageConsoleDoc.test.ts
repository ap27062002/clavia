// @vitest-environment happy-dom
// The Google Docs test page (LB-1077) hands its fake doc to the browser console as
// `window.__fakeGoogleDoc`. Under StrictMode a state initializer runs twice and React keeps one
// result, so the doc must be named from the one the page shows, not from inside the initializer.
import { act, createElement as h, StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { describe, expect, it, vi } from 'vitest'

import type { FakeGoogleDoc } from '../fakeDocs'

vi.mock('../../GoogleDocsPane', () => ({
  GoogleDocsPaneFrame: ({ children }: { children: unknown }) => children,
  GoogleDocsPaneScreen: () => null,
}))
vi.mock('../SampleRun', () => ({ default: () => null }))

const { default: GoogleDocsDevPage } = await import('../GoogleDocsDevPage')

;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true

describe('the Google Docs test page’s console handle', () => {
  it('names the doc the page shows, under StrictMode', async () => {
    const container = document.createElement('div')
    document.body.appendChild(container)
    const root = createRoot(container)
    await act(async () => root.render(h(StrictMode, null, h(GoogleDocsDevPage))))
    const doc = (window as unknown as { __fakeGoogleDoc: FakeGoogleDoc }).__fakeGoogleDoc
    doc.selectWords('Each party signs below.')
    const at = doc.selection!.startIndex
    doc.batchUpdate([{ insertText: { location: { index: at, tabId: 't.main' }, text: 'CONSOLE EDIT ' } }], undefined, doc.user)
    // any state change draws the page again from its own doc
    const toggle = [...container.querySelectorAll('button')].find((b) => b.textContent?.startsWith('Sample run'))!
    await act(async () => toggle.dispatchEvent(new MouseEvent('click', { bubbles: true })))
    expect(container.querySelector('article')?.textContent).toContain('CONSOLE EDIT')
    await act(async () => root.unmount())
  })
})
