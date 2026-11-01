import { describe, expect, it } from 'vitest'
import { isAuthor, replyWays, threadWays } from './commentWays'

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
