// New Playbook: the three ways in.
//
// ONLY "Build manually" IS BUILT. The other two describe a composer page the prototype has
// (`pbCreatePage`: an attach menu, six connected sources, web and deep-research toggles, a
// live progress line) and this app has not ported. Until it is, they say so.
//
// They used to call `makeBlank` as well — every row in the menu produced the same empty
// playbook, with no error and nothing to tell you the thing you asked for had not happened.
// A person picking "Build with AI" got a blank page and no reason, which reads as the
// feature being broken rather than absent. Saying "not yet" is worse product and better
// information.
//
// `owner` is REQUIRED on the object and is a lookup, so it has to be a member key
// that exists. The skill's rule holds: only ever write an id that came back from
// that object's own rows. So the owner is the member row that claims the signed-in
// person, and when no row claims them the dialog says so instead of inventing a
// key — an unenforced foreign key would accept the bad value and every screen
// that joins on it would quietly find nothing.
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'

import {
  failureMessage,
  newPlaybookKey,
  useCreatePlaybook,
  useMemberNames,
  type PlaybookRow,
} from '@/data'
import { ClaviaQuill } from '@/clavia/Quill'
import { NavIcon } from '@/clavia/icons'
import { WaysMenu } from '@/clavia/shared/Menus'

/* the prototype's pen, for Build manually (playbooks.js PB_WAYS) */
const PEN_IC = (
  <svg className="ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10.6 2.9l2.5 2.5L6 12.5 3 13l.5-3z" />
    <path d="M9.2 4.3l2.5 2.5" />
  </svg>
)

/** New Playbook's three ways in, as the prototype's menu under the button (playbooks.js newPlaybookMenu). */
export default function NewPlaybookMenu({ anchor, onClose }: { anchor: HTMLElement | null; onClose: () => void }) {
  const navigate = useNavigate()
  const createPlaybook = useCreatePlaybook()
  const { currentMember, members, loading } = useMemberNames()
  const [busy, setBusy] = useState(false)

  // the signed-in person's member row, or the first member as a last resort —
  // both came back from OBJ_lb_member, so neither is an invented key
  const owner = currentMember?.member_key ?? members[0]?.member_key

  const makeBlank = async () => {
    if (busy) return
    if (loading) {
      toast('Still loading your workspace. Try again in a moment.')
      return
    }
    if (!owner) {
      toast('A playbook needs an owner, and no member record was found for you.')
      return
    }
    setBusy(true)
    try {
      const key = newPlaybookKey()
      const created = await createPlaybook({
        playbook_key: key,
        name: 'Untitled playbook',
        description: '',
        status: 'draft',
        owner,
        version: 1,
        updated_at: Date.now(),
      } satisfies Partial<PlaybookRow> as Record<string, unknown>)
      // the route is keyed by playbook_key, not by the record id the create
      // handed back — see the note at the top of @/data/playbooks
      navigate(`/playbooks/${created?.playbook_key ?? key}`)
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
      desc: 'Not available yet. Clavia will draft starting positions and fallbacks from a description.',
    },
    {
      key: 'template',
      icon: <NavIcon name="templates" className="ico" />,
      name: 'Choose from template',
      desc: 'Not available yet. Start from one of Clavia’s own playbooks and adjust it.',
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
   * made all three rows do the same thing.
   */
  const pick = (key: string) => {
    if (key === 'blank') return void makeBlank()
    toast(
      key === 'ai'
        ? 'Building a playbook with Clavia is not available yet. Build manually to start one now.'
        : 'Starting from another playbook is not available yet. Build manually to start one now.',
    )
    onClose()
  }

  // stays mounted while the menu is shut, so a create still running finishes here
  if (!anchor) return null
  return <WaysMenu anchor={anchor} onClose={onClose} ways={ways} onPick={pick} />
}
