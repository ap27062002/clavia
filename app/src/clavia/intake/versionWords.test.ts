// LB-580: a .docx version whose Word preview fails is shown from its words, read from the live doc.
import { describe, expect, it, vi } from 'vitest'

vi.mock('@/data', () => ({ useDocApi: () => ({ callDoc: vi.fn() }) }))

const { versionWordsOf } = await import('@/clavia/intake/versionWords')

describe('versionWordsOf', () => {
  it("draws the doc's blocks as plain paragraphs, marks taken off", () => {
    const body = {
      revision: 7,
      doc: {
        tabs: [
          {
            blocks: [
              { id: 'b1', type: 'markdown', content: '# Mutual NDA' },
              { id: 'b2', type: 'markdown', content: 'This **Agreement** lasts *two* years.' },
              { id: 'b3', type: 'markdown', content: '' },
              { id: 'b4', type: 'markdown', content: '- first\n\n- second' },
            ],
          },
        ],
      },
    }
    expect(versionWordsOf(body)).toEqual([
      { t: 'p', v: 'Mutual NDA' },
      { t: 'p', v: 'This Agreement lasts two years.' },
      { t: 'p', v: '• first' },
      { t: 'p', v: '• second' },
    ])
  })

  it('answers null for something that is not a document', () => {
    expect(versionWordsOf({ error: 'not found' })).toBeNull()
    expect(versionWordsOf(null)).toBeNull()
  })
})
