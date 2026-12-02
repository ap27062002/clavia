// Area A — New Template: the three ways in, each with its line (feat.templates-list.scope.new-template-menu;
// screen.templates-list.new-describe / new-upload / new-extract). Describe a template opens the create page
// (area F, /templates/new); Upload templates and Extract from signed contracts open area F's dialogs.
// "Start blank" is not in the book, so it is gone: a template is made by one of Clavia's three flows.
import { useNavigate } from 'react-router-dom'
import { ClaviaQuill } from '@/clavia/Quill'
import { WaysMenu } from '@/clavia/shared/Menus'

/* the prototype's paper tiles, each with a small sign of the way in at its corner (modules.js mx-tpl-new) */
const tile = (kind: string, badge: React.ReactNode) => (
  <span className="mx-way-tile">
    <span className={`mx-tile mx-tile--${kind}`} />
    <span className="mx-way-badge">{badge}</span>
  </span>
)
const UP = (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    <path d="M8 12.5V4M4.5 7.5 8 4l3.5 3.5" />
  </svg>
)
const SIGN = (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 12.5c1.5-.2 2.2-2.5 3.2-2.5S7 12 8.2 12s1.8-3.4 3-3.4c.8 0 1 .9 1.8.9" />
  </svg>
)

export type NewWay = 'describe' | 'upload' | 'extract'

/** New Template's menu under the button. Only Legal roles get the button (legal-template.c.may-create). */
export default function NewTemplateMenu({ anchor, onClose, onPick }: { anchor: HTMLElement | null; onClose: () => void; onPick: (way: 'upload' | 'extract') => void }) {
  const navigate = useNavigate()
  if (!anchor) return null
  const ways = [
    { key: 'describe', icon: tile('tpl', <ClaviaQuill tone="paper" className="pb-way-quill" />), name: 'Describe a template', desc: 'AI drafts the template from your description.' },
    { key: 'upload', icon: tile('file', UP), name: 'Upload templates', desc: 'Upload one or more of your existing templates as Word files.' },
    { key: 'extract', icon: tile('vault', SIGN), name: 'Extract from signed contracts', desc: 'AI builds a template from one or more signed contracts.' },
  ]
  const pick = (key: string) => {
    onClose()
    if (key === 'describe') navigate('/templates/new')
    else onPick(key as 'upload' | 'extract')
  }
  return <WaysMenu anchor={anchor} onClose={onClose} ways={ways} onPick={pick} className="tl-new" />
}
