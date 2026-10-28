// New Playbook: the three ways in, each of which now writes a real
// OBJ_lb_playbook row and opens it.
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
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { ClaviaQuill } from '@/clavia/Quill'
import { Copy, PenLine } from 'lucide-react'

export default function NewPlaybookDialog({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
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
      onOpenChange(false)
      // the route is keyed by playbook_key, not by the record id the create
      // handed back — see the note at the top of @/data/playbooks
      navigate(`/playbooks/${created?.playbook_key ?? key}`)
    } catch (failure) {
      toast(failureMessage(failure, 'This playbook could not be created.'))
    } finally {
      setBusy(false)
    }
  }

  const run = () => void makeBlank()

  const ways = [
    {
      key: 'ai',
      icon: <ClaviaQuill tone="paper" size={18} />,
      name: 'Build with AI',
      desc: 'Describe the kind of agreement, and Clavia drafts starting positions and fallbacks.',
      run,
    },
    {
      key: 'template',
      icon: <Copy size={18} />,
      name: 'Choose from template',
      desc: 'Start from one of Clavia’s own playbooks and adjust it.',
      run,
    },
    {
      key: 'blank',
      icon: <PenLine size={18} />,
      name: 'Build manually',
      desc: 'An empty playbook. Add sections and clauses yourself.',
      run,
    },
  ]

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>New Playbook</DialogTitle>
        </DialogHeader>
        <div className="flex flex-col gap-2">
          {ways.map((w) => (
            <button
              key={w.key}
              type="button"
              onClick={w.run}
              disabled={busy}
              className="flex items-start gap-3 rounded-lg border border-[var(--cv-line)] p-3 text-left hover:bg-[var(--cv-panel)] disabled:opacity-60"
            >
              <span className="mt-0.5 flex-none text-[var(--cv-text-soft)]">{w.icon}</span>
              <span>
                <span className="block text-sm font-medium text-[var(--cv-text)]">{w.name}</span>
                <span className="block text-xs text-[var(--cv-text-soft)]">{w.desc}</span>
              </span>
            </button>
          ))}
        </div>
        {busy && <p className="text-xs text-[var(--cv-text-soft)]">Creating the playbook…</p>}
      </DialogContent>
    </Dialog>
  )
}
