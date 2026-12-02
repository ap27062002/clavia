// New Playbook: the two ways in.
//
// "BUILD WITH AI" opens /playbooks/new: a fresh conversation with the Clavia agent, headed
// "Create a new Playbook", as New Playbook does in the enterprise chat.
//
// "BUILD MANUALLY" asks `LB | playbook.create` for a blank draft: the automation makes the
// row and its one empty clause, and refuses anyone not on the Legal team (a Legal role or
// Admin), writing nothing (obj-lb-playbook.create.r.only-the-legal-team-creates). The browser
// writes no playbook row itself.
//
// No owner is written. The owner is whoever is signed in when the playbook is created:
// the platform stamps that user on the row as `ownerUserId`, and every screen reads it
// from there. No member record is involved, and nothing falls back to anybody else.
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'

import { ENTITY, failureMessage, failureResult, newPlaybookKey, useCreatePlaybookDraft, useRefresh, type CreatePlaybookResult } from '@/data'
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
  const { create } = useCreatePlaybookDraft()
  const refresh = useRefresh()
  const [busy, setBusy] = useState(false)

  const makeBlank = async () => {
    if (busy) return
    setBusy(true)
    try {
      // The prototype's blank playbook (playbooks.js startBlankPlaybook): no name yet, so the
      // title is its placeholder and the cursor waits in it, and one empty clause under
      // General to write into — both made by the automation.
      const created = await create({ playbookKey: newPlaybookKey() })
      // the Playbooks list and its clause counts are read again, so going back lists the new
      // draft (obj-lb-playbook.create.x.ana-builds-by-hand: "the Playbooks list, read again"; LB-1354)
      void refresh(ENTITY.playbook, ENTITY.playbookClause)
      // the route is keyed by playbook_key, not by the record id the create
      // handed back — see the note at the top of @/data/playbooks. Only the key the server
      // says it made: an unconfirmed create has thrown above (LB-763)
      navigate(`/playbooks/${created.playbook_key}`)
      focusTitle()
    } catch (failure) {
      // the automation's own words: not on the Legal team, or the create stopped half way
      toast(failureMessage(failure, 'This playbook could not be created.'))
      // stopped after the playbook row: the draft is there with no clause, and its sheet
      // offers Add Clause (obj-lb-playbook.create.r.a-create-that-stops-half-way)
      const half = failureResult<CreatePlaybookResult>(failure)?.playbook_key
      if (half) {
        // the row was made, so the list must show it too
        void refresh(ENTITY.playbook, ENTITY.playbookClause)
        navigate(`/playbooks/${half}`)
      }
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
