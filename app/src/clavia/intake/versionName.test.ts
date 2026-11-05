import { describe, expect, it } from 'vitest'
import { lookingAt, versionName } from './versionName'

describe('versionName — a first version reads "<document name> v1" (LB-437)', () => {
  it('a template’s First draft reads as the document’s v1', () => {
    expect(versionName('Mutual NDA', 1, 'First draft')).toBe('Mutual NDA v1')
  })
  it('two documents no longer share one v1 name', () => {
    expect(versionName('Mutual NDA', 1, 'First draft')).not.toBe(versionName('Data Processing Agreement', 1, 'First draft'))
  })
  it('every automatic first-version name reads the same way', () => {
    for (const auto of ['Uploaded', 'Northwind Ltd’s draft', 'Their’s draft', 'Clavia’s draft', 'Our version', 'Their version', 'Version 1'])
      expect(versionName('globex-nda', 1, auto)).toBe('globex-nda v1')
  })
  it('a version stored with no name reads as the document’s v1', () => {
    expect(versionName('initech-msa', 1, undefined)).toBe('initech-msa v1')
    expect(versionName('initech-msa', 1, '   ')).toBe('initech-msa v1')
  })
  it('the file extension is not part of the name', () => {
    expect(versionName('Northwind Ltd — Mutual NDA.docx', 1, 'First draft')).toBe('Northwind Ltd — Mutual NDA v1')
  })
  it('a name a person gave v1 is shown as given', () => {
    expect(versionName('initech-msa', 1, 'Their first draft')).toBe('Their first draft')
  })
  it('later versions keep their own names', () => {
    expect(versionName('Mutual NDA', 2, 'Our revision')).toBe('Our revision')
    expect(versionName('Mutual NDA', 3, 'Northwind Ltd’s markup')).toBe('Northwind Ltd’s markup')
    expect(versionName('Mutual NDA', 2, 'Uploaded')).toBe('Uploaded')
  })
  it('a later version with no name falls back to its number', () => {
    expect(versionName('Mutual NDA', 4, undefined)).toBe('Version 4')
  })
  it('a document with no title keeps the stored name, or Version 1', () => {
    expect(versionName(undefined, 1, 'First draft')).toBe('First draft')
    expect(versionName('', 1, undefined)).toBe('Version 1')
  })
})

describe('lookingAt — the line above an older version', () => {
  it('a name that says its number is not said twice', () => {
    expect(lookingAt(1, 'Mutual NDA v1')).toBe('You are looking at Mutual NDA v1.')
  })
  it('any other name follows the number, lower-cased as before', () => {
    expect(lookingAt(2, 'Our revision')).toBe('You are looking at v2, our revision.')
    expect(lookingAt(2, 'NDA tweaks')).toBe('You are looking at v2, NDA tweaks.')
  })
})
