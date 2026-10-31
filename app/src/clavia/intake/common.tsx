// The pieces a request is drawn with, on the list and on its page (the
// reference's mxDue, mxReqStatusBtn, mxAttorneyBtn, mxChannel): when it is
// due, where it stands, who has it, and where it came from.
//
// All of it reads LIVE rows, from the legal objects (LB-72). Two consequences run through
// this file:
//
//   * A status move or an assignment is an AUTOMATION, not a field write: Legal Intake |
//     Update Field writes the change and its Activity line. Its refusals come back as a
//     successful HTTP call, so the wrapper throws and we show the automation's own words
//     with `failureMessage`.
//   * The UI keeps its four statuses (plus Cancelled). The legal object has more — the
//     mapping both ways is `fromLegalStatus` / `toLegalStatus` in the data layer.
import { useRef } from 'react'
import { toast } from 'sonner'
import {
  ENTITY,
  REQUEST_STATUS_LABEL,
  SOURCE_LABEL,
  failureMessage,
  followerId,
  labelOf,
  memberName,
  movesBack,
  toLegalStatus,
  toggleFollower,
  useRefresh,
  useRoutingRules,
  useUpdateRequestField,
  dueEdit,
  type DetailEdit,
  type MemberIndex,
  type RequestRow,
} from '@/data'
import { Face } from '@/clavia/shared/Face'
import { assigneeRows, ruleSuggestion } from '@/clavia/intake/assigneeRows'
import { PeopleMenu, TextMenu, WaysMenu, useMenuAnchor } from '@/clavia/shared/Menus'
import { DatePicker } from '@/clavia/shared/DatePicker'
import { useOneAtATime } from '@/clavia/shared/oneAtATime'
import { useState } from 'react'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import outlook from '@/clavia/icons/brand/outlook.svg'
import teams from '@/clavia/icons/brand/teams.svg'
import slack from '@/clavia/icons/brand/slack.svg'
import salesforce from '@/clavia/icons/brand/salesforce.svg'
import gmail from '@/clavia/icons/brand/gmail.svg'

/** The statuses the UI draws and offers. The legal object's own are mapped onto these. */
export type RequestStatus = 'new' | 'progress' | 'waiting' | 'done' | 'cancelled'
export const REQUEST_STATUSES: RequestStatus[] = ['new', 'progress', 'waiting', 'done', 'cancelled']

/** The ring each status is drawn with (the reference's status glyphs). */
export const STATUS_STYLE: Record<RequestStatus, { color: string; svg: string }> = {
  new: {
    color: '#9A968E',
    svg: '<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="5.9" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>',
  },
  progress: {
    color: '#C28A1E',
    svg: '<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="5.9" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M8 4.6a3.4 3.4 0 0 1 0 6.8z" fill="currentColor"/></svg>',
  },
  waiting: {
    color: '#7C8AA0',
    svg: '<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="5.9" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M6.6 5.9v4.2M9.4 5.9v4.2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
  },
  done: {
    color: '#3A8457',
    svg: '<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="6.5" fill="currentColor"/><path d="M5.4 8.2l1.8 1.8 3.5-3.7" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  },
  cancelled: {
    color: '#9A968E',
    svg: '<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="5.9" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M4.4 11.6l7.2-7.2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
  },
}

const FALLBACK_STATUS: RequestStatus = 'new'
/** A stored status, or `new` when the set has grown past what this screen draws. */
export const statusOf = (r: RequestRow): RequestStatus =>
  (REQUEST_STATUSES as string[]).includes(r.status ?? '')
    ? (r.status as RequestStatus)
    : FALLBACK_STATUS

export const isOpen = (r: RequestRow) => statusOf(r) !== 'done' && statusOf(r) !== 'cancelled'

const dayOf = (x: Date) => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime()
/** Whole days from today to an epoch-millisecond stamp; null when there is no date. */
export const daysUntil = (epoch: number | undefined | null) =>
  typeof epoch === 'number' && Number.isFinite(epoch)
    ? Math.round((dayOf(new Date(epoch)) - dayOf(new Date())) / 864e5)
    : null

/** Today, Tomorrow, Yesterday or the date; late in red, close in ink. */
export function Due({ due, done }: { due?: number; done?: boolean }) {
  const diff = daysUntil(due)
  if (diff === null) return <span className="mx-due">No date</span>
  const text =
    diff === 0
      ? 'Today'
      : diff === 1
        ? 'Tomorrow'
        : diff === -1
          ? 'Yesterday'
          : new Date(due!).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })
  return (
    <span className={`mx-due${!done && diff < 0 ? ' is-late' : !done && diff <= 1 ? ' is-soon' : ''}`}>
      {text}
    </span>
  )
}

/**
 * Where the due date came from. `requester` is a date someone asked for, `rule` is one a
 * routing rule set, `default` the workspace's fallback — and ABSENT means unknown, which
 * is what every request made before this was recorded carries. Saying "the workspace
 * default" for an unknown would be a guess presented as a fact.
 */
const DUE_SOURCE_SAID: Record<string, string> = {
  requester: 'the date the requester asked for',
  rule: 'set by a routing rule',
  default: 'the workspace default',
  type_default: 'the default for this type of request',
  manual: 'set by hand',
  agent: 'set by Clavia',
}
/**
 * The sources `dueSource` is actually declared to hold. A value outside this set — including
 * the empty string one routing run has already written — is not a source, and a screen
 * should say nothing rather than guess at it.
 */
export const DUE_SOURCE_KNOWN = new Set(Object.keys(DUE_SOURCE_SAID))

export const dueSourceSaid = (source: string | undefined) =>
  source ? (DUE_SOURCE_SAID[source] ?? `set by ${source}`) : 'where this date came from is not recorded'

const CHANNEL: Record<string, { name: string; logo: string }> = {
  outlook: { name: 'Outlook', logo: outlook },
  teams: { name: 'Teams', logo: teams },
  slack: { name: 'Slack', logo: slack },
  salesforce: { name: 'Salesforce', logo: salesforce },
  gmail: { name: 'Gmail', logo: gmail },
}
/** A channel's name and logo by its key (`outlook`, `slack`…), or null for one with no logo. */
export const channelByKey = (key?: string | null) => (key && CHANNEL[key.toLowerCase()]) || null
export const channelOf = (r: RequestRow) => channelByKey(r.source)
export const sourceName = (r: RequestRow) => labelOf(SOURCE_LABEL, r.source) || 'Manual'

export function Source({ r }: { r: RequestRow }) {
  const ch = channelOf(r)
  return (
    <span className="mx-srcc">
      {ch ? (
        <img src={ch.logo} alt="" />
      ) : (
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M10.6 2.9l2.5 2.5L6 12.5 3 13l.5-3z" />
        </svg>
      )}
      {sourceName(r)}
    </span>
  )
}

const StatusIc = ({ k }: { k: RequestStatus }) => (
  <span className="pb-st-ic" dangerouslySetInnerHTML={{ __html: STATUS_STYLE[k].svg }} />
)

/**
 * The one place a status move is made, so every screen says the same thing about it. The
 * UI status goes to Update Field as the LEGAL status (`progress` starts as `drafting`), as the
 * book says (legal-activity.legal-intake-update-field.r.clavia-moves-it-when-it-starts-work).
 *
 * LB-127: the move carries `expected`, the stored status this screen last read. When somebody
 * moved it meanwhile, Update Field refuses and stores nothing
 * (legal-activity.legal-intake-update-field.r.refuses-when-the-status-moved-under-it), and the
 * screen re-reads so the person sees where it really stands. The screen no longer decides alone
 * that a move is needed: a pick of the status it already shows sends nothing, but re-reads, so a
 * stale screen catches up instead of quietly skipping the move.
 *
 * One move at a time (dec.2026-10-29.one-call-at-a-time-per-control): a second pick while the
 * first runs is dropped, from the status menu and from a list row's Mark as Completed alike.
 */
export function useStatusMove(_index?: MemberIndex) {
  const { updateField } = useUpdateRequestField()
  const refresh = useRefresh()
  const { run, busy } = useOneAtATime()

  const move = async (r: RequestRow, status: RequestStatus) =>
    (await run(async () => {
      if (statusOf(r) === status) {
        refresh(ENTITY.legalRequest)
        return false
      }
      try {
        const result = await updateField({
          id: r.id,
          field: 'status',
          value: toLegalStatus(status),
          expected: r.legal_status,
        })
        refresh(ENTITY.legalRequest, ENTITY.legalActivity)
        toast.success(`${r.request_key} is ${labelOf(REQUEST_STATUS_LABEL, status).toLowerCase()}`)
        // LB-95: the move into Done is kept even when masking its free text failed; say so
        if (result.maskError) toast.warning(result.maskError)
        return true
      } catch (failure) {
        // a refusal may mean the screen is stale; read it again either way
        refresh(ENTITY.legalRequest, ENTITY.legalActivity)
        toast.error(failureMessage(failure, `${r.request_key} could not be moved.`))
        return false
      }
    })) ?? false

  return { move, isPending: busy }
}

/**
 * Follow and unfollow a request (LB-90). `legal_request.followers` was read and used as the
 * Following view's server-side filter, and nothing wrote it — there was no control anywhere.
 *
 * A READ-MODIFY-WRITE, and it has to be: `Legal Intake | Update Field` takes `followers` as
 * the WHOLE list and replaces it, so sending just your own id would unfollow everyone else.
 * `toggleFollower` does that arithmetic and is unit-tested; this hook is the plumbing.
 *
 * The id written is `followerId(index)` — the same accessor the Following view filters on, so
 * the button and the view cannot disagree. See its note for why it is the MEMBER ROW's
 * platform user id and not the session's.
 */
export function useFollow(index: MemberIndex) {
  const { updateField } = useUpdateRequestField()
  const refresh = useRefresh()
  const { run, busy } = useOneAtATime()
  const me = followerId(index)

  const following = (r: RequestRow) => (me ? (r.followers ?? []).includes(me) : false)

  const toggle = async (r: RequestRow) => (await run(() => toggleOnce(r))) ?? false

  const toggleOnce = async (r: RequestRow) => {
    // Without an id there is nothing to write and nothing the view could match, so say that
    // rather than writing a list with an empty string in it.
    if (!me) {
      toast.error(
        index.loading
          ? 'Still working out who you are. Try again in a moment.'
          : 'You have no member record with a platform user id, so following cannot be recorded for you. An administrator must add you to the team.',
      )
      return false
    }
    const was = following(r)
    try {
      // LB-127: `expected` is the list this screen built from. If anybody followed or unfollowed
      // since it was read, Update Field refuses rather than writing a list that drops them
      // (dec.2026-10-29.a-stale-write-is-refused); the re-read below then shows the real list.
      await updateField({
        id: r.id,
        field: 'followers',
        value: toggleFollower(r.followers, me),
        expected: r.followers ?? [],
      })
      refresh(ENTITY.legalRequest, ENTITY.legalActivity)
      toast.success(was ? `No longer following ${r.request_key}` : `Following ${r.request_key}`)
      return true
    } catch (failure) {
      refresh(ENTITY.legalRequest)
      toast.error(
        failureMessage(
          failure,
          was ? `${r.request_key} could not be unfollowed.` : `${r.request_key} could not be followed.`,
        ),
      )
      return false
    }
  }

  return { toggle, following, isPending: busy, canFollow: !!me }
}

/** Follow / Following, as a button. Absent entirely when the person cannot follow. */
export function FollowButton({ r, index }: { r: RequestRow; index: MemberIndex }) {
  const { toggle, following, isPending, canFollow } = useFollow(index)
  // Nothing is offered to someone who has no id to record — a button that always refuses is
  // worse than no button. The Following view says the same thing in words.
  if (!canFollow) return null
  const on = following(r)
  return (
    <button
      className="rqp-sg-ok"
      type="button"
      disabled={isPending}
      aria-pressed={on}
      // WHAT IT WILL DO, NOT WHAT IS TRUE. "Following" was a state label on a control whose
      // only purpose is to be pressed, so the one thing it did not say was that pressing it
      // stops. The state is not lost: a button reading "Unfollow" can only mean you are
      // following, and `aria-pressed` carries it for a screen reader either way.
      title={
        on
          ? 'You are following this request: it appears in your Following view on Intake. Press to stop.'
          : 'Keep this request in your Following view on Intake. It does not send you anything.'
      }
      onClick={() => void toggle(r)}
    >
      {on ? 'Unfollow' : 'Follow'}
    </button>
  )
}

/**
 * Change one field on a request and say so (LB-125).
 *
 * Every write goes through `Legal Intake | Update Field`, which writes the change AND its
 * Activity line — so this is never a bare field write, and the thread always records who
 * changed what. Its refusals arrive as a successful HTTP call, so the wrapper throws and the
 * automation's own words are what the person reads.
 *
 * It takes a `DetailEdit` rather than loose arguments so the value and the sentence cannot
 * drift apart — the builders in the data layer are where the type and code mistakes live.
 */
export function useEditField() {
  const { updateField, isPending } = useUpdateRequestField()
  const refresh = useRefresh()

  const set = async (r: RequestRow, edit: DetailEdit) => {
    try {
      await updateField({ id: r.id, field: edit.field, value: edit.value })
      refresh(ENTITY.legalRequest, ENTITY.legalActivity)
      toast.success(edit.said)
      return true
    } catch (failure) {
      toast.error(failureMessage(failure, `${r.request_key} could not be changed.`))
      return false
    }
  }

  return { set, isPending }
}

/** A tick for the choice in force, matching the status menu's own marker. */
const PICKED = (
  <span className="mx-st-mi">
    <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3.5 8.5l3 3 6-6.5" />
    </svg>
  </span>
)

/**
 * A value you can change, drawn exactly as the status and assignee controls are: the same
 * `mx-st-btn` pill, the same `WaysMenu` beneath it, the same `useMenuAnchor`.
 *
 * Deliberately NOT a new menu component. The app carried two menu systems for a while and
 * LB-116 spent a PR removing the generic one; adding a third here, however small, undoes it.
 *
 * A field with nothing in it shows `placeholder` rather than a dash, because a dash reads as
 * "there is nothing here" while this control means "nothing here YET, and you can set it".
 */


/**
 * A free-text Details row, editable in place (LB-135).
 *
 * The counterpart to `FieldPicker` for the fields that have no option list — a counterparty's
 * registered office is whatever it is. Same anchored popover, so a text row and a picker row
 * in the same column behave alike.
 *
 * NO CLEAR. `FieldPicker` offers one because a code can be genuinely absent, but the
 * automations refuse an empty string on these with `'the new title is empty'` and the like,
 * and `TextMenu` will not offer Save for one. Clearing a counterparty's name is not a thing
 * a person means to do from a detail row.
 */
export function FieldText({
  value,
  label,
  placeholder = 'Set',
  multiline,
  busy,
  onSave,
}: {
  value?: string
  /** names the field in the editor's heading, not the row's own label */
  label: string
  placeholder?: string
  multiline?: boolean
  busy?: boolean
  onSave: (next: string) => void
}) {
  const { anchor, toggle, close } = useMenuAnchor()
  return (
    <>
      <button className="pb-st mx-st mx-st-btn" type="button" disabled={busy} onClick={toggle}>
        {value ? value : <span className="rqv-none">{placeholder}</span>}
      </button>
      {anchor && (
        <TextMenu
          anchor={anchor}
          value={value}
          label={label}
          placeholder={placeholder}
          multiline={multiline}
          busy={busy}
          onClose={close}
          onSave={onSave}
        />
      )}
    </>
  )
}

/**
 * The due date, changeable where it is shown (LB-136).
 *
 * The list row showed `Due` as plain text while Status and Assigned to beside it were both
 * editable, so the one date a lawyer actually re-plans was the one field they had to open the
 * request to change.
 *
 * It keeps the SAME `Due` display rather than a date string of its own, so a row that is late
 * still reads as late while it is being changed — the overdue mark belongs to the value, not
 * to the control.
 *
 * Each instance holds its own picker. A list of twenty rows makes twenty, which is fine: the
 * picker renders nothing until its anchor is set, so an unopened one costs a hook and no DOM.
 */
export function DueButton({ r, done }: { r: RequestRow; done?: boolean }) {
  const { set: setField, isPending } = useEditField()
  const picker = useDatePicker(r.due, (ms) => void setField(r, dueEdit(ms)))
  return (
    <>
      <button
        className="mx-due-b"
        type="button"
        disabled={isPending}
        aria-label={
          r.due
            ? `Due ${new Date(r.due).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}. Change`
            : 'Set a due date'
        }
        onClick={picker.open}
      >
        {r.due ? <Due due={r.due} done={done} /> : <span className="rqv-none">Set a date</span>}
      </button>
      {picker.picker}
    </>
  )
}

export function FieldPicker({
  value,
  options,
  onPick,
  onClear,
  placeholder = 'Set',
  disabled,
}: {
  value?: string
  options: { code: string; label: string }[]
  onPick: (code: string) => void
  onClear?: () => void
  placeholder?: string
  disabled?: boolean
}) {
  const { anchor, toggle, close } = useMenuAnchor()
  const current = options.find((o) => o.code === value)
  // A null byte cannot occur in a stored code, so this can never collide with a real one.
  const CLEAR = '\u0000clear'
  return (
    <>
      <button className="pb-st mx-st mx-st-btn" type="button" aria-haspopup="menu" disabled={disabled} onClick={toggle}>
        {current ? current.label : <span className="rqv-none">{placeholder}</span>}
        <span className="rqp-stage-chev">
          <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4.5 6.5 8 10l3.5-3.5" />
          </svg>
        </span>
      </button>
      {anchor && (
        <WaysMenu
          small
          anchor={anchor}
          onClose={close}
          ways={[
            ...options.map((o) => ({
              key: o.code,
              name: o.label,
              on: o.code === value,
              icon: o.code === value ? PICKED : <span className="mx-st-mi" />,
            })),
            ...(onClear && current ? [{ key: CLEAR, name: 'Clear', icon: <span className="mx-st-mi" /> }] : []),
          ]}
          onPick={(k) => (k === CLEAR ? onClear?.() : onPick(k))}
        />
      )}
    </>
  )
}

/**
 * A date you can change: the value is the control, and clicking it opens OUR calendar.
 *
 * THE NATIVE PICKER IS GONE. This used to be a hidden `<input type="date">` opened with
 * `showPicker()`. That took the browser's calendar, which wears none of Clavia's type or
 * colour, cannot mark today the way the rest of the app does, looks different on every
 * platform, and is click-gated in some browsers — so pressing Enter on the value could open
 * nothing at all. `DatePicker` in `@/clavia/shared/DatePicker` replaces it.
 *
 * The value keeps the prototype's affordance: `.rqd-v.is-act` with a chevron that fades in
 * on hover, which `cell()` applies when it is given a `run`.
 *
 * 17:00 LOCAL is set HERE rather than in the calendar, because it is a fact about a due
 * date, not about choosing a square on a grid. The routing automation lands its dates on the
 * workspace cutoff, which `legal_intake_settings` puts at 17:00 `Asia/Kolkata` while the
 * written rule says 17:00 London (LB-112, open), so a hand-set date may sit a few hours from
 * an automation-set one.
 */
export function useDatePicker(value: number | undefined, onPick: (ms: number) => void) {
  const { anchor, toggle, close } = useMenuAnchor()

  const chosen =
    typeof value === 'number' && Number.isFinite(value) ? new Date(value) : undefined

  const picker = anchor ? (
    <DatePicker
      anchor={anchor}
      value={chosen}
      onClose={close}
      onPick={(day) => onPick(new Date(day.getFullYear(), day.getMonth(), day.getDate(), 17, 0, 0, 0).getTime())}
    />
  ) : null

  return { open: toggle, picker }
}

/** Where it stands, as a button that moves it and says so in Activity. */
export function StatusButton({
  r,
  index,
  className = '',
  chev,
}: {
  r: RequestRow
  index?: MemberIndex
  className?: string
  chev?: boolean
}) {
  const { move, isPending } = useStatusMove(index)
  const { anchor, toggle, close } = useMenuAnchor()
  const st = statusOf(r)
  // Done is the end (legal-activity.legal-intake-update-field.r.done-is-the-end): the status
  // still shows, but there is nothing to pick, so the menu does not open.
  const done = st === 'done'
  // A move back warns first and stores nothing until the person goes on
  // (legal-activity.legal-intake-update-field.r.a-move-backwards-warns-first).
  const [back, setBack] = useState<RequestStatus | null>(null)
  const pick = (k: RequestStatus) => {
    if (movesBack(r, k)) setBack(k)
    else void move(r, k)
  }
  return (
    <>
      <button
        className={`pb-st mx-st mx-st-btn${className ? ` ${className}` : ''}`}
        type="button"
        aria-haspopup="menu"
        title={done ? 'Done is the end: this request cannot be moved' : 'Change Status'}
        disabled={isPending || done}
        style={{ '--st': STATUS_STYLE[st].color } as React.CSSProperties}
        onClick={toggle}
      >
        <StatusIc k={st} />
        {labelOf(REQUEST_STATUS_LABEL, st)}
        {chev && (
          <span className="rqp-stage-chev">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              <path d="m7 10 5 5 5-5" />
            </svg>
          </span>
        )}
      </button>
      {anchor && (
        <WaysMenu
          small
          anchor={anchor}
          onClose={close}
          ways={REQUEST_STATUSES.map((k) => ({
            key: k,
            name: labelOf(REQUEST_STATUS_LABEL, k),
            on: k === st,
            icon: <span className="mx-st-mi" style={{ color: STATUS_STYLE[k].color }} dangerouslySetInnerHTML={{ __html: STATUS_STYLE[k].svg }} />,
          }))}
          onPick={(k) => pick(k as RequestStatus)}
        />
      )}
      <AlertDialog open={!!back} onOpenChange={(o) => !o && setBack(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              Move {r.request_key} back to {back ? labelOf(REQUEST_STATUS_LABEL, back) : ''}?
            </AlertDialogTitle>
            <AlertDialogDescription>
              It is {labelOf(REQUEST_STATUS_LABEL, st)}{r.stage ? `, at ${r.stage}` : ''}. This moves it back
              {back === 'new' ? ' to the start' : ' to an earlier stage'}.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Keep it where it is</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                if (back) void move(r, back)
                setBack(null)
              }}
            >
              Move it back
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}

/**
 * Give a request to someone in legal, through Update Field. A member with a platform user
 * is assigned by that user id; one with none yet (most of the seeded members) is assigned
 * by name only, which Update Field supports and stores as `assigneeName`.
 */
export function useAssign() {
  const { updateField } = useUpdateRequestField()
  const refresh = useRefresh()
  const { run, busy } = useOneAtATime()

  // one assignment at a time (dec.2026-10-29.one-call-at-a-time-per-control)
  const assign = (r: RequestRow, member: MemberIndex['members'][number] | null) =>
    run(() => assignOnce(r, member))

  const assignOnce = async (r: RequestRow, member: MemberIndex['members'][number] | null) => {
    try {
      await updateField({
        id: r.id,
        field: 'assignee',
        value: member?.platform_user_id ?? '',
        name: member ? (member.full_name ?? member.member_key) : undefined,
      })
      refresh(ENTITY.legalRequest, ENTITY.legalActivity)
      toast.success(
        member
          ? `${r.request_key} is with ${member.full_name ?? member.member_key}`
          : `${r.request_key} is unassigned`,
      )
    } catch (failure) {
      toast.error(failureMessage(failure, `${r.request_key} could not be assigned.`))
    }
  }

  return { assign, isPending: busy }
}



/**
 * Who owns the DEAL — not who owns the request (LB-135).
 *
 * Deliberately separate from `AssigneeButton`, which writes `assignee` through its own
 * automation op and offers only the legal side. A deal owner is normally the salesperson, so
 * this offers everybody rather than `side === 'legal'`, and it writes one key of the stored
 * `deal` through a merge.
 *
 * IT STORES A PLATFORM USER ID, not a member row id, so a member with no `platform_user_id`
 * cannot be a deal owner and is not offered. Offering one would write an empty string, which
 * is how this field stores "nobody".
 */
export function DealOwnerButton({
  index,
  userId,
  busy,
  onPick,
}: {
  r: RequestRow
  index: MemberIndex
  userId?: string
  busy?: boolean
  onPick: (userId: string, name: string) => void
}) {
  const { anchor, toggle, close } = useMenuAnchor()
  // only people the field can actually hold
  const people = index.members.filter((m) => !!m.platform_user_id?.trim())
  const current = userId ? people.find((m) => m.platform_user_id?.trim() === userId) : undefined
  const name = current ? (current.full_name ?? current.member_key) : (memberName(index, userId) ?? userId ?? null)
  return (
    <>
      <button
        className={`mx-atty${name ? '' : ' is-none'}`}
        type="button"
        aria-haspopup="listbox"
        aria-label={name ? `The deal is owned by ${name}. Change` : 'Set the deal owner'}
        disabled={busy}
        onClick={toggle}
      >
        {name ? <Face name={name} className="pb-av" /> : null}
        {name ? <span className="pb-owner-n">{name}</span> : <span className="mx-atty-t">No owner</span>}
        <span className="mx-atty-chev">
          <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4.5 6.5 8 10l3.5-3.5" />
          </svg>
        </span>
      </button>
      {anchor && (
        <PeopleMenu
          anchor={anchor}
          onClose={close}
          label="Set the deal owner"
          head={name ? `${name} owns the deal` : 'The deal has no owner'}
          sub={current?.title ?? undefined}
          empty={index.loading ? 'Loading people…' : 'Nobody has a platform user id, so no deal owner can be recorded.'}
          rows={people.map((m) => {
            const n = m.full_name ?? m.member_key
            const uid = m.platform_user_id!.trim()
            return { key: uid, name: n, on: uid === userId, face: <Face name={n} className="pb-av mx-ap-av" /> }
          })}
          onPick={(uid) => {
            const m = people.find((x) => x.platform_user_id?.trim() === uid)
            onPick(uid, m ? (m.full_name ?? m.member_key) : uid)
          }}
          // An empty string is how the field stores nobody — the key stays, which is what the
          // merge needs; dropping it would leave the old owner in place.
          remove={name ? { label: 'Clear the owner', run: () => onPick('', '') } : undefined}
        />
      )}
    </>
  )
}

/**
 * Who has it, and a picker of the people in legal to give it to. Never prints a raw id:
 * the name the request holds is shown when no member row matches it.
 */
export function AssigneeButton({ r, index }: { r: RequestRow; index: MemberIndex }) {
  const { assign, isPending } = useAssign()
  const name = memberName(index, r.assignee) ?? r.assignee_name ?? null
  const { anchor, toggle, close } = useMenuAnchor()
  return (
    <>
      <button
        className={`mx-atty${name ? '' : ' is-none'}`}
        type="button"
        aria-haspopup="listbox"
        aria-label={name ? `Assigned to ${name}. Change` : 'Assign an attorney'}
        disabled={isPending}
        onClick={toggle}
      >
        {name ? <Face name={name} className="pb-av" /> : null}
        {name ? <span className="pb-owner-n">{name}</span> : <span className="mx-atty-t">Unassigned</span>}
        <span className="mx-atty-chev">
          <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4.5 6.5 8 10l3.5-3.5" />
          </svg>
        </span>
      </button>
      {anchor && <AssigneeMenu r={r} index={index} anchor={anchor} onClose={close} assign={assign} hasOne={!!name} />}
    </>
  )
}

/**
 * The prototype's assign picker (mxAssignPicker, LB-126): a search over the legal team, the
 * signed-in person first and marked You, and — while nobody has it — the owner of the routing
 * rule that matched it first, marked Suggested. Mounted only while open, so a list of fifty
 * rows does not read the routing rules fifty times.
 */
function AssigneeMenu({
  r,
  index,
  anchor,
  onClose,
  assign,
  hasOne,
}: {
  r: RequestRow
  index: MemberIndex
  anchor: HTMLElement
  onClose: () => void
  assign: ReturnType<typeof useAssign>['assign']
  hasOne: boolean
}) {
  const { data: rules } = useRoutingRules()
  const legal = index.members.filter((m) => m.side === 'legal')
  const people = legal.map((m) => ({ id: m.id, name: m.full_name ?? m.member_key }))
  const rows = assigneeRows(people, {
    assigneeId: r.assignee,
    meId: index.current?.id,
    suggestion: ruleSuggestion(r, rules ?? [], people),
  })
  return (
    <PeopleMenu
      anchor={anchor}
      onClose={onClose}
      label="Assign an attorney"
      search="Assign to…"
      empty={index.loading ? 'Loading people…' : 'Nobody in legal to choose from yet.'}
      rows={rows.map((p) => ({ key: p.id, name: p.name, on: p.on, you: p.you, why: p.why, after: p.after, face: <Face name={p.name} className="pb-av mx-ap-av" /> }))}
      onPick={(id) => void assign(r, legal.find((m) => m.id === id) ?? null)}
      remove={hasOne ? { label: 'Remove assignee', run: () => void assign(r, null) } : undefined}
    />
  )
}

/** A requester's face: their photo, or their initials (mx-ini). */
export const Person = ({ name, cls = 'pb-av mx-sb-av' }: { name: string; cls?: string }) => (
  <Face name={name} className={`mx-ini ${cls}`} />
)
