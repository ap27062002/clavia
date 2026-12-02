import JSZip from 'jszip'
import { describe, expect, it } from 'vitest'

import { PLAYBOOK_DOCX_TYPE, playbookAsWord, playbookFileName } from './downloadPlaybook'

const clause = (over: Partial<Parameters<typeof playbookAsWord>[0]['clauses'][number]> = {}) => ({
  id: 'c1',
  topic: 'Liability cap',
  section: 'Risk',
  covers: '',
  preferred: '12 months of fees',
  walkaway: 'Uncapped',
  preferred_language: '',
  fallbacks: [{ text: '24 months', language: '' }],
  ...over,
})

const unesc = (x: string) => x.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')

/** The .docx as its parts and its body text, the way Word reads the package. */
async function partsOf(blob: Blob) {
  const zip = await JSZip.loadAsync(await blob.arrayBuffer())
  const document = await zip.file('word/document.xml')!.async('string')
  return {
    names: Object.keys(zip.files).filter((n) => !zip.files[n].dir).sort(),
    styles: await zip.file('word/styles.xml')!.async('string'),
    document,
    text: [...document.matchAll(/<w:t[^>]*>([^<]*)<\/w:t>/g)].map((m) => unesc(m[1])),
  }
}

describe("a playbook's Download", () => {
  it('names the file by the playbook, as a .docx', () => {
    expect(playbookFileName('NDA: mutual')).toBe('NDA  mutual.docx')
    expect(playbookFileName('')).toBe('Untitled playbook.docx')
  })

  it('makes a real Word .docx: the package Word opens, with the title and heading styles', async () => {
    const blob = await playbookAsWord({ name: 'Sales <MSA>', description: '', clauses: [clause()] })
    expect(blob.type).toBe(PLAYBOOK_DOCX_TYPE)
    const { names, styles, document } = await partsOf(blob)
    expect(names).toEqual(['[Content_Types].xml', '_rels/.rels', 'word/_rels/document.xml.rels', 'word/document.xml', 'word/styles.xml'])
    expect(document).toContain('<w:pStyle w:val="Title"/>')
    expect(document).toContain('<w:pStyle w:val="Heading1"/>')
    expect(styles).toContain('w:styleId="Title"')
    expect(styles).toContain('w:styleId="Heading1"')
  })

  it('holds the sections and each clause with its positions, escaped', async () => {
    const blob = await playbookAsWord({
      name: 'Sales <MSA>',
      description: '',
      clauses: [clause(), clause({ id: 'c2', topic: 'Indemnity' })],
    })
    const { text } = await partsOf(blob)
    expect(text).toContain('Sales <MSA>')
    expect(text.filter((t) => t === 'Risk')).toHaveLength(1)
    expect(text).toContain('1. Liability cap')
    expect(text).toContain('2. Indemnity')
    expect(text.join('')).toContain('Starting position: 12 months of fees')
    expect(text.join('')).toContain('Fallback 1: 24 months')
    expect(text.join('')).toContain('Not acceptable: Uncapped')
    expect(text.join('')).not.toContain('Covers')
  })

  it('strips the characters XML forbids, so Word does not call the file corrupt', async () => {
    const blob = await playbookAsWord({
      name: 'Vendor\u000bMSA',
      description: 'signed\u0000 by\u001f hand',
      clauses: [clause({ topic: 'Liability\u000ccap' })],
    })
    const { document, text } = await partsOf(blob)
    // eslint-disable-next-line no-control-regex
    expect(document).not.toMatch(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/)
    expect(text.join('')).toContain('VendorMSA')
    expect(text.join('')).toContain('Liabilitycap')
    expect(text.join('')).toContain('signed by hand')
    expect(playbookFileName('Vendor\u000bMSA')).toBe('VendorMSA.docx')
  })
})
