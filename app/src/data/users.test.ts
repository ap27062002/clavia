// The platform USER lookup behind a playbook's Owner and Last updated by: what is asked
// for, and how the answer is read. Seen live on orbit: an app user comes back under
// `objects`, a builder account under `inaccessibleObjects`.
import { describe, expect, it } from 'vitest'

import {
  PEOPLE_PICKER_PAGE,
  UNKNOWN_USER,
  lookupPages,
  peoplePickerRequest,
  pickerPageOf,
  userEmailsOf,
  personLabel,
  userIdsToLookUp,
  userNamesOf,
  type UserLookup,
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

// conv.deleted-link.r.a-person-with-no-name-reads-unknown-user and
// conv.deleted-link.r.a-name-still-loading-shows-no-name
// (dec.2026-11-03.a-person-with-no-name-reads-unknown-user)
describe('personLabel', () => {
  const read = (names: [string, string][], loading = false): UserLookup => ({ names: new Map(names), loading })

  it('is the name the lookup gave — never another person', () => {
    expect(personLabel(read([['116306', 'hk']]), '116306')).toBe('hk')
  })

  it('reads Unknown user for any id the lookup gives no name: gone, a builder account, or a failed read', () => {
    // a builder account (109625) and a deleted person (51870) are both absent from the answer
    expect(personLabel(read([['116306', 'hk']]), '109625')).toBe(UNKNOWN_USER)
    expect(personLabel(read([['116306', 'hk']]), '51870')).toBe(UNKNOWN_USER)
    expect(personLabel(read([]), '109625')).toBe(UNKNOWN_USER)
  })

  it('reads Unknown user for an id never worth a lookup, never a number, even while loading', () => {
    for (const lookup of [read([]), read([], true)]) {
      expect(personLabel(lookup, '-1')).toBe(UNKNOWN_USER)
      expect(personLabel(lookup, undefined)).toBe(UNKNOWN_USER)
      expect(personLabel(lookup, '')).toBe(UNKNOWN_USER)
    }
  })

  it('shows no words while the names load — not Unknown user', () => {
    expect(personLabel(read([], true), '109625')).toBe('')
  })

  it('shows a label stored beside the id when the lookup has no name, but not the Unknown user placeholder', () => {
    const lookup = read([['116306', 'hk']])
    expect(personLabel(lookup, '51870', ' Assistant ')).toBe('Assistant')
    expect(personLabel(lookup, '51870', UNKNOWN_USER)).toBe(UNKNOWN_USER)
    expect(personLabel(lookup, '116306', 'Assistant')).toBe('hk')
    // the placeholder is not a name, so it does not show before the names come
    expect(personLabel(read([], true), '51870', UNKNOWN_USER)).toBe('')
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
    const lookup: UserLookup = { names: new Map([['109625', 'Sujal']]), loading: false }
    expect(personLabel(lookup, 109625 as unknown as string)).toBe('Sujal')
  })
})
