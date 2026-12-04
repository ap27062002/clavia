// @vitest-environment happy-dom
// LB-1776: the Create New Template page's + menu draws the SharePoint row once the company's one
// connection is there, and pressing it opens Microsoft's own picker on that connection
// (screen.create-template-page.source,
// legal-template.describe-name-and-use-files.r.each-file-source-is-one-company-connection).
//
// The company's connection and the picker are faked (as useSharePointSource.dom.test.ts fakes
// them); the real sourceMenu and PopMenu draw the menu. The page's own guard and the Repository
// picker are not what this test is about.
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const sp = vi.hoisted(() => ({ row: 'add' as string, baseUrl: 'https://contoso.sharepoint.com' as string | undefined }))
vi.mock('@/clavia/chat/useSharePoint', () => ({
  useSharePoint: () => ({ row: sp.row, baseUrl: sp.baseUrl, refetchToken: async () => 'token', connect: () => undefined }),
}))
vi.mock('@/clavia/chat/SharePointPicker', async () => {
  const { createElement } = await import('react')
  return { SharePointPicker: ({ baseUrl }: { baseUrl: string }) => createElement('div', { 'data-testid': 'sp-picker', 'data-base': baseUrl }) }
})
vi.mock('@/clavia/chat/RepositoryPicker', async () => {
  const { createElement } = await import('react')
  return { default: () => createElement('div', { 'data-testid': 'repo-picker' }) }
})

const { default: CreateNewTemplatePage } = await import('@/clavia/templates/chat/CreateNewTemplatePage')

let root: Root
let host: HTMLElement

beforeEach(() => {
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  host = document.createElement('div')
  document.body.append(host)
  root = createRoot(host)
  sp.row = 'add'
  sp.baseUrl = 'https://contoso.sharepoint.com'
})
afterEach(() => {
  act(() => root.unmount())
  document.body.replaceChildren()
})

const open = () =>
  act(() =>
    root.render(
      createElement(
        QueryClientProvider,
        { client: new QueryClient({ defaultOptions: { queries: { retry: false }, mutations: { retry: false } } }) },
        createElement(MemoryRouter, null, createElement(CreateNewTemplatePage)),
      ),
    ),
  )
const plus = () => [...document.querySelectorAll<HTMLButtonElement>('button[aria-label="Add"]')][0]!
const items = () => [...document.querySelectorAll('[role="menuitem"]')]
const labels = () => items().map((b) => b.textContent?.trim())
const item = (words: string) => items().find((b) => b.textContent?.includes(words))

describe('Create New Template + menu SharePoint row (LB-1776)', () => {
  it('lists Upload files, Repository and SharePoint, and the row opens the company picker', async () => {
    open()
    await act(async () => plus().click())
    expect(labels()).toContain('SharePoint')
    await act(async () => item('SharePoint')!.click())
    const picker = document.querySelector('[data-testid="sp-picker"]')
    expect(picker).not.toBeNull()
    expect(picker!.getAttribute('data-base')).toBe('https://contoso.sharepoint.com')
  })

  it('greys the row while the connection is read, and leaves it out when the company has none', async () => {
    sp.row = 'unavailable'
    sp.baseUrl = undefined
    open()
    await act(async () => plus().click())
    // LB-1776: a read that failed, or is still running, keeps the row greyed, as the Repository's
    // Upload › Add from does (legal-template.describe-name-and-use-files.r.a-source-being-read-is-greyed)
    const greyed = item('SharePoint isn’t available')
    expect(greyed).toBeTruthy()
    expect(greyed!.getAttribute('aria-disabled')).toBe('true')
    await act(async () => greyed!.click())
    expect(document.querySelector('[data-testid="sp-picker"]')).toBeNull()

    sp.row = 'connect'
    await act(async () => root.render(createElement(
      QueryClientProvider,
      { client: new QueryClient({ defaultOptions: { queries: { retry: false }, mutations: { retry: false } } }) },
      createElement(MemoryRouter, null, createElement(CreateNewTemplatePage)),
    )))
    await act(async () => plus().click())
    expect(labels()).not.toContain('SharePoint')
    expect(labels()).not.toContain('SharePoint isn’t available')
  })
})
