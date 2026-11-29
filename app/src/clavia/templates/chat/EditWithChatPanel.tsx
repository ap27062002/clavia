// Area F — a template beside the chat (the canvas viewer for CanvasType.Template): the template page itself on
// its draft, with every control the person may use, opened from a template card in a reply
// (feat.template-page.scope.beside-the-chat, legal-template.edit-with-chat-land-the-change.r.the-template-beside-shows-the-change).
// The paragraph a change touched is lit and scrolled to. A deleted template keeps the frame open and says so.
import { useEffect, useRef } from 'react'
import { useArtifactStore } from '@/clavia/artifact/artifactStore'
import { CLOSE_D, CONTRACT_D, EXPAND_D, Ic } from '@/clavia/artifact/components/icons'
import { useTemplateStore } from '@/clavia/data/templateStore'
import PageShell from '@/clavia/templates/page/PageShell'
import { maySee, useViewer } from '@/clavia/templates/who'
import '@/clavia/templates/chat/chat.css'

export default function EditWithChatPanel({ templateId, onClose }: { templateId: string; onClose?: () => void }) {
  const t = useTemplateStore((s) => s.templates.find((x) => x.id === templateId))
  const viewer = useViewer()
  const expanded = useArtifactStore((s) => s.expanded)
  const flash = useArtifactStore((s) => s.flash)
  const { close, setExpanded, setFlash } = useArtifactStore.getState()
  const body = useRef<HTMLDivElement>(null)
  const shut = onClose ?? close

  // light the changed paragraph and bring it into view
  useEffect(() => {
    if (!flash) return
    const el = body.current?.querySelector<HTMLElement>(`[data-block-id="${CSS.escape(flash)}"]`)
    if (!el) return
    el.scrollIntoView({ block: 'center', behavior: 'smooth' })
    el.classList.add('tc-lit')
    const off = setTimeout(() => {
      el.classList.remove('tc-lit')
      setFlash(null)
    }, 2400)
    return () => clearTimeout(off)
  }, [flash, t?.versions.length, setFlash])

  const gone = !t || t.deleted
  // a draft the person may no longer see shows nothing of it (proof.tp-a-card-for-a-draft-the-person-may-no-longer-see-shows-nothing-of-it)
  const hidden = !gone && !maySee(t, viewer.person)

  return (
    <div className="deck-view tc-beside" data-kind="template" data-banner="false">
      <header className="deck-top">
        <div className="deck-top-l">
          <div className="deck-title">
            <span className="deck-title-name">{gone || hidden ? 'Template' : t.name}</span>
          </div>
        </div>
        <div className="deck-top-actions">
          <button className="icon-btn icon-btn-canvas" type="button" aria-label={expanded ? 'Exit full screen' : 'Full screen'} title={expanded ? 'Exit full screen' : 'Full screen'} onClick={() => setExpanded(!expanded)}>
            <Ic d={expanded ? CONTRACT_D : EXPAND_D} />
          </button>
          <button className="icon-btn icon-btn-canvas" type="button" aria-label="Close" title="Close" onClick={shut}>
            <Ic d={CLOSE_D} />
          </button>
        </div>
      </header>
      <div className="tc-beside-body" ref={body}>
        {gone ? (
          <p className="tc-beside-gone">This template has been deleted.</p>
        ) : hidden ? (
          <p className="tc-beside-gone">You don't have access to this template. Ask its owner to share it.</p>
        ) : (
          <PageShell templateId={templateId} />
        )}
      </div>
    </div>
  )
}
