import { describe, expect, it } from 'vitest'
import { groupAnswers, linesReachBack, oneFeed, signedInAs } from './requesterFeed'

// LB-523 item 1: the header names whoever is signed in, never the request's submitter
describe('signedInAs', () => {
  it('names the signed-in person', () => {
    expect(signedInAs({ name: 'Mei Lin', email: 'mei@lumen.io' })).toBe('Mei Lin')
  })
  it('falls back to their email, then to "you"', () => {
    expect(signedInAs({ name: '  ', email: 'mei@lumen.io' })).toBe('mei@lumen.io')
    expect(signedInAs({})).toBe('you')
  })
})

// LB-523 item 2, legal-activity.r.the-messages-column-shows-a-non-legal-reader-their-tags:
// comments and message lines are one list under Messages, newest first
describe('oneFeed', () => {
  it('puts comments and lines in one list, newest first', () => {
    const feed = oneFeed([{ id: 'c1', at: 200 }, { id: 'c2', at: 50 }], [{ id: 'l1', at: 300 }, { id: 'l2', at: 100 }])
    expect(feed.map((f) => f.item.id)).toEqual(['l1', 'c1', 'l2', 'c2'])
    expect(feed.map((f) => f.kind)).toEqual(['line', 'comment', 'line', 'comment'])
  })
  it('keeps something with no time last, and ties in their order, comments first', () => {
    const feed = oneFeed([{ id: 'c1' }, { id: 'c2', at: 10 }], [{ id: 'l1', at: 10 }, { id: 'l2', at: Number.NaN }])
    expect(feed.map((f) => f.item.id)).toEqual(['c2', 'l1', 'c1', 'l2'])
  })
  it('holds back a comment older than where the lines read has reached', () => {
    const comments = [{ id: 'c1', at: 250 }, { id: 'c2', at: 50 }]
    const lines = [{ id: 'l1', at: 300 }, { id: 'l2', at: 100 }]
    expect(oneFeed(comments, lines, 100).map((f) => f.item.id)).toEqual(['l1', 'c1', 'l2'])
    expect(oneFeed(comments, lines).map((f) => f.item.id)).toEqual(['l1', 'c1', 'l2', 'c2'])
    expect(oneFeed(comments, [], Infinity)).toEqual([])
  })
  it('is empty when both halves are', () => {
    expect(oneFeed([], [])).toEqual([])
  })
})

// hp.paged-lines-beside-whole-comments: Show earlier messages never takes a drawn comment away
describe('linesReachBack', () => {
  it('holds every comment until the first lines read answers', () => {
    expect(linesReachBack(undefined, false, false)).toBe(Infinity)
  })
  it('holds nothing back once every page is read, or when the read failed', () => {
    expect(linesReachBack([{ at: 10 }], false, false)).toBe(-Infinity)
    expect(linesReachBack(undefined, true, true)).toBe(-Infinity)
  })
  it('reaches back to the oldest row read, message or not, while more pages are left', () => {
    expect(linesReachBack([{ at: 300 }, { at: 120 }, {}], true, false)).toBe(120)
  })
  it('only ever moves back as pages are added, so a comment once drawn stays drawn', () => {
    const page1 = [{ at: 300 }, { at: 200 }]
    const page2 = [...page1, { at: 100 }]
    expect(linesReachBack(page2, true, false)).toBeLessThanOrEqual(linesReachBack(page1, true, false))
  })
})

// LB-326, legal-activity.r.the-messages-column-shows-a-non-legal-reader-their-tags: a reply is
// drawn under the line it answers, matched by its replyTo
describe('groupAnswers', () => {
  const ids = (xs: { id: string }[] | undefined) => (xs ?? []).map((x) => x.id)

  it('puts an answer under the line it answers, and takes it out of the list', () => {
    const { answers, answered } = groupAnswers([{ id: 'n1' }, { id: 'a1', reply_to: 'n1' }, { id: 'p1' }])
    expect(ids(answers.get('n1'))).toEqual(['a1'])
    expect([...answered]).toEqual(['a1'])
    expect(answers.has('p1')).toBe(false)
  })
  it('puts an answer to an answer under the line that started the chain, in the order they came', () => {
    const { answers, answered } = groupAnswers([
      { id: 'n1' },
      { id: 'a1', reply_to: 'n1' },
      { id: 'a2', reply_to: 'a1' },
      { id: 'a3', reply_to: 'n1' },
    ])
    expect(ids(answers.get('n1'))).toEqual(['a1', 'a2', 'a3'])
    expect(answers.has('a1')).toBe(false)
    expect([...answered].sort()).toEqual(['a1', 'a2', 'a3'])
  })
  it('keeps an answer whose line is not on screen in its own place', () => {
    const { answers, answered } = groupAnswers([{ id: 'a1', reply_to: 'older' }, { id: 'a2', reply_to: 'a1' }])
    expect(ids(answers.get('a1'))).toEqual(['a2'])
    expect(answered.has('a1')).toBe(false)
  })
  it('never loops on a line that answers itself', () => {
    const { answers, answered } = groupAnswers([{ id: 'a1', reply_to: 'a1' }])
    expect(answers.size).toBe(0)
    expect(answered.size).toBe(0)
  })
  it('is empty with no lines', () => {
    const { answers, answered } = groupAnswers([])
    expect(answers.size).toBe(0)
    expect(answered.size).toBe(0)
  })
})
