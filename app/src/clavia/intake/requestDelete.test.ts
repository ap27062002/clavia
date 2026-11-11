// LB-336, LB-577: a request's Delete asks first, in the prototype's words
// (legal-request.delete.t.menu-item, legal-request.delete.t.row-item).
import { describe, expect, it } from 'vitest'
import { requestDeleteLead, requestDeleteTitle } from './requestDelete'

describe('request delete question', () => {
  it('asks with the request key as the title', () => {
    expect(requestDeleteTitle('RQ-1054')).toBe('Delete RQ-1054?')
    expect(requestDeleteTitle(null)).toBe('Delete this request?')
    expect(requestDeleteTitle('  ')).toBe('Delete this request?')
  })
  it('names the request and says the requester is not told, by first name', () => {
    expect(requestDeleteLead('Mutual NDA with Acme', 'Roger Lane')).toBe(
      '“Mutual NDA with Acme”, its documents and its history are deleted. Roger is not told.',
    )
  })
  it('falls back when there is no title or no requester', () => {
    expect(requestDeleteLead('  ', null)).toBe(
      'This request, its documents and its history are deleted. The person who asked is not told.',
    )
    expect(requestDeleteLead(undefined, '   ')).toContain('The person who asked is not told.')
  })
  it('offers no way back', () => {
    expect(requestDeleteLead('X', 'Roger Lane')).not.toMatch(/\bUndo\b|put it back|stops showing/)
  })
})
