// @vitest-environment happy-dom
// Add from SharePoint on the organization's connection (dec.2026-11-16.connector-levels), for the
// chat's + menu and the Repository's Upload menu: Connect SharePoint never opens a connect page,
// it opens Settings › Connectors on SharePoint's row, and the token is read only once the
// organization's connection is there. Only the two reads are mocked.
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import type { OrganizationStatus } from '@/data/connectors'

const org = vi.fn<() => { loading: boolean; failed: boolean; answer: OrganizationStatus | undefined }>()
const tokenAsked = vi.fn<(enabled: boolean) => void>()
const token = vi.fn(() => ({ loading: false, failed: false, token: 't', baseUrl: 'https://contoso.sharepoint.com', refetchToken: async () => 't' }))

vi.mock('@/data/organizationConnections', () => ({ useOrganizationConnections: () => org() }))
vi.mock('@/clavia/shared/useSharePointToken', () => ({
  useSharePointToken: (enabled: boolean) => {
    tokenAsked(enabled)
    return token()
  },
}))

const { useSharePoint } = await import('./useSharePoint')
const { useSettingsModal } = await import('@/clavia/settings/settingsStore')

let root: Root
let host: HTMLElement
let got: ReturnType<typeof useSharePoint>
const Probe = () => {
  got = useSharePoint(true)
  return null
}

beforeEach(() => {
  host = document.createElement('div')
  root = createRoot(host)
  useSettingsModal.getState().close()
  tokenAsked.mockReset()
  vi.spyOn(window, 'open').mockReturnValue(null)
})
afterEach(() => {
  act(() => root.unmount())
  vi.restoreAllMocks()
})

const render = () => act(() => root.render(createElement(Probe)))

describe('useSharePoint on the organization connection', () => {
  it('the organization has none: Connect SharePoint opens Settings › Connectors on SharePoint, and no connect page', () => {
    org.mockReturnValue({ loading: false, failed: false, answer: { success: true, sharepoint: false, docusign: true } })
    render()
    expect(got.row).toBe('connect')
    expect(tokenAsked).toHaveBeenLastCalledWith(false)
    act(() => got.connect())
    expect(useSettingsModal.getState()).toMatchObject({ tab: 'connectors', row: 'sharepoint' })
    expect(window.open).not.toHaveBeenCalled()
  })

  it('the organization is connected: the token is read and the picker is offered', () => {
    org.mockReturnValue({ loading: false, failed: false, answer: { success: true, sharepoint: true } })
    render()
    expect(tokenAsked).toHaveBeenLastCalledWith(true)
    expect(got.row).toBe('add')
    expect(got.baseUrl).toBe('https://contoso.sharepoint.com')
  })

  it('a status that could not be read is "SharePoint isn’t available", never Connect', () => {
    org.mockReturnValue({ loading: false, failed: true, answer: undefined })
    render()
    expect(got.row).toBe('unavailable')
    expect(tokenAsked).toHaveBeenLastCalledWith(false)
  })

  it('while the status is read the row is loading', () => {
    org.mockReturnValue({ loading: true, failed: false, answer: undefined })
    render()
    expect(got.row).toBe('loading')
  })
})
