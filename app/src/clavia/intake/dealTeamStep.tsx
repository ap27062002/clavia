// "Add to the deal team?" for a comment (LB-523,
// legal-comment.r.a-tag-outside-the-deal-team-asks-legal-to-add-them): the note box's step
// (RequestPage `addThenPost`, legal-activity.legal-intake-add-note.r.a-mention-outside-the-deal-team-is-refused-or-adds-them)
// for the comments pane and the requester view's comment replies. Legal is asked to add the people
// off the deal team first and the send goes only once they are on it; a Non-Legal writer is refused.
// `through` resolves whether the send was saved, so one that did not go gets its words back.
import { useState } from 'react'
import { toast } from 'sonner'
import ClaviaConfirm from '@/clavia/shared/ClaviaConfirm'
import { ENTITY, failureMessage, useChangeDealTeam, useRefresh } from '@/data'
import { alreadyOnDealTeam, dealTeamAsk, dealTeamRefusal, mentionGate, type Mention, type RequestParties } from './mentions'

/** The request a comment is on, as far as the step needs it: its id, its key and its deal team. */
export type DealTeamRequest = RequestParties & { id: string; request_key?: string }

export function useDealTeamStep(request: DealTeamRequest | null | undefined, legal: boolean) {
  const { changeDealTeam } = useChangeDealTeam()
  const refresh = useRefresh()
  const [held, setHeld] = useState<{
    outside: Mention[]
    what: 'post' | 'assign'
    go: () => Promise<boolean>
    settle: (saved: boolean) => void
  } | null>(null)
  const [adding, setAdding] = useState(false)

  /** Sends `go` once everyone `named` is on the deal team; absent a request, at once. */
  const through = (named: (Mention & { email?: string })[], what: 'post' | 'assign', go: () => Promise<boolean>) => {
    const gate = request ? mentionGate(named, request, { legal }) : ({ kind: 'post' } as const)
    if (gate.kind === 'post') return go()
    if (gate.kind === 'refuse') {
      toast.error(dealTeamRefusal(gate.outside))
      return Promise.resolve(false)
    }
    return new Promise<boolean>((settle) => setHeld({ outside: gate.outside, what, go, settle }))
  }

  // The yes: each person goes on through the same `Change Deal Team` add the Deal Team tab makes,
  // and only then is the send made. A failed add stops there and says who and why; anyone added
  // before it stays added.
  const addThenSend = async (h: NonNullable<typeof held>) => {
    if (!request || adding) return
    setAdding(true)
    try {
      for (const person of h.outside) {
        try {
          await changeDealTeam({ id: request.id, userId: person.userId, op: 'add' })
        } catch (failure) {
          // added by someone else a moment ago: on the team, which is what was asked
          if (alreadyOnDealTeam(failure)) continue
          refresh(ENTITY.legalRequest, ENTITY.legalActivity)
          toast.error(
            `${person.name} could not be added to the deal team, so nothing was ${h.what === 'assign' ? 'assigned' : 'posted'}. ${failureMessage(failure, '')}`.trim(),
          )
          setHeld(null)
          h.settle(false)
          return
        }
      }
      refresh(ENTITY.legalRequest, ENTITY.legalActivity)
      setHeld(null)
      h.settle(await h.go())
    } finally {
      setAdding(false)
    }
  }

  // Cancel sends nothing and leaves the words in the box.
  const dialog =
    held && request ? (
      <ClaviaConfirm
        {...dealTeamAsk(held.outside, request.request_key ?? 'this request', held.what)}
        tone="primary"
        disabled={adding}
        onConfirm={() => void addThenSend(held)}
        onClose={() => {
          if (adding) return
          held.settle(false)
          setHeld(null)
        }}
      />
    ) : null

  return { through, dialog }
}
