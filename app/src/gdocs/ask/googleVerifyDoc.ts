// verify_doc on the open Google Doc (LB-1077): word.js's read-only structural check, for Google.
// Word's reports the paragraph style distribution, the list numbering sequence and each table's
// row and cell shape, with no screenshot and no model call. This reports the same from the
// Google read: the named styles, the numbers Google draws before list paragraphs (so a restart
// shows), each table's rows and cells, and the pending suggestions. It reads only; nothing is
// written (google-docs-add-on.ask-clavia.r.edits-come-as-clause-cards).

import type { AskDocAccess, AskTool } from '@/documentHost/web/askTools'

import { bodyParagraphs, type DocModel, suggestionIdsIn } from '../engine/model/readModel'

/** A Google access that can hand the tool its document model. */
export type ModelAccess = AskDocAccess & { model?: () => Promise<DocModel> }

const MAX_LIST_ITEMS = 200

/** The structural report, from a document model. */
export function verifyReport(model: DocModel) {
  const body = bodyParagraphs(model)
  const styles: Record<string, number> = {}
  const lists: { paragraph_index: number; number: string }[] = []
  const tables = new Map<string, Map<number, Set<number>>>()
  body.forEach((paragraph, index) => {
    const style = paragraph.styleType ?? 'NORMAL_TEXT'
    styles[style] = (styles[style] ?? 0) + 1
    if (paragraph.bullet && lists.length < MAX_LIST_ITEMS) lists.push({ paragraph_index: index, number: paragraph.list })
    if (paragraph.cell) {
      const [table, row, column] = paragraph.cell.split(':')
      const rows = tables.get(table) ?? new Map<number, Set<number>>()
      const cells = rows.get(Number(row)) ?? new Set<number>()
      cells.add(Number(column))
      rows.set(Number(row), cells)
      tables.set(table, rows)
    }
  })
  return {
    paragraphCount: body.length,
    styleDistribution: styles,
    listNumbering: lists,
    tables: [...tables.values()].map((rows, i) => ({
      table: i + 1,
      rows: rows.size,
      cellsPerRow: [...rows.entries()].sort(([a], [b]) => a - b).map(([, cells]) => cells.size),
    })),
    pendingSuggestions: suggestionIdsIn(body).size,
  }
}

export const GOOGLE_VERIFY_DOC: AskTool = {
  name: 'verify_doc',
  description:
    "READ. Fast structural check of the Google Doc: paragraph style distribution (Google's named styles), the list numbering sequence as Google draws it, each table's row and cell shape, and how many suggestions are pending. No screenshot, no model call. Use it after the person applies cards, to spot a numbering restart, a table that changed shape or a paragraph that lost its heading style. It changes nothing.",
  inputSchema: {
    type: 'object',
    properties: {
      explanation: {
        type: 'string',
        maxLength: 50,
        description: 'A very brief description of the action (max 50 chars). Shown next to the tool icon & permission prompts.',
      },
    },
  },
  run: async (_input, doc) => {
    const model = (doc as ModelAccess).model
    if (!model) return { success: false, error: 'verify_doc reads only a Google Doc.' }
    return { success: true, result: verifyReport(await model()) }
  },
}
