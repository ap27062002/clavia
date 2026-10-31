import { describe, expect, it } from 'vitest'

import { playbookAsWord, playbookFileName } from './downloadPlaybook'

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

describe("a playbook's Download", () => {
  it('names the file by the playbook, without characters a file name cannot hold', () => {
    expect(playbookFileName('NDA: mutual')).toBe('NDA  mutual.doc')
    expect(playbookFileName('')).toBe('Untitled playbook.doc')
  })
  it('holds the sections and each clause with its positions, escaped', () => {
    const html = playbookAsWord({ name: 'Sales <MSA>', description: '', clauses: [clause(), clause({ id: 'c2', topic: 'Indemnity' })] })
    expect(html).toContain('<h1>Sales &lt;MSA&gt;</h1>')
    expect(html.match(/<h2>Risk<\/h2>/g)).toHaveLength(1)
    expect(html).toContain('<h3>1. Liability cap</h3>')
    expect(html).toContain('<h3>2. Indemnity</h3>')
    expect(html).toContain('<b>Starting position:</b> 12 months of fees')
    expect(html).toContain('<b>Fallback 1:</b> 24 months')
    expect(html).toContain('<b>Not acceptable:</b> Uncapped')
    expect(html).not.toContain('Covers')
  })
})
