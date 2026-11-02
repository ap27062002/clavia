// The platform USER lookup behind a playbook's Owner and Last updated by: what is asked
// for, and how the answer is read. Seen live on orbit: a query answers only this app's users,
// and the by-key read answers the builder accounts the query leaves out.
import { afterEach, describe, expect, it, vi } from 'vitest'

import {
  PEOPLE_PICKER_PAGE,
  UNKNOWN_USER,
  lookUpUsers,
  PARTIAL_RETRIES,
  partialRetryIn,
  lookupPages,
  peoplePickerRequest,
  pickerPageOf,
  userEmailsOf,
  userIdsToLookUp,
  userLabel,
  userKeysRequest,
  userNamesOf,
  userQueryRequest,
} from '@/data/users'

describe('userIdsToLookUp', () => {
  it('asks for each real id once, in a stable order', () => {
    expect(userIdsToLookUp(['116306', undefined, '109625', '116306', ' '])).toEqual(['109625', '116306'])
  })

  it('never asks for the ids that mean nobody', () => {
    expect(userIdsToLookUp(['-1', '0', ''])).toEqual([])
  })
})

describe('userNamesOf', () => {
  it('reads the name of each user the platform answered for', () => {
    const answer = {
      response: {
        type: 'MAPPED_HITS',
        inaccessibleObjects: ['109625'],
        objects: { '116306': { id: '116306', name: 'hk', username: 'hk' } },
      },
    }
    expect([...userNamesOf(answer)]).toEqual([['116306', 'hk']])
  })

  it('reads a query answer, which lists the users rather than mapping them (seen live: the people a playbook is shared with)', () => {
    const answer = {
      response: {
        hasMore: false,
        objects: [
          { id: '116396', name: 'hk2' },
          { id: '116065', name: 'Clavia Requester Test', contactDetails: { email: 'clavia.requester@lumen.io' } },
        ],
      },
    }
    expect([...userNamesOf(answer)]).toEqual([
      ['116396', 'hk2'],
      ['116065', 'Clavia Requester Test'],
    ])
    expect([...userEmailsOf(answer)]).toEqual([['116065', 'clavia.requester@lumen.io']])
  })

  it('falls back to the username, then the email, of the same user', () => {
    const answer = { response: { objects: { a: { username: 'sam' }, b: { contactDetails: { email: 'b@x.io' } } } } }
    expect(userNamesOf(answer).get('a')).toBe('sam')
    expect(userNamesOf(answer).get('b')).toBe('b@x.io')
  })

  it('is empty for anything else', () => {
    expect(userNamesOf(undefined).size).toBe(0)
    expect(userNamesOf({ response: {} }).size).toBe(0)
  })
})

describe('userLabel', () => {
  it('is the name, or Unknown user — never another person', () => {
    const names = new Map([['116306', 'hk']])
    expect(userLabel(names, '116306')).toBe('hk')
    expect(userLabel(names, '109625')).toBe(UNKNOWN_USER)
    expect(userLabel(names, undefined)).toBe(UNKNOWN_USER)
  })
})

describe('userEmailsOf', () => {
  it('reads the email of each user that has one, for the Who has access rows', () => {
    const answer = { response: { objects: { a: { name: 'sam', contactDetails: { email: ' s@x.io ' } }, b: { name: 'kim' } } } }
    expect([...userEmailsOf(answer)]).toEqual([['a', 's@x.io']])
    expect(userEmailsOf(undefined).size).toBe(0)
  })
  it('falls back to the username when there is no email, as the enterprise chat shows it', () => {
    const answer = { response: { objects: { a: { name: 'Apoorva', username: 'apoorva' }, b: { name: 'kim', username: ' ', contactDetails: { email: '' } } } } }
    expect([...userEmailsOf(answer)]).toEqual([['a', 'apoorva']])
  })
})

describe('lookupPages', () => {
  it('asks for a long list of ids a page at a time', () => {
    const ids = Array.from({ length: 205 }, (_, i) => String(i))
    expect(lookupPages(ids).map((p) => p.length)).toEqual([100, 100, 5])
    expect(lookupPages([])).toEqual([])
  })
})

// The share dialog's "Invite people" list asks exactly what the enterprise chat's Share Chat
// asks (captured off ChargePoint's wire, 2026-10-31), and reads its answer the same way.

describe('peoplePickerRequest', () => {
  it('opens with no words: everyone but the person looking, 30 a page, with the total', () => {
    expect(peoplePickerRequest({ query: '', excludeIds: ['110241'], offset: 0 })).toEqual({
      type: 'ByQuery',
      lookupType: 'USER',
      query: '',
      name: 'users',
      includeTotalHits: true,
      options: {},
      filter: { op: 'NOT_IN', field: 'id', values: ['110241'] },
      page: { limit: 30, offset: 0 },
    })
  })

  it('sends what was typed as the platform search, and pages by 30', () => {
    const r = peoplePickerRequest({ query: ' vir ', excludeIds: ['1'], offset: PEOPLE_PICKER_PAGE })
    expect(r.query).toBe('vir')
    expect(r.page).toEqual({ limit: 30, offset: 30 })
  })

  it('leaves the filter off when there is nobody to leave out', () => {
    expect(peoplePickerRequest({ query: '', excludeIds: ['', '-1'], offset: 0 })).not.toHaveProperty('filter')
  })
})

describe('pickerPageOf', () => {
  it('lists each person with the email under the name, else the username', () => {
    const answer = {
      name: 'users',
      response: {
        hasMore: false,
        totalHits: 2,
        objects: [
          { id: '116231', name: 'Virginia Fournier', username: 'virginia fournier' },
          { id: '9', name: 'Shailendra', username: 'shailendra', contactDetails: { email: 's@x.com' } },
          { id: '-1', name: 'platform' },
        ],
      },
    }
    expect(pickerPageOf(answer)).toEqual({
      people: [
        { id: '116231', name: 'Virginia Fournier', subtitle: 'virginia fournier' },
        { id: '9', name: 'Shailendra', subtitle: 's@x.com' },
      ],
      hasMore: false,
      sent: 3,
    })
  })

  it('reads an empty answer as no one', () => {
    expect(pickerPageOf({ response: { hasMore: false, objects: [], totalHits: 0 } }).people).toEqual([])
    expect(pickerPageOf(undefined).people).toEqual([])
  })
})



describe('a user id the platform returns as a number', () => {
  it('is looked up and labelled as text', () => {
    expect(userIdsToLookUp([109625 as unknown as string, '109625', undefined])).toEqual(['109625'])
    expect(userLabel(new Map([['109625', 'Sujal']]), 109625 as unknown as string)).toBe('Sujal')
  })
})

// Seen on orbit, 2026-11-02: `id IN` answers only this app's users; the builder accounts that
// own Sujal's and the seed's playbooks come back only from a by-key read.
describe('lookUpUsers', () => {
  afterEach(() => vi.unstubAllGlobals())

  const reply = (body: unknown, ok = true) => Promise.resolve({ ok, json: () => Promise.resolve(body) } as Response)
  const appUser = { id: '116448', name: 'sujal', applicationId: 'app-7d0745e1e831' }
  const builder = { id: '109625', name: 'Sujal', contactDetails: { email: 'sujal@example.com' } }

  it('reads by key the ids the query did not answer, and only those', async () => {
    const bodies: unknown[] = []
    vi.stubGlobal('fetch', (_url: string, init: RequestInit) => {
      const body = JSON.parse(String(init.body))
      bodies.push(body)
      return body.type === 'ByQuery'
        ? reply({ response: { objects: [appUser], hasMore: false } })
        : reply({ response: { objects: { 109625: builder }, inaccessibleObjects: [] } })
    })
    const { names, emails, partial } = await lookUpUsers(['109625', '116448'])
    expect(bodies).toEqual([userQueryRequest(['109625', '116448']), userKeysRequest(['109625'])])
    expect(names.get('116448')).toBe('sujal')
    expect(names.get('109625')).toBe('Sujal')
    expect(emails.get('109625')).toBe('sujal@example.com')
    expect(partial).toBe(false)
  })

  it('makes no by-key read when the query answered everyone', async () => {
    const fetch = vi.fn(() => reply({ response: { objects: [appUser] } }))
    vi.stubGlobal('fetch', fetch)
    const { names } = await lookUpUsers(['116448'])
    expect(fetch).toHaveBeenCalledTimes(1)
    expect(names.get('116448')).toBe('sujal')
  })

  it('leaves an id neither read answers as Unknown user, and is not partial for it', async () => {
    vi.stubGlobal('fetch', (_url: string, init: RequestInit) =>
      JSON.parse(String(init.body)).type === 'ByQuery'
        ? reply({ response: { objects: [] } })
        : reply({ response: { objects: {}, inaccessibleObjects: ['999'] } }),
    )
    const { names, partial } = await lookUpUsers(['999'])
    expect(userLabel(names, '999')).toBe(UNKNOWN_USER)
    expect(partial).toBe(false)
  })

  it('fills a refused query page from the by-key read', async () => {
    vi.stubGlobal('fetch', (_url: string, init: RequestInit) =>
      JSON.parse(String(init.body)).type === 'ByQuery' ? reply({}, false) : reply({ response: { objects: { 109625: builder } } }),
    )
    const { names, partial } = await lookUpUsers(['109625'])
    expect(names.get('109625')).toBe('Sujal')
    expect(partial).toBe(false)
  })

  it('is partial when a refused by-key read still leaves somebody unnamed', async () => {
    vi.stubGlobal('fetch', (_url: string, init: RequestInit) =>
      JSON.parse(String(init.body)).type === 'ByQuery' ? reply({ response: { objects: [appUser] } }) : reply({}, false),
    )
    const { names, partial } = await lookUpUsers(['116448', '109625'])
    expect(names.get('116448')).toBe('sujal')
    expect(userLabel(names, '109625')).toBe(UNKNOWN_USER)
    expect(partial).toBe(true)
  })

  it('names the ids a by-key read answers and leaves the rest unknown', async () => {
    vi.stubGlobal('fetch', (_url: string, init: RequestInit) =>
      JSON.parse(String(init.body)).type === 'ByQuery'
        ? reply({ response: { objects: [] } })
        : reply({ response: { objects: { 109625: builder }, inaccessibleObjects: ['51870'] } }),
    )
    const { names, partial } = await lookUpUsers(['109625', '51870'])
    expect(names.get('109625')).toBe('Sujal')
    expect(userLabel(names, '51870')).toBe(UNKNOWN_USER)
    expect(partial).toBe(false)
  })

  it('throws when every read is refused', async () => {
    vi.stubGlobal('fetch', () => reply({}, false))
    await expect(lookUpUsers(['109625'])).rejects.toThrow('Could not read the names of these users.')
  })
})

describe('partialRetryIn', () => {
  it('asks again in 15 s while partial, then stops after the last retry', () => {
    expect(partialRetryIn(true, 1)).toBe(15_000)
    expect(partialRetryIn(true, PARTIAL_RETRIES)).toBe(15_000)
    expect(partialRetryIn(true, PARTIAL_RETRIES + 1)).toBe(false)
  })

  it('never asks again for a whole answer', () => {
    expect(partialRetryIn(false, 1)).toBe(false)
    expect(partialRetryIn(undefined, 0)).toBe(false)
  })
})
