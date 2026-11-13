// The playbook Clavia has just built in a chat, in the moment before it is ours (LB-633). The
// copilot would draw its own canvas on the agent's copy, with no Publish; that canvas is closed
// as it opens (ImportAgentPlaybook), and this stands in its place, in our playbook's frame,
// until the import has made the playbook and the chat moves onto it with the playbook docked.
import { useEffect } from 'react'
import { useArtifactStore } from '@/clavia/artifact/artifactStore'
import { CLOSE_D, Ic, PlaybookMark } from '@/clavia/artifact/components/icons'

export default function PlaybookIncomingArtifact() {
  const close = useArtifactStore((s) => s.close)
  // the playbook's own viewer, fetched while the import runs, so it takes this one's place at once
  useEffect(() => {
    void import('@/clavia/artifact/viewers/PlaybookArtifact')
  }, [])
  return (
    <div className="deck-view" data-kind="playbook">
      <header className="deck-top">
        <div className="deck-top-lead">
          <span className="pbv-kind" aria-hidden="true">
            <PlaybookMark />
          </span>
        </div>
        <div className="deck-top-l">
          <div className="deck-title">
            <span className="deck-title-name">Clavia's playbook</span>
          </div>
        </div>
        <div className="deck-top-actions">
          <button className="icon-btn icon-btn-canvas" type="button" aria-label="Close" title="Close" onClick={close}>
            <Ic d={CLOSE_D} />
          </button>
        </div>
      </header>
      <div className="rqart" role="status" aria-live="polite">
        <div className="rqb-empty">
          <div className="rqb-ghost">
            {['w60', 'w90', 'w75', 'w40', 'w85', 'w55'].map((w) => (
              <i key={w} className={w} />
            ))}
          </div>
          <b>Bringing Clavia's playbook into Playbooks…</b>
          <p>It opens here, ready to edit and publish, as soon as Clavia's reply is done.</p>
        </div>
      </div>
    </div>
  )
}
