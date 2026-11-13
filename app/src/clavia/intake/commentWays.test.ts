import { describe, expect, it } from 'vitest'
import {
  RESOLVED_WHILE_IN_WORD,
  heldByWord,
  isAuthor, mayChangeStatus, mayReply, reachesNonLegal, replyWays, statusSavedMessage,
  threadWays,
  withoutPosition,
  wordVersionOf,
  wroteIt,
} from './commentWays'

// legal-comment.r.only-its-author-may-edit-or-delete-it
describe('who is the author', () => {
  it('is the person whose platform user id wrote it', () => {
    expect(isAuthor('101', '101')).toBe(true)
    expect(isAuthor(' 101 ', '101')).toBe(true)
  })
  it('is never somebody else', () => {
    expect(isAuthor('102', '101')).toBe(false)
  })
  it('is never anybody when an id is missing — two blanks are not a match', () => {
    expect(isAuthor(undefined, undefined)).toBe(false)
    expect(isAuthor('', '')).toBe(false)
    expect(isAuthor(null, '101')).toBe(false)
    expect(isAuthor('101', undefined)).toBe(false)
  })
})

describe("a thread's ⋯", () => {
  it('offers its author Edit, Resolve and Delete thread, in that order', () => {
    expect(threadWays('open', true)).toEqual(['edit', 'resolve', 'delete'])
    expect(threadWays('replied', true)).toEqual(['edit', 'resolve', 'delete'])
  })
  it('offers its author Reopen in place of Resolve once resolved', () => {
    expect(threadWays('resolved', true)).toEqual(['edit', 'reopen', 'delete'])
  })
  it('offers anyone else only Resolve or Reopen — never Edit or Delete', () => {
    expect(threadWays('open', false)).toEqual(['resolve'])
    expect(threadWays('resolved', false)).toEqual(['reopen'])
  })
  it('offers no Resolve or Reopen to someone who may not change the status', () => {
    expect(threadWays('open', false, false)).toEqual([])
    expect(threadWays('resolved', true, false)).toEqual(['edit', 'delete'])
  })
})

// legal-comment.r.a-comment-is-legals-own-unless-you-are-mentioned
describe('what someone outside legal may do on a thread', () => {
  const thread = { who_user_id: '51870', owner_user_id: '51870', mentions: [{ user_id: '116459', name: 'Req' }] }
  it('lets legal reply to and resolve any thread', () => {
    expect(mayReply(thread, true, '999')).toBe(true)
    expect(mayChangeStatus(thread, true, '999')).toBe(true)
  })
  it('lets the person mentioned reply, but not resolve or reopen', () => {
    expect(mayReply(thread, false, '116459')).toBe(true)
    expect(mayChangeStatus(thread, false, '116459')).toBe(false)
  })
  it('gives someone not mentioned and not its author nothing', () => {
    expect(mayReply(thread, false, '116052')).toBe(false)
    expect(mayChangeStatus(thread, false, '116052')).toBe(false)
  })
  it('lets the person who wrote it reply and resolve it', () => {
    const own = { who_user_id: '116459', owner_user_id: '116459', mentions: [] }
    expect(wroteIt(own, '116459')).toBe(true)
    expect(mayReply(own, false, '116459')).toBe(true)
    expect(mayChangeStatus(own, false, '116459')).toBe(true)
  })
  // LB-523: an assignment alone grants nothing until q.legal-comment-a-non-legal-assignee-may-reply is answered
  it('gives a Non-Legal assignee who is not mentioned no reply yet', () => {
    const assigned = { ...thread, mentions: [], assignee: '116052' }
    expect(mayReply(assigned, false, '116052')).toBe(false)
    expect(mayChangeStatus(assigned, false, '116052')).toBe(false)
  })
  it('keeps legal\'s preview to what the gated read sends: a mention or their own, not an assignment', () => {
    expect(reachesNonLegal(thread, '116459')).toBe(true)
    const assigned = { ...thread, mentions: [], assignee: '116459' }
    expect(reachesNonLegal(assigned, '116459')).toBe(false)
  })
  it('never matches a missing id', () => {
    const blank = { who_user_id: undefined, owner_user_id: undefined, mentions: [{ user_id: undefined, name: 'x' }] }
    expect(mayReply(blank, false, undefined)).toBe(false)
    expect(mayChangeStatus(blank, false, '')).toBe(false)
  })
})

// legal-comment.r.only-its-author-may-edit-or-delete-it, on a reply
describe("a reply's ⋯", () => {
  // Sujal Aggarwal, 2026-11-02 (LB-278): a reply's Delete hides it and keeps its words
  it('offers its author Edit and Delete, in that order', () => {
    expect(replyWays(true)).toEqual(['edit', 'delete'])
  })
  it('offers anyone else nothing — no Edit, no Delete', () => {
    expect(replyWays(false)).toEqual([])
  })
})

// LB-423: a commenter is named without the position Word carries in brackets
describe('a name without its position', () => {
  it('drops a bracketed position at the end', () => {
    expect(withoutPosition('Priya Nair (Customer Counsel)')).toBe('Priya Nair')
    expect(withoutPosition('Daniel Ortiz (Vendor Legal) ')).toBe('Daniel Ortiz')
    expect(withoutPosition('Ana Flores (Counsel) (Acme Corp)')).toBe('Ana Flores')
  })
  it('leaves a plain name, a bracket in the middle, and a name that is only brackets', () => {
    expect(withoutPosition('Apoorva Ankit')).toBe('Apoorva Ankit')
    expect(withoutPosition('Ana (Legal) Flores')).toBe('Ana (Legal) Flores')
    expect(withoutPosition('(Customer Counsel)')).toBe('(Customer Counsel)')
    expect(withoutPosition(undefined)).toBeUndefined()
  })
})

// legal-comment.sync-comment.r.a-resolve-while-open-in-word-says-close-and-wait (LB-433)
describe('what a resolve or reopen says', () => {
  it('says the PM\'s close-and-wait words for a resolve while the document is open in Word', () => {
    expect(statusSavedMessage('resolve', true)).toBe(
      'Resolved in Clavia. Word will show it after everyone has closed the document. To see it in Word now, resolve it in Word.',
    )
    expect(statusSavedMessage('resolve', true)).toBe(RESOLVED_WHILE_IN_WORD)
  })
  it('says Thread resolved. when nobody has it open in Word', () => {
    expect(statusSavedMessage('resolve', false)).toBe('Thread resolved.')
  })
  it('keeps a reopen\'s plain words either way: the PM answer names a resolve only', () => {
    expect(statusSavedMessage('reopen', true)).toBe('Thread reopened.')
    expect(statusSavedMessage('reopen', false)).toBe('Thread reopened.')
  })
})

// "open in Word" is the live editor session, and only the version its file holds (LB-433)
describe('which threads the open Word file holds', () => {
  const versions = [{}, {}, {}] as never[]
  it('is nobody\'s when no session is live', () => {
    expect(wordVersionOf({ versions })).toBeUndefined()
    expect(wordVersionOf(null)).toBeUndefined()
    expect(heldByWord(3, undefined)).toBe(false)
  })
  it('is the version the file holds, the newest when none is stored', () => {
    expect(wordVersionOf({ versions, editor: { by: ['Ana'], version: 2 } })).toBe(2)
    expect(wordVersionOf({ versions, editor: { by: ['Ana'] } })).toBe(3)
    expect(wordVersionOf({ versions: [], editor: { by: [] } })).toBeUndefined()
  })
  // LB-561: an older version open in Word as its own file holds that version's threads
  it('is the version on show while its own Word session is open', () => {
    const sessions = [{ version: 1, by: ['Ben'] }]
    expect(wordVersionOf({ versions, wordSessions: sessions }, 1)).toBe(1)
    expect(wordVersionOf({ versions, wordSessions: sessions }, 2)).toBeUndefined()
    expect(wordVersionOf({ versions, editor: { by: ['Ana'] }, wordSessions: [...sessions, { version: 3, by: ['Ana'] }] }, 1)).toBe(1)
  })
  it('holds a thread on that version and no other', () => {
    expect(heldByWord(3, 3)).toBe(true)
    expect(heldByWord(2, 3)).toBe(false)
    expect(heldByWord(undefined, 3)).toBe(false)
  })
})
