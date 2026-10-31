import { describe, expect, it } from 'vitest'
import { DOCX_ACCEPT, docxRefusal, isDocx, splitDocx } from './docxOnly'

describe('docx only (legal-document.r.a-document-and-each-version-is-a-docx-file, LB-192)', () => {
  it('takes a .docx in any case and nothing else', () => {
    expect(isDocx('Northwind NDA.docx')).toBe(true)
    expect(isDocx('NORTHWIND.DOCX')).toBe(true)
    expect(isDocx('  msa.Docx ')).toBe(true)
    for (const name of ['nda.doc', 'nda.pdf', 'nda.rtf', 'nda.txt', 'nda.odt', 'nda.docx.pdf', 'docx', 'nda', '', null, undefined]) {
      expect(isDocx(name)).toBe(false)
    }
  })

  it('offers only .docx in the picker', () => {
    expect(DOCX_ACCEPT).toBe('.docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document')
  })

  it('names one refused file', () => {
    expect(docxRefusal(['Need_To_Read.pdf'])).toBe('Only Word .docx files can be added. Need_To_Read.pdf was not added.')
  })

  it('names several refused files', () => {
    expect(docxRefusal(['a.pdf', 'b.doc', 'c.txt'])).toBe('Only Word .docx files can be added. a.pdf, b.doc and c.txt were not added.')
  })

  it('in a multi-pick keeps the .docx files and names the rest', () => {
    const picked = [{ name: 'ours.docx' }, { name: 'theirs.pdf' }, { name: 'v2.DOCX' }, { name: 'old.doc' }]
    const { ok, refused, message } = splitDocx(picked)
    expect(ok.map((f) => f.name)).toEqual(['ours.docx', 'v2.DOCX'])
    expect(refused).toEqual(['theirs.pdf', 'old.doc'])
    expect(message).toBe('Only Word .docx files can be added. theirs.pdf and old.doc were not added.')
  })

  it('says nothing when every file is a .docx', () => {
    expect(splitDocx([{ name: 'a.docx' }]).message).toBe('')
  })
})
