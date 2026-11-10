// The web document host's `goto` (LB-547): opening a review card's clause scrolls the request
// page to it and marks its words, as the Word host selects it in Word.
//
// The outline is read fresh each time, not kept from the run: the page is typed into while the
// review is open, and a clause someone has since rewritten must say so rather than mark the
// wrong paragraph.

import type { HostResult } from '../types'
import { locateClause } from './locate'
import { readWebText, type CallDoc, type WebDocument, type WebText } from './read'

/** What `goto` needs of the document on the page: LiveDocEditor's handle. */
export interface ClauseMarker {
  markClause: (blockIds: string[], text: string) => boolean
}

export const NOT_ON_PAGE = 'The document is not open on the page.'

export function webGoto(
  callDoc: CallDoc,
  doc: Pick<WebDocument, 'artifactId'>,
  /** the editor on the page now, or null while it is not drawn */
  editor: () => ClauseMarker | null,
) {
  return async (text: string): Promise<HostResult> => {
    const read = await readWebText(callDoc, doc)
    if (!read.ok) return read
    const found = locateClause((read.data as WebText).blocks, text)
    if (!found.ok) return { ok: false, error: found.reason, data: null }
    const page = editor()
    if (!page?.markClause(found.blockIds, text)) return { ok: false, error: NOT_ON_PAGE, data: found }
    return { ok: true, error: null, data: found }
  }
}
