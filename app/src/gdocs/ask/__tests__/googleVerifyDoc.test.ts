import { describe, expect, it } from 'vitest'

import { ASK_TOOLS, runAskTool } from '@/documentHost/web/askTools'

import { sampleDoc } from '../../dev/fakeDocs'
import { googleDocsHostFrom } from '../../googleDocsHost'
import { GOOGLE_ASK_TOOLS, googleAskDocAccess } from '../googleAskAccess'

// verify_doc on the Google Doc (LB-1077): word.js's read-only structural check, answered from the
// Google read. It writes nothing.

describe('verify_doc on the Google Doc', () => {
  it('reports the named styles, the list numbers as Google draws them, the table shape and the pending suggestions', async () => {
    const doc = sampleDoc()
    const docs = doc.transport()
    const before = doc.paragraphs()
    const answer = await runAskTool('verify_doc', {}, googleAskDocAccess(docs, googleDocsHostFrom(docs)), GOOGLE_ASK_TOOLS)
    expect(answer.success).toBe(true)
    const result = (answer as { result: ReturnType<typeof import('../googleVerifyDoc').verifyReport> }).result
    expect(result.styleDistribution.HEADING_1).toBe(4)
    expect(result.styleDistribution.TITLE).toBe(1)
    expect(result.listNumbering.map((item) => item.number).slice(0, 3)).toEqual(['1.', '1.1.', '2.'])
    expect(result.tables).toEqual([{ table: 1, rows: 2, cellsPerRow: [2, 2] }])
    expect(result.pendingSuggestions).toBe(1)
    // read only
    expect(doc.paragraphs()).toEqual(before)
  })

  it('is the Google tools’ only addition: no tool that writes, and the request document keeps its five', () => {
    const names = GOOGLE_ASK_TOOLS.map((tool) => tool.name)
    expect(names).toEqual([...ASK_TOOLS.map((tool) => tool.name), 'verify_doc'])
    for (const writes of ['edit_doc_text', 'edit_doc_list', 'execute_office_js', 'collapse_blank_paragraphs']) expect(names).not.toContain(writes)
    expect(ASK_TOOLS.map((tool) => tool.name)).not.toContain('verify_doc')
  })
})
