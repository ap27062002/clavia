// The pieces a request is drawn with, on the list and on its page (the
// reference's mxDue, mxReqStatusBtn, mxAttorneyBtn, mxChannel): when it is
// due, where it stands, who has it, and where it came from.
//
// All of it reads LIVE rows now. Two consequences run through this file:
//
//   * A status move is an AUTOMATION, not a field write. `change_status` resolves who is
//     acting from the signed-in user and refuses when they may not — a refusal that comes
//     back as a successful HTTP call, so the wrapper throws and we show the automation's
//     own words with `failureMessage`.
//   * Who has a request is decided by the ROUTING RULES. There is no assign-to-a-person
//     automation, so the assignee is shown, not picked: the action offered is a re-route,
//     which is the real way a request changes hands.
import { toast } from 'sonner'
import {
  ENTITY,
  REQUEST_STATUS_LABEL,
  SOURCE_LABEL,
  failureMessage,
  labelOf,
  memberName,
  useChangeRequestStatus,
  useRefresh,
  useRouteRequest,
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

/** The four statuses a request is stored in, as the object declares them. */
export type RequestStatus = 'new' | 'progress' | 'waiting' | 'done'
export const REQUEST_STATUSES: RequestStatus[] = ['new', 'progress', 'waiting', 'done']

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
}

const FALLBACK_STATUS: RequestStatus = 'new'
/** A stored status, or `new` when the set has grown past what this screen draws. */
export const statusOf = (r: RequestRow): RequestStatus =>
  (REQUEST_STATUSES as string[]).includes(r.status ?? '')
    ? (r.status as RequestStatus)
    : FALLBACK_STATUS

export const isOpen = (r: RequestRow) => statusOf(r) !== 'done'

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
 * The one place a status move is made, so every screen says the same thing about it.
 *
 * `actor_member_key` is read back off the result: the automation records the move as the
 * member it resolved from the signed-in user, which is not always who the screen thinks
 * is acting — so the toast names them when they differ from the viewer.
 */
export function useStatusMove(index?: MemberIndex) {
  const { changeStatus, isPending } = useChangeRequestStatus()
  const refresh = useRefresh()

  const move = async (r: RequestRow, status: RequestStatus, note?: string) => {
    if (statusOf(r) === status) return false
    try {
      const result = await changeStatus({ requestKey: r.request_key, status, note })
      refresh(ENTITY.request, ENTITY.requestActivity)
      const actor = index && result.actor_member_key ? memberName(index, result.actor_member_key) : null
      const asMe = index?.current && result.actor_member_key === index.current.member_key
      toast.success(
        result.message || `${r.request_key} is ${labelOf(REQUEST_STATUS_LABEL, status).toLowerCase()}`,
        { description: actor && !asMe ? `Recorded as ${actor}.` : undefined },
      )
      return true
    } catch (failure) {
      toast.error(failureMessage(failure, `${r.request_key} could not be moved.`))
      return false
    }
  }

  return { move, isPending }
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
 * Run the routing rules over a request again. `matched: false` is not a failure — no rule
 * fitted, and saying "re-routed" then would be a lie the user acts on.
 */
export function useReroute() {
  const { routeRequest, isPending } = useRouteRequest()
  const refresh = useRefresh()

  const reroute = async (r: RequestRow) => {
    try {
      const result = await routeRequest({ requestKey: r.request_key })
      refresh(ENTITY.request, ENTITY.requestActivity)
      if (result.matched === false) {
        toast.info(result.message || `No routing rule fits ${r.request_key}. It is unchanged.`)
        return
      }
      toast.success(
        result.message || `${r.request_key} was routed by ${result.rule_name ?? 'the rules'}.`,
      )
    } catch (failure) {
      toast.error(failureMessage(failure, `${r.request_key} could not be re-routed.`))
    }
  }

  return { reroute, isPending }
}

/**
 * Who has it. Shown, not picked: assignment is the routing rules' job, and the only
 * honest action here is to run them again. Never prints a raw member key — an id with no
 * row behind it reads as the id, which is the fact, not a blank.
 */
export function AssigneeButton({ r, index }: { r: RequestRow; index: MemberIndex }) {
  const { reroute, isPending } = useReroute()
  const name = memberName(index, r.assignee)
  const member = r.assignee ? index.byId.get(r.assignee) : undefined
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
        <DropdownMenuItem onSelect={() => void reroute(r)}>Run the routing rules again</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

/** A requester's face: their photo, or their initials (mx-ini). */
export const Person = ({ name, cls = 'pb-av mx-sb-av' }: { name: string; cls?: string }) => (
  <Face name={name} className={`mx-ini ${cls}`} />
)
