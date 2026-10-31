// The platform USER lookup behind a playbook's Owner and Last updated by: what is asked
// for, and how the answer is read. Seen live on orbit: an app user comes back under
// `objects`, a builder account under `inaccessibleObjects`.
import { describe, expect, it } from 'vitest'

import { UNKNOWN_USER, lookupPages, userEmailsOf, userIdsToLookUp, userLabel, userNamesOf } from '@/data/users'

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
})

describe('lookupPages', () => {
  it('asks for a long list of ids a page at a time', () => {
    const ids = Array.from({ length: 205 }, (_, i) => String(i))
    expect(lookupPages(ids).map((p) => p.length)).toEqual([100, 100, 5])
    expect(lookupPages([])).toEqual([])
  })
})
