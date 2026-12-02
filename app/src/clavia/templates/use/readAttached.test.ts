import JSZip from 'jszip'
import { describe, expect, it } from 'vitest'
import { ATTACH_ACCEPT, couldNotRead, docxParagraphs, readAttached } from '@/clavia/templates/use/readAttached'

const W = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"'

describe('the paperclip on Use Template reads an attached document', () => {
  it('reads every paragraph of a .docx, with or without attributes, joining its runs', () => {
    const xml = `<w:document ${W}><w:body><w:p w:rsidR="00A1"><w:r><w:t>With Globex </w:t></w:r><w:r><w:t xml:space="preserve">Ltd &amp; co</w:t></w:r></w:p><w:p><w:r><w:t>English law</w:t></w:r></w:p><w:p/></w:body></w:document>`
    expect(docxParagraphs(xml)).toEqual(['With Globex Ltd & co', 'English law'])
  })

  it('gives the words of a .docx, and nothing for a file that is not a PDF, DOC or DOCX or cannot be read (r.one-fill-at-a-time-and-unreadable-files)', async () => {
    const zip = new JSZip()
    zip.file('word/document.xml', `<w:document ${W}><w:body><w:p><w:r><w:t>NDA with Acme Corp</w:t></w:r></w:p></w:body></w:document>`)
    const docx = new File([await zip.generateAsync({ type: 'uint8array' }) as BlobPart], 'deal.docx')
    expect(await readAttached(docx)).toBe('NDA with Acme Corp')
    expect(await readAttached(new File(['three years'], 'deal.txt'))).toBeNull()
    expect(await readAttached(new File(['%PDF-1.4'], 'scan.pdf'))).toBeNull()
    expect(await readAttached(new File(['not a zip'], 'broken.docx'))).toBeNull()
    expect(couldNotRead('scan.pdf')).toBe('scan.pdf could not be read.')
    expect(ATTACH_ACCEPT).toBe('.pdf,.doc,.docx')
  })
})
