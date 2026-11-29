// Every viewer's lazy boundary, one import() each (viewersLazy.tsx in www): a viewer's code
// loads the first time something of its kind is opened.
import { lazyWithReload } from '@/lib/lazyWithReload'

export const PlaybookArtifactLazy = lazyWithReload(() => import('@/clavia/artifact/viewers/PlaybookArtifact'))
export const RequestDraftArtifactLazy = lazyWithReload(() => import('@/clavia/artifact/viewers/RequestDraftArtifact'))
export const ChatRequestArtifactLazy = lazyWithReload(() => import('@/clavia/artifact/viewers/ChatRequestArtifact'))
export const PlaybookIncomingArtifactLazy = lazyWithReload(() => import('@/clavia/artifact/viewers/PlaybookIncomingArtifact'))
export const TemplateArtifactLazy = lazyWithReload(() => import('@/clavia/templates/chat/EditWithChatPanel'))
export const RequestDocumentArtifactLazy = lazyWithReload(() => import('@/clavia/artifact/viewers/RequestDocumentArtifact'))
