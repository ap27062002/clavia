// Which document host the screens below work on (see ./types.ts). The Word pane provides the Word
// host; the request Documents tab will provide the web host (LB-541).
import { createContext, useContext, type ReactNode } from 'react'

import type { DocumentHost } from './types'

const DocumentHostContext = createContext<DocumentHost | null>(null)

export function DocumentHostProvider({ host, children }: { host: DocumentHost; children: ReactNode }) {
  return <DocumentHostContext.Provider value={host}>{children}</DocumentHostContext.Provider>
}

/**
 * Which host the screen runs in, for the words that name it; 'word' outside a provider, as the
 * pane's words were before the host existed (a story, a test).
 */
export function useHostKind(): DocumentHost['kind'] {
  return useContext(DocumentHostContext)?.kind ?? 'word'
}

/** The document host of the screen this runs in. A screen outside a provider is a wiring mistake. */
export function useDocumentHost(): DocumentHost {
  const host = useContext(DocumentHostContext)
  if (!host) throw new Error('useDocumentHost needs a DocumentHostProvider above it.')
  return host
}
