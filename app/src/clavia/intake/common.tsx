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
import { RingWords } from '@/clavia/shared/Ring'
import { toast } from 'sonner'
import {
  ENTITY,
  failureMessage,
  followerId,
  movesBack,
  personName,
  statusLabel,
  statusRefusalInWords,
  toLegalStatus,
  useRefresh,
  useLegalSide,
  useRoutingRules,
  useUpdateRequestField,
  dueEdit,
  type DetailEdit,
  type People,
  type PlatformUser,
  type RequestRow,
  isManualSource,
  sourceLabel,
  canAssign,
  canWorkRequest,
  useSignedInUser,
} from '@/data'
import { Face } from '@/clavia/shared/Face'
import { ClaviaQuill } from '@/clavia/Quill'
import { assigneeRows, ruleSuggestion } from '@/clavia/intake/assigneeRows'
import { ChoiceMenu, PeopleMenu, TextMenu, WaysMenu, useMenuAnchor } from '@/clavia/shared/Menus'
import { DatePicker } from '@/components/ui/date-picker'
import { useOneAtATime } from '@/clavia/shared/oneAtATime'
import { envelopesACancelVoids } from './envelopeCard'
import { useState, type ReactNode } from 'react'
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
import ClaviaConfirm from '@/clavia/shared/ClaviaConfirm'
import outlook from '@/clavia/icons/brand/outlook.svg'
import teams from '@/clavia/icons/brand/teams.svg'
import slack from '@/clavia/icons/brand/slack.svg'
import salesforce from '@/clavia/icons/brand/salesforce.svg'
import gmail from '@/clavia/icons/brand/gmail.svg'

/**
 * The statuses the UI draws and offers, by their STORED value, in menu order. The store's own
 * list, not a mapping over it: the screens used to show four words over these, collapsing
 * drafting, negotiation and signature into an invented `progress` the store never held.
 *
 * `draft` is stored but never offered — only the assistant's draft run writes it and nothing moves
 * a request back to it, so it is not in this list and `statusOf` falls back for it.
 */
export type RequestStatus =
  | 'new'
  | 'drafting'
  | 'negotiation'
  | 'waiting'
  | 'signature'
  | 'done'
  | 'cancelled'
export const REQUEST_STATUSES: RequestStatus[] = [
  'new',
  'drafting',
  'negotiation',
  'waiting',
  'signature',
  'done',
  'cancelled',
]

/**
 * The ring each status is drawn with (the reference's status glyphs). One shape per status, all
 * built from the primitives this map already used — the r=5.9 hollow ring, the arc fill, the pause
 * bars, the filled disc with a tick, the slash — so the seven read as one family. New, Waiting,
 * Signed and Cancelled keep the exact glyph they had, and `drafting` inherits the half-filled
 * amber ring `progress` used to draw.
 *
 * The two new shapes come from those same primitives rather than from `clavia/icons.tsx`'s
 * `StatusGlyph`, which the legal statuses have never used and which has no dashed ring or
 * three-quarter arc to borrow: Negotiation is the hollow ring dashed, and Out for signature is the
 * half-fill arc carried round to three quarters.
 */
export const STATUS_STYLE: Record<RequestStatus, { color: string; svg: string }> = {
  new: {
    color: '#9A968E',
    svg: '<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="5.9" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>',
  },
  drafting: {
    color: '#C28A1E',
    svg: '<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="5.9" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M8 4.6a3.4 3.4 0 0 1 0 6.8z" fill="currentColor"/></svg>',
  },
  negotiation: {
    color: '#C28A1E',
    svg: '<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="5.9" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="2.6 2.2"/></svg>',
  },
  waiting: {
    color: '#7C8AA0',
    svg: '<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="5.9" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M6.6 5.9v4.2M9.4 5.9v4.2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
  },
  signature: {
    color: '#3A8457',
    svg: '<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="5.9" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M8 8L8 4.6A3.4 3.4 0 1 1 4.6 8Z" fill="currentColor"/></svg>',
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
/** The name on screen: Manual for a request made in the app (MANUAL_SOURCES, in the data layer). */
export const sourceName = (r: RequestRow) => sourceLabel(r.source)

/** A request made in the app: Clavia's quill on a pale green disc, as the prototype marks Manual. */
export const ManualMark = ({ className = '' }: { className?: string }) => (
  <span className={`mx-dlg-q${className ? ` ${className}` : ''}`}>
    <ClaviaQuill tone="paper" className="mx-dlg-qi" />
  </span>
)

export function Source({ r }: { r: RequestRow }) {
  const ch = channelOf(r)
  return (
    <span className="mx-srcc">
      {/* the quill is Manual's own mark; a channel with no logo yet (Jira, ServiceNow) shows its name alone */}
      {ch ? <img src={ch.logo} alt="" /> : isManualSource(r.source) && <ManualMark />}
      {sourceLabel(r.source)}
    </span>
  )
}

const StatusIc = ({ k }: { k: RequestStatus }) => (
  <span className="pb-st-ic" dangerouslySetInnerHTML={{ __html: STATUS_STYLE[k].svg }} />
)

/**
 * The one place a status move is made, so every screen says the same thing about it. The status
 * the menu shows IS the status Update Field is sent, now that the screens are keyed by the stored
 * value and nothing is collapsed on the way
 * (legal-activity.legal-intake-update-field.r.clavia-moves-it-when-it-starts-work).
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
export function useStatusMove() {
  const { updateField } = useUpdateRequestField()
  const refresh = useRefresh()
  const { run, busy } = useOneAtATime()

  const move = async (r: RequestRow, status: RequestStatus, opts?: { confirmed?: boolean }) =>
    (await run(async () => {
      if (statusOf(r) === status) {
        refresh(ENTITY.legalRequest)
        return false
      }
      try {
        await updateField({
          id: r.id,
          field: 'status',
          value: toLegalStatus(status),
          expected: r.legal_status,
          confirmed: opts?.confirmed,
        })
        refresh(ENTITY.legalRequest, ENTITY.legalActivity, ...(opts?.confirmed ? [ENTITY.legalDocument] : []))
        // the finished status in this request's own ladder's word: Answered, Sent or Signed (LB-324)
        toast.success(`${r.request_key} is ${statusLabel(status, r.pipeline).toLowerCase()}`)
        return true
      } catch (failure) {
        // a refusal may mean the screen is stale; read it again either way. A confirmed cancel may
        // have voided some envelopes before one failed, which unlocked their documents
        refresh(ENTITY.legalRequest, ENTITY.legalActivity, ...(opts?.confirmed ? [ENTITY.legalDocument] : []))
        // a refusal over unsigned documents is said in plain words, with the way forward (LB-324)
        toast.error(statusRefusalInWords(failureMessage(failure, `${r.request_key} could not be moved.`), r))
        return false
      }
    })) ?? false

  return { move, isPending: busy }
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
  allowEmpty,
  onSave,
}: {
  value?: string
  /** names the field in the editor's heading, not the row's own label */
  label: string
  placeholder?: string
  multiline?: boolean
  busy?: boolean
  /** Intake's own fields never pass this (NO CLEAR, above): only an opt-in caller, such as the
   * Repository's custom fields (LB-872), lets Save clear a value down to blank. */
  allowEmpty?: boolean
  onSave: (next: string) => void
}) {
  const { anchor, toggle, close } = useMenuAnchor()
  return (
    <>
      <button className="pb-st mx-st mx-st-btn mx-st-text" type="button" disabled={busy} onClick={toggle}>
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
          allowEmpty={allowEmpty}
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
  // the assignee or a legal admin (canWorkRequest); anyone else sees the date and cannot change it
  const me = useSignedInUser()
  const may = canWorkRequest(me, r.assignee_user_id)
  const picker = useDatePicker(r.due, (ms) => void setField(r, dueEdit(ms)))
  return (
    <>
      <button
        className="mx-due-b"
        type="button"
        disabled={isPending || !may}
        // no refusal is said while the signed-in person is still being read
        title={may || me.loading ? undefined : 'Only the assignee or a legal admin can change the due date'}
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

/** The chevron a detail row's value shows on hover, the prototype's `rqv-chev`. */
export const CELL_CHEV = (
  <span className="rqv-chev">
    <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4.5 6.5 8 10l3.5-3.5" />
    </svg>
  </span>
)

/**
 * A detail row's value as the control that changes it (modules-work.js cell, with `pick`): the
 * value reads as plain text, and on hover, focus or while its list is open the whole value turns
 * into a soft pill with a chevron at its far end. Disabled, it is only the value.
 */
export function CellPick({
  disabled,
  title,
  label,
  popup = 'menu',
  onClick,
  children,
}: {
  disabled?: boolean
  title?: string
  label?: string
  /** what opens, for assistive tech: a people picker is a listbox */
  popup?: 'menu' | 'listbox'
  onClick: (e: React.SyntheticEvent<HTMLElement>) => void
  children: ReactNode
}) {
  return (
    <button className="rqv-pick" type="button" aria-haspopup={popup} aria-label={label} title={title} disabled={disabled} onClick={onClick}>
      {children}
      {!disabled && CELL_CHEV}
    </button>
  )
}

export function FieldPicker({
  value,
  options,
  onPick,
  onClear,
  placeholder = 'Set',
  disabled,
  cell,
  display,
}: {
  value?: string
  options: { code: string; label: string }[]
  onPick: (code: string) => void
  onClear?: () => void
  placeholder?: string
  disabled?: boolean
  /** drawn as a detail row's value (`CellPick`), its list as wide as the value */
  cell?: boolean
  /** how the current value reads, when it is more than its label */
  display?: ReactNode
}) {
  const { anchor, toggle, close } = useMenuAnchor()
  const current = options.find((o) => o.code === value)
  // A null byte cannot occur in a stored code, so this can never collide with a real one.
  const CLEAR = '\u0000clear'
  if (cell)
    return (
      <>
        <CellPick disabled={disabled} onClick={toggle}>
          {current ? (display ?? current.label) : <span className="rqv-none">{placeholder}</span>}
        </CellPick>
        {anchor && (
          <ChoiceMenu
            anchor={anchor}
            onClose={close}
            choices={[
              ...options.map((o) => ({ key: o.code, name: o.label, on: o.code === value })),
              ...(onClear && current ? [{ key: CLEAR, name: 'Clear' }] : []),
            ]}
            onPick={(k) => (k === CLEAR ? onClear?.() : onPick(k))}
          />
        )}
      </>
    )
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
 * nothing at all. `DatePicker` in `@/components/ui/date-picker` replaces it.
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
/**
 * Cancelling a request with envelopes out: asks first, then cancels in one call. Update Field,
 * told the person agreed, voids every live envelope with the reason "Request cancelled", which
 * the signers are sent, and only then cancels; if a void fails nothing is cancelled
 * (legal-request.r.cancelling-asks-first-then-voids-every-live-envelope). Mounted only while it
 * asks, so a status cell in a list carries none of it.
 */
function CancelWithEnvelopes({ r, onClose, onCancel }: { r: RequestRow; onClose: () => void; onCancel: () => Promise<boolean> }) {
  const live = envelopesACancelVoids(r.envelopes)
  const [voiding, setVoiding] = useState(false)
  const cancelAndVoid = async () => {
    setVoiding(true)
    await onCancel()
    setVoiding(false)
    onClose()
  }
  return (
    <AlertDialog open onOpenChange={(o) => !o && !voiding && onClose()}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Cancel {r.request_key}?</AlertDialogTitle>
          <AlertDialogDescription>
            {live.length === 1 ? 'Its signature request is' : `Its ${live.length} signature requests are`} still open. Cancelling voids{' '}
            {live.length === 1 ? 'it' : 'them'} with the reason “Request cancelled”, and the signers are sent that reason.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={voiding}>Keep it open</AlertDialogCancel>
          <AlertDialogAction
            disabled={voiding}
            onClick={(ev) => {
              ev.preventDefault()
              void cancelAndVoid()
            }}
          >
            {voiding ? 'Voiding…' : 'Void and cancel'}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

export function StatusButton({
  r,
  className = '',
  chev,
  cell,
}: {
  r: RequestRow
  className?: string
  chev?: boolean
  /** drawn as a detail row's value (`CellPick`), its list as wide as the value */
  cell?: boolean
}) {
  const { move, isPending } = useStatusMove()
  const { anchor, toggle, close } = useMenuAnchor()
  const st = statusOf(r)
  // the assignee or a legal admin (canWorkRequest); anyone else sees the status and cannot move it
  const me = useSignedInUser()
  const may = canWorkRequest(me, r.assignee_user_id)
  // Done is the end (legal-activity.legal-intake-update-field.r.done-is-the-end): the status
  // still shows, but there is nothing to pick, so the menu does not open.
  const done = st === 'done'
  // A move back warns first and stores nothing until the person goes on
  // (legal-activity.legal-intake-update-field.r.a-move-backwards-warns-first).
  const [back, setBack] = useState<RequestStatus | null>(null)
  // Cancelling with an envelope out asks first, then voids every live one with the reason
  // "Request cancelled", which the signers are sent
  // (legal-request.r.cancelling-asks-first-then-voids-every-live-envelope)
  const [cancelAsk, setCancelAsk] = useState(false)
  const pick = (k: RequestStatus) => {
    if (k === 'cancelled' && envelopesACancelVoids(r.envelopes).length) setCancelAsk(true)
    else if (movesBack(r, k)) setBack(k)
    else void move(r, k)
  }
  const title = done ? 'Done is the end: this request cannot be moved' : may ? 'Change Status' : me.loading ? undefined : 'Only the assignee or a legal admin can change the status'
  return (
    <>
      {cell ? (
        <CellPick disabled={isPending || done || !may} title={title} onClick={toggle}>
          <span className="rqv-who" style={{ '--st': STATUS_STYLE[st].color } as React.CSSProperties}>
            <StatusIc k={st} />
            {statusLabel(st, r.pipeline)}
          </span>
        </CellPick>
      ) : (
      <button
        className={`pb-st mx-st mx-st-btn${className ? ` ${className}` : ''}`}
        type="button"
        aria-haspopup="menu"
        title={title}
        disabled={isPending || done || !may}
        style={{ '--st': STATUS_STYLE[st].color } as React.CSSProperties}
        onClick={toggle}
      >
        <StatusIc k={st} />
        {statusLabel(st, r.pipeline)}
        {chev && (
          <span className="rqp-stage-chev">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              <path d="m7 10 5 5 5-5" />
            </svg>
          </span>
        )}
      </button>
      )}
      {anchor && (
        <WaysMenu
          small
          span={cell}
          anchor={anchor}
          onClose={close}
          ways={REQUEST_STATUSES.map((k) => ({
            key: k,
            name: statusLabel(k, r.pipeline),
            on: k === st,
            icon: <span className="mx-st-mi" style={{ color: STATUS_STYLE[k].color }} dangerouslySetInnerHTML={{ __html: STATUS_STYLE[k].svg }} />,
          }))}
          onPick={(k) => pick(k as RequestStatus)}
        />
      )}
      {/* the house confirm (ClaviaConfirm, the prototype's pbConfirm), as every other "are you
          sure" in the app is drawn (LB-438) */}
      {back && (
        <ClaviaConfirm
          title={`Move ${r.request_key} back to ${statusLabel(back, r.pipeline)}?`}
          lead={`It is ${statusLabel(st, r.pipeline)}${r.stage ? `, at ${r.stage}` : ''}. This moves it back${back === 'new' ? ' to the start' : ' to an earlier stage'}.`}
          action="Move it back"
          onConfirm={() => void move(r, back)}
          onClose={() => setBack(null)}
        />
      )}
      {cancelAsk && <CancelWithEnvelopes r={r} onClose={() => setCancelAsk(false)} onCancel={() => move(r, 'cancelled', { confirmed: true })} />}
    </>
  )
}

/**
 * Give a request to someone, through Update Field: the platform user's id as `assignee` and
 * their name as `assigneeName`, which Update Field stores beside it.
 */
export function useAssign() {
  const { updateField } = useUpdateRequestField()
  const refresh = useRefresh()
  const { run, busy } = useOneAtATime()

  // one assignment at a time (dec.2026-10-29.one-call-at-a-time-per-control)
  const assign = (r: RequestRow, user: PlatformUser | null) => run(() => assignOnce(r, user))

  const assignOnce = async (r: RequestRow, user: PlatformUser | null) => {
    try {
      await updateField({
        id: r.id,
        field: 'assignee',
        value: user?.id ?? '',
        name: user?.name,
      })
      refresh(ENTITY.legalRequest, ENTITY.legalActivity)
      toast.success(user ? `${r.request_key} is with ${user.name}` : `${r.request_key} is unassigned`)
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
 * automation op. This writes one key of the stored `deal` through a merge: the platform
 * user id of whoever owns it, from the app's users.
 */
export function DealOwnerButton({
  people,
  userId,
  busy,
  onPick,
  cell,
}: {
  r: RequestRow
  people: People
  userId?: string
  busy?: boolean
  onPick: (userId: string, name: string) => void
  /** drawn as a detail row's value (`CellPick`) */
  cell?: boolean
}) {
  const { anchor, toggle, close } = useMenuAnchor()
  const name = personName(people, userId)
  const waiting = !name && !!userId && people.loading
  return (
    <>
      {cell ? (
        <CellPick disabled={busy} popup="listbox" label={name ? `The deal is owned by ${name}. Change` : 'Set the deal owner'} onClick={toggle}>
          <CellWho name={name} none="No owner" waiting={waiting} />
        </CellPick>
      ) : (
      <button
        className={`mx-atty${name ? '' : ' is-none'}`}
        type="button"
        aria-haspopup="listbox"
        aria-label={name ? `The deal is owned by ${name}. Change` : 'Set the deal owner'}
        disabled={busy}
        onClick={toggle}
      >
        {name ? <Face name={name} className="pb-av" /> : null}
        {name ? <span className="pb-owner-n">{name}</span> : waiting ? <RingWords label="Loading…" /> : <span className="mx-atty-t">No owner</span>}
        <span className="mx-atty-chev">
          <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4.5 6.5 8 10l3.5-3.5" />
          </svg>
        </span>
      </button>
      )}
      {anchor && (
        <PeopleMenu
          anchor={anchor}
          onClose={close}
          label="Set the deal owner"
          head={name ? `${name} owns the deal` : 'The deal has no owner'}
          empty="Nobody to choose from yet."
          loading={people.loading ? 'Loading people…' : undefined}
          rows={people.users.map((u) => ({ key: u.id, name: u.name, on: u.id === userId, face: <Face name={u.name} className="pb-av mx-ap-av" /> }))}
          onPick={(uid) => onPick(uid, people.byId.get(uid)?.name ?? uid)}
          // An empty string is how the field stores nobody — the key stays, which is what the
          // merge needs; dropping it would leave the old owner in place.
          remove={name ? { label: 'Clear the owner', run: () => onPick('', '') } : undefined}
        />
      )}
    </>
  )
}

/**
 * Who has it, and a picker of the app's users to give it to. Never prints a raw id: the
 * name the request stored is shown, then the user's own name.
 */
/** A person as a detail row shows one: a face and the name (and a quiet sub-label), or a quiet word for nobody.
 *  `waiting`: someone is set but the people are still being read, so the ring, not `none` (LB-571). */
export function CellWho({ name, sub, none, waiting }: { name: string | null | undefined; sub?: string; none: string; waiting?: boolean }) {
  if (!name && waiting) return <RingWords label="Loading…" />
  return name ? (
    <span className="rqv-who">
      <Face name={name} className="pb-av rqv-av" />
      <span>{name}</span>
      {sub && <span className="rqv-faint">{sub}</span>}
    </span>
  ) : (
    <span className="rqv-none">{none}</span>
  )
}

export function AssigneeButton({ r, people, cell }: { r: RequestRow; people: People; /** drawn as a detail row's value (`CellPick`) */ cell?: boolean }) {
  const { assign, isPending } = useAssign()
  const name = personName(people, r.assignee_user_id, r.assignee_name)
  const waiting = !name && !!r.assignee_user_id && people.loading
  // a legal admin only (canAssign); anyone else sees who has it and cannot change it
  const me = useSignedInUser()
  const may = canAssign(me)
  const { anchor, toggle, close } = useMenuAnchor()
  return (
    <>
      {cell ? (
        <CellPick
          disabled={isPending || !may}
          popup="listbox"
          label={!may ? (name ? `Assigned to ${name}` : 'Unassigned') : name ? `Assigned to ${name}. Change` : 'Assign an attorney'}
          title={may || me.loading ? undefined : 'Only a legal admin can assign a request'}
          onClick={toggle}
        >
          <CellWho name={name} none="Unassigned" waiting={waiting} />
        </CellPick>
      ) : (
      <button
        className={`mx-atty${name ? '' : ' is-none'}`}
        type="button"
        aria-haspopup="listbox"
        aria-label={!may ? (name ? `Assigned to ${name}` : 'Unassigned') : name ? `Assigned to ${name}. Change` : 'Assign an attorney'}
        title={may || me.loading ? undefined : 'Only a legal admin can assign a request'}
        disabled={isPending || !may}
        onClick={toggle}
      >
        {name ? <Face name={name} className="pb-av" /> : null}
        {name ? <span className="pb-owner-n">{name}</span> : waiting ? <RingWords label="Loading…" /> : <span className="mx-atty-t">Unassigned</span>}
        <span className="mx-atty-chev">
          <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4.5 6.5 8 10l3.5-3.5" />
          </svg>
        </span>
      </button>
      )}
      {anchor && <AssigneeMenu r={r} people={people} anchor={anchor} onClose={close} assign={assign} hasOne={!!name} />}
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
  people,
  anchor,
  onClose,
  assign,
  hasOne,
}: {
  r: RequestRow
  people: People
  anchor: HTMLElement
  onClose: () => void
  assign: ReturnType<typeof useAssign>['assign']
  hasOne: boolean
}) {
  const { data: rules } = useRoutingRules()
  // A routing rule's `assign_to` is a platform user id, the same id the picker offers; a
  // cleared one, or one who is not a user of this app, suggests nobody.
  // Only people on the Legal side may be given a request (obj-lb-request.assign.r.only-the-legal-side-may-be-picked):
  // the picker offers nobody else, and Update Field refuses anyone else it is sent. Until their
  // roles are read, or when they cannot be, it offers nobody rather than everybody.
  const { legalSide, loading: sideLoading, error: sideError, partial: sidePartial } = useLegalSide()
  const picker = people.users.filter((u) => legalSide.has(u.id)).map((u) => ({ id: u.id, name: u.name }))
  const rows = assigneeRows(picker, {
    assigneeId: r.assignee_user_id,
    meId: followerId(people.me),
    suggestion: ruleSuggestion({ assignee: r.assignee_user_id, rule_name: r.rule_name }, rules ?? [], picker),
  })
  return (
    <PeopleMenu
      anchor={anchor}
      onClose={onClose}
      label="Assign an attorney"
      search="Assign to…"
      empty={
        sideError ? 'Could not read who is on the legal side. Try again later.' : 'Nobody on the legal side to choose from yet.'
      }
      loading={people.loading || sideLoading ? 'Loading people…' : undefined}
      rows={rows.map((p) => ({ key: p.id, name: p.name, on: p.on, you: p.you, why: p.why, after: p.after, face: <Face name={p.name} className="pb-av mx-ap-av" /> }))}
      note={sidePartial ? 'Some teams could not be read, so someone on the legal side may be missing.' : undefined}
      onPick={(id) => void assign(r, people.byId.get(id) ?? null)}
      remove={hasOne ? { label: 'Remove assignee', run: () => void assign(r, null) } : undefined}
    />
  )
}

/** A requester's face: their photo, or their initials (mx-ini). */
export const Person = ({ name, cls = 'pb-av mx-sb-av' }: { name: string; cls?: string }) => (
  <Face name={name} className={`mx-ini ${cls}`} />
)
