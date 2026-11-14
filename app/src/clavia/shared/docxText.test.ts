import { describe, expect, it } from 'vitest'
import { compareDocxText, docxBodyText } from '@/clavia/shared/docxText'

const doc = (body: string) =>
  `<?xml version="1.0"?><w:document xmlns:w="x"><w:body>${body}<w:sectPr/></w:body></w:document>`

describe('docxBodyText (LB-140)', () => {
  it('keeps every space a run carries, exactly', () => {
    const xml = doc('<w:p><w:r><w:t xml:space="preserve">Signature:  </w:t></w:r><w:r><w:t>___</w:t></w:r></w:p>')
    expect(docxBodyText(xml)).toBe('Signature:  ___')
  })

  it('draws a tab as the em space docx-preview uses, and a symbol as its character', () => {
    const xml = doc('<w:p><w:r><w:t>1.1</w:t><w:tab/><w:t>Terms</w:t><w:sym w:font="Symbol" w:char="00A7"/></w:r></w:p>')
    expect(docxBodyText(xml)).toBe('1.1 Terms§')
  })

  it('does not read a paragraph’s tab stops as tabs', () => {
    const xml = '<w:body><w:p><w:pPr><w:tabs><w:tab w:val="clear" w:pos="1134"/><w:tab w:val="left" w:pos="709"/></w:tabs></w:pPr><w:r><w:t>a</w:t><w:tab/><w:t>b</w:t></w:r></w:p></w:body>'
    expect(docxBodyText(xml)).toBe('a\u2003b')
  })
  it('leaves out deleted tracked text and field instructions, and numbers footnotes', () => {
    const xml = doc(
      '<w:p><w:r><w:t>Cap</w:t></w:r><w:del><w:r><w:delText> old</w:delText></w:r></w:del>' +
        '<w:r><w:instrText> PAGE </w:instrText></w:r><w:r><w:footnoteReference w:id="2"/></w:r></w:p>',
    )
    expect(docxBodyText(xml)).toBe('Cap1')
  })

  it('decodes XML entities', () => {
    expect(docxBodyText(doc('<w:p><w:r><w:t>Pine &amp; Rowe &#8220;NDA&#x201D;</w:t></w:r></w:p>'))).toBe(
      'Pine & Rowe “NDA”',
    )
  })
})

describe('compareDocxText', () => {
  it('reports the same text as the same', () => {
    expect(compareDocxText('a b', 'a b')).toEqual({ same: true })
  })

  it('names the first character where one space differs', () => {
    const check = compareDocxText('Signature:  ___', 'Signature: ___')
    expect(check).toMatchObject({ same: false, at: 11 })
  })
})
