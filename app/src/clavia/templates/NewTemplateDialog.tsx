import { useNavigate } from 'react-router-dom'
import { useTemplateStore } from '@/clavia/data/templateStore'
import { ClaviaQuill } from '@/clavia/Quill'
import { WaysMenu } from '@/clavia/shared/Menus'

/* the prototype's pen and upload marks (modules.js mx-tpl-new) */
const PEN_IC = (
  <svg className="ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10.6 2.9l2.5 2.5L6 12.5 3 13l.5-3z" />
    <path d="M9.2 4.3l2.5 2.5" />
  </svg>
)
const UPLOAD_IC = (
  <svg className="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 15V4M7.5 8.5 12 4l4.5 4.5" />
    <path d="M4.5 14.5v3a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-3" />
  </svg>
)

/** New Template's three ways in, as the prototype's menu under the button (modules.js mx-tpl-new). */
export default function NewTemplateMenu({ anchor, onClose }: { anchor: HTMLElement | null; onClose: () => void }) {
  const add = useTemplateStore((s) => s.add)
  const navigate = useNavigate()

  const makeBlank = () => {
    const id = `tpl-${Date.now()}`
    add({
      id,
      name: 'Untitled template',
      kind: 'Agreement',
      status: 'draft',
      owner: 'You',
      updated: new Date().toISOString(),
      used: 0,
      version: 1,
      description: '',
      fields: [],
      body: [{ h: '' }, { p: '' }],
    })
    navigate(`/templates/${id}`)
  }

  const ways = [
    {
      key: 'ai',
      icon: <ClaviaQuill tone="paper" className="pb-way-quill" />,
      name: 'Build with AI',
      desc: 'Describe the document, and Clavia drafts it with its blanks named.',
    },
    {
      key: 'upload',
      icon: UPLOAD_IC,
      name: 'From a document',
      desc: 'Upload one of your own agreements, and its terms become the blanks.',
    },
    {
      key: 'blank',
      icon: PEN_IC,
      name: 'Start blank',
      desc: 'An empty page. Write it, and mark the blanks yourself.',
    },
  ]

  // stays mounted while the menu is shut, so a create still running finishes here
  if (!anchor) return null
  return <WaysMenu anchor={anchor} onClose={onClose} ways={ways} onPick={makeBlank} />
}
