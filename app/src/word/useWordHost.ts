// The open Word document as a document host (src/documentHost/types.ts, LB-544): the word.js
// tool bundle for reads and navigation (useWordBridge), the Word engine for every write, and
// Office.js for the selection and the file's name. Nothing here is new behaviour: these are the
// calls the review and Ask screens made directly before the host existed.

import { useMemo } from 'react'

import type { DocumentHost } from '@/documentHost/types'
import { addPointFor, type NumberedParagraph, sectionNumbersFor } from '@/review/logic/sectionNumbers'
import type { PlaybookBridge } from '@/word/bridge/types'
import { acceptChanges, hasUndoableAccept, undoAccept } from '@/word/engine/accept/acceptChanges'
import { applyClause } from '@/word/engine/apply/applyClause'
import { undoApply } from '@/word/engine/undo/undoApply'
import { openDocument, watchWordSelection } from '@/word/office'
import { useWordBridge } from '@/word/useWordBridge'

/** The Word host over a bridge to the Word tool bundle. */
export function wordHostFrom(bridge: PlaybookBridge): DocumentHost {
  return {
    kind: 'word',
    available: bridge.available,
    source: openDocument,
    readText: bridge.documentText,
    trackedChanges: bridge.trackedChanges,
    goto: bridge.goto,
    onSelection: watchWordSelection,
    apply: applyClause,
    undo: undoApply,
    accept: acceptChanges,
    undoAccept,
    hasUndoableAccept,
    sectionNumbers: async (clauseTexts) => {
      const answer = bridge.available && bridge.paragraphs ? await bridge.paragraphs() : undefined
      const paragraphs = (answer?.ok ? (answer.data as { paragraphs?: NumberedParagraph[] } | null)?.paragraphs : undefined) ?? []
      return sectionNumbersFor(paragraphs, clauseTexts)
    },
    addPoint: async (place) => addPointFor(await readParagraphs(), place),
    // a missing clause has no words in the document: Go to marks the paragraph it would follow (LB-895)
    gotoAddPoint: async (place) => {
      const point = addPointFor(await readParagraphs(), place)
      if (!point || !bridge.selectParagraph) return { ok: false, error: 'nowhere in the document to go to', data: null }
      return bridge.selectParagraph(point.index)
    },
  }

  async function readParagraphs(): Promise<NumberedParagraph[]> {
    const answer = bridge.available && bridge.paragraphs ? await bridge.paragraphs() : undefined
    return (answer?.ok ? (answer.data as { paragraphs?: NumberedParagraph[] } | null)?.paragraphs : undefined) ?? []
  }
}

/** The open Word document as a document host; a new one only when the bridge changes. */
export function useWordHost(): DocumentHost {
  const bridge = useWordBridge()
  return useMemo(() => wordHostFrom(bridge), [bridge])
}
