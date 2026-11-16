import { describe, expect, it } from 'vitest'
import {
  CONNECTION_CREATED_EVENT_TYPE,
  CONNECTION_MAX_PAGES,
  EMAIL_OUTLOOK_TEXT,
  OUTLOOK_APP_NAME,
  connectUrl,
  emailOutlookButton,
  emailRefusalText,
  findOwnConnection,
  ownConnection,
  ownConnectionsQuery,
  readConnectionCreated,
  readConnectionRows,
} from './ownConnection'

// Outlook is each person's own since 2026-11-16 (dec.2026-11-16.connector-levels); the lookup and
// the connect page are the ones LB-478 built for SharePoint, now for any app.
const O = OUTLOOK_APP_NAME

describe('ownConnection', () => {
  const rows = [
    { id: 'theirs', name: 'T', appName: O, active: true, ownerUserId: 9 },
    { id: 'off', name: 'X', appName: O, active: false, ownerUserId: 7 },
    { id: 'sp', name: 'S', appName: 'microsoft_sharepoint', active: true, ownerUserId: 7 },
    { id: 'mine', name: 'M', appName: O, active: true, ownerUserId: 7 },
  ]
  it('picks the active Outlook connection the signed-in person owns', () => {
    expect(ownConnection(rows, O, '7')).toEqual({ id: 'mine', name: 'M' })
  })
  it('never one someone else owns, nor one to another app', () => {
    expect(ownConnection(rows, O, '8')).toBeUndefined()
    expect(ownConnection(rows, 'google_drive', '7')).toBeUndefined()
  })
  it('none while nobody is signed in', () => {
    expect(ownConnection(rows, O, undefined)).toBeUndefined()
  })
})

describe('the CONNECTION lookup', () => {
  it('reads each connection from the top of the object, not from properties', () => {
    const answer = {
      response: {
        objects: [
          { id: 'mine', name: 'M', appName: O, active: true, ownerUserId: 7 },
          { properties: { id: 'nested', appName: O, active: true, ownerUserId: 7 } },
          'not a row',
        ],
      },
    }
    const rows = readConnectionRows(answer)
    expect(rows).toHaveLength(2)
    expect(ownConnection(rows, O, '7')).toEqual({ id: 'mine', name: 'M' })
    expect(ownConnection([rows[1]], O, '7')).toBeUndefined()
    expect(readConnectionRows(undefined)).toEqual([])
  })
  it("asks only for the signed-in person's own active Outlook connections, a page at a time", () => {
    expect(ownConnectionsQuery(O, '7', 100)).toEqual({
      type: 'ByQuery',
      lookupType: 'CONNECTION',
      options: {},
      filter: {
        op: 'AND',
        values: [
          { field: 'oUId', op: 'EQUAL', values: [7] },
          { field: 'appName', op: 'EQUAL', values: ['microsoft_outlook'] },
          { field: 'active', op: 'EQUAL', values: [true] },
        ],
      },
      page: { limit: 50, offset: 100 },
    })
  })
  it('sends a numeric user id as a number, which is the only way the lookup matches it', () => {
    expect(ownConnectionsQuery(O, '116396', 0).filter.values[0].values).toEqual([116396])
    expect(ownConnectionsQuery(O, 'u-7', 0).filter.values[0].values).toEqual(['u-7'])
  })
})

describe('findOwnConnection', () => {
  const someone = (i: number) => ({ id: `c${i}`, name: `C${i}`, appName: O, active: true, ownerUserId: 9 })
  const pager = (rows: object[]) => {
    const asked: number[] = []
    const readPage = async (offset: number, limit: number) => {
      asked.push(offset)
      return rows.slice(offset, offset + limit)
    }
    return { readPage, asked }
  }

  it("finds the person's own connection past the first 50", async () => {
    const rows = [...Array.from({ length: 51 }, (_, i) => someone(i)), { id: 'mine', name: 'M', appName: O, active: true, ownerUserId: 7 }]
    const { readPage, asked } = pager(rows)
    expect(await findOwnConnection(readPage, O, '7')).toEqual({ id: 'mine', name: 'M' })
    expect(asked).toEqual([0, 50])
  })
  it("never hands back someone else's, even when the lookup ignores the owner filter", async () => {
    const { readPage, asked } = pager(Array.from({ length: 52 }, (_, i) => someone(i)))
    expect(await findOwnConnection(readPage, O, '7')).toBeUndefined()
    expect(asked).toEqual([0, 50])
  })
  it('nothing is read while nobody is signed in', async () => {
    const unsigned = pager([someone(1)])
    expect(await findOwnConnection(unsigned.readPage, O, undefined)).toBeUndefined()
    expect(unsigned.asked).toEqual([])
  })
  it('stops after a bounded number of full pages', async () => {
    let calls = 0
    const always = async (_: number, limit: number) => {
      calls++
      return Array.from({ length: limit }, (_, i) => someone(i))
    }
    expect(await findOwnConnection(always, O, '7')).toBeUndefined()
    expect(calls).toBe(CONNECTION_MAX_PAGES)
  })
})

describe('connecting', () => {
  it("opens Outlook's connect page on the app's own host, under its mount path", () => {
    const u = new URL(connectUrl('https://legal.example.com', O))
    expect(u.origin).toBe('https://legal.example.com')
    expect(u.pathname).toBe('/runtime-auth/new/microsoft_outlook')
    expect(JSON.parse(u.searchParams.get('runTimeConnection')!)).toEqual({ name: O, authType: 'OAUTH' })
    expect(new URL(connectUrl('https://host.example.com/c/legal', O)).pathname).toBe('/c/legal/runtime-auth/new/microsoft_outlook')
  })
  it('reads only the connection-created message', () => {
    expect(readConnectionCreated({ type: CONNECTION_CREATED_EVENT_TYPE, connection: { id: 'c1', name: 'OL' } })).toEqual({ id: 'c1', name: 'OL' })
    expect(readConnectionCreated({ type: 'other', connection: { id: 'c1' } })).toBeUndefined()
    expect(readConnectionCreated(null)).toBeUndefined()
  })
})

describe('Email with Outlook (legal-email.create.r.off-without-an-own-outlook-connection)', () => {
  it('is on and opens its modal with an Outlook connection of the person’s own', () => {
    expect(emailOutlookButton('found')).toEqual({ disabled: false, tip: 'Email with Outlook', click: 'open' })
  })
  it('is on and looks normal when they have none, and a click offers Connect instead of the modal', () => {
    expect(emailOutlookButton('none')).toEqual({ disabled: false, tip: 'Email with Outlook', click: 'offer-connect' })
    expect(EMAIL_OUTLOOK_TEXT.notConnectedToast).toBe('Outlook isn’t connected.')
    expect(EMAIL_OUTLOOK_TEXT.connect).toBe('Connect')
  })
  it('is off while the connection is read, and when it could not be read, never on by default', () => {
    expect(emailOutlookButton('loading')).toMatchObject({ disabled: true, tip: EMAIL_OUTLOOK_TEXT.checking })
    expect(emailOutlookButton('failed')).toMatchObject({ disabled: true, tip: EMAIL_OUTLOOK_TEXT.failed })
  })
})

describe('a refused Create (Legal Email | Create, per-person Outlook)', () => {
  it('outlook-not-connected reads the app’s own words; other refusals keep the server’s', () => {
    expect(emailRefusalText({ code: 'outlook-not-connected', error: 'Connect your Outlook first: the draft is made in your own mailbox.' }, 'x')).toBe(
      'Connect Outlook in Settings first. Nothing was sent.',
    )
    expect(emailRefusalText({ code: 'outlook-reconnect', error: 'Reconnect Outlook.' }, 'x')).toBe('Reconnect Outlook.')
    expect(emailRefusalText(undefined, 'Could not open it in Outlook. Try again.')).toBe('Could not open it in Outlook. Try again.')
  })
})
