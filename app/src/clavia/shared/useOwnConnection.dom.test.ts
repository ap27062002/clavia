// @vitest-environment happy-dom
// A connection made from Settings › Connectors reaches every other reader of the person's own
// connection, such as Email with Outlook, so its next click opens the modal
// (dec.2026-11-17.outlook-not-connected-snackbar). The lookup answers nothing, as one that has not
// caught up yet; only the lookup, the signed-in person and the popup are mocked.
import { act, createElement, type ReactNode } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

vi.mock('@/data/composerPlatform', () => ({ lookupAnswer: async () => ({ response: { objects: [] } }) }))
vi.mock('@/data/signedInUser', () => ({ useSignedInUser: () => ({ userId: '42' }) }))

const { useOwnConnection } = await import('./useOwnConnection')
const { CONNECTION_CREATED_EVENT_TYPE, OUTLOOK_APP_NAME } = await import('@/data/ownConnection')

let root: Root
let client: QueryClient
const got: Record<string, ReturnType<typeof useOwnConnection>> = {}
const Probe = ({ name }: { name: string }) => {
  got[name] = useOwnConnection(OUTLOOK_APP_NAME, true)
  return null
}
const wrap = (children: ReactNode) => createElement(QueryClientProvider, { client }, children)

beforeEach(() => {
  client = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  root = createRoot(document.createElement('div'))
})
afterEach(() => {
  act(() => root.unmount())
  vi.restoreAllMocks()
})

describe('useOwnConnection shares a connection just made', () => {
  it('Settings connects Outlook; the Email with Outlook reader turns found without a reload', async () => {
    const popup = { closed: false, close: vi.fn() } as unknown as Window
    vi.spyOn(window, 'open').mockReturnValue(popup)
    act(() => root.render(wrap([createElement(Probe, { key: 's', name: 'settings' }), createElement(Probe, { key: 'e', name: 'email' })])))
    await vi.waitFor(() => expect(got.email.own).toBe('none'))
    act(() => got.settings.connect())
    act(() => {
      window.dispatchEvent(new MessageEvent('message', { data: { type: CONNECTION_CREATED_EVENT_TYPE, connection: { id: 'c1', name: 'Outlook' } }, source: popup as unknown as MessageEventSource, origin: window.location.origin }))
    })
    await vi.waitFor(() => {
      expect(got.settings.own).toBe('found')
      expect(got.email.own).toBe('found')
    })
    // a read again, before the lookup catches up, still answers the one just made
    await act(async () => void (await client.refetchQueries({ queryKey: ['own-connection'] })))
    expect(got.email.own).toBe('found')
  })
})
