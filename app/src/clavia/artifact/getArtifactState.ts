// The one place an artifact becomes canvas state (getArtifactState.ts in www). Everything that
// opens the canvas comes through here, so no caller decides which viewer a kind gets.
import type { ChatArtifact } from '@/clavia/chat/types'
import { CanvasType, type ArtifactState } from '@/clavia/artifact/types'

export const playbookArtifact = (playbookKey: string): ArtifactState => ({ type: CanvasType.Playbook, props: { entityId: playbookKey } })

/** the playbook Clavia has just built in a chat, while it is brought into ours (LB-633) */
export const playbookIncomingArtifact = (): ArtifactState => ({ type: CanvasType.PlaybookIncoming, props: {} })

export const chatRequestArtifact = (): ArtifactState => ({ type: CanvasType.ChatRequest, props: {} })

export const requestDocumentArtifact = (documentId: string, requestNumber: string, stamp: string): ArtifactState => ({
  type: CanvasType.RequestDocument,
  props: { documentId, requestNumber, stamp },
})

/** a template beside the chat that made or changes it (feat.template-page.scope.beside-the-chat) */
export const templateArtifact = (templateId: string): ArtifactState => ({ type: CanvasType.Template, props: { templateId } })

export const requestDraftArtifact = (draftId: string): ArtifactState => ({ type: CanvasType.RequestDraft, props: { draftId } })

/**
 * What a chat's artifact chip opens in the canvas, or `undefined` when no viewer shows it —
 * the caller then goes to the artifact's own page.
 */
export function getArtifactState(artifact: Pick<ChatArtifact, 'kind' | 'href'>): ArtifactState | undefined {
  switch (artifact.kind) {
    case 'playbook': {
      const key = /^\/playbooks\/(.+)$/.exec(artifact.href)?.[1]
      return key ? playbookArtifact(key) : undefined
    }
    case 'request': {
      const draftId = /^\/chat\/rq-ses-(.+)$/.exec(artifact.href)?.[1]
      return draftId ? requestDraftArtifact(draftId) : undefined
    }
    case 'template': {
      const id = /^\/templates\/([^/]+)$/.exec(artifact.href)?.[1]
      return id ? templateArtifact(id) : undefined
    }
    default:
      return undefined
  }
}

/** The key a viewer remounts on: another artifact starts fresh, never with the last one's draft. */
export function getArtifactRemountKey(artifact: ArtifactState): string {
  switch (artifact.type) {
    case CanvasType.Playbook:
      return `${artifact.type}:${artifact.props.entityId}`
    case CanvasType.RequestDraft:
      return `${artifact.type}:${artifact.props.draftId}`
    case CanvasType.ChatRequest:
    case CanvasType.PlaybookIncoming:
      return artifact.type
    case CanvasType.RequestDocument:
      return `${artifact.type}:${artifact.props.documentId}:${artifact.props.stamp}`
    case CanvasType.Template:
      return `${artifact.type}:${artifact.props.templateId}`
  }
}
