import { useMemo } from 'react'

import type { DocumentHost } from '@/documentHost/types'

import type { DocsTransport } from './bridge/transport'
import { googleDocsHostFrom, type GoogleDocsHostOptions } from './googleDocsHost'

/**
 * The open Google Doc as a document host; a new one only when the transport changes. In the
 * sidebar the transport is the listed sidebar's (bridge/postMessageTransport.ts, after its hello);
 * with undefined the host reports Google Docs as not available.
 */
export function useGoogleDocsHost(docs: DocsTransport | undefined, options?: GoogleDocsHostOptions): DocumentHost {
  const every = options?.selectionEveryMs
  return useMemo(() => googleDocsHostFrom(docs, every === undefined ? {} : { selectionEveryMs: every }), [docs, every])
}
