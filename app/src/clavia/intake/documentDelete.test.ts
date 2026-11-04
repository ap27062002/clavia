// LB-329: a document's own Delete asks first (legal-document.delete.r.the-decided-rule-is-permanent-not-this).
import { describe, expect, it } from 'vitest'
import { documentDeleteLead, documentDeleteTitle } from './documentDelete'

describe('document delete question', () => {
  it('names the document in the title', () => {
    expect(documentDeleteTitle('Northwind NDA')).toBe('Delete Northwind NDA?')
    expect(documentDeleteTitle(undefined)).toBe('Delete this document?')
  })
  it('says what goes and what stays, naming the request', () => {
    expect(documentDeleteLead('RQ-1041')).toBe('Every version of it goes from RQ-1041. The rest of the request stays.')
    expect(documentDeleteLead(undefined)).toContain('from this request.')
  })
  it('warns first when the document is out for signature or signed', () => {
    expect(documentDeleteLead('RQ-1004', 'out')).toMatch(/^It is out for signature\. Every version/)
    expect(documentDeleteLead('RQ-1004', 'signed')).toMatch(/^It is signed\. Every version/)
    expect(documentDeleteLead('RQ-1004', 'sent')).toMatch(/^It is out for signature\. /)
    expect(documentDeleteLead('RQ-1004', 'declined')).toMatch(/^Every version/)
    expect(documentDeleteLead('RQ-1004', 'voided')).toMatch(/^Every version/)
  })
  it('offers no Undo, since the server refuses a restore', () => {
    expect(documentDeleteLead('RQ-1041')).not.toContain('Undo')
  })
})
