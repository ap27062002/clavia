// @vitest-environment happy-dom
// Settings › Connectors since 2026-11-16 (dec.2026-11-16.connector-levels): SharePoint and DocuSign
// are the organization's, with no button and, when not connected, Ask your admin to set this up. for
// everyone; Outlook is the person's own, with Connect when they have none. Connect SharePoint
// elsewhere opens this tab pointing at SharePoint's row. Only the two reads are mocked.
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import type { OrganizationStatus } from '@/data/connectors'
import type { OwnConnectionState } from '@/data/ownConnection'

const org = vi.fn<() => { loading: boolean; failed: boolean; answer: OrganizationStatus | undefined }>()
const own = vi.fn<() => { own: OwnConnectionState; connect: () => void }>()
const ownAsked = vi.fn()

vi.mock('@/data/organizationConnections', () => ({ useOrganizationConnections: () => org() }))
vi.mock('@/clavia/shared/useOwnConnection', () => ({
  useOwnConnection: (appName: string) => {
    ownAsked(appName)
    return own()
  },
}))
// the other tabs' reads are not what this tests
vi.mock('@/data/intakeRecords', () => ({ useCompanyName: () => ({ name: '', loading: false }) }))
vi.mock('@/data/userProfile', () => ({ useUserProfile: () => ({}), useSaveProfileField: () => ({}) }))
vi.mock('@/data/saveSettings', () => ({ useSaveSettingsField: () => ({}) }))
vi.mock('@/data/signedInUser', () => ({ useSignedInUser: () => ({ userId: '7', roleIds: [] }) }))

const { ConnectorsTab } = await import('./SettingsTabs')
const { useSettingsModal } = await import('./settingsStore')

let root: Root
let host: HTMLElement

beforeEach(() => {
  host = document.createElement('div')
  document.body.appendChild(host)
  root = createRoot(host)
  useSettingsModal.getState().close()
})
afterEach(() => {
  act(() => root.unmount())
  host.remove()
})

const render = () => act(() => root.render(createElement(ConnectorsTab)))
const rowOf = (name: string) => [...host.querySelectorAll<HTMLLIElement>('.sm-conn')].find((li) => li.querySelector('.sm-conn-n')?.textContent === name)!

describe('Settings › Connectors (dec.2026-11-16.connector-levels)', () => {
  it('nothing connected: SharePoint and DocuSign ask for the admin with no button, Outlook offers Connect', () => {
    org.mockReturnValue({ loading: false, failed: false, answer: { success: true, sharepoint: false, docusign: false } })
    const connect = vi.fn()
    own.mockReturnValue({ own: 'none', connect })
    render()

    for (const name of ['SharePoint', 'Google Drive', 'OneDrive', 'Dropbox', 'DocuSign']) {
      const row = rowOf(name)
      expect(row.textContent).toContain('Not connected')
      expect(row.textContent).toContain('Ask your admin to set this up.')
      expect(row.querySelector('button')).toBeNull()
    }
    const outlook = rowOf('Outlook')
    expect(outlook.textContent).not.toContain('Ask your admin')
    expect(ownAsked).toHaveBeenCalledWith('microsoft_outlook')
    const button = outlook.querySelector('button')!
    expect(button.textContent).toBe('Connect')
    act(() => button.click())
    expect(connect).toHaveBeenCalledTimes(1)
  })

  it('all connected: six ticks and no button', () => {
    org.mockReturnValue({
      loading: false,
      failed: false,
      answer: { success: true, sharepoint: true, googleDrive: true, oneDrive: true, dropbox: true, docusign: true },
    })
    own.mockReturnValue({ own: 'found', connect: vi.fn() })
    render()
    for (const name of ['Outlook', 'SharePoint', 'Google Drive', 'OneDrive', 'Dropbox', 'DocuSign']) {
      expect(rowOf(name).querySelector('[aria-label="Connected"]')).toBeTruthy()
      expect(rowOf(name).querySelector('button')).toBeNull()
    }
  })

  it('an Outlook answer from the organization status is ignored: Outlook is read from the person alone', () => {
    org.mockReturnValue({ loading: false, failed: false, answer: { success: true, sharepoint: true, docusign: true, outlook: true } as OrganizationStatus })
    own.mockReturnValue({ own: 'none', connect: vi.fn() })
    render()
    expect(rowOf('Outlook').querySelector('[aria-label="Connected"]')).toBeNull()
    expect(rowOf('Outlook').querySelector('button')?.textContent).toBe('Connect')
  })

  it('a lookup that failed offers no Connect, so no second connection is made', () => {
    org.mockReturnValue({ loading: false, failed: true, answer: undefined })
    own.mockReturnValue({ own: 'failed', connect: vi.fn() })
    render()
    expect(host.querySelectorAll('button')).toHaveLength(0)
    expect(rowOf('Outlook').textContent).toContain('Couldn’t check this connection. Try again later.')
  })

  it('opened from Connect SharePoint elsewhere: SharePoint’s row is the one pointed at', () => {
    org.mockReturnValue({ loading: false, failed: false, answer: { success: true, sharepoint: false, docusign: true } })
    own.mockReturnValue({ own: 'found', connect: vi.fn() })
    act(() => useSettingsModal.getState().open('connectors', 'sharepoint'))
    render()
    expect(rowOf('SharePoint').getAttribute('aria-current')).toBe('true')
    expect(rowOf('Outlook').getAttribute('aria-current')).toBeNull()
  })

  it('opened from Connect Dropbox in the + menu: Dropbox’s row is pointed at and asks for the admin', () => {
    org.mockReturnValue({ loading: false, failed: false, answer: { success: true, sharepoint: true, docusign: true } })
    own.mockReturnValue({ own: 'found', connect: vi.fn() })
    act(() => useSettingsModal.getState().open('connectors', 'dropbox'))
    render()
    const row = rowOf('Dropbox')
    expect(row.getAttribute('aria-current')).toBe('true')
    expect(row.textContent).toContain('Ask your admin to set this up.')
    expect(row.querySelector('button')).toBeNull()
  })
})
