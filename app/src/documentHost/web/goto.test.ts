import { describe, expect, it, vi } from 'vitest'

import { webGoto, NOT_ON_PAGE } from './goto'
import { NOT_IN_DOCUMENT } from './locate'
import { UNREADABLE, type CallDoc } from './read'

// LB-547: opening a clause reads the document fresh, finds the clause and asks the page to
// scroll to it and mark it; every way that can fail answers ok: false with the reason.

const outline = {
  revision: 3,
  blocks: [
    { id: 'b1', type: 'heading', text: 'Term', hash: 'h1' },
    { id: 'b2', type: 'paragraph', text: 'This Agreement lasts for two years.', hash: 'h2' },
  ],
}
const markdown = { revision: 3, doc: { tabs: [{ blocks: outline.blocks.map((b) => ({ id: b.id, type: 'markdown', content: b.text })) }] } }
const callDoc: CallDoc = async ({ path }) => (path.endsWith('/outline') ? outline : markdown)
const doc = { artifactId: 'art_1' }

describe('going to a clause on the request page', () => {
  it('marks the blocks that hold it', async () => {
    const markClause = vi.fn(() => true)
    const result = await webGoto(callDoc, doc, () => ({ markClause }))('lasts for two years')
    expect(markClause).toHaveBeenCalledWith(['b2'], 'lasts for two years')
    expect(result).toEqual({ ok: true, error: null, data: { ok: true, blockIds: ['b2'], exact: true } })
  })

  it('says the clause is gone when the document no longer has it', async () => {
    const markClause = vi.fn(() => true)
    const result = await webGoto(callDoc, doc, () => ({ markClause }))('The Supplier shall indemnify the Customer')
    expect(result).toEqual({ ok: false, error: NOT_IN_DOCUMENT, data: null })
    expect(markClause).not.toHaveBeenCalled()
  })

  it('says the document is not on the page when the editor is not drawn', async () => {
    const result = await webGoto(callDoc, doc, () => null)('lasts for two years')
    expect(result.ok).toBe(false)
    expect(result.error).toBe(NOT_ON_PAGE)
  })

  it('says it cannot read a document with no editable doc', async () => {
    const result = await webGoto(callDoc, { artifactId: undefined }, () => ({ markClause: () => true }))('Term')
    expect(result).toEqual({ ok: false, error: UNREADABLE, data: null })
  })
})
