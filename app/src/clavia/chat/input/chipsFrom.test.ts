// The row's chips from the composer's files, tools and skills (chipsFrom.ts).
import { describe, expect, it } from 'vitest'
import { chipTarget, chipsFrom, createChips, fileChips, skillChips, toolChips, type ChipFile } from './chipsFrom'

const file = (id: string, name: string, type = '', status: ChipFile['status'] = 'success', previewUrl?: string): ChipFile => ({
  id,
  name,
  type,
  status,
  ...(previewUrl ? { previewUrl } : {}),
})

describe('fileChips', () => {
  it('one chip per file, keyed by its upload id, in the order added', () => {
    expect(fileChips([file('u1', 'NDA.docx'), file('u2', 'Brief.pdf')])).toEqual([
      { key: 'u1', kind: 'file', label: 'NDA.docx', title: 'NDA.docx' },
      { key: 'u2', kind: 'file', label: 'Brief.pdf', title: 'Brief.pdf' },
    ])
  })

  it('a file going up is uploading, one that failed is failed, a finished one has no state', () => {
    const [a, b, c] = fileChips([file('a', 'a.pdf', '', 'uploading'), file('b', 'b.pdf', '', 'error'), file('c', 'c.pdf')])
    expect(a.state).toBe('uploading')
    expect(b.state).toBe('failed')
    expect(c).not.toHaveProperty('state')
  })

  it('an image is an image chip with its preview', () => {
    expect(fileChips([file('i', 'scan.png', 'image/png', 'success', 'blob:x')])[0]).toEqual({
      key: 'i',
      kind: 'image',
      label: 'scan.png',
      title: 'scan.png',
      thumbUrl: 'blob:x',
    })
    expect(fileChips([file('i', 'scan.png', 'image/png')])[0]).not.toHaveProperty('thumbUrl')
  })

  it("a folder's zip is the folder, by its own name, with what was left out on hover", () => {
    const notes = { 'Supplier_renewals.zip': { note: '12 files', skipped: 'Left out: .DS_Store' } }
    expect(fileChips([file('z', 'Supplier_renewals.zip', 'application/zip', 'uploading')], notes)[0]).toEqual({
      key: 'z',
      kind: 'folder',
      label: 'Supplier_renewals',
      title: 'Left out: .DS_Store',
      state: 'uploading',
    })
    expect(fileChips([file('z', 'a.zip')], { 'a.zip': { note: '3 files' } })[0].title).toBe('3 files')
  })

  it('a zip that is not a folder stays a file', () => {
    expect(fileChips([file('z', 'bundle.zip', 'application/zip')])[0]).toMatchObject({ kind: 'file', label: 'bundle.zip' })
  })
})

describe('toolChips', () => {
  it('each tool by its Add menu name, in the order turned on', () => {
    expect(toolChips(new Set(['deepResearch'] as const))).toEqual([{ key: 'tool:deep', kind: 'tool', label: 'Deep research' }])
    expect(toolChips(['webSearch'])).toEqual([{ key: 'tool:web', kind: 'tool', label: 'Web search' }])
    expect(toolChips(['deepResearch', 'webSearch']).map((c) => c.key)).toEqual(['tool:deep', 'tool:web'])
  })
})

describe('skillChips', () => {
  it('only pills with a skillId, named without the slash, its description on hover', () => {
    expect(
      skillChips([
        { label: '/Contract review', skillId: 's1', description: 'Reviews a contract' },
        { label: 'Grace Coleman' },
        { label: '/Clause extraction', skillId: 's2' },
      ]),
    ).toEqual([
      { key: 'skill:s1', kind: 'skill', label: 'Contract review', title: 'Reviews a contract' },
      { key: 'skill:s2', kind: 'skill', label: 'Clause extraction', title: 'Clause extraction' },
    ])
  })
})

describe('chipsFrom', () => {
  it('with no places told: tools, then skills, then files in the order added', () => {
    const keys = chipsFrom({
      files: [file('u1', 'a.pdf'), file('u2', 'b.pdf')],
      skills: [{ label: '/Review', skillId: 's1' }],
      tools: ['deepResearch', 'webSearch'],
    }).map((c) => c.key)
    expect(keys).toEqual(['tool:deep', 'tool:web', 'skill:s1', 'u1', 'u2'])
  })

  it('in the order added, whatever the kind, when told each place', () => {
    const at: Record<string, number> = { u1: 1, 'tool:web': 2, 'skill:s1': 3, u2: 4 }
    const keys = chipsFrom({
      files: [file('u1', 'a.pdf'), file('u2', 'b.pdf')],
      skills: [{ label: '/Review', skillId: 's1' }],
      tools: ['webSearch'],
      addedAt: (k) => at[k],
    }).map((c) => c.key)
    expect(keys).toEqual(['u1', 'tool:web', 'skill:s1', 'u2'])
  })

  it('a chip with no place known keeps the kind order among equals', () => {
    const keys = chipsFrom({ files: [file('u1', 'a.pdf')], tools: ['deepResearch'], addedAt: () => undefined }).map((c) => c.key)
    expect(keys).toEqual(['tool:deep', 'u1'])
  })

  it('nothing in, no chips', () => {
    expect(chipsFrom({})).toEqual([])
  })
})

describe('chipTarget', () => {
  it('reads each key back to what it removes', () => {
    expect(chipTarget('tool:deep')).toEqual({ kind: 'tool', tool: 'deepResearch' })
    expect(chipTarget('tool:web')).toEqual({ kind: 'tool', tool: 'webSearch' })
    expect(chipTarget('skill:s1')).toEqual({ kind: 'skill', skillId: 's1' })
    expect(chipTarget('uppy-a.pdf-123')).toEqual({ kind: 'file', id: 'uppy-a.pdf-123' })
  })
})

describe('createChips (New Chat Create rows, LB-1562)', () => {
  it('one chip per Create pill, keyed by its label, drawn in its coloured mark', () => {
    expect(createChips([{ label: 'New document', create: 'edoc' }, { label: 'Skill', skillId: 's1' } as never, { label: 'Plain' }])).toEqual([
      { key: 'create:New document', kind: 'create', label: 'New document', title: 'New document', mark: 'edoc' },
    ])
  })
  it('sits in the row by the order added, as any other chip', () => {
    const keys = chipsFrom({
      creates: [{ label: 'New sheet', create: 'sheet' }],
      files: [file('u1', 'NDA.docx')],
      addedAt: (k) => (k === 'u1' ? 1 : 2),
    }).map((c) => c.key)
    expect(keys).toEqual(['u1', 'create:New sheet'])
  })
  it('its key points back at the Create pill', () => {
    expect(chipTarget('create:New app')).toEqual({ kind: 'create', label: 'New app' })
  })
})
