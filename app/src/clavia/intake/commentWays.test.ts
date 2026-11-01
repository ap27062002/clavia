import { describe, expect, it } from 'vitest'
import { isAuthor, mayChangeStatus, mayReply, replyWays, threadWays, wroteIt } from './commentWays'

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
  it('never matches a missing id', () => {
    const blank = { who_user_id: undefined, owner_user_id: undefined, mentions: [{ user_id: undefined, name: 'x' }] }
    expect(mayReply(blank, false, undefined)).toBe(false)
    expect(mayChangeStatus(blank, false, '')).toBe(false)
  })
})

// legal-comment.r.a-thread-is-kept-whole-and-for-ever: a reply is never erased from here
describe("a reply's ⋯", () => {
  it('offers its author Edit and nothing else', () => {
    expect(replyWays(true)).toEqual(['edit'])
  })
  it('offers anyone else nothing', () => {
    expect(replyWays(false)).toEqual([])
  })
  it('never offers delete, to anyone', () => {
    expect([...replyWays(true), ...replyWays(false)]).not.toContain('delete')
  })
})
