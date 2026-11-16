import { afterEach, describe, expect, it, vi } from 'vitest'
import {
  CONNECTION_CREATED_EVENT_TYPE,
  CONNECTION_MAX_PAGES,
  SHAREPOINT_ROW_TEXT,
  connectUrl,
  fetchFolderChildren,
  fetchPickedItem,
  findOwnConnection,
  getSharePointBaseUrl,
  normalizeSharePointTenant,
  ownConnection,
  ownConnectionsQuery,
  pickerUrl,
  readAccessToken,
  readConnectionCreated,
  readConnectionRows,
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

describe('the CONNECTION lookup (LB-478)', () => {
  it('reads each connection from the top of the object, not from properties', () => {
    const answer = {
      response: {
        objects: [
          { id: 'mine', name: 'M', appName: 'microsoft_sharepoint', active: true, ownerUserId: 7 },
          { properties: { id: 'nested', appName: 'microsoft_sharepoint', active: true, ownerUserId: 7 } },
          'not a row',
        ],
      },
    }
    const rows = readConnectionRows(answer)
    expect(rows).toHaveLength(2)
    expect(ownConnection(rows, '7')).toEqual({ id: 'mine', name: 'M' })
    expect(ownConnection([rows[1]], '7')).toBeUndefined()
    expect(readConnectionRows(undefined)).toEqual([])
    expect(readConnectionRows({ response: {} })).toEqual([])
  })
  it('asks only for the signed-in person\'s own active SharePoint connections, a page at a time', () => {
    expect(ownConnectionsQuery('7', 100)).toEqual({
      type: 'ByQuery',
      lookupType: 'CONNECTION',
      options: {},
      filter: {
        op: 'AND',
        values: [
          { field: 'oUId', op: 'EQUAL', values: [7] },
          { field: 'appName', op: 'EQUAL', values: ['microsoft_sharepoint'] },
          { field: 'active', op: 'EQUAL', values: [true] },
        ],
      },
      page: { limit: 50, offset: 100 },
    })
  })
  it('sends a numeric user id as a number, which is the only way the lookup matches it', () => {
    expect(ownConnectionsQuery('116396', 0).filter.values[0].values).toEqual([116396])
    expect(ownConnectionsQuery('u-7', 0).filter.values[0].values).toEqual(['u-7'])
  })
})

describe('findOwnConnection', () => {
  const someone = (i: number) => ({ id: `c${i}`, name: `C${i}`, appName: 'microsoft_sharepoint', active: true, ownerUserId: 9 })
  const pager = (rows: object[]) => {
    const asked: number[] = []
    const readPage = async (offset: number, limit: number) => {
      asked.push(offset)
      return rows.slice(offset, offset + limit)
    }
    return { readPage, asked }
  }

  it('finds the person\'s own connection past the first 50', async () => {
    const rows = [...Array.from({ length: 51 }, (_, i) => someone(i)), { id: 'mine', name: 'M', appName: 'microsoft_sharepoint', active: true, ownerUserId: 7 }]
    const { readPage, asked } = pager(rows)
    expect(await findOwnConnection(readPage, '7')).toEqual({ id: 'mine', name: 'M' })
    expect(asked).toEqual([0, 50])
  })
  it('stops at the first page that has it', async () => {
    const { readPage, asked } = pager([{ id: 'mine', name: 'M', appName: 'microsoft_sharepoint', active: true, ownerUserId: 7 }, ...Array.from({ length: 60 }, (_, i) => someone(i))])
    expect(await findOwnConnection(readPage, '7')).toEqual({ id: 'mine', name: 'M' })
    expect(asked).toEqual([0])
  })
  it('never hands back someone else\'s, even when the lookup ignores the owner filter', async () => {
    const { readPage, asked } = pager(Array.from({ length: 52 }, (_, i) => someone(i)))
    expect(await findOwnConnection(readPage, '7')).toBeUndefined()
    expect(asked).toEqual([0, 50])
  })
  it('none on an empty answer, and nothing is read while nobody is signed in', async () => {
    const { readPage, asked } = pager([])
    expect(await findOwnConnection(readPage, '7')).toBeUndefined()
    expect(asked).toEqual([0])
    const unsigned = pager([someone(1)])
    expect(await findOwnConnection(unsigned.readPage, undefined)).toBeUndefined()
    expect(unsigned.asked).toEqual([])
  })
  it('stops after a bounded number of full pages', async () => {
    let calls = 0
    const always = async (_: number, limit: number) => {
      calls++
      return Array.from({ length: limit }, (_, i) => someone(i))
    }
    expect(await findOwnConnection(always, '7')).toBeUndefined()
    expect(calls).toBe(CONNECTION_MAX_PAGES)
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
  const base = { authMissing: false, loading: false, connection: 'found', token: 't', baseUrl: 'https://c.sharepoint.com' } as const
  it('follows the connection state in the enterprise chat order', () => {
    expect(sharePointRow({ ...base, authMissing: true, loading: true })).toBe('hidden')
    expect(sharePointRow({ ...base, loading: true })).toBe('loading')
    expect(sharePointRow({ ...base, connection: 'none', token: undefined, baseUrl: undefined })).toBe('connect')
    expect(sharePointRow({ ...base, baseUrl: undefined })).toBe('misconfigured')
    expect(sharePointRow(base)).toBe('add')
  })
  it('offers Connect SharePoint only when the person has no connection (LB-478)', () => {
    // a connection exists but the platform gives no token: no new connection is offered
    expect(sharePointRow({ ...base, token: undefined, baseUrl: undefined })).toBe('unavailable')
    // the lookup failed: we do not know they have none
    expect(sharePointRow({ ...base, connection: 'failed', token: undefined, baseUrl: undefined })).toBe('unavailable')
    expect(SHAREPOINT_ROW_TEXT.unavailable).toBe('SharePoint isn’t available')
    expect(SHAREPOINT_ROW_TEXT.connect).toBe('Connect SharePoint')
  })
})

describe('connecting', () => {
  it('opens the connect page on the app\'s own host, under its mount path (LB-478)', () => {
    const u = new URL(connectUrl('https://legal.example.com', 'microsoft_sharepoint'))
    expect(u.origin).toBe('https://legal.example.com')
    expect(u.pathname).toBe('/runtime-auth/new/microsoft_sharepoint')
    expect(JSON.parse(u.searchParams.get('runTimeConnection')!)).toEqual({ name: 'microsoft_sharepoint', authType: 'OAUTH' })
    expect(new URL(connectUrl('https://host.example.com/c/legal', 'microsoft_sharepoint')).pathname).toBe(
      '/c/legal/runtime-auth/new/microsoft_sharepoint',
    )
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
