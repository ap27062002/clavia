import { afterEach, describe, expect, it, vi } from 'vitest'
import {
  SHAREPOINT_ROW_TEXT,
  fetchFolderChildren,
  fetchPickedItem,
  getSharePointBaseUrl,
  normalizeSharePointTenant,
  pickerUrl,
  readAccessToken,
  readDomain,
  readDriveItem,
  sharePointRow,
  tokenFor,
  type PickedItem,
} from './sharePoint'

const pickedItem: PickedItem = {
  id: 'item-1',
  name: 'Kestrel',
  parentReference: { driveId: 'drive-1' },
  '@sharePoint.endpoint': 'https://contoso.sharepoint.com',
}

describe('the token and domain', () => {
  it('prefers the top-level token, else the stored one', () => {
    expect(readAccessToken({ accessToken: 'fresh', connectionDetails: { credentials: { credentials: { access_token: 'old' } } } })).toBe('fresh')
    expect(readAccessToken({ connectionDetails: { credentials: { credentials: { access_token: 'old' } } } })).toBe('old')
    expect(readAccessToken(undefined)).toBeUndefined()
  })
  it('reads the domain the person typed when connecting', () => {
    expect(readDomain({ connectionDetails: { userInput: { domain: 'contoso' } } })).toBe('contoso')
  })
})

describe('the tenant', () => {
  it('accepts a name, a host or an address', () => {
    expect(normalizeSharePointTenant('contoso')).toBe('contoso')
    expect(normalizeSharePointTenant('contoso.sharepoint.com')).toBe('contoso')
    expect(normalizeSharePointTenant('https://contoso.sharepoint.com/')).toBe('contoso')
  })
  it('refuses anything else, so the token goes nowhere else', () => {
    expect(normalizeSharePointTenant('evil.com/x')).toBeUndefined()
    expect(getSharePointBaseUrl('contoso.evil.com')).toBeUndefined()
    expect(getSharePointBaseUrl(undefined)).toBeUndefined()
    expect(getSharePointBaseUrl('contoso')).toBe('https://contoso.sharepoint.com')
  })
})

describe('the menu row, on the organization\'s connection (dec.2026-11-16.connector-levels)', () => {
  const base = { loading: false, organization: 'connected', token: 't', baseUrl: 'https://c.sharepoint.com' } as const
  it('follows the organization connection in the enterprise chat order', () => {
    expect(sharePointRow({ ...base, loading: true })).toBe('loading')
    expect(sharePointRow({ ...base, organization: 'not-connected', token: undefined, baseUrl: undefined })).toBe('connect')
    expect(sharePointRow({ ...base, baseUrl: undefined })).toBe('misconfigured')
    expect(sharePointRow(base)).toBe('add')
  })
  it('offers Connect SharePoint only when the organization has none', () => {
    // connected but the token automation gives no token: never Connect
    expect(sharePointRow({ ...base, token: undefined, baseUrl: undefined })).toBe('unavailable')
    // the status could not be read: we do not know the organization has none
    expect(sharePointRow({ ...base, organization: 'failed', token: undefined, baseUrl: undefined })).toBe('unavailable')
    expect(SHAREPOINT_ROW_TEXT.unavailable).toBe('SharePoint isn’t available')
    expect(SHAREPOINT_ROW_TEXT.connect).toBe('Connect SharePoint')
  })
  it('the Add menu row reads SharePoint, as Google Drive, OneDrive and Dropbox read their names', () => {
    expect(SHAREPOINT_ROW_TEXT.add).toBe('SharePoint')
    expect(SHAREPOINT_ROW_TEXT.loading).toBe('SharePoint')
  })
})

describe('the picker', () => {
  it('opens on the tenant with files only and the slots left', () => {
    const u = new URL(pickerUrl('https://c.sharepoint.com', 'http://localhost', true, 28))
    expect(u.pathname).toBe('/_layouts/15/FilePicker.aspx')
    const o = JSON.parse(u.searchParams.get('filePicker')!)
    expect(o.selection).toEqual({ mode: 'multiple', maximumCount: 28 })
    expect(o.typesAndSources).toEqual({ mode: 'files', pivots: { oneDrive: false, recent: false } })
    expect(o.messaging).toEqual({ origin: 'http://localhost', channelId: 'ua-sharepoint-picker' })
  })
  it('hands the token only to the tenant and its OneDrive', () => {
    const b = 'https://c.sharepoint.com'
    expect(tokenFor('https://c.sharepoint.com/sites/x', b, 't')).toBe('t')
    expect(tokenFor('https://c-my.sharepoint.com/', b, 't')).toBe('t')
    expect(tokenFor('https://graph.microsoft.com', b, 't')).toBe('')
    expect(tokenFor('not a url', b, 't')).toBe('')
  })
  it('opens on files and folders together for the Repository (add-from-connection, LB-731)', () => {
    const u = new URL(pickerUrl('https://c.sharepoint.com', 'http://localhost', true, 500, 'all'))
    const o = JSON.parse(u.searchParams.get('filePicker')!)
    expect(o.typesAndSources).toEqual({ mode: 'all', pivots: { oneDrive: false, recent: false } })
  })
})

describe('fetchPickedItem / fetchFolderChildren (the Repository add-from-connection, LB-731)', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('tells a file apart from a folder', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({ ok: true, json: () => Promise.resolve({ name: 'a.pdf', size: 3, file: {}, '@content.downloadUrl': 'https://d', lastModifiedDateTime: '2026-01-01T00:00:00Z' }) }),
    )
    const got = await fetchPickedItem(pickedItem, 'token', new AbortController().signal)
    expect(got).toEqual({ kind: 'file', meta: { name: 'a.pdf', size: 3, mimeType: undefined, downloadUrl: 'https://d', lastModified: Date.parse('2026-01-01T00:00:00Z') } })
  })

  it('a folder facet answers kind folder, not a file', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, json: () => Promise.resolve({ name: 'Kestrel', folder: { childCount: 4 } }) }))
    expect(await fetchPickedItem(pickedItem, 'token', new AbortController().signal)).toEqual({ kind: 'folder' })
  })

  it('something with neither a file nor a folder facet is other', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, json: () => Promise.resolve({ name: 'deleted' }) }))
    expect(await fetchPickedItem(pickedItem, 'token', new AbortController().signal)).toEqual({ kind: 'other' })
  })

  it('a failed read throws, named for the item', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false }))
    await expect(fetchPickedItem(pickedItem, 'token', new AbortController().signal)).rejects.toMatchObject({ failure: 'downloadFailed', fileName: 'Kestrel' })
  })

  it("reads a folder's immediate children", async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, json: () => Promise.resolve({ value: [{ name: 'a.pdf' }, { name: 'b.docx' }] }) }))
    expect(await fetchFolderChildren(pickedItem, 'token', new AbortController().signal)).toEqual([{ name: 'a.pdf' }, { name: 'b.docx' }])
  })

  it('no children array: an empty list, not a throw', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, json: () => Promise.resolve({}) }))
    expect(await fetchFolderChildren(pickedItem, 'token', new AbortController().signal)).toEqual([])
  })
})

describe('readDriveItem', () => {
  it('reads what an upload needs', () => {
    expect(
      readDriveItem({ name: 'a.pdf', size: 3, file: { mimeType: 'application/pdf' }, lastModifiedDateTime: '2026-01-01T00:00:00Z', '@content.downloadUrl': 'https://d' }),
    ).toEqual({ name: 'a.pdf', size: 3, mimeType: 'application/pdf', downloadUrl: 'https://d', lastModified: Date.parse('2026-01-01T00:00:00Z') })
  })
  it('refuses an item with no download link', () => {
    expect(readDriveItem({ name: 'a.pdf', size: 3 })).toBeUndefined()
    expect(readDriveItem('x')).toBeUndefined()
  })
})
