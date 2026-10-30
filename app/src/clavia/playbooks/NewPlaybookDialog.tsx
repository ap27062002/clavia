// New Playbook: the three ways in.
//
// "BUILD WITH AI" IS STILL NOT BUILT, and still says so. It describes a composer page the
// prototype has (`pbCreatePage`: an attach menu, six connected sources, web and
// deep-research toggles, a live progress line) and this app has not ported.
//
// It used to call `makeBlank` as well — every row in the menu produced the same empty
// playbook, with no error and nothing to tell you the thing you asked for had not happened.
// A person picking "Build with AI" got a blank page and no reason, which reads as the
// feature being broken rather than absent. Saying "not yet" is worse product and better
// information.
//
// "CHOOSE FROM TEMPLATE" IS BUILT NOW (LB-166), AND NEEDED NO BACKEND. `LB | playbook.
// duplicate` already copies a playbook and every one of its clauses as a new draft at v1,
// writes that draft's v1 snapshot, and uniquifies the new key — its own doc names this
// screen as one of the two it backs, beside Duplicate on a playbook row. So a template is
// just a playbook that already exists, and the whole way in is a picker over the ones that
// can serve plus the call the row menu was already making.
//
// `owner` is REQUIRED on the object and is a lookup, so it has to be a member key
// that exists. The skill's rule holds: only ever write an id that came back from
// that object's own rows. So the owner is the member row that claims the signed-in
// person, and when no row claims them the dialog says so instead of inventing a
// key — an unenforced foreign key would accept the bad value and every screen
// that joins on it would quietly find nothing.
import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'

import {
  ENTITY,
  failureMessage,
  newPlaybookKey,
  useCreatePlaybook,
  useDuplicatePlaybook,
  useMemberNames,
  usePlaybooks,
  useRefresh,
  type PlaybookRow,
} from '@/data'
import { ClaviaQuill } from '@/clavia/Quill'
import { NavIcon } from '@/clavia/icons'
import ClaviaDialog, { CloseX } from '@/clavia/shared/ClaviaDialog'
import { WaysMenu } from '@/clavia/shared/Menus'
import EmptyState from '@/clavia/shared/EmptyState'
import { useOneAtATime } from '@/clavia/shared/oneAtATime'
import { templateChoices, templateNote } from '@/clavia/playbooks/playbookModel'

/* the prototype's pen, for Build manually (playbooks.js PB_WAYS) */
const PEN_IC = (
  <svg className="ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10.6 2.9l2.5 2.5L6 12.5 3 13l.5-3z" />
    <path d="M9.2 4.3l2.5 2.5" />
  </svg>
)

const nameOf = (row: PlaybookRow) => row.name || 'Untitled playbook'

/**
 * Pick a playbook to start from (playbooks.js templatePicker).
 *
 * THE COPY IS YOURS AND THE SOURCE IS UNTOUCHED — that is the automation's doing, not this
 * dialog's, which is why there is no warning to write here.
 *
 * `ownerMemberKey` is passed when a member row claims the signed-in person, and left out
 * when the read has settled and none does. Unlike a blank create, which has no owner to
 * fall back on and so has to refuse, the automation defaults to the SOURCE playbook's
 * owner — a key that is already stored and therefore already valid. Refusing there would
 * be refusing work that can be done. But it does wait for the read: a copy made while the
 * member rows are still in flight would quietly land on the template's owner instead of
 * the person who asked for it, and nothing on screen would say so.
 */
function TemplatePicker({
  owner,
  ownerLoading,
  onClose,
}: {
  owner: string | undefined
  ownerLoading: boolean
  onClose: () => void
}) {
  const navigate = useNavigate()
  const { playbooks, loading, error } = usePlaybooks()
  const { duplicate } = useDuplicatePlaybook()
  const refresh = useRefresh()
  const { run, busy } = useOneAtATime()

  const choices = useMemo(() => templateChoices(playbooks), [playbooks])

  const use = (row: PlaybookRow) =>
    run(async () => {
      if (ownerLoading) {
        toast('Still loading your workspace. Try again in a moment.')
        return
      }
      try {
        const result = await duplicate({
          sourcePlaybookKey: row.playbook_key,
          name: `${nameOf(row)} copy`,
          ownerMemberKey: owner,
        })
        refresh(ENTITY.playbook, ENTITY.playbookClause)
        const n = result.clauses_copied ?? 0
        toast(
          `Copied “${nameOf(row)}” as a draft${n ? ` with ${n} ${n === 1 ? 'clause' : 'clauses'}` : ''}.`,
        )
        onClose()
        // the automation owns the new key, since it is the one that uniquifies it — so there
        // is nothing to guess if it does not come back, and the refreshed list is the result
        if (result.playbook_key) navigate(`/playbooks/${result.playbook_key}`)
      } catch (failure) {
        // the dialog stays open on a refusal: the automation's own sentence says what was
        // wrong with THAT playbook, and another one may copy fine
        toast(failureMessage(failure, 'This playbook could not be copied.'))
      }
    })

  return (
    <ClaviaDialog label="Choose a template" className="pb-tpl-dlg" onClose={onClose}>
      {(close) => (
        <>
          <header className="pb-dlg-head">
            <h2 className="pb-dlg-t">Choose a template</h2>
            <CloseX onClick={close} />
          </header>
          {/* never an empty box: each of these says what is true right now */}
          {error ? (
            <EmptyState size="inline" tone="error" line="These playbooks could not be loaded. Check your connection and try again." />
          ) : loading ? (
            <p className="mx-pick-none">Loading playbooks…</p>
          ) : choices.length === 0 ? (
            <EmptyState
              size="box"
              icon="book"
              title="No playbook to start from yet"
              line="Build manually to write the first one, and it can be the template for the next."
              className="mx-pick-empty"
            />
          ) : (
            <div className="pb-tpls">
              {choices.map((p) => (
                <button
                  key={p.playbook_key}
                  className="pb-tpl"
                  type="button"
                  disabled={busy}
                  onClick={() => void use(p)}
                >
                  <NavIcon name="playbooks" className="ico pb-tpl-ic" />
                  <span className="pb-tpl-t">
                    <span className="pb-tpl-n">{nameOf(p)}</span>
                    {p.description ? <span className="pb-tpl-d">{p.description}</span> : null}
                  </span>
                  <span className="pb-tpl-ct">{templateNote(p)}</span>
                </button>
              ))}
            </div>
          )}
        </>
      )}
    </ClaviaDialog>
  )
}

/** New Playbook's three ways in, as the prototype's menu under the button (playbooks.js newPlaybookMenu). */
export default function NewPlaybookMenu({ anchor, onClose }: { anchor: HTMLElement | null; onClose: () => void }) {
  const navigate = useNavigate()
  const createPlaybook = useCreatePlaybook()
  const { currentMember, members, loading } = useMemberNames()
  const [busy, setBusy] = useState(false)
  const [picking, setPicking] = useState(false)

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
      desc: 'Copy one of your playbooks, clauses and all, as a draft to adjust.',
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
    if (key === 'template') return setPicking(true)
    toast('Building a playbook with Clavia is not available yet. Choose from template or build manually to start one now.')
    onClose()
  }

  // BEFORE the `anchor` guard, not after: the menu closes as it hands the pick over, so the
  // anchor is already gone by the time the picker first renders, and a picker behind the
  // guard would unmount in the render it opened in.
  if (picking)
    return <TemplatePicker owner={owner} ownerLoading={loading} onClose={() => setPicking(false)} />
  // stays mounted while the menu is shut, so a create still running finishes here
  if (!anchor) return null
  return <WaysMenu anchor={anchor} onClose={onClose} ways={ways} onPick={pick} />
}
