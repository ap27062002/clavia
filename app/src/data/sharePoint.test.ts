import { describe, expect, it } from 'vitest'
import {
  CONNECTION_CREATED_EVENT_TYPE,
  connectUrl,
  getSharePointBaseUrl,
  normalizeSharePointTenant,
  ownConnection,
  pickerUrl,
  readAccessToken,
  readConnectionCreated,
  readDomain,
  readDriveItem,
  sharePointRow,
  tokenFor,
} from './sharePoint'

describe('ownConnection', () => {
  const rows = [
    { id: 'theirs', name: 'T', appName: 'microsoft_sharepoint', active: true, ownerUserId: 9 },
    { id: 'off', name: 'O', appName: 'microsoft_sharepoint', active: false, ownerUserId: 7 },
    { id: 'drive', name: 'D', appName: 'google_drive', active: true, ownerUserId: 7 },
    { id: 'mine', name: 'M', appName: 'microsoft_sharepoint', active: true, ownerUserId: 7 },
  ]
  it('picks the active SharePoint connection the signed-in person owns', () => {
    expect(ownConnection(rows, '7')).toEqual({ id: 'mine', name: 'M' })
  })
  it('never one someone else owns', () => {
    expect(ownConnection(rows, '8')).toBeUndefined()
  })
  it('none while nobody is signed in', () => {
    expect(ownConnection(rows, undefined)).toBeUndefined()
  })
})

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

describe('the menu row', () => {
  const base = { authMissing: false, loading: false, token: 't', baseUrl: 'https://c.sharepoint.com' }
  it('follows the connection state in the enterprise chat order', () => {
    expect(sharePointRow({ ...base, authMissing: true, loading: true })).toBe('hidden')
    expect(sharePointRow({ ...base, loading: true })).toBe('loading')
    expect(sharePointRow({ ...base, token: undefined, baseUrl: undefined })).toBe('connect')
    expect(sharePointRow({ ...base, baseUrl: undefined })).toBe('misconfigured')
    expect(sharePointRow(base)).toBe('add')
  })
})

describe('connecting', () => {
  it('opens the platform connect popup for SharePoint with OAuth', () => {
    const u = new URL(connectUrl('https://orbit.example.com', 'microsoft_sharepoint'))
    expect(u.pathname).toBe('/runtime-auth/new/microsoft_sharepoint')
    expect(JSON.parse(u.searchParams.get('runTimeConnection')!)).toEqual({ name: 'microsoft_sharepoint', authType: 'OAUTH' })
  })
  it('reads only the connection-created message', () => {
    expect(readConnectionCreated({ type: CONNECTION_CREATED_EVENT_TYPE, connection: { id: 'c1', name: 'SP' } })).toEqual({ id: 'c1', name: 'SP' })
    expect(readConnectionCreated({ type: 'other', connection: { id: 'c1' } })).toBeUndefined()
    expect(readConnectionCreated(null)).toBeUndefined()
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
