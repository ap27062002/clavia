// One Repository document's page, at /repository/:id (screen.repository-details,
// feat.repository-details). Left pane: Document Fields and Custom Fields, each editable in
// place. Right pane: the signed file, read-only (FileViewer). A drag-or-keyboard divider keeps
// the split between 25% and 75% (screen state only, never saved). The way back and Escape give
// the list back as it was (legal-repository-document.r.the-details-page-opens-in-place): the
// list's address rides in the navigation state, exactly as the placeholder kept it.
//
// Document Fields reuse Intake's own row controls (FieldText, FieldPicker, the date popover) so
// a Repository row behaves exactly as a Request row does. Every save goes through
// `Legal Repository | Update` (op switch: counterparties/type/terminated/status/endDate/field),
// which also writes the matching Activity-free "Last updated" move; a stale page (someone else
// changed it a moment ago) or a deleted document is read back and shown, never silently retried.
import { Fragment, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import { toast } from 'sonner'
import { Paperclip } from 'lucide-react'
import { FileViewer } from '@/components/FileViewer'
import { DocxPreview } from '@/clavia/shared/DocxPreview'
import EmptyState from '@/clavia/shared/EmptyState'
import ClaviaConfirm from '@/clavia/shared/ClaviaConfirm'
import { FieldText, FieldPicker } from '@/clavia/intake/common'
import { ChoiceMenu, Popover, TICK, useMenuAnchor } from '@/clavia/shared/Menus'
import { CounterpartyNames } from './RepositoryCounterparties'
import { DatePicker } from '@/components/ui/date-picker'
import { ScrollMore } from '@/clavia/shared/ScrollMore'
import { Tip } from '@/clavia/shared/Tip'
import { Tile } from '@/clavia/shared/cells'
import { StatusCell, SourceCell } from './marks'
import {
  BLANK,
  REPOSITORY_PAGE_SIZE,
  REPOSITORY_TYPES,
  STATUS_LABEL,
  TYPE_LABEL,
  formatDay,
  mergeRowsPage,
  orBlank,
  shownFields,
  switcherParams,
  todayIso,
  useRepositoryDocument,
  useRepositoryDownload,
  useRepositorySwitcher,
  useRepositoryUpdate,
  type RepositoryConfirmKind,
  type RepositoryDocument,
  type RepositoryField,
  type RepositoryRow,
  type RepositoryStatus,
  type RepositorySwitcherParams,
  type RepositoryUpdateOp,
  type RepositoryUpdateResult,
} from '@/data/repository'
import { saveFromUrl } from '@/lib/saveFile'
import { RingNote, RingWords } from '@/clavia/shared/Ring'

const TYPE_OPTIONS = REPOSITORY_TYPES.map((t) => ({ code: t, label: TYPE_LABEL[t] }))

/**
 * The navigation state the page's three ways back to the list carry (← Repository, ×, Escape): the
 * list gives its scroll place back only to a return that says so, so leaving it any other way — the
 * rail, a link, a typed address — drops the place
 * (legal-repository-document.r.the-details-page-opens-in-place, LB-1432).
 */
const KEEP_PLACE = { keepPlace: true } as const

/** Intake's own download glyph (RequestPage.tsx's `DOWN_D`), so the two pages' Download reads
 * the same (screen.repository-details.download). */
const DownloadIc = () => (
  <svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M8 2.5v8M4.5 7 8 10.5 11.5 7" />
    <path d="M3 13.5h10" />
  </svg>
)
/** A page with a seal on its corner, for the certificate of completion in the Download menu
 * (LB-926, Hitansh 24 Nov: "the file-with-seal icon for \"Download certificate\""). */
const CertificateIc = () => (
  <svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M9.5 1.75H4.25a1.25 1.25 0 0 0-1.25 1.25v10a1.25 1.25 0 0 0 1.25 1.25H7" />
    <path d="M9.5 1.75 13 5.25V7" />
    <path d="M9.5 1.75v3.5H13" />
    <circle cx="11.5" cy="10.25" r="2.25" />
    <path d="m10.25 12.2-.5 2.55 1.75-.9 1.75.9-.5-2.55" />
  </svg>
)
/** The switcher's chevron (the prototype's own, proto:prototype/src/repository.js
 * "h('span', { class: 'rqp-ver-c', html: RP_IC("), so the name reads as a control that opens a
 * list (screen.repository-details.switcher "the document's name with a chevron"). */
const ChevDownIc = () => (
  <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m7 10 5 5 5-5" />
  </svg>
)

/** "← Repository" at the top left of the details pane (screen.repository-details.back): the
 * request page's own way back (`.br-back` with its arrow), as the prototype draws it
 * (proto:prototype/src/repository.js "h('button', { class: 'br-back', type: 'button', onclick: rpBack }").
 * One of the page's three ways back to the list, so it carries KEEP_PLACE (LB-1432). */
function RepositoryBack({ to }: { to: string }) {
  const navigate = useNavigate()
  return (
    <button className="br-back" type="button" onClick={() => navigate(to, { state: KEEP_PLACE })}>
      <span className="br-back-a">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M19 12H5M11 6l-6 6 6 6" />
        </svg>
      </span>
      Repository
    </button>
  )
}

/** The line under the title: "<Counterparty> · <Status>" (legal-repository-document.r.nine-
 * document-fields-in-order, legal-repository-document.x.a-terminated-subtitle "Birch Labs ·
 * Terminated"). A blank Counterparty leaves the Status alone, never a lone "·". */
export function subtitleParts(d: Pick<RepositoryDocument, 'counterparty' | 'statusLabel'>): string[] {
  return [d.counterparty.trim(), d.statusLabel.trim()].filter(Boolean)
}

/** What the switcher reads. Closed, it still asks for its first page (no search, offset 0), so
 * the list is already there the moment the name is clicked rather than "Loading…" for a few
 * seconds; open, the page and search the person is on. Never more than 25 at once
 * (legal-repository-document.r.what-the-switcher-lists). */
export function switcherAsk(open: boolean, search: string, offset: number, today: string): RepositorySwitcherParams {
  // the main list's own ask, so the search matches name, counterparty and type as the main
  // list's does (legal-repository-document.r.switcher-search-matches-like-the-main-list, LB-884)
  return open ? switcherParams(search, offset, today) : switcherParams('', 0, today)
}

const CloseIc = () => (
  <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
    <path d="M4 4l8 8M12 4l-8 8" />
  </svg>
)

const MIN_SPLIT = 25
const MAX_SPLIT = 75
const DEFAULT_SPLIT = 48
/** Pixel floors under each side, on top of the 25%-75% split (LB-892): on a plain percentage, a
 * narrow window (or one with chrome to the left of the page) can still leave the fields panel,
 * or the preview, too thin for its own content — the preview's fixed-size pages, or a field's
 * value, then bleed across the divider and overlap the other side's text. */
const LEFT_MIN_PX = 280
const RIGHT_MIN_PX = 320

/**
 * Where the divider's own host actually starts and how wide it is — never `innerWidth`, which
 * is the whole window and is wrong the moment the host doesn't start at the window's left edge.
 * The percentage this returns is relative to the HOST, so a drag always matches the pointer.
 */
export function splitPercentFor(clientX: number, hostRect: { left: number; width: number }): number {
  if (!hostRect.width) return DEFAULT_SPLIT
  return ((clientX - hostRect.left) / hostRect.width) * 100
}

/**
 * The split, held inside 25%-75% AND far enough from each edge that neither side's content can
 * ever overlap the other's (LB-892): below `hostWidth`'s own two pixel floors, the floors win
 * over the percentage, and if the host is so narrow both floors can't fit at once, the floors
 * are kept from crossing so one side is never asked to go negative.
 */
export function clampSplit(pct: number, hostWidth: number): number {
  if (!hostWidth) return Math.min(MAX_SPLIT, Math.max(MIN_SPLIT, pct))
  const minPct = Math.max(MIN_SPLIT, (LEFT_MIN_PX / hostWidth) * 100)
  const maxPct = Math.min(MAX_SPLIT, 100 - (RIGHT_MIN_PX / hostWidth) * 100)
  const lo = Math.min(minPct, maxPct)
  const hi = Math.max(minPct, maxPct)
  return Math.min(hi, Math.max(lo, pct))
}

/** A YYYY-MM-DD string's Date, at local midnight, for the shared `DatePicker`. */
export function dayToDate(iso: string): Date | undefined {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso)
  if (!m) return undefined
  return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]))
}
/** The inverse: a picked `Date` back to YYYY-MM-DD — never an epoch timestamp
 * (hp.date-shape-for-field-save: the Update automation's `endDate`/`field` ops take this
 * exact shape and refuse anything else with "Pick a day on the calendar."). */
export function dateToDay(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

/**
 * What a clicked custom field marks in the document (legal-repository-field.r.a-click-
 * highlights-the-source-passage): the server's own source sentence when it gave one, so the
 * mark lands on the exact words the value was read from — and otherwise, rather than mark
 * nothing, the field's plain value itself, which `findSentenceAcrossSpans` still matches case-
 * and space-insensitively (item 7). No field (nothing clicked, or a Document Field, which
 * never sets one) marks nothing.
 */
export function highlightTargetFor(field: RepositoryField | undefined): string {
  // the server's `highlight` is the 70% rule (legal-repository-field.r.an-edited-value-highlights-only-while-close):
  // a value edited far from what was read marks nothing; otherwise the read sentence, or the value itself when none came
  if (!field || !field.highlight) return ''
  return field.sourceSentence.trim() || field.value.trim()
}

/** A Document Fields row: a label and its value/control (the Intake detail row, `.rqd-c`). */
function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="rqd-c">
      <span className="rqd-l" title={label}>{label}</span>
      <span className="rqd-v">{children}</span>
    </div>
  )
}

/** LB-925: a Clavia document's Request line (screen.repository-details.request): the request's
 * number with a clip, as a link that opens it in Intake in a new tab
 * (legal-repository-document.r.a-clavia-document-shows-its-request). For someone who may not open
 * it, the link looks the same, but a press stays on the document, opens nothing and says so
 * (legal-repository-document.r.no-access-to-the-request-shows-a-message). Get already said which,
 * so the press asks nothing again. No number — a document that landed before 19 Nov — is "—"
 * (legal-repository-document.r.an-older-clavia-document-has-no-request). */
export function RequestLink({ number, exists, canOpen }: { number: string; exists: boolean; canOpen: boolean }) {
  if (!number || !exists) return <span className="rqv-none">{BLANK}</span>
  const label = (
    <>
      <Paperclip className="rp-req-ic" aria-hidden="true" />
      <span className="rp-req-t">{number}</span>
    </>
  )
  if (canOpen) {
    return (
      <a className="rp-req" href={`/intake/${encodeURIComponent(number)}`} target="_blank" rel="noopener noreferrer" title={number}>
        {label}
      </a>
    )
  }
  // a button, not an <a>: a middle or right click on an <a> would still open the address
  return (
    <button className="rp-req" type="button" title={number} onClick={() => toast.error(`You don't have access to ${number}.`)}>
      {label}
    </button>
  )
}

/** A date field's value as a clickable control, opening our own calendar (Today + Clear). */
function DateField({
  value,
  busy,
  onPick,
  onClear,
  validate,
  placeholder = 'Set',
}: {
  value: string
  busy?: boolean
  /** what an empty value shows; a custom date field passes "—" (legal-repository-field.r.a-cleared-pair-still-shows) */
  placeholder?: string
  onPick: (iso: string) => void
  onClear?: () => void
  /** OPT-IN (End date vs the Signed date, LB-877): given the YYYY-MM-DD a person just picked,
   * return an error to refuse it in place, or nothing to let the pick through. Every other
   * `DateField` (the custom date fields) passes none, so it keeps picking as it always has. */
  validate?: (iso: string) => string | undefined
}) {
  const { anchor, toggle, close } = useMenuAnchor()
  return (
    <>
      <button className="pb-st mx-st mx-st-btn mx-st-text" type="button" disabled={busy} onClick={toggle}>
        {value ? formatDay(value) : <span className="rqv-none">{placeholder}</span>}
      </button>
      {anchor && (
        <DatePicker
          anchor={anchor}
          value={dayToDate(value)}
          onPick={(d) => onPick(dateToDay(d))}
          onClose={close}
          onClear={onClear}
          validate={validate && ((d) => validate(dateToDay(d)))}
        />
      )}
    </>
  )
}

/** LB-877: End date before the document's own Signed date is refused in the picker, with the
 * signed date the page just read from Get — never a stale or typed-in one — and nothing is
 * sent (legal-repository-document.set-end-date.r.refuses-a-day-before-the-signed-date). No
 * Signed date (blank) means nothing to compare against, so every day is let through, same as
 * before this ticket. */
export function endDateBeforeSignedError(endDateIso: string, signedDateIso: string): string | undefined {
  if (!signedDateIso || endDateIso >= signedDateIso) return undefined
  return `End date can't be before the signed date (${formatDay(signedDateIso)}).`
}

/** One Status dropdown choice and the Update it sends (`edit`; none for the current status). */
export type StatusChoice = { key: 'active' | 'expired' | 'terminated'; name: string; on: boolean; edit?: { op: 'status' | 'terminated'; value: string } }

/**
 * LB-871 (legal-repository-document.set-terminated.r.the-dropdown-has-three-choices,
 * r.hand-set-active-or-expired-storage, r.only-the-owner-or-a-legal-admin-sets-it): the Status
 * dropdown lists Active, Expired and Terminated, in that order, all pickable by an Editor (the
 * owner or a Legal Admin; the server checks again). What each one sends:
 * - the current status: ticked, nothing;
 * - Terminated: `terminated: 'terminated'`, today's termination date (it also drops a hand-set
 *   status, server side);
 * - Active or Expired: `status: <it>`, on a terminated document too (the server ends the
 *   termination). The server stores the pick as the hand-set status only when the dates
 *   don't already give that status; when they do, nothing extra is stored.
 * - Active or Expired on a hand-set, not terminated document, when it is the status the dates
 *   give (`statusWorkedOut`): `status: ''`, which drops the hand-pick so the dates decide again
 *   (r.a-hand-set-active-before-the-end-date-expires-after-it). That is the way back; no
 *   separate "back to the dates" choice.
 * The page never works the status out itself: `status` and `statusWorkedOut` come from the server.
 */
export function statusChoices(d: Pick<RepositoryDocument, 'status'> & Partial<Pick<RepositoryDocument, 'statusSet' | 'statusWorkedOut'>>): StatusChoice[] {
  const handSet = !!d.statusSet && d.status !== 'terminated'
  return (['active', 'expired', 'terminated'] as const).map((key) => {
    const name = STATUS_LABEL[key]
    if (key === d.status) return { key, name, on: true }
    if (key === 'terminated') return { key, name, on: false, edit: { op: 'terminated', value: 'terminated' } }
    return { key, name, on: false, edit: { op: 'status', value: handSet && key === d.statusWorkedOut ? '' : key } }
  })
}

/** The ask before a save the server holds back (`needsConfirm`), by what it is about: the
 * Status set by hand (screen.repository-status-warning, legal-repository-document.r.an-end-date-
 * or-renewal-edit-drops-a-hand-set-status; the book names Status and the clearing, which the
 * server's warning, the lead, says; the title is ours), the 7-year erase (unchanged), or both in
 * one dialog. */
export function confirmCopy(kinds: RepositoryConfirmKind[]): { title: string; action: string } {
  const status = kinds.includes('status')
  const erase = kinds.includes('erase')
  if (status && erase) return { title: 'Clear the hand-set Status and erase in 24 hours?', action: 'Save' }
  if (status) return { title: 'Clear the Status set by hand?', action: 'Save' }
  return { title: 'Erase this document in 24 hours?', action: 'Save' }
}

type DownloadWhat = 'document' | 'certificate'

/** The two items of the pane's Download menu, in the book's order
 * (screen.repository-details.download-document, screen.repository-details.download-certificate). */
const DOWNLOAD_CHOICES: { key: DownloadWhat; name: string; icon: ReactNode }[] = [
  { key: 'document', name: 'Download document', icon: <DownloadIc /> },
  { key: 'certificate', name: 'Download certificate', icon: <CertificateIc /> },
]

/** The pane header's Download (screen.repository-details.download). A document that keeps a
 * certificate of completion opens a menu of the document and its certificate
 * (legal-repository-document.download.r.download-offers-the-certificate); any other document
 * downloads at once, with no menu (legal-repository-document.download.r.download-without-a-certificate-is-direct). */
function DownloadButton({ hasCertificate, onDownload }: { hasCertificate: boolean; onDownload: (what: DownloadWhat) => void }) {
  const { anchor, toggle, close } = useMenuAnchor()
  return (
    <>
      <Tip label="Download">
        <button
          className="rqp-tool rqp-tool--icon"
          type="button"
          aria-label="Download"
          {...(hasCertificate ? { 'aria-haspopup': 'menu' as const, 'aria-expanded': !!anchor } : {})}
          onClick={(e) => (hasCertificate ? toggle(e) : onDownload('document'))}
        >
          <DownloadIc />
        </button>
      </Tip>
      {hasCertificate && anchor && (
        // its right edge on the button's, not out toward the × (LB-926, Hitansh 24 Nov)
        <ChoiceMenu anchor={anchor} onClose={close} choices={DOWNLOAD_CHOICES} onPick={(k) => onDownload(k as DownloadWhat)} alignRight className="rqp-dl-menu" />
      )}
    </>
  )
}

/** The Status row: the status and its dropdown. Terminated reads "Terminated" with no date; the date stays
 * stored (LB-871, Hitansh 19 Nov: "Dont want the date after Terminated"). No Undo: picking another status
 * in the same dropdown is the way to change it again. */
function StatusField({ d, busy, onPick }: { d: RepositoryDocument; busy?: boolean; onPick: (edit: { op: 'status' | 'terminated'; value: string }) => void }) {
  const { anchor, toggle, close } = useMenuAnchor()
  const choices = statusChoices(d)
  const label = d.status === 'terminated' ? 'Terminated' : d.statusLabel
  return (
    <>
      <button className="pb-st mx-st mx-st-btn" type="button" disabled={busy} onClick={toggle} aria-haspopup="menu">
        <StatusCell status={d.status} label={label} />
      </button>
      {anchor && (
        <ChoiceMenu
          anchor={anchor}
          onClose={close}
          choices={choices}
          onPick={(k) => {
            const edit = choices.find((x) => x.key === k)?.edit
            if (edit) onPick(edit)
          }}
        />
      )}
    </>
  )
}

/** A custom text field: `FieldText` already gives Save-off-until-changed, trimming, Enter
 * saves, Escape/Cancel/click-outside drops (legal-repository-field.edit.r.*). */
function CustomTextField({ f, busy, readOnly, highlighted, onSave, onHighlight }: { f: RepositoryField; busy?: boolean; readOnly?: boolean; highlighted: boolean; onSave: (v: string) => void; onHighlight: () => void }) {
  return (
    <div className={`rqd-c rp-cf${highlighted ? ' is-hl' : ''}`} onClick={onHighlight} role="presentation">
      <span className="rqd-l" title={f.key}>{f.key}</span>
      {/* the value's own button opens its editor and stops the click (useMenuAnchor), so the
          highlight is asked for here first, on the way down: a click on the value marks its
          words AND opens the editor, as the prototype's value does (proto:src/repository.js
          "highlight(f); if (f.kind === 'date')") */}
      <span className="rqd-v" title={f.value} onClickCapture={onHighlight}>
        {/* LB-872: a custom field, unlike Intake's own fields, saves an emptied box — it clears
            the value rather than only ever replacing a wrong one */}
        {/* a cleared value (`cleared`, value "") keeps its row with the same "—" placeholder an
            empty field shows, and opens again to be filled
            (legal-repository-field.r.a-cleared-pair-still-shows) */}
        {readOnly ? <span>{orBlank(f.value)}</span> : <FieldText value={f.value} label={f.key} placeholder={BLANK} busy={busy} allowEmpty onSave={onSave} />}
      </span>
    </div>
  )
}

/** A custom date field: the shared calendar, saving a YYYY-MM-DD string (hp.date-shape-for-field-save). */
function CustomDateField({ f, busy, readOnly, highlighted, onSave, onHighlight }: { f: RepositoryField; busy?: boolean; readOnly?: boolean; highlighted: boolean; onSave: (v: string) => void; onHighlight: () => void }) {
  return (
    <div className={`rqd-c rp-cf${highlighted ? ' is-hl' : ''}`} onClick={onHighlight} role="presentation">
      <span className="rqd-l" title={f.key}>{f.key}</span>
      {/* as the text field's value: the highlight first, then the calendar */}
      <span className="rqd-v" onClickCapture={onHighlight}>
        {/* a cleared date (LB-872) shows "—" as a cleared text value does, and picks a day again.
            Its calendar has the same Clear End date has (hidden while empty), sending the same
            empty-value `field` op a text field's emptied box sends
            (legal-repository-field.edit.r.a-date-clears-like-end-date) */}
        {readOnly ? <span>{formatDay(f.value)}</span> : <DateField value={f.value} busy={busy} placeholder={BLANK} onPick={onSave} onClear={() => onSave('')} />}
      </span>
    </div>
  )
}

/** The document switcher (screen.repository-details.switcher): search every document, A to Z,
 * 25 at a time, picking one opens it in place. */
function DocumentSwitcher({ current, today, onOpen }: { current: RepositoryDocument; today: string; onOpen: (row: RepositoryRow) => void }) {
  const { anchor, toggle, close } = useMenuAnchor()
  const [search, setSearch] = useState('')
  const [offset, setOffset] = useState(0)
  const [rows, setRows] = useState<RepositoryRow[]>([])
  // the last answer already folded into `rows`, so a repeat of the same answer is not merged
  // twice (as CounterpartyField's own `merged` guards its `names`)
  const [merged, setMerged] = useState<unknown>(undefined)

  const read = useRepositorySwitcher(switcherAsk(!!anchor, search, offset, today))

  const open = (e: React.SyntheticEvent<HTMLElement>) => {
    setSearch('')
    setOffset(0)
    setRows([])
    setMerged(undefined)
    // the first page was read ahead while closed and shows at once; it is read again now, so
    // a document added since appears, and opening still asks for exactly one page of 25
    if (!anchor && read.data) void read.refetch()
    toggle(e)
  }

  const resetSearch = (next: string) => {
    setSearch(next)
    setOffset(0)
    setRows([])
    setMerged(undefined)
  }

  // one page read 25 at a time, each page added once (legal-repository-document.00-about.md
  // "the switcher ... 25 at a time, A to Z"): never a growing `limit` re-reading what was
  // already read, so a scroll's own call carries only the next page, not all of them again.
  if (read.data && read.data !== merged) {
    setMerged(read.data)
    // the first page always replaces what is shown (a fresh read of it may drop or add a
    // document); a later page is added after the ones already read
    const page = read.data.rows
    setRows((prev) => (offset === 0 ? page : mergeRowsPage(prev, page)))
  }
  const loadingFirst = read.loading && !rows.length
  const loadingMore = read.loading && offset > 0

  return (
    <>
      {/* item 9: the header holds nothing else here, so the button takes the free width
          (repository.css's `.rqp.rp-doc .rqp-docsw`) and truncates only when it must — the
          full name still reads on hover, as a styled tooltip (Tip), not only the title attribute */}
      <Tip label={current.name}>
        <button className="rqp-docsw" type="button" aria-haspopup="dialog" aria-expanded={!!anchor} onClick={open}>
          {/* the file's tile before its name, as the prototype's switcher (proto:src/repository.js rpTile(d.ext)) */}
          <Tile kind="file" ext={current.fileFormat === 'docx' ? 'doc' : current.fileFormat || 'pdf'} />
          <span className="rqp-doc-n">{current.name}</span>
          <span className="rqp-ver-c">
            <ChevDownIc />
          </span>
        </button>
      </Tip>
      {anchor && (
        <Popover anchor={anchor} onClose={close} className="mx-fpop is-one rp-switcher" label="Switch document">
          <div className="mx-fpop-head">
            <input
              className="mx-fpop-q"
              type="text"
              autoFocus
              value={search}
              placeholder="Search documents"
              aria-label="Search documents"
              autoComplete="off"
              onChange={(e) => resetSearch(e.target.value)}
            />
          </div>
          <div className="mx-fpop-secs rp-switcher-list">
            <div className="mx-fpop-sec">
              {loadingFirst && <RingNote label="Loading…" />}
              {!loadingFirst && !rows.length && <div className="rp-switcher-note">No documents match.</div>}
              {rows.map((row) => (
                <button
                  key={row.id}
                  className={`mx-fpop-opt rp-switcher-row${row.id === current.id ? ' is-on' : ''}`}
                  type="button"
                  aria-current={row.id === current.id ? 'true' : undefined}
                  title={row.name}
                  onClick={() => {
                    close()
                    if (row.id !== current.id) onOpen(row)
                  }}
                >
                  <span className="rp-switcher-txt">
                    <span className="mx-fpop-t">{row.name}</span>
                    <span className="rp-switcher-sub">
                      {[row.counterparty, row.typeLabel].filter(Boolean).join(' · ')}
                    </span>
                  </span>
                  {/* the open document stays in the list, a tick at the end of its row
                      (legal-repository-document.r.what-the-switcher-lists, pm:answers.md
                      "just a tick mark at the end of selected document would suffice") */}
                  {row.id === current.id && <span className="rp-switcher-tick">{TICK}</span>}
                </button>
              ))}
              {!loadingFirst && (
                <ScrollMore
                  reach="0px"
                  center
                  hasMore={!!read.data?.hasMore}
                  loadingMore={loadingMore}
                  failed={false}
                  onMore={() => setOffset((o) => o + REPOSITORY_PAGE_SIZE)}
                />
              )}
            </div>
          </div>
        </Popover>
      )}
    </>
  )
}

// A new document id draws a fresh page: an open editor, the highlight and the split never carry
// over to another document, however it was reached (switcher, Back or Forward, a pasted address)
// (dec.2026-11-14.legal-repository-field-highlight-clears-on-switch).
/** One save's own part of an Update call (the rest is the page's: id, today, Last updated).
 * `kind` is only sent by op 'field' (a custom field's own kind), to format its value for the
 * toast the same way a Document Field's own value is formatted. */
type Edit = { op: RepositoryUpdateOp; value: string; key?: string; names?: string[]; kind?: 'text' | 'date' }

/**
 * The one message pattern for every field save, Document Field and custom field alike (LB-874):
 * "<Field> set to <value>." or "<Field> cleared." — never the server's own words. The book's own
 * decided wording (legal-repository-document.r.a-field-dropdown-saves-at-once: "<Field> set to
 * <value> by <person>."; legal-repository-document.set-counterparty and
 * legal-repository-field.edit.r.a-text-value-saves-on-enter-or-save: "Counterparty updated." /
 * "<Field> updated.") is superseded by this ticket's own words, which name no person and use one
 * pattern for every field; a separate book change note covers the book pages. Built from what
 * the page already knows (the edit itself, and the saved document for the Status row's worked-
 * out label), so one pattern holds everywhere. No Undo: this never takes an action. '' when it
 * has nothing true to say (no toast then).
 */
export function fieldUpdateMessage(edit: Edit, after?: RepositoryDocument, before?: Pick<RepositoryDocument, 'statusWorkedOut'>): string {
  const set = (label: string, value: string) => `${label} set to ${value}.`
  const cleared = (label: string) => `${label} cleared.`
  switch (edit.op) {
    case 'counterparties': {
      const names = (edit.names ?? []).filter(Boolean)
      return names.length ? set('Counterparty', names.join(', ')) : cleared('Counterparty')
    }
    case 'type':
      return set('Type', TYPE_LABEL[edit.value as keyof typeof TYPE_LABEL] ?? edit.value)
    case 'terminated':
      // the worked-out label (Active, Expired or Terminated) the save itself answered, never
      // guessed locally: turning Terminated off can land on either Active or Expired
      return set('Status', after?.statusLabel || (edit.value ? 'Terminated' : 'Active'))
    case 'status': {
      // LB-871: the status the save answered, else the one picked; value '' (back to the
      // dates) is the status the dates gave the document shown (`before`), never a guess
      const label = after?.statusLabel || STATUS_LABEL[(edit.value || before?.statusWorkedOut) as RepositoryStatus]
      return label ? set('Status', label) : ''
    }
    case 'endDate':
      return edit.value ? set('End date', formatDay(edit.value)) : cleared('End date')
    case 'field':
      if (!edit.value) return cleared(edit.key ?? 'Field')
      return set(edit.key ?? 'Field', edit.kind === 'date' ? formatDay(edit.value) : edit.value)
    default:
      return ''
  }
}

export default function RepositoryDocumentPage() {
  const { documentId } = useParams()
  return <DocumentPage key={documentId} />
}

function DocumentPage() {
  const { documentId } = useParams()
  const navigate = useNavigate()
  const from = (useLocation().state as { from?: string } | null)?.from ?? ''
  const back = `/repository${from}`
  const [today] = useState(todayIso)
  const doc = useRepositoryDocument(documentId, today)
  const { save, saving } = useRepositoryUpdate()
  const { run: runDownload } = useRepositoryDownload()
  const [hlKey, setHlKey] = useState<string | null>(null)
  // `kinds`: what this ask is about; `agreed`: what the person already said yes to for this edit
  // `ask`: this ask's own number. A yes can be answered by a second ask (Status first, the erase
  // next) while the first dialog still fades: the new one mounts fresh (`key`), and the old
  // one's close clears only itself
  const [confirm, setConfirm] = useState<{ edit: Edit; warning: string; kinds: RepositoryConfirmKind[]; agreed: RepositoryConfirmKind[]; since?: number; ask: number } | null>(null)
  const asks = useRef(0)
  // the retention warning asked about the LAST document: a switch drops it rather than let
  // its Save confirm that edit onto this one (`run` reads the id the page shows now)
  const [shownId, setShownId] = useState(documentId)
  if (shownId !== documentId) {
    setShownId(documentId)
    setConfirm(null)
  }
  const [split, setSplit] = useState(DEFAULT_SPLIT)
  // STATE, not a ref: a ref's change triggers no render, so the effect below would never
  // re-subscribe once dragging started — `onPointerDown` sets this through `setDragging`.
  const [dragging, setDragging] = useState(false)
  // the pane and the page share this host: it carries `data-dragging="true"` for as long as the
  // drag lasts, the same way Intake's own split does it (`dragSplit` in
  // `@/clavia/shared/splitDrag.ts`, `.rqp[data-dragging="true"]` in clavia.css) — written
  // straight onto the element, not through React state, so it takes effect on the very
  // pointerdown that starts the drag rather than a render behind it. Without this a drag selects
  // the page's own text as the pointer crosses it (LB-861).
  const hostRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const esc = (e: KeyboardEvent) => {
      // every open menu, popover, date picker and text editor on this page closes on Escape
      // BEFORE this fires. The Clavia `Popover` stops the keystroke in the capture phase; the
      // date picker (Radix) marks it `defaultPrevented`, which the check below reads.
      if (e.key === 'Escape' && !e.defaultPrevented) navigate(back, { state: KEEP_PLACE })
    }
    addEventListener('keydown', esc)
    return () => removeEventListener('keydown', esc)
  }, [navigate, back])

  // the divider: drag with the pointer, or the arrow keys, Home and End, clamped 25%-75% and
  // never past either side's own pixel floor (LB-892) — measured against the HOST's own
  // bounding box, never `innerWidth` (the host does not necessarily start at the window's left
  // edge, and a window narrower than both floors must still pick a split that fits).
  useEffect(() => {
    if (!dragging) return
    const move = (e: PointerEvent) => {
      const rect = hostRef.current?.getBoundingClientRect()
      if (!rect) return
      setSplit(clampSplit(splitPercentFor(e.clientX, rect), rect.width))
    }
    const up = () => {
      setDragging(false)
      delete hostRef.current?.dataset.dragging
    }
    addEventListener('pointermove', move)
    addEventListener('pointerup', up, { once: true })
    addEventListener('pointercancel', up, { once: true })
    return () => {
      removeEventListener('pointermove', move)
      removeEventListener('pointerup', up)
      removeEventListener('pointercancel', up)
    }
  }, [dragging])

  const d = doc.data?.document
  const expected = d?.lastUpdated ? Number(d.lastUpdated) : undefined
  const fields = doc.data?.fields ?? []
  // legal-repository-field.c.shown: a value, its key kept once (the document's own order), and
  // never the name of a Document Field — never what `fields` itself holds (legal-repository-
  // field.00-about.md "never one with a blank value, never one key twice, never a key that
  // repeats a Document Field").
  const visibleFields = shownFields(fields)
  // legal-repository-field.r.a-click-highlights-the-source-passage: only the clicked custom
  // field's own passage. A Document Field never sets `hlKey`, so this stays empty for those
  // ("a Document Field highlights nothing"). `highlightTargetFor` keeps the server's 70% rule and
  // falls back to the field's own value when no source sentence came back.
  const hlField = fields.find((f) => f.key === hlKey)
  const highlightText = highlightTargetFor(hlField)

  // `agreed`: the warnings the person said yes to, each resent as its own flag (`confirm` for
  // the erase, `confirmStatus` for clearing the Status set by hand, LB-871). `since`: the Last
  // updated the first send was made against; a resend after an ask keeps it, so a change by
  // someone else while the dialog was open comes back stale instead of being written over
  const run = async (edit: Edit, agreed: RepositoryConfirmKind[] = [], since = expected) => {
    if (!documentId) return
    // `kind` is the page's own, for the toast; the server's Update call never sees it
    const { kind: _kind, ...toServer } = edit
    const res: RepositoryUpdateResult = await save({
      documentId,
      ...toServer,
      today,
      expectedLastUpdated: since,
      confirm: agreed.includes('erase') || undefined,
      confirmStatus: agreed.includes('status') || undefined,
    })
    if (!res.ok) {
      toast.error(res.error)
      return
    }
    if (res.deleted) {
      toast.error(res.message)
      void doc.refetch()
      return
    }
    if (res.stale) {
      toast.error(res.message)
      void doc.refetch()
      return
    }
    if (res.needsConfirm) {
      setConfirm({ edit, warning: res.warning, kinds: res.confirmFor, agreed, since, ask: ++asks.current })
      return
    }
    // one message pattern for every field, never the server's own words (LB-874); no Undo
    const message = fieldUpdateMessage(edit, res.document, d)
    if (res.changed && message) toast.success(message)
    void doc.refetch()
  }

  if (!doc.available)
    return (
      <div className="pb mx mx-page">
        <RepositoryBack to={back} />
        <EmptyState size="page" icon="lock" title="The Repository is not connected yet" line="Ask an admin to connect it." />
      </div>
    )

  if (doc.forbidden)
    return (
      <div className="pb mx mx-page">
        <RepositoryBack to={back} />
        <EmptyState size="page" icon="lock" title="You don't have access to the Repository" line="Legal roles only." />
      </div>
    )

  if (doc.noAccess)
    return (
      <div className="pb mx mx-page">
        <RepositoryBack to={back} />
        <EmptyState size="page" icon="lock" title="You don't have access to this document" line={doc.error || 'Ask its owner or a Legal Admin to share it with you.'} />
      </div>
    )

  if (doc.loading)
    return (
      <div className="pb mx mx-page">
        <RepositoryBack to={back} />
        {/* the one ring in the middle of the room under Back, as a list waits (LB-571) */}
        <div className="pb-loading">
          <RingWords size="md" label="Opening the document…" />
        </div>
      </div>
    )

  if (doc.error)
    return (
      <div className="pb mx mx-page">
        <RepositoryBack to={back} />
        <EmptyState size="page" icon="alert" title="This document could not be read" line={doc.error} actions={[{ label: 'Try again', onClick: () => doc.refetch() }]} />
      </div>
    )

  if (doc.data?.notFound)
    return (
      <div className="pb mx mx-page">
        <RepositoryBack to={back} />
        <EmptyState size="page" icon="search" title="Document not found" line="Check the link, or go back to the Repository." />
      </div>
    )

  // the title alone: Get's deleted answer only ever says "This document was deleted.", so showing
  // it as the line under the same title repeated the sentence (LB-876)
  if (doc.data?.deleted)
    return (
      <div className="pb mx mx-page">
        <RepositoryBack to={back} />
        <EmptyState size="page" icon="doc" title="This document was deleted" />
      </div>
    )

  // no answer yet and no read under way (a paused or offline read): still waiting, never a blank page (LB-571)
  if (!d)
    return (
      <div className="pb mx mx-page">
        <RepositoryBack to={back} />
        <div className="pb-loading">
          <RingWords size="md" label="Opening the document…" />
        </div>
      </div>
    )
  // a Viewer reads and downloads; only an Editor (the owner or a Legal Admin) changes a field
  // (legal-repository-document.r.viewer-and-editor)
  const ro = !d.canEdit

  // Download, the same file as from the row menu (legal-repository-document.download,
  // screen.repository-details.download); or, from the pane's menu, the document's certificate of
  // completion (LB-926, legal-repository-document.download.r.download-offers-the-certificate)
  const downloadDoc = async (what: DownloadWhat = 'document') => {
    if (!documentId) return
    const res = await runDownload({ op: 'one', documentId, today, ...(what === 'certificate' ? { what } : {}) })
    if (!res.ok) {
      toast.error(res.error)
      // gone, or the certificate is no longer there: read the document again, so the page and its
      // Download match what the server holds
      if (res.deleted || what === 'certificate') void doc.refetch()
      return
    }
    toast(res.message || `Downloading ${res.fileName}`)
    await saveFromUrl(res.url, res.fileName)
  }

  // a file the viewer draws with no text layer (a .doc) can highlight nothing, so the click says why
  // (dec.2026-11-14.legal-repository-field-highlight-doc-file-kind-note)
  const pickHighlight = (key: string) => {
    setHlKey(key)
    if (d.fileFormat === 'doc') toast("Preview isn't available for this file, so nothing can be highlighted")
  }
  const mimeFromFormat: Record<string, string> = { pdf: 'application/pdf', docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }

  // the picker's own label for the current type, in a span that can end in "…" (LB-892)
  const typeName = TYPE_OPTIONS.find((o) => o.code === d.type)?.label
  return (
    <div ref={hostRef} className="rqp rp-doc" style={{ '--rp-split': `${split}%` } as CSSProperties}>
      <div className="rqp-left">
        <div className="rqp-left-in">
          {/* One page serves every /repository/:documentId, so the switcher (or Back and
              Forward) changes the id WITHOUT a remount. Keyed by the id, every editor below
              (a typed counterparty name, a custom field's draft) is dropped on a switch,
              never saved onto the next document under the same key. A Fragment, not the
              scrolling box itself, so the pane's scroll and the divider's split stay. */}
          <Fragment key={documentId}>
          <div className="br-top">
            <RepositoryBack to={back} />
          </div>
          <h1 className="br-title rp-title">{d.name}</h1>
          {subtitleParts(d).length > 0 && (
            <div className="br-meta rqp-meta rp-meta">
              {subtitleParts(d).map((part, i) => (
                <Fragment key={i}>
                  {i > 0 && <span className="mt-sep">·</span>}
                  <span>{part}</span>
                </Fragment>
              ))}
            </div>
          )}

          <div className="rp-fields">
          <section className="rqv">
            <h3 className="rqv-h">Document Fields</h3>
            <div className="rqv-rows">
              <Row label="Counterparty">
                <CounterpartyNames names={d.counterparties} busy={saving} readOnly={ro} onSave={(names) => void run({ op: 'counterparties', value: '', names })} />
              </Row>
              <Row label="Type">
                {ro ? <span title={d.typeLabel}>{orBlank(d.typeLabel)}</span> : <FieldPicker cell value={d.type} options={TYPE_OPTIONS} display={<span className="mx-cell-t" title={typeName}>{typeName}</span>} disabled={saving} onPick={(v) => void run({ op: 'type', value: v })} />}
              </Row>
              <Row label="Status">
                {ro ? (
                  <StatusCell status={d.status} label={d.status === 'terminated' ? 'Terminated' : d.statusLabel} />
                ) : (
                  <StatusField d={d} busy={saving} onPick={(edit) => void run(edit)} />
                )}
              </Row>
              <Row label="End date">
                {ro ? (
                  <span>{formatDay(d.endDate)}</span>
                ) : (
                  <DateField
                    value={d.endDate}
                    busy={saving}
                    onPick={(v) => void run({ op: 'endDate', value: v })}
                    onClear={() => void run({ op: 'endDate', value: '' })}
                    validate={(v) => endDateBeforeSignedError(v, d.signedDate)}
                  />
                )}
              </Row>
              {d.source === 'clavia' && (
                <Row label="Request">
                  <RequestLink number={d.requestNumber} exists={d.requestExists} canOpen={d.requestCanOpen} />
                </Row>
              )}
              <Row label="Source">
                <SourceCell source={d.source} label={d.sourceLabel} />
              </Row>
              <Row label="Last updated">
                <span>{formatDay(Number(d.lastUpdated) || d.lastUpdated)}</span>
              </Row>
            </div>
          </section>

          {visibleFields.length > 0 && (
            <section className="rqv rp-cfs">
              <h3 className="rqv-h">Custom Fields</h3>
              <div className="rqv-rows">
                {visibleFields.map((f) =>
                  f.kind === 'date' ? (
                    <CustomDateField
                      key={f.key}
                      f={f}
                      busy={saving}
                      highlighted={hlKey === f.key}
                      readOnly={ro}
                      onSave={(v) => void run({ op: 'field', value: v, key: f.key, kind: 'date' })}
                      onHighlight={() => pickHighlight(f.key)}
                    />
                  ) : (
                    <CustomTextField
                      key={f.key}
                      f={f}
                      busy={saving}
                      highlighted={hlKey === f.key}
                      readOnly={ro}
                      onSave={(v) => void run({ op: 'field', value: v, key: f.key, kind: 'text' })}
                      onHighlight={() => pickHighlight(f.key)}
                    />
                  ),
                )}
              </div>
            </section>
          )}
          </div>
          </Fragment>
        </div>
      </div>

      <div
        className="rp-divider"
        role="separator"
        aria-orientation="vertical"
        aria-valuemin={MIN_SPLIT}
        aria-valuemax={MAX_SPLIT}
        aria-valuenow={Math.round(split)}
        tabIndex={0}
        data-dragging={dragging || undefined}
        onPointerDown={(e) => {
          // stops the browser starting a text selection as the pointer crosses the fields while
          // it drags (LB-861) — `preventDefault` plus `user-select: none` on the shared host for
          // as long as the drag lasts, exactly as Intake's own `dragSplit` does it.
          e.preventDefault()
          if (hostRef.current) hostRef.current.dataset.dragging = 'true'
          setDragging(true)
        }}
        onDoubleClick={() => setSplit(DEFAULT_SPLIT)}
        onKeyDown={(e) => {
          // the same pixel floors as a pointer drag (LB-892): the keyboard can walk the split
          // to either edge exactly as a drag can, so it must stop at the same place
          const hostWidth = hostRef.current?.getBoundingClientRect().width ?? 0
          if (e.key === 'ArrowLeft') setSplit((s) => clampSplit(s - 2, hostWidth))
          else if (e.key === 'ArrowRight') setSplit((s) => clampSplit(s + 2, hostWidth))
          else if (e.key === 'Home') setSplit(clampSplit(MIN_SPLIT, hostWidth))
          else if (e.key === 'End') setSplit(clampSplit(MAX_SPLIT, hostWidth))
        }}
      />

      <section className="rqp-right">
        <header className="rqp-bar">
          <div className="rqp-bar-l">
            <DocumentSwitcher
              current={d}
              today={today}
              onOpen={(row) => navigate(`/repository/${row.id}`, { state: { from } })}
            />
          </div>
          <div className="rqp-bar-r">
            {/* item 2: where the prototype puts Download — the header's own right side, beside
                Close, not the title (screen.repository-details.download) */}
            <DownloadButton hasCertificate={d.hasCertificate} onDownload={(what) => void downloadDoc(what)} />
            {/* item 8: `.rqp-fold` (Intake's own close button, and the prototype's) carries the
                hover state this lacked under the unrelated `.rp-fold` class */}
            <Tip label="Close">
              <button className="rqp-fold" type="button" aria-label="Close the document" onClick={() => navigate(back, { state: KEEP_PLACE })}>
                <CloseIc />
              </button>
            </Tip>
          </div>
        </header>
        {/* A Word file is drawn exactly as the request page draws one (DocxPreview in .rqp-scroll >
            .rqp-docx): the same fonts, bullets, headers and footers, no tracked-change marks, the same
            page frame and fit. A PDF (or anything else) keeps the file viewer. */}
        <div className={d.fileUrl && d.fileFormat === 'docx' ? 'rqp-scroll' : 'rqp-scroll is-frame'}>
          {d.fileUrl && d.fileFormat === 'docx' ? (
            <div className="rqp-docx">
              <DocxPreview key={d.fileUrl} url={d.fileUrl} highlightText={highlightText} grow />
            </div>
          ) : d.fileUrl ? (
            <FileViewer
              url={d.fileUrl}
              name={`${d.name}.${d.fileFormat || 'pdf'}`}
              mimeType={mimeFromFormat[d.fileFormat] ?? undefined}
              highlightText={highlightText}
              fitWidth
            />
          ) : (
            <EmptyState size="box" icon="doc" title="No file" line="This document has no stored file to show." />
          )}
        </div>
      </section>

      {confirm && (
        <ClaviaConfirm
          key={confirm.ask}
          title={confirmCopy(confirm.kinds).title}
          lead={confirm.warning}
          action={confirmCopy(confirm.kinds).action}
          disabled={saving}
          // red only when something is lost: the Status warning alone loses nothing (LB-871)
          tone={confirm.kinds.includes('status') && !confirm.kinds.includes('erase') ? 'primary' : 'danger'}
          onConfirm={() => void run(confirm.edit, [...new Set([...confirm.agreed, ...confirm.kinds])], confirm.since)}
          onClose={() => {
            const ask = confirm.ask
            setConfirm((c) => (c?.ask === ask ? null : c))
          }}
        />
      )}
    </div>
  )
}
