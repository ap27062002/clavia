// The one artifact dispatch (ArtifactViewer.tsx in www): the canvas state's `type` picks the
// viewer, and each viewer is keyed so that opening another artifact starts it fresh rather
// than carrying the last one's draft across.
import { Suspense } from 'react'
import PlaybookOpening from '@/clavia/playbooks/PlaybookOpening'
import PageLoader from '@/clavia/shared/PageLoader'
import { getArtifactRemountKey } from '@/clavia/artifact/getArtifactState'
import { CanvasType, type ArtifactState } from '@/clavia/artifact/types'
import { ChatRequestArtifactLazy, PlaybookArtifactLazy, PlaybookIncomingArtifactLazy, RequestDocumentArtifactLazy, RequestDraftArtifactLazy, TemplateArtifactLazy } from '@/clavia/artifact/viewersLazy'

function Viewer({ artifact }: { artifact: ArtifactState }) {
  const key = getArtifactRemountKey(artifact)
  switch (artifact.type) {
    case CanvasType.Playbook:
      return <PlaybookArtifactLazy key={key} entityId={artifact.props.entityId} />
    case CanvasType.RequestDraft:
      return <RequestDraftArtifactLazy key={key} draftId={artifact.props.draftId} />
    case CanvasType.ChatRequest:
      return <ChatRequestArtifactLazy key={key} />
    case CanvasType.RequestDocument:
      return <RequestDocumentArtifactLazy key={key} documentId={artifact.props.documentId} requestNumber={artifact.props.requestNumber} />
    case CanvasType.PlaybookIncoming:
      return <PlaybookIncomingArtifactLazy key={key} />
    case CanvasType.Template:
      return <TemplateArtifactLazy key={key} templateId={artifact.props.templateId} />
    default:
      return null
  }
}

export default function ArtifactViewer({ artifact }: { artifact: ArtifactState }) {
  return (
    <Suspense fallback={artifact.type === CanvasType.Playbook ? <PlaybookOpening closable>Opening the playbook…</PlaybookOpening> : <PageLoader label="Opening…" />}>
      <Viewer artifact={artifact} />
    </Suspense>
  )
}
