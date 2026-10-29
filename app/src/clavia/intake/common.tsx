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
import { toast } from 'sonner'
import {
  ENTITY,
  REQUEST_STATUS_LABEL,
  SOURCE_LABEL,
  failureMessage,
  followerId,
  labelOf,
  memberName,
  toLegalStatus,
  toggleFollower,
  useRefresh,
  useUpdateRequestField,
  type LegalField,
  type MemberIndex,
  type RequestRow,
} from '@/data'
import { Face } from '@/clavia/shared/Face'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import outlook from '@/clavia/icons/brand/outlook.svg'
import teams from '@/clavia/icons/brand/teams.svg'
import slack from '@/clavia/icons/brand/slack.svg'
import salesforce from '@/clavia/icons/brand/salesforce.svg'
import gmail from '@/clavia/icons/brand/gmail.svg'

/** The statuses the UI draws and offers. The legal object's own are mapped onto these. */
export type RequestStatus = 'new' | 'progress' | 'waiting' | 'done' | 'cancelled'
export const REQUEST_STATUSES: RequestStatus[] = ['new', 'progress', 'waiting', 'done', 'cancelled']

/** The ring each status is drawn with (the reference's status glyphs). */
const STATUS_STYLE: Record<RequestStatus, { color: string; svg: string }> = {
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
export const dueSourceSaid = (source: string | undefined) =>
  source ? (DUE_SOURCE_SAID[source] ?? `set by ${source}`) : 'where this date came from is not recorded'

const CHANNEL: Record<string, { name: string; logo: string }> = {
  outlook: { name: 'Outlook', logo: outlook },
  teams: { name: 'Teams', logo: teams },
  slack: { name: 'Slack', logo: slack },
  salesforce: { name: 'Salesforce', logo: salesforce },
  gmail: { name: 'Gmail', logo: gmail },
}
const channelOf = (r: RequestRow) => (r.source && CHANNEL[r.source]) || null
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
 * UI status goes to Update Field as the LEGAL status (`progress` starts as `drafting`).
 */
export function useStatusMove(_index?: MemberIndex) {
  const { updateField, isPending } = useUpdateRequestField()
  const refresh = useRefresh()

  const move = async (r: RequestRow, status: RequestStatus) => {
    if (statusOf(r) === status) return false
    try {
      await updateField({ id: r.id, field: 'status', value: toLegalStatus(status) })
      refresh(ENTITY.legalRequest, ENTITY.legalActivity)
      toast.success(`${r.request_key} is ${labelOf(REQUEST_STATUS_LABEL, status).toLowerCase()}`)
      return true
    } catch (failure) {
      toast.error(failureMessage(failure, `${r.request_key} could not be moved.`))
      return false
    }
  }

  return { move, isPending }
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
  const { updateField, isPending } = useUpdateRequestField()
  const refresh = useRefresh()
  const me = followerId(index)

  const following = (r: RequestRow) => (me ? (r.followers ?? []).includes(me) : false)

  const toggle = async (r: RequestRow) => {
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
      await updateField({ id: r.id, field: 'followers', value: toggleFollower(r.followers, me) })
      refresh(ENTITY.legalRequest, ENTITY.legalActivity)
      toast.success(was ? `No longer following ${r.request_key}` : `Following ${r.request_key}`)
      return true
    } catch (failure) {
      toast.error(
        failureMessage(
          failure,
          was ? `${r.request_key} could not be unfollowed.` : `${r.request_key} could not be followed.`,
        ),
      )
      return false
    }
  }

  return { toggle, following, isPending, canFollow: !!me }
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
      className={`pb-btn${on ? ' pb-btn--primary' : ''}`}
      type="button"
      disabled={isPending}
      aria-pressed={on}
      onClick={() => void toggle(r)}
    >
      {on ? 'Following' : 'Follow'}
    </button>
  )
}

/**
 * Change ONE field on a request and say so (LB-125).
 *
 * Every write goes through `Legal Intake | Update Field`, which writes the change AND its
 * Activity line — so this is never a bare field write, and the thread always records who
 * changed what. Its refusals arrive as a successful HTTP call, so the wrapper throws and the
 * automation's own words are what the person reads.
 *
 * `said` is the sentence on success, in the screen's words rather than the automation's,
 * because a person who just picked a value wants it confirmed in the terms they picked it in.
 */
export function useEditField() {
  const { updateField, isPending } = useUpdateRequestField()
  const refresh = useRefresh()

  const set = async (r: RequestRow, field: LegalField, value: unknown, said: string) => {
    try {
      await updateField({ id: r.id, field, value })
      refresh(ENTITY.legalRequest, ENTITY.legalActivity)
      toast.success(said)
      return true
    } catch (failure) {
      toast.error(failureMessage(failure, `${r.request_key} could not be changed.`))
      return false
    }
  }

  return { set, isPending }
}

/**
 * A value you can change, drawn as the status and assignee controls are (LB-125): the same
 * `mx-st-btn` pill with a chevron, and the same dropdown beneath it, so an editable field on
 * the Details tab reads as the same kind of thing as the ones that were already editable.
 *
 * A field with nothing in it shows `placeholder` rather than a dash, because a dash reads as
 * "there is nothing here" while this control means "nothing here YET, and you can set it".
 * `onClear` adds a "Clear" item — only where emptying the field is a real state, which is why
 * it is opt-in rather than always offered.
 */
export function FieldPicker({
  value,
  options,
  onPick,
  onClear,
  placeholder = 'Set',
  disabled,
}: {
  /** the CODE currently stored, or undefined */
  value?: string
  /** code → label, in the order they should be offered */
  options: { code: string; label: string }[]
  onPick: (code: string) => void
  onClear?: () => void
  placeholder?: string
  disabled?: boolean
}) {
  const current = options.find((o) => o.code === value)
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          className="pb-st mx-st mx-st-btn"
          type="button"
          disabled={disabled}
          onClick={(e) => e.stopPropagation()}
        >
          {current ? current.label : <span className="rqv-none">{placeholder}</span>}
          <span className="rqp-stage-chev">
            <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4.5 6.5 8 10l3.5-3.5" />
            </svg>
          </span>
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" onClick={(e) => e.stopPropagation()}>
        {options.map((o) => (
          <DropdownMenuItem key={o.code} onSelect={() => onPick(o.code)}>
            {o.label}
          </DropdownMenuItem>
        ))}
        {onClear && current && (
          <>
            <DropdownMenuSeparator />
            <DropdownMenuItem onSelect={() => onClear()}>Clear</DropdownMenuItem>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

/**
 * The due date, as a date you can change.
 *
 * A NATIVE DATE INPUT, not a hand-built calendar: it is keyboard- and screen-reader-usable
 * for free, it speaks the viewer's own date format, and a bespoke one here would be a second
 * date control to maintain for no gain.
 *
 * THE TIME OF DAY IS 17:00 LOCAL, and that is an approximation worth knowing about. The
 * routing automation works in whole working days and lands its dates on the workspace's
 * cutoff — which `legal_intake_settings` currently puts at 17:00 `Asia/Kolkata`, while the
 * written rule says 17:00 London (LB-112, open). Until that is settled, a hand-set date uses
 * the viewer's own 17:00 so it reads as "end of that day" wherever they are, and may differ
 * from an automation-set date by a few hours.
 */
export function DueField({
  due,
  onPick,
  disabled,
}: {
  due?: number
  onPick: (epochMs: number) => void
  disabled?: boolean
}) {
  // `toISOString` is UTC, which can be the wrong day for a viewer east or west of it — so
  // the value is built from the local parts instead.
  const asInput = (epoch?: number) => {
    if (typeof epoch !== 'number' || !Number.isFinite(epoch)) return ''
    const d = new Date(epoch)
    const p = (n: number) => String(n).padStart(2, '0')
    return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`
  }
  return (
    <input
      className="mt-ask-in rqd-date"
      type="date"
      value={asInput(due)}
      disabled={disabled}
      onClick={(e) => e.stopPropagation()}
      onChange={(e) => {
        const [y, m, d] = e.target.value.split('-').map(Number)
        if (!y || !m || !d) return
        onPick(new Date(y, m - 1, d, 17, 0, 0, 0).getTime())
      }}
    />
  )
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
  const st = statusOf(r)
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          className={`pb-st mx-st mx-st-btn${className ? ` ${className}` : ''}`}
          type="button"
          disabled={isPending}
          style={{ '--st': STATUS_STYLE[st].color } as React.CSSProperties}
          onClick={(e) => e.stopPropagation()}
        >
          <StatusIc k={st} />
          {labelOf(REQUEST_STATUS_LABEL, st)}
          {chev && (
            <span className="rqp-stage-chev">
              <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4.5 6.5 8 10l3.5-3.5" />
              </svg>
            </span>
          )}
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" onClick={(e) => e.stopPropagation()}>
        {REQUEST_STATUSES.map((k) => (
          <DropdownMenuItem key={k} onSelect={() => void move(r, k)}>
            <span
              style={{ color: STATUS_STYLE[k].color, display: 'grid' }}
              className="size-3.5"
              dangerouslySetInnerHTML={{ __html: STATUS_STYLE[k].svg }}
            />
            {labelOf(REQUEST_STATUS_LABEL, k)}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

/**
 * Give a request to someone in legal, through Update Field. A member with a platform user
 * is assigned by that user id; one with none yet (most of the seeded members) is assigned
 * by name only, which Update Field supports and stores as `assigneeName`.
 */
export function useAssign() {
  const { updateField, isPending } = useUpdateRequestField()
  const refresh = useRefresh()

  const assign = async (r: RequestRow, member: MemberIndex['members'][number] | null) => {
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

  return { assign, isPending }
}

/**
 * Who has it, and a picker of the people in legal to give it to. Never prints a raw id:
 * the name the request holds is shown when no member row matches it.
 */
export function AssigneeButton({ r, index }: { r: RequestRow; index: MemberIndex }) {
  const { assign, isPending } = useAssign()
  const name = memberName(index, r.assignee) ?? r.assignee_name ?? null
  const member = r.assignee ? index.byId.get(r.assignee) : undefined
  const legal = index.members.filter((m) => m.side === 'legal')
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          className="mx-atty"
          type="button"
          aria-haspopup="menu"
          disabled={isPending}
          onClick={(e) => e.stopPropagation()}
        >
          {name ? <Face name={name} className="pb-av" /> : null}
          <span className="pb-owner-n">{name ?? 'Unassigned'}</span>
          <span className="mx-atty-chev">
            <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4.5 6.5 8 10l3.5-3.5" />
            </svg>
          </span>
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" onClick={(e) => e.stopPropagation()}>
        <DropdownMenuLabel>{name ? `${name} has it` : 'Nobody has it yet'}</DropdownMenuLabel>
        {member?.title && <DropdownMenuLabel className="opacity-60">{member.title}</DropdownMenuLabel>}
        <DropdownMenuSeparator />
        {legal.length === 0 && (
          <DropdownMenuLabel className="opacity-60">
            {index.loading ? 'Loading people…' : 'Nobody in legal to choose from yet.'}
          </DropdownMenuLabel>
        )}
        {legal.map((m) => (
          <DropdownMenuItem key={m.id} disabled={m.id === r.assignee} onSelect={() => void assign(r, m)}>
            {m.full_name ?? m.member_key}
          </DropdownMenuItem>
        ))}
        {name && (
          <>
            <DropdownMenuSeparator />
            <DropdownMenuItem onSelect={() => void assign(r, null)}>Unassign</DropdownMenuItem>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

/** A requester's face: their photo, or their initials (mx-ini). */
export const Person = ({ name, cls = 'pb-av mx-sb-av' }: { name: string; cls?: string }) => (
  <Face name={name} className={`mx-ini ${cls}`} />
)
