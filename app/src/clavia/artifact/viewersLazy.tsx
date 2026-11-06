// Every viewer's lazy boundary, one import() each (viewersLazy.tsx in www): a viewer's code
// loads the first time something of its kind is opened.
import { lazy } from 'react'

export const PlaybookArtifactLazy = lazy(() => import('@/clavia/artifact/viewers/PlaybookArtifact'))
export const RequestDraftArtifactLazy = lazy(() => import('@/clavia/artifact/viewers/RequestDraftArtifact'))
export const ChatRequestArtifactLazy = lazy(() => import('@/clavia/artifact/viewers/ChatRequestArtifact'))
export const RequestDocumentArtifactLazy = lazy(() => import('@/clavia/artifact/viewers/RequestDocumentArtifact'))
