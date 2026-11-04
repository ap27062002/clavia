// LB-336: a request's Delete is permanent, and its question says so, naming whose replies go
// (legal-request.delete.t.menu-item, legal-request.delete.t.row-item, legal-request.delete.t.no-warning).
import { describe, expect, it } from 'vitest'
import { requestDeleteLead } from './requestDelete'

describe('request delete question', () => {
  it('names the thread and the requester whose replies go with it', () => {
    const lead = requestDeleteLead('Priya Shah')
    expect(lead).toContain('with its whole thread — including the messages and replies Priya Shah can read')
    expect(lead).toContain('every document on it with all its versions')
  })
  it('says the delete is permanent and offers no way back', () => {
    const lead = requestDeleteLead('Priya Shah')
    expect(lead).toContain('permanently')
    expect(lead).toContain('It cannot be undone.')
    expect(lead).not.toMatch(/\bUndo\b|put it back|stops showing/)
  })
  it('describes the requester when there is no name', () => {
    expect(requestDeleteLead(null)).toContain('replies the person who asked can read')
    expect(requestDeleteLead(undefined)).toContain('replies the person who asked can read')
  })
})
