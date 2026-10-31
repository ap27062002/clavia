// A request being put together in chat, in the canvas beside its conversation.
import { useArtifactStore } from '@/clavia/artifact/artifactStore'
import { CLOSE_D, CONTRACT_D, EXPAND_D, Ic } from '@/clavia/artifact/components/icons'
import RequestArtifact, { SubmitButton } from '@/clavia/intake/RequestArtifact'
import { useDraftStore } from '@/clavia/intake/draftStore'

/** A request being put together in chat: its name, Submit, full screen and close. */
export default function RequestDraftArtifact({ draftId }: { draftId: string }) {
  const expanded = useArtifactStore((s) => s.expanded)
  const { close, setExpanded } = useArtifactStore.getState()
  const title = useDraftStore((s) => s.drafts[draftId]?.d.title) ?? 'New request'
  return (
    <div className="deck-view" data-kind="request" data-banner="false">
      <header className="deck-top">
        <div className="deck-top-l">
          <div className="deck-title">
            <span className="deck-title-name">{title}</span>
          </div>
        </div>
        <div className="deck-top-actions">
          <SubmitButton draftId={draftId} threadId={`rq-ses-${draftId}`} />
          <button className="icon-btn icon-btn-canvas" type="button" aria-label={expanded ? 'Exit full screen' : 'Full screen'} title={expanded ? 'Exit full screen' : 'Full screen'} onClick={() => setExpanded(!expanded)}>
            <Ic d={expanded ? CONTRACT_D : EXPAND_D} />
          </button>
          <button className="icon-btn icon-btn-canvas" type="button" aria-label="Close" title="Close" onClick={close}>
            <Ic d={CLOSE_D} />
          </button>
        </div>
      </header>
      <div className="artifact-shell" data-readonly="false">
        <RequestArtifact draftId={draftId} />
      </div>
    </div>
  )
}
