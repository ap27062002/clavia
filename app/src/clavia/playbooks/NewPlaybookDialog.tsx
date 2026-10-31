// New Playbook: the two ways in.
//
// "BUILD WITH AI" opens /playbooks/new: a fresh conversation with the Clavia agent, headed
// "Create a new Playbook", as New Playbook does in the enterprise chat.
//
// No owner is written. The owner is whoever is signed in when the playbook is created:
// the platform stamps that user on the row as `ownerUserId`, and every screen reads it
// from there. No member record is involved, and nothing falls back to anybody else.
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'

import {
  failureMessage,
  newClauseKey,
  newPlaybookKey,
  useCreateClause,
  useCreatePlaybook,
  type PlaybookRow,
} from '@/data'
import { blankClause, desiredClauseRows } from '@/clavia/playbooks/playbookModel'
import { ClaviaQuill } from '@/clavia/Quill'
import { WaysMenu } from '@/clavia/shared/Menus'

/* the prototype's pen, for Build manually (playbooks.js PB_WAYS) */
const PEN_IC = (
  <svg className="ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10.6 2.9l2.5 2.5L6 12.5 3 13l.5-3z" />
    <path d="M9.2 4.3l2.5 2.5" />
  </svg>
)

/** The cursor in the new playbook's title, once the sheet has drawn it. */
function focusTitle() {
  let tries = 0
  const t = setInterval(() => {
    const title = document.querySelector<HTMLInputElement>('.artifact-panel .pbv-title')
    if (title || ++tries > 30) clearInterval(t)
    title?.focus()
  }, 100)
}

/** New Playbook's ways in, as the prototype's menu under the button (playbooks.js newPlaybookMenu). */
export default function NewPlaybookMenu({ anchor, onClose }: { anchor: HTMLElement | null; onClose: () => void }) {
  const navigate = useNavigate()
  const createPlaybook = useCreatePlaybook()
  const createClause = useCreateClause()
  const [busy, setBusy] = useState(false)

  const makeBlank = async () => {
    if (busy) return
    setBusy(true)
    try {
      // The prototype's blank playbook (playbooks.js startBlankPlaybook): no name yet, so the
      // title is its placeholder and the cursor waits in it, and one empty clause under
      // General to write into.
      const key = newPlaybookKey()
      const created = await createPlaybook({
        playbook_key: key,
        name: '',
        description: '',
        status: 'draft',
        version: 1,
        updated_at: Date.now(),
      } satisfies Partial<PlaybookRow> as Record<string, unknown>)
      // the route is keyed by playbook_key, not by the record id the create
      // handed back — see the note at the top of @/data/playbooks
      const pbKey = created?.playbook_key ?? key
      await createClause(desiredClauseRows(pbKey, [blankClause(newClauseKey(pbKey), 'General')])[0]! as Record<string, unknown>)
      navigate(`/playbooks/${pbKey}`)
      focusTitle()
    } catch (failure) {
      toast(failureMessage(failure, 'This playbook could not be created.'))
    } finally {
      setBusy(false)
    }
  }

  const ways = [
    {
      key: 'ai',
      icon: <ClaviaQuill tone="paper" className="pb-way-quill" />,
      name: 'Build with AI',
      desc: 'Describe the playbook to Clavia, and it drafts starting positions and fallbacks.',
    },
    {
      key: 'blank',
      icon: PEN_IC,
      name: 'Build manually',
      desc: 'An empty playbook. Add sections and clauses yourself.',
    },
  ]

  /**
   * ROUTE BY THE KEY. `WaysMenu` hands back the key of the row picked; ignoring it is what
   * made every row do the same thing.
   */
  const pick = (key: string) => {
    if (key === 'blank') return void makeBlank()
    onClose()
    navigate('/playbooks/new')
  }

  // stays mounted while the menu is shut, so a create still running finishes here
  if (!anchor) return null
  return <WaysMenu anchor={anchor} onClose={onClose} ways={ways} onPick={pick} />
}
