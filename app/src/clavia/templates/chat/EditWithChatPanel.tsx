// Area F — a template beside the chat (the canvas viewer for CanvasType.Template): the template page itself on
// its draft, with every control the person may use, opened from a template card in a reply
// (feat.template-page.scope.beside-the-chat, legal-template.edit-with-chat-land-the-change.r.the-template-beside-shows-the-change).
// The paragraph a change touched is lit and scrolled to. A deleted template keeps the frame open and says so.
import { useEffect, useMemo, useRef, useState } from 'react'
import { useArtifactStore } from '@/clavia/artifact/artifactStore'
import { CLOSE_D, CONTRACT_D, EXPAND_D, Ic } from '@/clavia/artifact/components/icons'
import { useTemplateStore } from '@/clavia/data/templateStore'
import { BesideChat } from '@/clavia/templates/chat/beside'
import { TEMPLATE_MARK } from '@/clavia/templates/chat/marks'
import PageShell from '@/clavia/templates/page/PageShell'
import { BesideHeaderSlot, BesideNameSlot } from '@/clavia/templates/page/header/besideSlot'
import { useChatRights } from '@/clavia/templates/chat/rights'
import { isServerTemplateKey } from '@/clavia/templates/chat/serverChat'
import '@/clavia/templates/chat/chat.css'

export default function EditWithChatPanel({ templateId, onClose }: { templateId: string; onClose?: () => void }) {
  // a template the server keeps is opened by its key (a card names the key, LB-1556), and its row lands in the store
  // only once PageShell has read it
  const t = useTemplateStore((s) => s.templates.find((x) => x.id === templateId) ?? s.templates.find((x) => !!x.serverKey && x.serverKey === templateId))
  // not read yet: the page beside reads it and says itself when it is gone or not shared
  const reading = !t && isServerTemplateKey(templateId)
  const expanded = useArtifactStore((s) => s.expanded)
  const flash = useArtifactStore((s) => s.flash)
  const { close, setExpanded, setFlash } = useArtifactStore.getState()
  const body = useRef<HTMLDivElement>(null)
  // the place in this header where the template page draws its version picker, Comments and Publish (area B's
  // BesideActions), so the panel has the one header
  const [slot, setSlot] = useState<HTMLSpanElement | null>(null)
  // the place the page draws the template's name, renamed where it is written (screen.template-page.beside-name); the
  // panel draws the plain name until the page claims it (while it reads, and when it is gone or not shared)
  const [nameEl, setNameEl] = useState<HTMLSpanElement | null>(null)
  const [named, setNamed] = useState(false)
  const nameSlot = useMemo(() => ({ el: nameEl, claim: setNamed }), [nameEl])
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

  // each change Clavia lands is a new version: the page comes back to the latest draft if an older one was on show
  // (legal-template.edit-with-chat-land-the-change.r.the-template-beside-shows-the-change)
  const claviaVersions = t?.versions.filter((v) => v.madeBy === 'clavia').length ?? 0
  const gone = t ? !!t.deleted : !reading
  // a draft the person may no longer see shows nothing of it (proof.tp-a-card-for-a-draft-the-person-may-no-longer-see-shows-nothing-of-it);
  // asked of the server's rights for a template it read, as the page and its Edit with Chat button are
  const rights = useChatRights(gone ? undefined : t)
  const hidden = !!t && !gone && !rights.loading && !rights.see

  return (
    <div className="deck-view tc-beside" data-kind="template" data-banner="false">
      <header className="deck-top">
        {/* the template's mark beside its name, as every artifact beside a chat has (template-chat.js tplRender lead) */}
        <div className="deck-top-lead">
          <span className="pbv-kind tc-kind" aria-hidden="true">
            {TEMPLATE_MARK}
          </span>
        </div>
        <div className="deck-top-l">
          <div className="deck-title">
            {!named && <span className="deck-title-name">{gone || hidden || !t ? 'Template' : t.name}</span>}
            <span className="tpl-beside-name-slot" ref={setNameEl} />
          </div>
        </div>
        <div className="deck-top-actions">
          <span className="tpl-beside-slot" ref={setSlot} />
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
          <BesideChat.Provider value>
            <BesideHeaderSlot.Provider value={slot}>
              <BesideNameSlot.Provider value={nameSlot}>
                <PageShell key={claviaVersions} templateId={templateId} />
              </BesideNameSlot.Provider>
            </BesideHeaderSlot.Provider>
          </BesideChat.Provider>
        )}
      </div>
    </div>
  )
}
