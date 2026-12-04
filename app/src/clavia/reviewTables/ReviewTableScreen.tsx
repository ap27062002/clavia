// The Review Tables table screen (LB-1988, screen.review-table): the header, toolbar, grid, cell card,
// column card, column menu, the Add columns menu and dialog, the selection bar and rows/columns removed
// at once with a 10-second Undo.
//
// Its look is the prototype the book reads as a screens source
// (prototype/review-tables/review-tables.html, `#review/0`): the same controls, words, order and icons,
// with its markup and CSS ported as they are. Behaviour is the book's:
//   - feat.review-table-screen.scope.* (header, toolbar, name column, row menu, selection, cells, cell card)
//   - feat.review-table-columns.scope.* (column menu, + Add column, Add columns dialog, remove)
//   - feat.review-table-review.scope.* (review states, Verify/Unverify/Flag/Edit, Verify all in this column)
//   - feat.review-table-reading.scope.accept-and-reject (Accept / Reject, per the prototype README)
//   - dec.2026-12-02.rows-and-columns-go-at-once-with-undo, dec.2026-12-02.columns-move-only-by-dragging
//
// Everything it reads and writes comes from app/src/data/reviewTables.ts, which answers from SAMPLE DATA:
// there is no backend (decided by Harshal Kotti, 2 Dec 2026).
import { Fragment, useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore, type ReactNode } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import { toast } from 'sonner'
import PopMenu, { type MenuEntry } from '@/clavia/chat/PopMenu'
import { Popover, TICK, useMenuAnchor } from '@/clavia/shared/Menus'
import PageLoader from '@/clavia/shared/PageLoader'
import ClaviaDialog, { CloseX } from '@/clavia/shared/ClaviaDialog'
import { REFUSED_FILE_WORDS } from './createPageModel'
import { useFormatters } from '@/lib/i18n'
import {
  ANSWER_TYPES,
  ANSWER_TYPE_LABEL,
  answerType,
  cellStatus,
  checkTypedAnswer,
  gridTemplate,
  inCount,
  nextOptionColour,
  needsReview,
  repositoryAddWords,
  rowInCount,
  tableStats,
  verifiedPercent,
  type AnswerType,
  type CellStatus,
  type CountFilter,
  type OptionColour,
  type ReviewTableOption,
} from './reviewTable'
import ReviewTableChat from './ReviewTableChat'
import {
  acceptRerun,
  addColumn,
  addComment,
  addRow,
  addRowsFromRepository,
  assigneeOf,
  chatViewFilter,
  clearChatViewFilter,
  COLUMN_LIMIT,
  columnNameRefusal,
  columnRefusal,
  discardPreviewColumn,
  discardPreviewColumns,
  editColumn,
  fileKindOf,
  flagAnswer,
  getReviewTableScreen,
  holdsTwoAnswers,
  listColumns,
  mayChangeColumns,
  mayChangeDocuments,
  mayReviewRow,
  maySeeTable,
  mayUseTheChat,
  nameKey,
  PREVIEW_SIZE,
  promptStored,
  promptText,
  rejectRerun,
  removeColumn,
  removeRow,
  removeRows,
  renameReviewTable,
  rerunAnswer,
  reviewTablesVersion,
  roleOn,
  runPreviewColumns,
  SAMPLE_REPOSITORY_DOCUMENTS,
  sampleCurrentUser,
  saveAsTemplate,
  setAnswer,
  subscribeReviewTables,
  undoRemove,
  undoVerify,
  undoAccept,
  uploadBetterCopy,
  verifyAnswer,
  verifyColumn,
  type AddColumnRefusal,
  type RemovedThing,
  type UndoableThing,
  type ReviewTableAnswer,
  type ReviewTableColumn,
  type ReviewTableComment,
  type ReviewTablePerson,
  type ReviewTableRepositoryDocument,
  type ReviewTableRow,
  type ReviewTableScreenData,
} from '@/data/reviewTables'
import './reviewTables.css'
import './ReviewTableScreen.css'

/** The hover Verify shows while the answer holds two possible answers (legal-review-answer.verify.t.pick-one-of-the-two-first). */
const PICK_ONE_TIP = 'Pick one of the two answers first.'

/**
 * The line Verify all in this column adds after N answers verified when it left an answer holding two
 * possible answers (legal-review-answer.verify-all-in-a-column.t.two-possible-answers-pick-first).
 */
export function pickOneLine(twoAnswers: number): string {
  if (twoAnswers === 1) return 'One answer has two possible answers; pick one first.'
  return `${twoAnswers} answers have two possible answers; pick one for each first.`
}

/* ── the prototype's own glyphs, copied as they are ─────────────────────────── */

const P = (d: string) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" dangerouslySetInnerHTML={{ __html: d }} />
)

const IC = {
  chev: '<path d="m9 6 6 6-6 6"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  clip: '<path d="m19 11.5-6.9 6.9a4.2 4.2 0 0 1-6-6l7.4-7.4a2.8 2.8 0 0 1 4 4l-7.4 7.3a1.4 1.4 0 0 1-2-2l6.5-6.5"/>',
  cond: '<path d="M6 4.5v6.5a3 3 0 0 0 3 3h9.5M15 10.5l3.5 3.5-3.5 3.5"/>',
  chat: '<path d="M5 6.5A2.5 2.5 0 0 1 7.5 4h9A2.5 2.5 0 0 1 19 6.5v7a2.5 2.5 0 0 1-2.5 2.5H11l-4.5 3.5V16h0A2.5 2.5 0 0 1 5 13.5z"/>',
  redo: '<path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3M19.5 4.5v4h-4"/>',
  edit: '<path d="M14.5 5.5l4 4M5 19l1-4.5L15.5 5a1.4 1.4 0 0 1 2 0l1.5 1.5a1.4 1.4 0 0 1 0 2L9.5 18z"/>',
  flag: '<path d="M6 20.5V4.5M6 5h10.5l-2 3.75 2 3.75H6"/>',
  hist: '<path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3M4.5 4.5v4h4"/><path d="M12 8v4l2.5 1.5"/>',
  send: '<path d="M12 19V5M6 11l6-6 6 6"/>',
  filter: '<path d="M4.5 6.5h15M7.5 12h9M10.5 17.5h3"/>',
  eye: '<path d="M2.5 12s3.5-6.5 9.5-6.5 9.5 6.5 9.5 6.5-3.5 6.5-9.5 6.5S2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="2.8"/>',
  open: '<path d="M14 5h5v5M19 5l-8 8M17 14v4a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 5 18V8.5A1.5 1.5 0 0 1 6.5 7h4"/>',
  sum: '<path d="M5 6.5h14M5 11h10M5 15.5h14M5 20h7"/>',
  doc: '<path d="M4.5 1.8h4.8L12.3 5v8.2a1 1 0 0 1-1 1H4.5a1 1 0 0 1-1-1V2.8a1 1 0 0 1 1-1Z"/><path d="M9.2 1.9V5h3"/>',
} as const

const DOC_GLYPH = (
  <svg className="ld" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.1} strokeLinejoin="round" aria-hidden="true" dangerouslySetInnerHTML={{ __html: IC.doc }} />
)

/** How long a click on a cell waits before it opens the card, so a double-click can edit in the cell instead. */
const OPEN_DELAY_MS = 220

/** A table holds at most this many documents (legal-review-table.r.at-most-10000-documents). */
const MAX_DOCUMENTS = 10_000

/** How long the toolbar box reads "Previewing N columns…" after a preview starts, so the reading
 *  state is shown before it ends (legal-review-column.preview.r.while-in-preview). */
const PREVIEW_READING_MS = 900

/** What the toolbar's Discard says (legal-review-column.discard-preview.t.discarded). */
const DISCARDED_PREVIEW_WORDS = 'Discarded the preview'

/** What one discarded preview column says (legal-review-column.discard-preview.t.removed-the-preview). */
const removedPreviewWords = (name: string) => `Removed the preview of ${name}`

/** The first sentence of every past-100 message (legal-review-column.add-several.t.some-left-out). */
const COLUMN_LIMIT_LEAD = 'A table can have up to 100 columns.'

/** The card's own refusal words, the rule's text for each reason (legal-review-column.add.t.*). */
const ADD_REFUSAL_WORDS: Record<AddColumnRefusal, string> = {
  'prompt-required': '',
  'name-taken': 'is already a column in this table. Give this one another name.',
  'column-limit': `${COLUMN_LIMIT_LEAD} Remove one first.`,
}

/** The role note's words, one per role the note is for (screen.review-table.role-note). */
const ROLE_NOTE: Record<'edit' | 'review' | 'view', string> = {
  edit: 'you can edit',
  review: 'you review the rows assigned to you',
  view: 'view only',
}

/**
 * The ways in the Add files menu offers (dec.2026-12-02.add-files-has-seven-ways): the two from the
 * computer, the Repository, and the four folder services, each with its own picker.
 */
const ADD_FILE_WAYS: { key: string; label: string; connected?: boolean }[] = [
  { key: 'upload', label: 'Upload files', connected: true },
  { key: 'folder', label: 'Upload folder', connected: true },
  { key: 'repo', label: 'Add from Repository', connected: true },
  { key: 'sharepoint', label: 'SharePoint' },
  { key: 'gdrive', label: 'Google Drive' },
  { key: 'onedrive', label: 'OneDrive' },
  { key: 'dropbox', label: 'Dropbox' },
]

/** The type icon beside a column's name (the prototype's TYPES). */
function TypeGlyph({ type }: { type: AnswerType }) {
  return P(answerType(type).d)
}

/* ── the option colours, drawn as the prototype's pills ─────────────────────── */

function OptionPill({ colour, children }: { colour: OptionColour; children: ReactNode }) {
  return <span className={`rvp p-${colour}`}>{children}</span>
}

/** Yes and No, the only two a Yes / No answer may take (legal-review-answer.edit.r.a-yes-no-answer-is-yes-or-no). */
const YES_NO = ['Yes', 'No'] as const

/* ── the field an answer turns into, in the card and in the cell ─────────────── */

/**
 * The field an answer turns into, for its column's answer type
 * (legal-review-answer.edit.r.edit-turns-the-answer-into-its-field):
 *   - Single select and Multi-select offer only the column's options, each a chip in its colour — one to
 *     pick, or ticks to make — and no way to add an option
 *     (legal-review-answer.edit.r.a-select-answer-is-picked-from-its-options);
 *   - Yes / No offers Yes and No (legal-review-answer.edit.r.a-yes-no-answer-is-yes-or-no);
 *   - every other type takes typed text, checked before it saves.
 */
function AnswerField({
  type,
  options,
  value,
  onChange,
  autoFocus,
}: {
  type: AnswerType
  options: ReviewTableOption[]
  value: string
  onChange: (value: string) => void
  autoFocus?: boolean
}) {
  const multi = type === 'multi'
  if (type === 'single' || multi) {
    const chosen = multi ? value.split(', ').filter(Boolean) : [value]
    return (
      <div className="eo-list" role={multi ? 'group' : 'radiogroup'} aria-label={multi ? 'Choose answers' : 'Choose an answer'}>
        {options.map((o) => {
          const on = chosen.includes(o.value)
          return (
            <button
              key={o.value}
              type="button"
              className={`eo${on ? ' on' : ''}`}
              role={multi ? 'checkbox' : 'radio'}
              aria-checked={on}
              onClick={() =>
                onChange(multi ? (on ? chosen.filter((v) => v !== o.value) : [...chosen, o.value]).join(', ') : o.value)
              }
            >
              <span className="eo-c">{multi ? <i className="eo-box" /> : <i className="eo-dot" />}</span>
              <OptionPill colour={o.colour}>{o.value}</OptionPill>
            </button>
          )
        })}
      </div>
    )
  }
  if (type === 'yes-no') {
    return (
      <div className="eo-list" role="radiogroup" aria-label="Choose Yes or No">
        {YES_NO.map((v) => (
          <button
            key={v}
            type="button"
            className={`eo${value === v ? ' on' : ''}`}
            role="radio"
            aria-checked={value === v}
            onClick={() => onChange(v)}
          >
            <span className="eo-c"><i className="eo-dot" /></span>
            <p>{v}</p>
          </button>
        ))}
      </div>
    )
  }
  return <input value={value} aria-label="Answer" autoFocus={autoFocus} onChange={(e) => onChange(e.target.value)} />
}

/* ── one cell, in the status the book gives it ──────────────────────────────── */

function CellBody({
  status,
  answer,
  type,
  options,
  dim,
  hasComments,
  generating,
  pending,
  onOpen,
  onEdit,
  editing,
  draft,
  onDraft,
  onSave,
  onCancel,
  generatingText,
}: {
  status: CellStatus
  answer: ReviewTableAnswer | undefined
  /** A footer count is pressed and this cell does not answer it, so it dims
      (feat.review-table-filters.scope.apply; the prototype's `.dim .v{opacity:.35}`). */
  dim: boolean
  /** The cell has a comment, so its corner is green (proto: `#rv .rt .cell .cn.cm`). */
  hasComments: boolean
  /** Its column is being read again, so the cell says Generating output… */
  generating: boolean
  /** The words the reading cell says, when the reading has its own (legal-review-row.upload-a-better-copy.t.reading). */
  generatingText?: string
  /** Its column is a preview column the first 5 documents did not reach, so the cell waits
      (legal-review-column.preview.r.other-rows-show-not-run-yet). */
  pending: boolean
  /** The column's answer type, so the field it turns into is that type's field. */
  type: AnswerType
  options: ReviewTableOption[]
  onOpen: () => void
  onEdit: () => void
  /** A double-click turns the answer into its field here, in the cell, with the card closed
      (legal-review-answer.edit.r.double-click-edits-in-place). */
  editing: boolean
  draft: string
  onDraft: (value: string) => void
  onSave: () => void
  onCancel: () => void
}) {
  // Escape cancels: the blur its unmount fires must not save the abandoned draft
  const skipBlur = useRef(false)
  // a click opens the card after a short wait, so a double-click can edit in the cell instead
  const openTimer = useRef<number | null>(null)
  useEffect(() => () => { if (openTimer.current) window.clearTimeout(openTimer.current) }, [])
  useEffect(() => { if (editing) skipBlur.current = false }, [editing])
  const handleClick = () => {
    if (editing) return
    if (openTimer.current) window.clearTimeout(openTimer.current)
    openTimer.current = window.setTimeout(() => { openTimer.current = null; onOpen() }, OPEN_DELAY_MS)
  }
  const handleDoubleClick = () => {
    if (editing) return
    if (openTimer.current) {
      window.clearTimeout(openTimer.current)
      openTimer.current = null
    }
    onEdit()
  }
  const value = answer?.value ?? ''
  const colour = options.find((o) => o.value === value)?.colour
  const body = generating ? (
    <div className="v gen">
      <span className="gtx">{generatingText ?? 'Generating output…'}</span>
      <i className="gdot" />
    </div>
  ) : pending ? (
      // a preview column's cells outside the first 5 rows wait for Run (proto: `.cell.pend > .pdots`)
      <div className="v">
        <span className="pdots" aria-hidden="true"><i /><i /><i /></span>
      </div>
    ) : status === 'not-run' ? (
      <div className="v skip">
        <p>{P(IC.cond)}Not run</p>
      </div>
    ) : (
      <div className="v">
        {colour ? <OptionPill colour={colour}>{value}</OptionPill> : <p>{value}</p>}
        <span className="mk">
          {needsReview(answer) && <i className="nrd" aria-label="Needs review" title={answer?.waiting ? 'New reading waiting' : 'Needs review'} />}
          {answer?.verified && (
            <i className="vok" aria-label="Verified" title={`Verified by ${answer.verifiedBy ?? 'someone'}`}>
              {P(IC.check)}
            </i>
          )}
          {answer?.flagged && (
            <i className="fgk" aria-label="Flagged" title="Flagged">
              {P(IC.flag)}
            </i>
          )}
        </span>
      </div>
    )
  return (
    <div
      className={`c cell${editing ? ' ed' : ''}${dim ? ' dim' : ''}${pending ? ' pend' : ''}`}
      data-cell
      tabIndex={0}
      title={pending ? 'Not run yet' : undefined}
      onClick={handleClick}
      onDoubleClick={handleDoubleClick}
    >
      {body}
      {hasComments && <i className="cn cm" aria-label="Has comments" title="Open comment" />}
      {editing && (
        <form
          className="ced2 in"
          onSubmit={(e) => { e.preventDefault(); onSave() }}
          onBlur={(e) => {
            // a chip is inside the field too, so moving onto one is not clicking away
            if (skipBlur.current || e.currentTarget.contains(e.relatedTarget as Node | null)) return
            onSave()
          }}
          onKeyDown={(e) => {
            if (e.key === 'Escape') {
              skipBlur.current = true
              onCancel()
              return
            }
            // Enter saves, as it does in the card's field; the cell's form has no Save button to submit
            if (e.key === 'Enter') {
              e.preventDefault()
              onSave()
            }
          }}
        >
          <AnswerField type={type} options={options} value={draft} onChange={onDraft} autoFocus />
        </form>
      )}
    </div>
  )
}

/* ── the screen ─────────────────────────────────────────────────────────────── */

export default function ReviewTableScreen() {
  const { tableId = '' } = useParams()
  const navigate = useNavigate()
  const location = useLocation()
  const me = sampleCurrentUser()
  const version = useSyncExternalStore(subscribeReviewTables, reviewTablesVersion)
  const [data, setData] = useState<ReviewTableScreenData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let live = true
    setLoading(true)
    getReviewTableScreen(tableId)
      .then((d) => {
        if (!live) return
        setData(d)
        setLoading(false)
      })
      .catch(() => live && setLoading(false))
    return () => {
      live = false
    }
  }, [tableId, version])

  // the cell card open on one answer, the column card, and what Undo can put back
  const [cell, setCell] = useState<{ rowId: string; columnId: string } | null>(null)
  // a double-click turns the answer into its field in the cell itself, with the card closed
  // (legal-review-answer.edit.r.double-click-edits-in-place)
  const [editingCell, setEditingCell] = useState<{ rowId: string; columnId: string } | null>(null)
  const [draftCell, setDraftCell] = useState<{ rowId: string; columnId: string; value: string } | null>(null)
  const [columnCard, setColumnCard] = useState<ReviewTableColumn | 'new' | null>(null)
  const [selected, setSelected] = useState<Set<string>>(new Set())
  // what the one message area shows, and what its Undo puts back: a removed thing, or a call of its own
  const [undo, setUndo] = useState<{ what: string; removed?: UndoableThing; putBack?: () => Promise<unknown> } | null>(null)
  const [fullScreen, setFullScreen] = useState(false)
  const undoTimer = useRef<number | null>(null)

  const addMenu = useMenuAnchor()
  const saveMenu = useMenuAnchor()
  const columnMenu = useMenuAnchor()
  const rowMenu = useMenuAnchor()
  const [rowMenuFor, setRowMenuFor] = useState<string | null>(null)
  const [columnMenuFor, setColumnMenuFor] = useState<string | null>(null)
  const [dialog, setDialog] = useState<'ai' | 'man' | 'tpl' | null>(null)
  const [hidden, setHidden] = useState<string[]>([])
  // the chat column beside the table (feat.review-table-chat). The list's Open hides it and its
  // Edit with Chat shows it (legal-review-chat.open-a-table.r.from-the-list-open-hides-the-chat);
  // Show chat opens it here.
  const [chatOpen, setChatOpen] = useState((location.state as { chat?: boolean } | null)?.chat === true)
  // a footer count pressed is a filter (feat.review-table-filters.scope.apply)
  const [count, setCount] = useState<CountFilter | null>(null)
  const addFiles = useMenuAnchor()
  // Add files › Add from Repository, and the computer's own file chooser
  const [picker, setPicker] = useState(false)
  const fileInput = useRef<HTMLInputElement>(null)
  // Upload a better copy: the dialog open on one Unreadable row, and the row whose reading is running
  // (screen.review-better-copy-dialog, legal-review-row.upload-a-better-copy.t.reading)
  const [betterCopy, setBetterCopy] = useState<{ rowId: string; name: string } | null>(null)
  const [readingRow, setReadingRow] = useState<{ rowId: string; file: string } | null>(null)
  // a column running again shows Generating output… in each of its cells
  // (feat.review-table-screen.scope.cells, screen.review-table.run-under-preview)
  const [running, setRunning] = useState<string[]>([])
  const runTimers = useRef<number[]>([])
  useEffect(() => () => { for (const t of runTimers.current) window.clearTimeout(t) }, [])
  // the 5 rows of a just-previewed column are still being read, so the toolbar box reads
  // "Previewing N columns…" with Discard off (legal-review-column.preview.r.while-in-preview)
  const [previewReading, setPreviewReading] = useState(false)
  const previewTimer = useRef<number | null>(null)
  useEffect(() => () => { if (previewTimer.current) window.clearTimeout(previewTimer.current) }, [])
  // the column a preview just added, so the table moves to it
  // (legal-review-column.preview.r.reads-only-the-first-5-in-the-current-order)
  const [focusColumn, setFocusColumn] = useState('')
  const wrap = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!focusColumn) return
    wrap.current?.querySelector<HTMLElement>(`.rt .h [data-col="${focusColumn}"]`)?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
  }, [focusColumn, data])
  const startPreviewReading = (n: number) => {
    if (!n) return
    setPreviewReading(true)
    if (previewTimer.current) window.clearTimeout(previewTimer.current)
    previewTimer.current = window.setTimeout(() => setPreviewReading(false), PREVIEW_READING_MS)
  }
  const doDiscardPreview = async () => {
    const gone = await discardPreviewColumns(table.id)
    if (gone) {
      setPreviewReading(false)
      say(DISCARDED_PREVIEW_WORDS)
    }
  }
  /** One preview column discarded, from the card's × or the column menu's Delete column: it and its
   *  answers go with no Undo, the other preview columns stay
   *  (legal-review-column.discard-preview.r.one-preview-column-removed-from-its-menu). */
  const doDiscardPreviewColumn = async (column: ReviewTableColumn) => {
    const gone = await discardPreviewColumn(table.id, column.id)
    if (gone) say(removedPreviewWords(column.name))
  }
  const doRunAllPreview = async () => {
    const ran = await runPreviewColumns(table.id)
    if (ran) {
      setPreviewReading(false)
      say(`${ran} column${ran === 1 ? '' : 's'} filled in for every document.`)
    }
  }

  const say = useCallback((what: string, removed?: UndoableThing) => {
    if (undoTimer.current) window.clearTimeout(undoTimer.current)
    if (!removed) {
      toast.success(what)
      setUndo(null)
      return
    }
    setUndo({ what, removed })
    undoTimer.current = window.setTimeout(() => setUndo(null), 10_000)
  }, [])

  /**
   * The one message area with Undo, for an act that is put back by a call of its own rather than by
   * undoRemove (legal-review-table.r.messages-appear-as-in-intake, .r.undo-stays-10-seconds).
   */
  const sayWithUndo = useCallback((what: string, putBack: () => Promise<unknown>) => {
    if (undoTimer.current) window.clearTimeout(undoTimer.current)
    setUndo({ what, putBack })
    undoTimer.current = window.setTimeout(() => setUndo(null), 10_000)
  }, [])

  useEffect(() => () => {
    if (undoTimer.current) window.clearTimeout(undoTimer.current)
  }, [])

  const columns = useMemo(() => (data?.columns ?? []).filter((c) => !hidden.includes(c.id)), [data, hidden])
  /** Every preview column of the table, for the toolbar's one box
   *  (legal-review-column.preview.r.while-in-preview). */
  const previewColumns = columns.filter((c) => c.preview)
  const answerOf = useCallback(
    (rowId: string, columnId: string) => data?.answers.find((a) => a.rowId === rowId && a.columnId === columnId),
    [data],
  )
  const optionsOf = useCallback(
    (columnId: string) => {
      // only a Single select or Multi-select answer is a chip in its option's colour (the prototype's
      // `pillC`: `c.opts || c.t==='cls'`); a Date or Free text answer is drawn as plain text
      const column = data?.columns.find((c) => c.id === columnId)
      if (!column || (column.type !== 'single' && column.type !== 'multi')) return []
      const seen = new Map<string, OptionColour>()
      for (const a of data?.answers ?? []) {
        if (a.columnId !== columnId || !a.value) continue
        for (const v of a.value.split(', ')) if (!seen.has(v)) seen.set(v, nextOptionColour([...seen.values()]))
      }
      return [...seen.entries()].map(([value, colour]) => ({ value, colour }))
    },
    [data],
  )

  if (loading && !data) return <div className="rt-page"><PageLoader label="Reading the table…" /></div>
  // a table that is gone says so, and one the person is not on shows none of it, not even its name
  // (legal-review-chat.open-a-table.r.a-deleted-tables-link-says-so, .r.no-access-says-ask-the-owner)
  if (!data) return <div className="rt-page"><p className="rt-gone">This review table was deleted.</p></div>
  if (!maySeeTable(data.table.id, me.id))
    return (
      <div className="rt-page">
        <p className="rt-gone">You don't have access to this review table. Ask its owner to share it.</p>
      </div>
    )

  const { table, rows, documents, comments, history, people } = data
  const stats = tableStats(rows, columns, data.answers, comments.length)
  const role = roleOn(table.id, me.id)
  const mayChange = mayChangeDocuments(table.id, me.id)
  const mayChat = mayUseTheChat(table.id, me.id)
  // a View person's table is full width, with the chat column never drawn
  // (legal-review-chat.open-a-table.r.view-opens-table-without-chat-full)
  const chatShown = chatOpen && mayChat

  // a footer count pressed filters the rows; the cells that do not answer it dim
  // (feat.review-table-filters.scope.apply, screen.review-table.progress-need-review). A filter the
  // chat set is the asker's own view, and replaces any rule already set, as a footer count does
  // (legal-review-view.change-from-chat.r.filter-value-show-only-ones-days, .r.a-chat-filter-…)
  const viewFilter = chatViewFilter(table.id)
  const shown = viewFilter
    ? rows.filter((r) => viewFilter.rowIds.includes(r.id))
    : count
      ? rows.filter((r) => rowInCount(r, columns, data.answers, comments, count))
      : rows
  /** Where each row stands in the table's own order: the first PREVIEW_SIZE of it are the rows a
   *  preview reads (legal-review-table.r.preview-reads-the-first-5-in-the-current-order). */
  const rowOrder = new Map(rows.map((r, at) => [r.id, at]))
  const dimmed = (rowId: string, columnId: string) =>
    !!count && !viewFilter && !inCount(answerOf(rowId, columnId), count, comments.filter((c) => c.rowId === rowId && c.columnId === columnId).length)
  const commentsHere = (rowId: string, columnId: string) =>
    comments.filter((c) => c.rowId === rowId && c.columnId === columnId).length

  /**
   * A footer count pressed replaces the person's filter rules, and a chat filter is one of them, so
   * it goes with it; a second click takes the count off, leaving no filter
   * (legal-review-view.filter.r.the-footer-counts-filter,
   * legal-review-view.change-from-chat.r.a-chat-filter-and-the-rules-already-set).
   */
  const pressCount = (what: CountFilter) => {
    setCount(count === what ? null : what)
    if (chatViewFilter(table.id)) void clearChatViewFilter(table.id)
  }
  const roleWords = role === 'edit' || role === 'review' || role === 'view' ? ROLE_NOTE[role] : ''
  const ownerName = people.find((p) => p.id === table.ownerId)?.name ?? 'someone'

  /** Files from the computer become one row each, at the end (legal-review-row.add-from-the-computer). */
  const addFromComputer = async (files: FileList | null) => {
    if (!files?.length) return
    const room = MAX_DOCUMENTS - rows.length
    const picked = [...files].filter((f) => /\.(pdf|doc|docx)$/i.test(f.name)).slice(0, Math.max(room, 0))
    for (const f of picked) await addRow(table.id, f.name, 'Uploaded')
    if (fileInput.current) fileInput.current.value = ''
    if (picked.length) say(`${picked.length} document${picked.length === 1 ? '' : 's'} added. Clavia is reading every column.`)
  }
  /** Documents ticked in Add from Repository become rows at the end (legal-review-row.add-from-the-repository). */
  const addFromRepository = async (ids: string[]) => {
    setPicker(false)
    // a ticked document gone before the add is left out, the others are added, and the person is told how
    // many were left out (legal-review-row.add-from-the-repository.r.a-document-gone-before-the-add-is-left-out)
    const { added, leftOut } = await addRowsFromRepository(table.id, ids)
    const what = repositoryAddWords(added, leftOut)
    if (what) say(what)
  }

  /**
   * A better copy of an Unreadable row's file: the row says Reading <file>… while its reading runs, then
   * <name> read. Its answers are in the table. A file of another kind is refused before upload, and a
   * copy that still gives no text keeps the row Unreadable with its line and link
   * (legal-review-row.upload-a-better-copy.r.upload-better-copy-file-no-text, …r.another-type-is-refused,
   * …r.a-copy-still-with-no-text-stays-unreadable).
   */
  const uploadBetterCopyFor = async (rowId: string, file: File): Promise<'ok' | 'refused'> => {
    // refused before upload, so nothing of the row changes (…r.another-type-is-refused)
    if (!fileKindOf(file.name)) return 'refused'
    setBetterCopy(null)
    setReadingRow({ rowId, file: file.name })
    const done = await uploadBetterCopy(table.id, rowId, file.name)
    setReadingRow(null)
    if (!done || done.outcome !== 'done') return 'ok'
    if (done.stillUnreadable) toast.error(`${done.file} has no text Clavia could read either. The row is still Unreadable.`)
    else toast.success(`${done.name} read. Its answers are in the table.`)
    return 'ok'
  }

  const doRemoveRow = async (rowId: string) => {
    const removed = await removeRow(table.id, rowId)
    if (removed) say('1 document removed.', removed)
  }
  const doRemoveRows = async () => {
    const removed = await removeRows(table.id, [...selected])
    if (removed) {
      say(`${removed.rows.length} documents removed.`, removed)
      setSelected(new Set())
    }
  }
  /** Delete column: a preview column goes with no Undo through the discard; any other column keeps
   *  removeColumn and its 10-second Undo
   *  (legal-review-column.discard-preview.r.one-preview-column-removed-from-its-menu,
   *  legal-review-column.remove.r.goes-at-once-with-undo). */
  const doRemoveColumn = async (columnId: string) => {
    const column = data.columns.find((c) => c.id === columnId)
    if (!column) return
    if (column.preview) {
      await doDiscardPreviewColumn(column)
      return
    }
    const removed = await removeColumn(table.id, columnId)
    if (removed) say(`${column.name} removed.`, removed)
  }
  /** Saving the field a double-click opened in the cell (legal-review-answer.edit.r.double-click-edits-in-place). */
  const saveInCell = (rowId: string, columnId: string) => {
    const column = data.columns.find((c) => c.id === columnId)
    const current = answerOf(rowId, columnId)?.value ?? ''
    const draft = draftCell?.rowId === rowId && draftCell.columnId === columnId ? draftCell.value : current
    setEditingCell(null)
    setDraftCell(null)
    if (!column) return
    const checked = checkTypedAnswer(column.type, draft, current)
    if (checked.error) {
      toast.error(checked.error)
      return
    }
    if (!checked.value) return
    // a save that reaches a deleted table writes nothing, so it says nothing either
    // (legal-review-table.delete.r.a-gone-table-refuses-what-an-open-page-sends)
    void setAnswer(table.id, rowId, columnId, checked.value).then((a) => { if (a) toast.success('Answer changed') })
  }
  /** Run again: every answer of the column is read again, its cells saying Generating output… meanwhile. */
  const runColumn = async (columnId: string) => {
    const column = data.columns.find((c) => c.id === columnId)
    if (!column) return
    setRunning((r) => [...r, columnId])
    const answers = data.answers.filter((a) => a.columnId === columnId)
    const read = await Promise.all(answers.map((a) => rerunAnswer(table.id, a.id)))
    const t = window.setTimeout(() => setRunning((r) => r.filter((id) => id !== columnId)), 900)
    runTimers.current.push(t)
    // a re-run that reaches a deleted table writes nothing, so it says nothing either
    // (legal-review-table.delete.r.a-gone-table-refuses-what-an-open-page-sends)
    if (read.some(Boolean)) toast.success(`Clavia is reading every document for ${column.name}.`)
  }

  const runUndo = async () => {
    if (!undo) return
    if (undo.putBack) await undo.putBack()
    else if (undo.removed?.kind === 'verify') await undoVerify(undo.removed)
    else if (undo.removed?.kind === 'answer') await undoAccept(undo.removed)
    else if (undo.removed) await undoRemove(undo.removed)
    setUndo(null)
    if (undoTimer.current) window.clearTimeout(undoTimer.current)
  }

  const cellCard = cell && (
    <CellCard
      row={rows.find((r) => r.id === cell.rowId)!}
      column={data.columns.find((c) => c.id === cell.columnId)!}
      columns={data.columns}
      options={optionsOf(cell.columnId)}
      answer={answerOf(cell.rowId, cell.columnId)}
      comments={comments.filter((c) => c.rowId === cell.rowId && c.columnId === cell.columnId)}
      history={history}
      people={people}
      mayReview={mayReviewRow(table.id, cell.rowId, me.id)}
      onClose={() => setCell(null)}
      onVerify={(on) => {
        const a = answerOf(cell.rowId, cell.columnId)
        if (!a) return
        if (on) {
          // a refused call returns nothing, and then nothing was verified to say: an answer holding
          // two possible answers stays Not yet verified with Needs review
          // (legal-review-answer.verify.r.off-on-two-possible-answers)
          void verifyAnswer(table.id, a.id, true).then((done) => { if (done) say('Verified', done) })
          return
        }
        // taking the verification off: kept by and on, so Undo puts it back as it was
        // (legal-review-answer.unverify.r.undo-verifies-it-again)
        const before = { by: a.verifiedBy, on: a.verifiedOn }
        void verifyAnswer(table.id, a.id, false).then((done) => {
          if (!done) return
          sayWithUndo('Verification removed', () => verifyAnswer(table.id, a.id, true, before))
        })
      }}
      onFlag={(on) => {
        const a = answerOf(cell.rowId, cell.columnId)
        if (a) void flagAnswer(table.id, a.id, on)
      }}
      onRerun={() => {
        const a = answerOf(cell.rowId, cell.columnId)
        if (a) void rerunAnswer(table.id, a.id)
      }}
      onAccept={() => {
        const a = answerOf(cell.rowId, cell.columnId)
        if (a?.waiting) {
          const waiting = a.waiting.value
          void acceptRerun(table.id, a.id, waiting).then((accepted) => {
            if (accepted) say('Answer updated', accepted)
          })
        }
      }}
      onReject={() => {
        const a = answerOf(cell.rowId, cell.columnId)
        if (a) void rejectRerun(table.id, a.id)
      }}
      onSave={(value) => {
        void setAnswer(table.id, cell.rowId, cell.columnId, value).then((a) => {
          if (!a) return
          setEditingCell(null)
          toast.success('Answer changed')
        })
      }}
      onComment={(body) => {
        void addComment(table.id, cell.rowId, cell.columnId, body)
      }}
    />
  )

  return (
    <div className={`rv-split${chatShown ? ' sxs' : ''}`}>
    {/* The chat column stands on the left and the table on the right, which is how a table opens
        beside its chat (legal-review-chat.open-a-table.r.table-opens-beside-chat-chat-left). A View
        person has no chat (legal-review-chat.open-a-table.r.view-opens-table-without-chat-full) */}
    {chatShown && (
      <ReviewTableChat
        table={table}
        onClose={() => setChatOpen(false)}
        onOpenDocument={(doc) => {
          const row = rows.find((r) => documents.find((d) => d.id === r.documentId)?.name === doc.name)
          if (row) setCell({ rowId: row.id, columnId: data.columns.find((c) => c.name === doc.column)?.id ?? columns[0]?.id ?? '' })
        }}
        onOpenCell={(rowId, columnId) => setCell({ rowId, columnId })}
        // a chat change moves the one store, and this screen reads it again on its version
        // (hp.one-store), so nothing has to be told here
        onTableChanged={() => undefined}
      />
    )}
    <div className={`rv-page${fullScreen ? ' rv-full' : ''}`}>
      <header className="pd-top rvh">
        {/* Show chat opens the chat column beside the table, and the column's × closes it. A View
            person has no chat: their table is full width with no Show chat
            (screen.review-table.show-chat, screen.review-table.header,
            legal-review-chat.open-a-table.r.view-opens-table-without-chat-full) */}
        {mayChat && (
          <button
            className={`rv-ib${chatOpen ? ' on' : ''}`}
            type="button"
            aria-label="Show chat"
            aria-pressed={chatOpen}
            title="Show chat"
            onClick={() => setChatOpen(true)}
          >
            {P('<path d="M5 18.5V7a2.5 2.5 0 0 1 2.5-2.5h9A2.5 2.5 0 0 1 19 7v6.5a2.5 2.5 0 0 1-2.5 2.5H9.2L5 18.5Z"/>')}
          </button>
        )}
        <b className="rv-h2">{table.name}</b>
        {/* the role note: after the name, for Edit, Review and View only (screen.review-table.role-note) */}
        {roleWords && <span className="rv-role">Shared by {ownerName} · {roleWords}</span>}
        <button className="rv-ib rv-ren" type="button" aria-label="Rename" title="Rename" onClick={() => {
          const name = window.prompt('Table name', table.name)
          if (name) void renameReviewTable(table.id, name)
        }}>
          {P(IC.edit)}
        </button>
        <span className="sp" />
        <span className="rv-ics">
          <button className="rv-bx" type="button" aria-label="Save and table options" aria-haspopup="menu" onClick={(e) => saveMenu.toggle(e)}>
            {P('<path d="M5 4.5h11l3.5 3.5V18a1.5 1.5 0 0 1-1.5 1.5H6A1.5 1.5 0 0 1 4.5 18V6A1.5 1.5 0 0 1 6 4.5Z"/><path d="M8 4.5v4h7v-4M8 19.5v-5.5h8v5.5"/>')}
            <span>Save</span>
          </button>
          {saveMenu.anchor && (
            <Popover anchor={saveMenu.anchor} onClose={saveMenu.close} className="rt-menu" label="Save">
              <button className="rt-mrow" type="button" role="menuitem" onClick={() => {
                saveMenu.close()
                const name = window.prompt('Template name', table.name)
                if (name) void saveAsTemplate(table.id, name).then(() => toast.success('Saved as a template'))
              }}>
                <span className="rt-mt">Save as template</span>
              </button>
            </Popover>
          )}
          <button className="rv-bx" type="button" aria-label="Share or export">
            {P('<circle cx="18" cy="5.5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="18.5" r="2.5"/><path d="m8.2 10.8 7.6-4.1M8.2 13.2l7.6 4.1"/>')}
            <span>Share</span>
          </button>
        </span>
        <button className="rv-rmb" type="button" aria-pressed={fullScreen} onClick={() => setFullScreen((f) => !f)}>
          {P('<path d="M9 4.5H7A1.5 1.5 0 0 0 5.5 6v13A1.5 1.5 0 0 0 7 20.5h10a1.5 1.5 0 0 0 1.5-1.5V6A1.5 1.5 0 0 0 17 4.5h-2"/><rect x="9" y="3" width="6" height="3" rx="1"/><path d="m9 13 2.2 2.2L15.5 11"/>')}
          {fullScreen ? 'Exit full screen' : 'Full screen'}
        </button>
        <button className="rv-ib" type="button" aria-label="Close table" title="Close table" onClick={() => navigate('/review-tables')}>
          {P(IC.x)}
        </button>
      </header>

      <div className="rv-hd">
        <div className="tools rv-bar">
          <button className="flt rv-tb rv-fi" type="button" aria-haspopup="dialog" aria-label="Filter" title="Filter">
            {P('<path d="M4.5 5.5h15l-5.8 7v5.2l-3.4 1.8v-7Z"/>')}
          </button>
          {mayChange && (
            <button className="flt rv-af" type="button" aria-haspopup="menu" title="Add files" onClick={(e) => addFiles.toggle(e)}>
              {P(IC.plus)}Add files
            </button>
          )}
          <button className="flt rv-tb" type="button" aria-haspopup="menu" title="Add columns" onClick={(e) => addMenu.toggle(e)}>
            {P('<rect x="4.5" y="4.5" width="6.5" height="15" rx="1.5"/><path d="M17.5 8.5v7M14 12h7"/>')}Add columns
          </button>
          <button className="flt rv-tb" type="button" aria-haspopup="menu" title="Assign">
            {P('<circle cx="10" cy="8.5" r="3.5"/><path d="M3.5 19.5c1.2-3.2 3.6-5 6.5-5 1.4 0 2.6.4 3.7 1.1M17.5 14v6M14.5 17h6"/>')}Assign
          </button>
          {/* Sync stands in place of the watched-folder bar, and shows only while the table's folders hold
              something new (dec.2026-12-02.sync-replaces-the-watched-folder-bar, screen.review-table.sync) */}
          {mayChange && (table.newCount ?? 0) > 0 && (
            <button className="flt rv-tb rv-sync due" type="button" aria-label={`Sync ${table.newCount} new documents`} title={`Sync ${table.newCount} new documents`}>
              {P(IC.redo)}<span className="sy-l">Sync {table.newCount} new</span>
            </button>
          )}
          {/* one box for every preview column of the table: "Previewing N columns…" with Discard off
              while the 5 are read, then Discard and Run all
              (legal-review-column.preview.r.while-in-preview). The people who may change columns see it. */}
          {mayChangeColumns(table.id, me.id) && previewColumns.length > 0 && (
            <span className="rv-pvw" role="status">
              <span>
                {previewReading
                  ? `Previewing ${previewColumns.length} column${previewColumns.length === 1 ? '' : 's'}…`
                  : `${previewColumns.length} column${previewColumns.length === 1 ? '' : 's'} in preview`}
              </span>
              <i className="rv-pvw-s" aria-hidden="true">·</i>
              <button type="button" className="rv-pvw-b" disabled={previewReading} onClick={() => void doDiscardPreview()}>Discard</button>
              <i className="rv-pvw-s" aria-hidden="true">·</i>
              <button type="button" className="rv-pvw-b" disabled={previewReading} onClick={() => void doRunAllPreview()}>Run all</button>
            </span>
          )}
          <span className="sp" />
          <button className="rv-bx" type="button" aria-label="View options" aria-haspopup="menu" title="View">
            {P('<path d="M4.5 6.5h15M4.5 11.5h12a3 3 0 0 1 0 6H13M14.5 15.5l-2 2 2 2M4.5 17.5h5"/>')}
          </button>
          <button className="rv-rmb" type="button">
            {P('<path d="M9 4.5H7A1.5 1.5 0 0 0 5.5 6v13A1.5 1.5 0 0 0 7 20.5h10a1.5 1.5 0 0 0 1.5-1.5V6A1.5 1.5 0 0 0 17 4.5h-2"/><rect x="9" y="3" width="6" height="3" rx="1"/><path d="m9 13 2.2 2.2L15.5 11"/>')}
            Review mode{stats.needReview ? <em>{stats.needReview}</em> : null}
          </button>
          {addMenu.anchor && (
            <Popover anchor={addMenu.anchor} onClose={addMenu.close} className="rv-ac-hm" label="Add columns">
              <button className="rv-mrow" type="button" role="menuitem" onClick={() => { addMenu.close(); setDialog('ai') }}>
                {P('<path d="M4 6.5h11M4 11h6M4 15.5h4"/><path d="M16.8 10.2c.4 2.9 1.5 4 4.4 4.4-2.9.4-4 1.5-4.4 4.4-.4-2.9-1.5-4-4.4-4.4 2.9-.4 4-1.5 4.4-4.4Z"/>')}
                <span className="rt-mt">With AI</span>
              </button>
              <button className="rv-mrow" type="button" role="menuitem" onClick={() => { addMenu.close(); setColumnCard('new') }}>
                {P('<path d="M4 20h4L18.5 9.5a2.1 2.1 0 0 0-4-4L4 16v4Z"/><path d="m13.5 6.5 4 4"/>')}
                <span className="rt-mt">Manually</span>
              </button>
              <button className="rv-mrow" type="button" role="menuitem" onClick={() => { addMenu.close(); setDialog('tpl') }}>
                {P('<path d="m12 4 8 4-8 4-8-4Z"/><path d="m4 12 8 4 8-4M4 16l8 4 8-4"/>')}
                <span className="rt-mt">From a template</span>
              </button>
            </Popover>
          )}
          {addFiles.anchor && (
            <Popover anchor={addFiles.anchor} onClose={addFiles.close} className="rv-ac-hm" label="Add files">
              {ADD_FILE_WAYS.map((way, i) => (
                <Fragment key={way.key}>
                  {/* the computer's two, then a rule, then the Repository and the folder services
                      (dec.2026-12-02.add-files-has-seven-ways) */}
                  {i === 2 && <span className="af-sep" role="separator" />}
                  <button
                    className="rv-mrow"
                    type="button"
                    role="menuitem"
                    disabled={!way.connected}
                    title={way.connected ? undefined : `Connect ${way.label} in Settings`}
                    onClick={() => {
                      addFiles.close()
                      if (way.key === 'upload' || way.key === 'folder') fileInput.current?.click()
                      else if (way.key === 'repo') setPicker(true)
                      else toast.info(`Connect ${way.label} in Settings.`)
                    }}
                  >
                    <span className="rt-mt">{way.connected ? way.label : `Connect ${way.label} in Settings`}</span>
                  </button>
                </Fragment>
              ))}
            </Popover>
          )}
        </div>
      </div>

      {/* a file picked on the computer becomes one row at the end, read for every column
          (legal-review-row.add-from-the-computer, .add-as-rows) */}
      <input
        ref={fileInput}
        type="file"
        multiple
        accept=".pdf,.doc,.docx"
        hidden
        onChange={(e) => void addFromComputer(e.currentTarget.files)}
      />
      {picker && (
        <RepositoryAddDialog
          left={Math.max(0, MAX_DOCUMENTS - rows.length)}
          onClose={() => setPicker(false)}
          onAdd={(ids) => void addFromRepository(ids)}
        />
      )}

      <div className="rv-body">
        <div className="rv-wrap" ref={wrap}>
          <div
            className={`rt${selected.size ? ' has-sel' : ''}`}
            role="table"
            aria-label={table.name}
            style={{ gridTemplateColumns: gridTemplate(columns, {}) }}
          >
            <div className="r h" role="row">
              <div className="c k">
                <span className="no">#</span>
                <span
                  className={`cb${selected.size === rows.length && rows.length ? ' on' : selected.size ? ' part' : ''}`}
                  role="checkbox"
                  aria-checked={selected.size === rows.length && rows.length > 0}
                  aria-label="Select all"
                  tabIndex={0}
                  onClick={() => setSelected(selected.size === rows.length ? new Set() : new Set(rows.map((r) => r.id)))}
                >
                  {P(selected.size && selected.size < rows.length ? '<path d="M7 12h10"/>' : IC.check)}
                </span>
              </div>
              <div className="c nm">
                <svg className="hi" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" dangerouslySetInnerHTML={{ __html: '<path d="M5 6.5h14M5 11h14M5 15.5h9"/>' }} />
                <span className="lb">Document</span>
              </div>
              {columns.map((c) => (
                <div className="c" key={c.id} data-col={c.id} title={promptText(c.question, data.columns)} tabIndex={0}
                  onClick={(e) => { columnMenu.toggle(e); setColumnMenuFor(c.id) }}>
                  <span className="lb">
                    <TypeGlyph type={c.type} />
                    <span className="ln">{c.name}</span>
                    {/* a preview column's header is tagged Preview
                        (legal-review-column.preview.r.reads-only-the-first-5-in-the-current-order) */}
                    {c.preview && <span className="pvw">Preview</span>}
                  </span>
                </div>
              ))}
              <div className="c add" role="button" aria-label="Add column" tabIndex={0} onClick={() => setColumnCard('new')}>
                {P(IC.plus)}
                <span>Add column</span>
              </div>
            </div>

            {shown.length === 0 && (
              <div className="r">
                <div className="c none">
                  {/* a table with no documents says so, and offers Add files to who may add
                      (legal-review-row.r.a-table-with-no-rows); a filter that finds nothing says that
                      (legal-review-view.filter.r.nothing-matches-grid-says-nothing-matches) */}
                  {rows.length === 0 ? (
                    <>
                      This table has no documents.{' '}
                      {mayChange ? (
                        <button type="button" className="reup" onClick={() => fileInput.current?.click()}>Add files</button>
                      ) : (
                        <span>Add files to start.</span>
                      )}
                    </>
                  ) : (
                    'No rows match this filter.'
                  )}
                </div>
              </div>
            )}
            {shown.map((r, i) => (
              <div className={`r${selected.has(r.id) ? ' sel' : ''}`} role="row" data-row={r.id} key={r.id}>
                <div className="c k">
                  <span className="no">{i + 1}</span>
                  <span
                    className="cb"
                    role="checkbox"
                    aria-checked={selected.has(r.id)}
                    aria-label="Select row"
                    tabIndex={0}
                    onClick={() => setSelected((s) => { const n = new Set(s); if (n.has(r.id)) n.delete(r.id); else n.add(r.id); return n })}
                  >
                    {P(IC.check)}
                  </span>
                </div>
                <div className={`c nm${r.unreadable ? ' unr' : ''}`} title={documents.find((d) => d.id === r.documentId)?.name}>
                  {DOC_GLYPH}
                  <span className="nt">
                    <b className="dvo">{documents.find((d) => d.id === r.documentId)?.name ?? ''}</b>
                    {r.unreadable && <em className="ut">Unreadable</em>}
                  </span>
                  {assigneeOf(r) && <span className="asn" title={`Assigned to ${assigneeOf(r)!.name}`}>{assigneeOf(r)!.ini}</span>}
                  <button className="rmb" type="button" aria-label="Row options" aria-haspopup="menu"
                    onClick={(e) => { e.stopPropagation(); rowMenu.toggle(e); setRowMenuFor(r.id) }}>
                    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="6" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="18" cy="12" r="1.5"/></svg>
                  </button>
                </div>
                {/* an unreadable row reads Unreadable in every cell; for who may add documents its
                    lane carries the book's line and Upload a better copy
                    (legal-review-row.r.an-unreadable-row-says-so-under-its-name) */}
                {r.unreadable && !readingRow ? (
                  mayChange && table.status !== 'archived' ? (
                    <div className="c cell ucell u1" style={{ gridColumn: `span ${Math.max(1, columns.length)}` }}>
                      <span>No text could be read from this file.</span>
                      <button
                        className="reup"
                        type="button"
                        onClick={() => setBetterCopy({ rowId: r.id, name: documents.find((d) => d.id === r.documentId)?.name ?? '' })}
                      >
                        Upload a better copy
                      </button>
                    </div>
                  ) : (
                    columns.map((c) => (
                      <div className="c cell ucell" key={c.id}>
                        <div className="v"><p>Unreadable</p></div>
                      </div>
                    ))
                  )
                ) : (
                  columns.map((c) => (
                    <CellBody
                      key={c.id}
                      dim={dimmed(r.id, c.id)}
                      hasComments={commentsHere(r.id, c.id) > 0}
                      generating={running.includes(c.id) || readingRow?.rowId === r.id}
                      generatingText={readingRow?.rowId === r.id ? `Reading ${readingRow.file}…` : undefined}
                      // a preview column's cells outside the first PREVIEW_SIZE rows wait for Run
                      // (legal-review-column.preview.r.other-rows-show-not-run-yet)
                      pending={!!c.preview && (rowOrder.get(r.id) ?? 0) >= PREVIEW_SIZE}
                      status={cellStatus(answerOf(r.id, c.id), false)}
                      answer={answerOf(r.id, c.id)}
                      type={c.type}
                      options={optionsOf(c.id)}
                      onOpen={() => { setCell({ rowId: r.id, columnId: c.id }); setEditingCell(null) }}
                      onEdit={() => { if (mayChange) setEditingCell({ rowId: r.id, columnId: c.id }) }}
                      editing={editingCell?.rowId === r.id && editingCell.columnId === c.id}
                      draft={draftCell?.rowId === r.id && draftCell.columnId === c.id ? draftCell.value : (answerOf(r.id, c.id)?.value ?? '')}
                      onDraft={(value) => setDraftCell({ rowId: r.id, columnId: c.id, value })}
                      onSave={() => saveInCell(r.id, c.id)}
                      onCancel={() => setEditingCell(null)}
                    />
                  ))
                )}
                <div className="c" />
              </div>
            ))}
          </div>
        </div>

        <footer className="rv-foot">
          <span className="vprog">
            <span className="vpb"><i style={{ width: `${verifiedPercent(stats)}%` }} /></span>
            <span><b>{stats.verified}</b> of {stats.answers} answers verified</span>
          </span>
          <span className="vmu">{stats.documents} documents · {stats.columns} columns</span>
          <span className="sp" />
          {stats.needReview > 0 && (
            <button type="button" className={count === 'nr' ? 'on' : ''} aria-pressed={count === 'nr'} onClick={() => pressCount('nr')}>
              <i className="d nr" />{stats.needReview} need{stats.needReview === 1 ? 's' : ''} review
            </button>
          )}
          <button type="button" className={count === 'ok' ? 'on' : ''} aria-pressed={count === 'ok'} onClick={() => pressCount('ok')}>
            <i className="d ok" />{stats.verified} verified
          </button>
          <button type="button" className={count === 'flag' ? 'on' : ''} aria-pressed={count === 'flag'} onClick={() => pressCount('flag')}>
            <i className="d fg" />{stats.flagged} flagged
          </button>
          <button type="button" className={count === 'cm' ? 'on' : ''} aria-pressed={count === 'cm'} onClick={() => pressCount('cm')}>
            {stats.comments} comment{stats.comments === 1 ? '' : 's'}
          </button>
        </footer>
      </div>

      <div className={`rv-sel${selected.size ? ' on' : ''}`}>
        <span>{selected.size} selected</span>
        <button type="button" onClick={() => { const one = [...selected][0]; if (one) setCell({ rowId: one, columnId: columns[0]?.id ?? '' }) }}>
          {P(IC.open)}Open
        </button>
        <button type="button">
          {P('<circle cx="12" cy="8.5" r="3.5"/><path d="M5 19.5c1.2-3.2 3.8-5 7-5s5.8 1.8 7 5"/>')}Assign
        </button>
        <button type="button">{P(IC.redo)}Re-run</button>
        {/* Remove from table is for who may change documents, as the row menu's own Remove is
            (legal-review-table.c.may-change-documents, feat.review-table-documents.scope.remove-rows) */}
        {mayChange && (
          <button type="button" className="srm" aria-label="Remove from table" title="Remove from table" onClick={() => void doRemoveRows()}>
            {P('<path d="M5 7h14M9.5 7V5h5v2M7 7l1 12h8l1-12"/>')}
          </button>
        )}
        <i />
        <button type="button" aria-label="Clear selection" onClick={() => setSelected(new Set())}>{P(IC.x)}</button>
      </div>

      {rowMenu.anchor && rowMenuFor && (
        <PopMenu anchor={rowMenu.anchor} onClose={rowMenu.close} items={rowItems(rowMenuFor)} />
      )}
      {columnMenu.anchor && columnMenuFor && (
        <PopMenu anchor={columnMenu.anchor} onClose={() => { columnMenu.close(); setColumnMenuFor(null) }} items={columnItems(columnMenuFor)} className="rv-cm" />
      )}

      {cellCard}
      {columnCard && (
        <ColumnCard
          tableId={table.id}
          column={columnCard === 'new' ? null : columnCard}
          columns={data.columns}
          rowIds={rows.map((r) => r.id)}
          previewBusy={previewReading}
          onClose={() => setColumnCard(null)}
          onSaved={(what) => { setColumnCard(null); say(what) }}
          onDiscardPreview={(column) => { setColumnCard(null); void doDiscardPreviewColumn(column) }}
          onPreviewed={(column) => {
            // the card stays open with its own reading line, as the prototype's does, and the table
            // moves to the new column
            startPreviewReading(1)
            setFocusColumn(column.id)
            say(`${column.name} previewed on 5 documents. Run it when you are happy.`)
          }}
        />
      )}
      {dialog && (
        <AddColumnsDialog
          tableId={table.id}
          mode={dialog}
          rowIds={rows.map((r) => r.id)}
          onClose={() => setDialog(null)}
          onAdded={(n, leftOut) => {
            setDialog(null)
            say(leftOut
              ? `${COLUMN_LIMIT_LEAD} Added ${n}; ${leftOut} were left out.`
              : `Added ${n} column${n > 1 ? 's' : ''}. Clavia is reading every document.`)
          }}
          onPreviewed={(n, leftOut) => {
            setDialog(null)
            startPreviewReading(n)
            say(leftOut
              ? `${COLUMN_LIMIT_LEAD} Added ${n}; ${leftOut} were left out.`
              : `${n} column${n === 1 ? '' : 's'} previewed on 5 documents. Run them when you are happy.`)
          }}
        />
      )}
      {betterCopy && (
        <BetterCopyDialog
          name={betterCopy.name}
          onClose={() => setBetterCopy(null)}
          onChoose={(file) => uploadBetterCopyFor(betterCopy.rowId, file)}
        />
      )}

      {undo && (
        <div className="rv-toast on" role="status">
          {P(IC.check)}
          <span>{undo.what}</span>
          <button type="button" className="rv-tu" onClick={() => void runUndo()}>Undo</button>
        </div>
      )}
    </div>
    </div>
  )

  function rowItems(rowId: string): MenuEntry[] {
    const row = rows.find((r) => r.id === rowId)
    const items: MenuEntry[] = []
    if (row) {
      items.push({ label: 'Open document', icon: 'open', run: () => setCell({ rowId, columnId: columns[0]?.id ?? '' }) })
      items.push({ label: 'Assign', icon: 'share', run: () => toast.info('Assigning a row comes with LB-1989.') })
      items.push({ label: 'Re-run row', icon: 'retry', run: () => toast.info('A row re-run comes with LB-1989.') })
      if (mayChange) items.push({ label: 'Remove from table', icon: 'trash', danger: true, run: () => void doRemoveRow(rowId) })
    }
    return items
  }

  function columnItems(columnId: string): MenuEntry[] {
    const column = data!.columns.find((c) => c.id === columnId)
    if (!column) return []
    const items: MenuEntry[] = []
    items.push({ label: 'Edit question', icon: 'rename', run: () => setColumnCard(column) })
    items.push({ label: 'Run again', icon: 'retry', run: () => void runColumn(columnId) })
    items.push({
      label: 'Verify all in this column',
      icon: 'use',
      run: () =>
        void verifyColumn(table.id, columnId).then((done) =>
          say(
            `${done.verified} answer${done.verified === 1 ? '' : 's'} verified` +
              (done.twoAnswers ? `. ${pickOneLine(done.twoAnswers)}` : ''),
          ),
        ),
    })
    items.push({ rule: true })
    items.push({ label: 'Sort A to Z', icon: 'sortAZ', run: () => toast.info('Sorting comes with LB-1989.') })
    items.push({ label: 'Sort Z to A', icon: 'sortZA', run: () => toast.info('Sorting comes with LB-1989.') })
    items.push({ label: 'Clear sort', run: () => toast.info('Sorting comes with LB-1989.') })
    items.push({ label: 'Filter by this column', icon: 'filterCol', more: true, run: () => toast.info('Filtering comes with LB-1989.') })
    items.push({ rule: true })
    items.push({ label: 'Hide column', icon: 'hideCol', run: () => setHidden((h) => [...h, columnId]) })
    // a preview column's Delete column is off while its 5 rows are still being read, as the toolbar's
    // Discard is (legal-review-column.discard-preview.r.one-preview-column-removed-from-its-menu)
    if (mayChange) {
      const busy = !!column.preview && previewReading
      items.push({ label: 'Delete column', icon: 'trash', danger: true, disabled: busy, run: () => void doRemoveColumn(columnId) })
    }
    return items
  }
}

/* ── the cell card ──────────────────────────────────────────────────────────── */

/**
 * Escape, or a press outside, closes a card that floats over the table
 * (legal-review-answer.r.a-click-opens-the-card, legal-review-table.r.escape-closes-the-topmost-first).
 *
 * Read on the DOCUMENT's bubble phase, so a menu opened over the card takes its own Escape first:
 * Menus.tsx reads Escape in the capture phase and stops it there.
 */
function useCloseOnEscapeOrOutside(el: { current: HTMLElement | null }, onClose: () => void, onEscape?: () => boolean) {
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      // Escape closes the topmost thing first: a list open inside the card is nearer than the card
      if (onEscape?.()) return
      onClose()
    }
    const down = (e: MouseEvent) => {
      if (!el.current?.contains(e.target as Node)) onClose()
    }
    document.addEventListener('keydown', key)
    document.addEventListener('mousedown', down, true)
    return () => {
      document.removeEventListener('keydown', key)
      document.removeEventListener('mousedown', down, true)
    }
  }, [el, onClose, onEscape])
}

function CellCard({
  row,
  column,
  columns,
  options,
  answer,
  comments,
  history,
  people,
  mayReview,
  onClose,
  onVerify,
  onFlag,
  onRerun,
  onAccept,
  onReject,
  onSave,
  onComment,
}: {
  row: ReviewTableRow
  column: ReviewTableColumn
  /** Every column of the table, so a prompt's mention is drawn as the mentioned column's name
   *  (legal-review-column.r.a-mention-uses-the-same-rows-answer). */
  columns: ReviewTableColumn[]
  /** The column's options, each a chip in its colour (legal-review-column.f.options). */
  options: ReviewTableOption[]
  answer: ReviewTableAnswer | undefined
  comments: ReviewTableComment[]
  history: { id: string; actorId: string; what: string; at: string }[]
  people: ReviewTablePerson[]
  mayReview: boolean
  onClose: () => void
  onVerify: (on: boolean) => void
  onFlag: (on: boolean) => void
  onRerun: () => void
  onAccept: () => void
  onReject: () => void
  onSave: (value: string) => void
  onComment: (body: string) => void
}) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(answer?.value ?? '')
  const [showHistory, setShowHistory] = useState(false)
  const [body, setBody] = useState('')
  const card = useRef<HTMLElement>(null)
  // Escape closes the topmost thing first: the edit field, then the History, and only then the card
  useCloseOnEscapeOrOutside(card, onClose, () => {
    if (editing) {
      setEditing(false)
      return true
    }
    if (showHistory) {
      setShowHistory(false)
      return true
    }
    return false
  })
  // Flag gives the comment box focus so the person can say why (legal-review-answer.flag.r.flag-opens-the-comment-box)
  const box = useRef<HTMLTextAreaElement>(null)
  const wasFlagged = useRef(!!answer?.flagged)
  useEffect(() => {
    const now = !!answer?.flagged
    if (now && !wasFlagged.current) box.current?.focus()
    wasFlagged.current = now
  }, [answer?.flagged])
  const nameOf = (id: string) => people.find((p) => p.id === id)?.name ?? 'Someone'
  const status = cellStatus(answer, !!row.unreadable)
  const value = answer?.value ?? ''
  const type = column.type
  // Verify is off while the answer holds two possible answers, until one is picked with Use
  // (legal-review-answer.verify.r.off-on-two-possible-answers)
  const twoAnswers = holdsTwoAnswers(answer)

  return (
    <aside ref={card} className="rv-side pop on" aria-label="Answer details">
      <div className="cp-h">
        <span className="cp-ti"><TypeGlyph type={type} /></span>
        <b title={promptText(column.question, columns)}>{column.name}</b>
        {needsReview(answer) && <i className="cp-hd" role="img" aria-label={answer?.waiting ? 'New reading' : 'Needs review'} title={answer?.waiting ? 'New reading' : 'Needs review'} />}
        <span className="sp" />
        {status !== 'not-run' && mayReview && (
          <>
            {/* the control's hover reads the book's own words: Verified · click to unverify
                (legal-review-answer.unverify.t.click-to-unverify); while the answer holds two
                possible answers Verify is off and its hover says so
                (legal-review-answer.verify.t.pick-one-of-the-two-first) */}
            <button
              className={`ci${answer?.verified ? ' on ok' : ''}${twoAnswers ? ' off' : ''}`}
              type="button"
              aria-label={answer?.verified ? 'Unverify' : 'Verify'}
              aria-disabled={twoAnswers || undefined}
              title={twoAnswers ? PICK_ONE_TIP : answer?.verified ? 'Verified · click to unverify' : 'Verify'}
              onClick={() => { if (!twoAnswers) onVerify(!answer?.verified) }}
            >
              {P('<path d="M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17ZM8.5 12.2l2.4 2.3 4.6-4.8"/>')}
            </button>
            <button className={`ci${answer?.flagged ? ' on fg' : ''}`} type="button" aria-label={answer?.flagged ? 'Unflag' : 'Flag'} title={answer?.flagged ? 'Flagged' : 'Flag'} onClick={() => onFlag(!answer?.flagged)}>
              {P(IC.flag)}
            </button>
            <button className={`ci${showHistory ? ' on' : ''}`} type="button" aria-label="History" title="History" onClick={() => setShowHistory((h) => !h)}>
              {P(IC.hist)}
            </button>
            <button className="ci" type="button" aria-label="Run again" title="Run again" onClick={onRerun}>{P(IC.redo)}</button>
          </>
        )}
        <button className="ci x" type="button" aria-label="Close" onClick={onClose}>{P(IC.x)}</button>
      </div>
      <div className="sb">
        {status === 'not-run' && (
          <>
            <p className="cp-v mut">Not run</p>
            <p className="cp-r">Clavia has not read this document for this column.</p>
          </>
        )}
        {status === 'unreadable' && (
          <>
            <p className="cp-v mut">Unreadable</p>
            <p className="cp-r">Scanned copy, so Clavia could not read the text.</p>
          </>
        )}
        {status !== 'not-run' && status !== 'unreadable' && (
          <>
            {answer?.verified && <span className="cp-st ok">{P(IC.check)}Verified by {answer.verifiedBy ?? 'someone'}</span>}
            {answer?.flagged && <span className="cp-st fg">{P(IC.flag)}Flagged</span>}
            {needsReview(answer) && <span className="cp-st nr"><i />{answer?.waiting ? 'New reading' : 'Needs review'}</span>}
            <div className="cp-l">
              <span>Answer</span>
              <span className="sp" />
              {mayReview && !editing && (
                <button className="ci sm" type="button" aria-label="Edit answer" title="Edit" onClick={() => { setDraft(value); setEditing(true) }}>
                  {P(IC.edit)}
                </button>
              )}
            </div>
            {editing ? (
              <form className="ced2 cp-ed" onSubmit={(e) => { e.preventDefault(); const r = checkTypedAnswer(type, draft, value); if (r.error) { toast.error(r.error); return } if (r.value) onSave(r.value) }}>
                <AnswerField type={type} options={options} value={draft} onChange={setDraft} autoFocus />
                <div>
                  <button type="button" className="rv-btn" onClick={() => setEditing(false)}>Cancel</button>
                  <button type="submit" className="rv-btn dark">Save</button>
                </div>
              </form>
            ) : (
              <p className={`cp-v${answer?.emptyKind ? ' mut' : ''}`}>{value}</p>
            )}

            {answer?.waiting && (
              <div className="altbox">
                <h6>New reading from a re-run</h6>
                <p className="alv">{answer.waiting.value}</p>
                <p className="aw">{answer.waiting.why}</p>
                <blockquote className="srcq">{answer.waiting.quote}</blockquote>
                <p className="as">{answer.waiting.source}</p>
                <div className="ab">
                  <button className="rv-btn dark" type="button" onClick={onAccept}>Accept</button>
                  <button className="rv-btn" type="button" onClick={onReject}>Reject</button>
                </div>
              </div>
            )}

            {answer?.reasoning && (
              <>
                <div className="cp-l"><span>Reasoning</span></div>
                <p className="cp-r rsn">
                  {answer.reasoning}
                  <span className="sn" tabIndex={0} role="button" aria-label="Open the source">1</span>
                </p>
              </>
            )}

            {showHistory && (
              <>
                <div className="cp-l"><span>History</span><span className="sp" /></div>
                <ul className="hs">
                  {history.slice(-3).map((h) => (
                    <li key={h.id}>
                      <span className="ini">{nameOf(h.actorId).split(' ').map((w) => w[0]).join('')}</span>
                      <div><p><b>{nameOf(h.actorId)}</b> {h.what}</p></div>
                    </li>
                  ))}
                </ul>
              </>
            )}

            {comments.length > 0 && (
              <>
                <div className="cp-l"><span>Comments</span></div>
                {comments.map((c) => (
                  <div className="cmt" key={c.id}>
                    <span className="ini">{nameOf(c.authorId).split(' ').map((w) => w[0]).join('')}</span>
                    <div>
                      <p><b>{c.authorId === 'roger' ? 'You' : nameOf(c.authorId)}</b></p>
                      <span>{c.body}</span>
                    </div>
                  </div>
                ))}
              </>
            )}
          </>
        )}
      </div>
      <form className="cbox" onSubmit={(e) => { e.preventDefault(); if (!body.trim()) return; onComment(body.trim()); setBody('') }}>
        <textarea ref={box} rows={1} placeholder={answer?.flagged ? 'Say why you flagged it (optional)' : 'Add a comment'} value={body} onChange={(e) => setBody(e.target.value)} />
        <button type="submit" className={`send${body.trim() ? ' ready' : ''}`} aria-label="Post comment">{P(IC.send)}</button>
      </form>
    </aside>
  )
}

/* ── the column card (+ Add column / Edit question) ─────────────────────────── */

function ColumnCard({
  tableId,
  column,
  columns,
  rowIds,
  previewBusy,
  onClose,
  onSaved,
  onPreviewed,
  onDiscardPreview,
}: {
  tableId: string
  column: ReviewTableColumn | null
  /** Every column of the table, so a taken name is caught and a mention names its column. */
  columns: ReviewTableColumn[]
  /** The rows in the order the person sees them; a preview reads the first PREVIEW_SIZE of them
   *  (legal-review-column.preview.r.reads-only-the-first-5-in-the-current-order). */
  rowIds: string[]
  /** A preview's 5 rows are still being read, so the card's × is off
   *  (legal-review-column.discard-preview.r.one-preview-column-removed-from-its-menu). */
  previewBusy: boolean
  onClose: () => void
  onSaved: (what: string) => void
  /** A preview column was added: the screen reads it and shows the toolbar's box. */
  onPreviewed: (column: ReviewTableColumn) => void
  /** × on a preview column takes it and its answers out, with no ask and no Undo. */
  onDiscardPreview: (column: ReviewTableColumn) => void
}) {
  const [name, setName] = useState(column?.name ?? '')
  const [question, setQuestion] = useState(() => (column ? promptText(column.question, columns) : ''))
  const [type, setType] = useState<AnswerType>(column?.type ?? 'text')
  const [options, setOptions] = useState<ReviewTableOption[]>([])
  const [typeMenu, setTypeMenu] = useState(false)
  const [nameError, setNameError] = useState('')
  // the refusal line the card shows under the prompt, in the rule's own words
  const [refusal, setRefusal] = useState('')
  // a card that has previewed reads its line: reading the first 5, then answers are in them
  // (legal-review-column.preview.t.reading-the-first-5)
  const [previewing, setPreviewing] = useState(false)
  const [previewed, setPreviewed] = useState('')
  // the column this card previewed, so its × takes that preview column and its answers out
  // (legal-review-column.discard-preview.r.one-preview-column-removed-from-its-menu)
  const [previewedColumn, setPreviewedColumn] = useState<ReviewTableColumn | null>(null)
  const readTimer = useRef<number | null>(null)
  useEffect(() => () => { if (readTimer.current) window.clearTimeout(readTimer.current) }, [])
  const canSave = !!question.trim()
  const card = useRef<HTMLElement>(null)
  const nameField = useRef<HTMLInputElement>(null)
  // Escape closes the answer-type list first, then the card; a press outside closes the card
  // (legal-review-table.r.escape-closes-the-topmost-first)
  useCloseOnEscapeOrOutside(card, onClose, () => {
    if (!typeMenu) return false
    setTypeMenu(false)
    return true
  })

  const addOption = () => setOptions((o) => [...o, { value: '', colour: nextOptionColour(o.map((x) => x.colour)) }])
  const columnName = () => name.trim() || question.trim().slice(0, 40)
  /** Keep the card open with the name as typed, the caret on it, and say why the name is refused
   *  (legal-review-column.add.t.name-taken). */
  const refuseName = (message: string) => {
    setNameError(message)
    const field = nameField.current
    field?.focus()
    field?.setSelectionRange(field.value.length, field.value.length)
  }
  const save = async () => {
    if (!canSave) return
    const typed = name.trim()
    const stored = promptStored(question.trim(), columns)
    if (column) {
      // a name the table already has saves no rename and keeps the old one
      // (legal-review-column.rename.r.a-taken-or-empty-name); a cleared name keeps the old one too
      const reread = stored !== column.question || type !== column.type
      const saved = await editColumn(tableId, column.id, { name: typed || column.name, question: stored, type })
      if (saved?.nameRefusal) {
        refuseName(saved.nameRefusal)
        return
      }
      setNameError('')
      onSaved(reread ? 'Column saved. Clavia is reading it again.' : 'Column saved')
      return
    }
    // the same check on the way in (legal-review-column.add.r.a-name-already-in-the-table-is-refused)
    const refusal = typed ? columnNameRefusal(columns, typed) : undefined
    if (refusal) {
      refuseName(refusal)
      return
    }
    setNameError('')
    // and past 100 columns the add is refused (legal-review-column.add.r.at-100-columns-it-is-refused)
    if (columnRefusal(tableId, columnName(), question) === 'column-limit') {
      setRefusal(ADD_REFUSAL_WORDS['column-limit'])
      return
    }
    await addColumn(tableId, columnName(), stored, type)
    onSaved('Column added. Clavia is reading every document.')
  }
  /** Preview: the same Add the card's own button does, tagged Preview and read for the first 5 rows
   *  (legal-review-column.preview.r.reads-only-the-first-5-in-the-current-order). */
  const preview = async () => {
    if (!canSave) return
    const why = columnRefusal(tableId, columnName(), question)
    if (why) {
      setRefusal(why === 'column-limit' ? ADD_REFUSAL_WORDS['column-limit'] : `${name.trim()} ${ADD_REFUSAL_WORDS['name-taken']}`)
      return
    }
    const added = await addColumn(tableId, columnName(), question.trim(), type, { preview: true, rowIds })
    if (!added) return
    setPreviewedColumn(added)
    setPreviewing(true)
    setPreviewed('')
    if (readTimer.current) window.clearTimeout(readTimer.current)
    readTimer.current = window.setTimeout(() => {
      setPreviewing(false)
      setPreviewed(added.name)
    }, PREVIEW_READING_MS)
    onPreviewed(added)
  }

  const cardPreviewColumn = previewedColumn ?? (column?.preview ? column : null)
  /** × on the card: a preview column goes with its answers, with no ask and no Undo; any other column's
   *  × only closes the card
   *  (legal-review-column.discard-preview.r.one-preview-column-removed-from-its-menu). Off while that
   *  column's 5 rows are still being read, as the toolbar's Discard is. */
  const closeCard = () => {
    if (cardPreviewColumn && !(previewing || previewBusy)) {
      onDiscardPreview(cardPreviewColumn)
      return
    }
    onClose()
  }

  return (
    <aside ref={card} className="ced cf2" role="dialog" aria-label={column ? 'Edit column' : 'Add column'}>
      <div className="cf2-h">
        <b>{column ? 'Edit column' : 'Add column'}</b>
        <button type="button" className="cf2-x" aria-label="Close" disabled={!!cardPreviewColumn && (previewing || previewBusy)} onClick={closeCard}>{P(IC.x)}</button>
      </div>
      <label className="cf2-l">Column name</label>
      <input
        className="cf2-in"
        ref={nameField}
        value={name}
        placeholder="Name"
        aria-label="Column name"
        aria-invalid={!!nameError}
        spellCheck={false}
        onChange={(e) => { setName(e.target.value); setNameError('') }}
      />
      {nameError && <p className="cf2-err" role="alert">{nameError}</p>}
      <label className="cf2-l">Answer type</label>
      <button type="button" className="cf2-fmt" aria-haspopup="listbox" aria-expanded={typeMenu} onClick={() => setTypeMenu((m) => !m)}>
        <TypeGlyph type={type} />
        <span>{ANSWER_TYPE_LABEL[type]}</span>
        {P('<path d="m7 10 5 5 5-5"/>')}
      </button>
      {typeMenu && (
        <div className="cf2-tm" role="listbox">
          {ANSWER_TYPES.map((t) => (
            <button key={t.key} type="button" role="option" aria-selected={t.key === type} className={t.key === type ? 'cur' : ''} onClick={() => { setType(t.key); setTypeMenu(false) }}>
              {P(t.d)}
              <span>{t.label}</span>
              {t.key === type ? TICK : null}
            </button>
          ))}
        </div>
      )}
      {(type === 'single' || type === 'multi') && (
        <>
          <div className="cf2-lr"><label className="cf2-l">Options</label></div>
          <div className="cf2-ol2">
            {options.map((o, i) => (
              <div className="cf2-or" key={i}>
                <button type="button" className={`cf2-sq p-${o.colour}`} aria-label={`Colour for option ${i + 1}`} title="Change colour" onClick={() => setOptions((all) => all.map((x, j) => (j === i ? { ...x, colour: nextOptionColour(all.map((y) => y.colour)) } : x)))} />
                <input className="cf2-on" value={o.value} placeholder={`Option ${i + 1}`} aria-label={`Option ${i + 1}`} spellCheck={false} onChange={(e) => setOptions((all) => all.map((x, j) => (j === i ? { ...x, value: e.target.value } : x)))} />
                <button type="button" className="cf2-ox" aria-label={`Remove option ${i + 1}`} onClick={() => setOptions((all) => all.filter((_, j) => j !== i))}>{P(IC.x)}</button>
              </div>
            ))}
            <button type="button" className="cf2-add" onClick={addOption}>{P(IC.plus)}<span>Add option</span></button>
          </div>
        </>
      )}
      <label className="cf2-l">Prompt</label>
      <div className="cf2-pb">
        <textarea className="cp" aria-label="Prompt" placeholder="Write the question Clavia asks each document. For example: Does the agreement renew on its own?" value={question} onChange={(e) => setQuestion(e.target.value)} />
      </div>
      {refusal && <p className="cf2-ref" role="alert">{refusal}</p>}
      {(previewing || previewed) && (
        <p className="pvn">
          {previewing
            ? 'Reading the first 5 documents…'
            : 'Answers are in the first 5 rows. Run it on the rest when you are happy.'}
        </p>
      )}
      <div className="cf">
        <span className="sp" />
        <button type="button" className="rv-btn bd" onClick={onClose}>Cancel</button>
        {/* Preview is offered only for a new column, and only in this card and in Add columns
            (legal-review-column.preview.r.preview-only-from-add-column-and-add-columns); Preview again
            on a column already in preview is legal-review-column.preview-again, another ticket's */}
        {!column && !previewed && (
          <button type="button" className={`rv-btn bd${canSave ? '' : ' off'}`} disabled={!canSave} onClick={() => void preview()}>Preview</button>
        )}
        <button type="button" className={`rv-btn dark${canSave ? '' : ' off'}`} disabled={!canSave} onClick={() => void save()}>{column ? 'Save' : 'Add'}</button>
      </div>
    </aside>
  )
}

/* ── the Add columns dialog (With AI · Manually · From a template) ──────────── */

interface Draft {
  l: string
  t: AnswerType
  q: string
  tag: 'Clavia' | 'You'
  on: boolean
}

function AddColumnsDialog({
  tableId,
  mode,
  rowIds,
  onClose,
  onAdded,
  onPreviewed,
}: {
  tableId: string
  mode: 'ai' | 'man' | 'tpl'
  /** The rows in the order the person sees them: Preview on 5 reads the first PREVIEW_SIZE of them. */
  rowIds: string[]
  onClose: () => void
  /** How many columns were added, and how many were left out past the 100-column limit. */
  onAdded: (n: number, leftOut: number) => void
  /** How many columns were added as preview columns, and how many were left out. */
  onPreviewed: (n: number, leftOut: number) => void
}) {
  const [ask, setAsk] = useState('')
  const [drafts, setDrafts] = useState<Draft[]>([])
  const [busy, setBusy] = useState(false)
  // the list row that still has a table column's name, in the rule's own words
  // (legal-review-column.add-several.r.names-must-unique-table-list-already)
  const [rowRefusal, setRowRefusal] = useState<Record<number, string>>({})
  // a list that fits none of the columns, in the request's column-limit words
  // (legal-review-column.add-several.r.past-100-the-columns-that-fit-are-added)
  const [limitNote, setLimitNote] = useState('')
  // the dialog is a topmost thing: Escape closes it (legal-review-table.r.escape-closes-the-topmost-first)
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      e.stopPropagation()
      onClose()
    }
    // read in the capture phase, so it goes before a card underneath waiting on the bubble phase
    document.addEventListener('keydown', key, true)
    return () => document.removeEventListener('keydown', key, true)
  }, [onClose])

  const generate = () => {
    if (!ask.trim()) return
    setBusy(true)
    // Clavia drafts columns from the words: the sample store has no model, so it proposes from the ask
    const words = ask.trim().replace(/[?.]/g, '')
    const name = words.charAt(0).toUpperCase() + words.slice(1, 40)
    setTimeout(() => {
      setDrafts((d) => [...d, { l: name, t: /renew|expire|when|date/.test(words) ? 'date' : /can|does|is|are/.test(words) ? 'yes-no' : 'text', q: words.endsWith('?') ? words : `${words}?`, tag: 'Clavia', on: true }])
      setBusy(false)
    }, 400)
  }

  const addManual = () => {
    setRowRefusal({})
    setDrafts((d) => [...d, { l: '', t: 'text', q: '', tag: 'You', on: true }])
  }
  /** The checked drafts, in the order they are added; the dialog's own checks of its list hold first
   *  (legal-review-column.add-several.r.names-must-unique-table-list-already). */
  const checkedDrafts = () => drafts.filter((d) => d.on && d.q.trim())
  const draftName = (d: Draft) => d.l.trim() || d.q.trim().slice(0, 40)
  /**
   * Add the checked drafts, or preview them: `preview` decides the tag and whether the new columns are
   * read for the same first PREVIEW_SIZE rows
   * (legal-review-column.preview.r.preview-on-5-from-the-dialog).
   *
   * The dialog's own checks of its list hold first
   * (legal-review-column.add-several.r.names-must-unique-table-list-already): while a checked draft
   * still has the name of a column of the table, nothing is added and that row says so. Past
   * COLUMN_LIMIT only the columns that fit, in the order asked, are added and the rest are said
   * (.r.past-100-the-columns-that-fit-are-added); when none fits, nothing is added and the list shows
   * the column-limit line. Returns how many were added and how many were left out.
   */
  const addDrafts = async (preview: boolean) => {
    const checked = checkedDrafts()
    const columns = await listColumns(tableId)
    const existing = new Set(columns.map((c) => nameKey(c.name)))
    const taken: Record<number, string> = {}
    drafts.forEach((d, i) => {
      if (!d.on || !d.q.trim()) return
      const name = draftName(d)
      if (existing.has(nameKey(name))) taken[i] = `${name} is already a column in this table. Give this one another name.`
    })
    if (Object.keys(taken).length) {
      setRowRefusal(taken)
      setLimitNote('')
      return { added: 0, leftOut: checked.length }
    }
    setRowRefusal({})
    const fits = checked.slice(0, Math.max(0, COLUMN_LIMIT - columns.length))
    const leftOut = checked.length - fits.length
    let added = 0
    for (const d of fits) {
      const column = await addColumn(tableId, draftName(d), d.q.trim(), d.t, preview ? { preview: true, rowIds } : {})
      if (column) added += 1
    }
    // none fits: the list stays open with the request's column-limit line, and nothing is added
    if (!fits.length) {
      setLimitNote(ADD_REFUSAL_WORDS['column-limit'])
      return { added: 0, leftOut }
    }
    setLimitNote('')
    return { added, leftOut }
  }
  const commit = async () => {
    const { added, leftOut } = await addDrafts(false)
    if (!added) return
    onAdded(added, leftOut)
  }
  /** Preview on 5: the checked drafts are preview columns read for the same first 5 rows, and the
   *  dialog closes (legal-review-column.preview.r.preview-on-5-from-the-dialog). */
  const previewOn5 = async () => {
    const { added, leftOut } = await addDrafts(true)
    if (!added) return
    onPreviewed(added, leftOut)
  }

  return (
    <div className="acx-bg" role="presentation" onClick={onClose}>
      <div className="acx" role="dialog" aria-label="Add columns" onClick={(e) => e.stopPropagation()}>
        <div className="acx-h">
          <b>Add columns</b>
          <span className="sp" />
          <button type="button" className="acx-ib" aria-label="Close" onClick={onClose}>{P(IC.x)}</button>
        </div>
        <div className="acx-b">
          {mode === 'ai' && (
            <div className="acx-pb2">
              <textarea className="mc-ask" aria-label="Describe the columns" placeholder="Describe what you want to find in every document, for example renewal and exit terms. Clavia writes the columns." value={ask} onChange={(e) => setAsk(e.target.value)} />
              <button type="button" className="acx-wai mc-gen" onClick={generate}>
                {busy ? <span className="acm-sp" /> : P('<path d="M4 6.5h11M4 11h6M4 15.5h4"/><path d="M16.8 10.2c.4 2.9 1.5 4 4.4 4.4-2.9.4-4 1.5-4.4 4.4-.4-2.9-1.5-4-4.4-4.4 2.9-.4 4-1.5 4.4-4.4Z"/>')}
                {busy ? 'Reading the documents…' : 'Write with AI'}
              </button>
            </div>
          )}
          {mode === 'man' && (
            <button type="button" className="acx-oadd" onClick={addManual}>{P(IC.plus)}Add another column</button>
          )}
          {mode === 'tpl' && <p className="acx-lh">Templates your team has refined.</p>}
          {drafts.length > 0 && (
            <>
              <div className="acx-lh">Columns<em>{drafts.filter((d) => d.on).length}</em></div>
              <div className="mc-list">
                {drafts.map((d, i) => (
                  <div className="mc-row" key={i}>
                    <div className={`mc-it${d.on ? ' on' : ''}`}>
                      <label className="acx-ck">
                        <input type="checkbox" checked={d.on} aria-label={`Include ${d.l || `column ${i + 1}`}`} onChange={() => setDrafts((all) => all.map((x, j) => (j === i ? { ...x, on: !x.on } : x)))} />
                        <span className="acm-cb">{P(IC.check)}</span>
                      </label>
                      <button type="button" className="acx-rw" aria-label={`Edit ${d.l || `column ${i + 1}`}`} onClick={() => setDrafts((all) => all.map((x, j) => (j === i ? { ...x, t: 'text' } : x)))}>
                        <span className="acx-ti"><TypeGlyph type={d.t} /></span>
                        <span className="acx-tx">
                          <span className="t">{d.l || 'Untitled'}</span>
                          <span className="q">{d.q || 'No prompt yet'}</span>
                        </span>
                        <span className="acx-ed">{P(IC.edit)}</span>
                      </button>
                    </div>
                    {rowRefusal[i] && <p className="acx-ref" role="alert">{rowRefusal[i]}</p>}
                  </div>
                ))}
              </div>
              {limitNote && <p className="acx-ref" role="alert">{limitNote}</p>}
            </>
          )}
        </div>
        <div className="acx-f">
          {drafts.length > 0 && (
            <button type="button" className={`rv-btn bd${checkedDrafts().length ? '' : ' off'}`} disabled={!checkedDrafts().length} onClick={() => void previewOn5()}>Preview on 5</button>
          )}
          <span className="sp" />
          <button type="button" className="rv-btn bd" onClick={onClose}>Cancel</button>
          <button type="button" className={`rv-btn dark${checkedDrafts().length ? '' : ' off'}`} disabled={!checkedDrafts().length} onClick={() => void commit()}>
            Add {checkedDrafts().length} column{checkedDrafts().length === 1 ? '' : 's'}
          </button>
        </div>
      </div>
    </div>
  )
}

/* ── Upload a better copy (screen.review-better-copy-dialog, legal-review-row.upload-a-better-copy) ── */

/**
 * The better-copy dialog: the sentence that says the row's file gave no text, Choose a file (PDF, DOC,
 * DOCX) and Cancel. Cancel changes nothing, Escape closes it, and a file of another kind is refused in
 * the screen before it is written (legal-review-row.upload-a-better-copy.r.another-type-is-refused,
 * legal-review-table.r.escape-closes-the-topmost-first).
 */
function BetterCopyDialog({
  name,
  onClose,
  onChoose,
}: {
  /** The row's own document name, which the sentence names. */
  name: string
  onClose: () => void
  /** 'refused': the file is not PDF, DOC or DOCX, so the dialog says so and the row is left as it was. */
  onChoose: (file: File) => Promise<'ok' | 'refused'>
}) {
  const input = useRef<HTMLInputElement>(null)
  const [refused, setRefused] = useState(false)
  // the dialog is a topmost thing: Escape closes it (legal-review-table.r.escape-closes-the-topmost-first)
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      e.stopPropagation()
      onClose()
    }
    // read in the capture phase, so it goes before a card underneath waiting on the bubble phase
    document.addEventListener('keydown', key, true)
    return () => document.removeEventListener('keydown', key, true)
  }, [onClose])

  return (
    <div className="acx-bg" role="presentation" onClick={onClose}>
      <div className="acx" role="dialog" aria-modal="true" aria-label="Upload a better copy" onClick={(e) => e.stopPropagation()}>
        <div className="acx-h">
          <b>Upload a better copy</b>
          <span className="sp" />
          <button type="button" className="acx-ib" aria-label="Close" onClick={onClose}>{P(IC.x)}</button>
        </div>
        <div className="acx-b">
          <p className="reup-s">{name} has no text Clavia can read. Upload a PDF or Word copy and Clavia reads it again.</p>
          {refused && <p className="reup-e" role="alert">{REFUSED_FILE_WORDS}</p>}
        </div>
        <div className="acx-f">
          <span className="sp" />
          <button type="button" className="rv-btn bd" onClick={onClose}>Cancel</button>
          <button type="button" className="rv-btn dark" onClick={() => input.current?.click()}>Choose a file (PDF, DOC, DOCX)</button>
          <input
            ref={input}
            type="file"
            accept=".pdf,.doc,.docx"
            hidden
            onChange={(e) => {
              const file = e.currentTarget.files?.[0]
              if (!file) return
              // another kind is refused before upload, with the row left as it was
              if (!fileKindOf(file.name)) {
                setRefused(true)
                e.currentTarget.value = ''
                return
              }
              setRefused(false)
              void onChoose(file)
            }}
          />
        </div>
      </div>
    </div>
  )
}

/* ── Add from Repository (screen.review-repository-picker, legal-review-row.add-from-the-repository) ── */

type RepoSortField = 'name' | 'type' | 'counterparty' | 'status' | 'createdAt'

/** The Created at windows the picker offers (screen.review-repository-picker.filter-created-at). */
const CREATED_WINDOWS: { key: string; label: string; days: number }[] = [
  { key: '', label: 'Any time', days: 0 },
  { key: '30', label: 'Last 30 days', days: 30 },
  { key: '90', label: 'Last 90 days', days: 90 },
  { key: '365', label: 'Last 12 months', days: 365 },
  { key: 'older', label: 'More than a year ago', days: -1 },
]

const REPO_HEADINGS: { field: RepoSortField; label: string }[] = [
  { field: 'name', label: 'Document' },
  { field: 'type', label: 'Type' },
  { field: 'counterparty', label: 'Counterparty' },
  { field: 'status', label: 'Status' },
  { field: 'createdAt', label: 'Created at' },
]

/**
 * Add from Repository: the signed documents the person may open, to filter, search and tick. Each
 * ticked one becomes a row (legal-review-row.add-from-the-repository.r.the-repository-picker).
 */
function RepositoryAddDialog({
  left,
  onClose,
  onAdd,
}: {
  /** How many documents the table may still take (legal-review-table.r.at-most-10000-documents). */
  left: number
  onClose: () => void
  onAdd: (ids: string[]) => void
}) {
  const { date } = useFormatters()
  const docs: ReviewTableRepositoryDocument[] = SAMPLE_REPOSITORY_DOCUMENTS
  const [q, setQ] = useState('')
  const [type, setType] = useState<string[]>([])
  const [counterparty, setCounterparty] = useState<string[]>([])
  const [status, setStatus] = useState<string[]>([])
  const [created, setCreated] = useState('')
  const [sort, setSort] = useState<{ field: RepoSortField; dir: 'asc' | 'desc' } | null>(null)
  const [selected, setSelected] = useState<Set<string>>(() => new Set())
  const menuFor = useMenuAnchor()
  const [openMenu, setOpenMenu] = useState<string | null>(null)

  const values = (field: 'type' | 'counterparty' | 'status') => {
    const seen = new Map<string, number>()
    for (const d of docs) seen.set(d[field], (seen.get(d[field]) ?? 0) + 1)
    return [...seen.entries()]
  }
  const picked = { type, counterparty, status }
  const setPicked = (field: 'type' | 'counterparty' | 'status', next: string[]) =>
    field === 'type' ? setType(next) : field === 'counterparty' ? setCounterparty(next) : setStatus(next)

  // the search matches the document's name or counterparty, within the filters
  // (legal-review-row.add-from-the-repository.r.picker-search-matches-name-or-counterparty)
  const words = q.trim().toLowerCase()
  const rows = docs
    .filter((d) => (type.length ? type.includes(d.type) : true))
    .filter((d) => (counterparty.length ? counterparty.includes(d.counterparty) : true))
    .filter((d) => (status.length ? status.includes(d.status) : true))
    .filter((d) => {
      if (!created) return true
      const days = Math.round((Date.now() - new Date(`${d.createdAt}T00:00:00Z`).getTime()) / 86_400_000)
      if (created === 'older') return days > 365
      return days <= Number(created)
    })
    .filter((d) => !words || `${d.name} ${d.counterparty}`.toLowerCase().includes(words))
    .sort((a, b) => {
      if (!sort) return 0
      const x = a[sort.field]
      const y = b[sort.field]
      const c = x.localeCompare(y)
      return sort.dir === 'asc' ? c : -c
    })

  const matched = rows.map((d) => d.id)
  const allTicked = matched.length > 0 && matched.every((id) => selected.has(id))
  const someTicked = matched.some((id) => selected.has(id))
  const count = selected.size
  const overLimit = count > left

  const toggle = (id: string) =>
    setSelected((s) => {
      const n = new Set(s)
      if (n.has(id)) n.delete(id)
      else n.add(id)
      return n
    })
  // the header tick takes every match of the current filters; unticking it clears only those
  // (legal-review-row.add-from-the-repository.r.the-header-tick-selects-every-match)
  const toggleAll = () =>
    setSelected((s) => {
      const n = new Set(s)
      if (allTicked) for (const id of matched) n.delete(id)
      else for (const id of matched) n.add(id)
      return n
    })

  const menuBody = (field: 'type' | 'counterparty' | 'status') => (
    <>
      {values(field).map(([value, n]) => {
        const on = picked[field].includes(value)
        return (
          <button
            key={value}
            type="button"
            role="menuitemcheckbox"
            aria-checked={on}
            className={`rpk-mrow${on ? ' is-cur' : ''}`}
            onClick={() => setPicked(field, on ? picked[field].filter((v) => v !== value) : [...picked[field], value])}
          >
            <span className={`rpk-cbx${on ? ' is-on' : ''}`}>{TICK}</span>
            <span className="rpk-mt">{value}</span>
            <span className="rpk-mn">{n}</span>
          </button>
        )
      })}
      <button type="button" className="rpk-mclear" onClick={() => setPicked(field, [])}>Clear</button>
    </>
  )

  return (
    <ClaviaDialog label="Add from Repository" className="rpk" onClose={onClose}>
      {(close) => (
        <div className="rpk-inner">
          <header className="rpk-h">
            <b className="rpk-ttl">Tick the documents to add. Each one becomes a row, read for every column.</b>
            <CloseX onClick={close} />
          </header>
          <label className="rpk-s">
            <input type="search" placeholder="Search documents" aria-label="Search documents" value={q} onChange={(e) => setQ(e.target.value)} />
          </label>
          <div className="rk-filters">
            {(['type', 'counterparty', 'status'] as const).map((field) => (
              <button
                key={field}
                type="button"
                className={`rk-flt${picked[field].length ? ' set' : ''}`}
                aria-haspopup="menu"
                onClick={(e) => { menuFor.toggle(e); setOpenMenu(field) }}
              >
                {field === 'type' ? 'Type' : field === 'counterparty' ? 'Counterparty' : 'Status'}
                {picked[field].length ? `: ${picked[field][0]}${picked[field].length > 1 ? ` +${picked[field].length - 1}` : ''}` : ''}
              </button>
            ))}
            <button
              type="button"
              className={`rk-flt${created ? ' set' : ''}`}
              aria-haspopup="menu"
              onClick={(e) => { menuFor.toggle(e); setOpenMenu('created') }}
            >
              {created ? CREATED_WINDOWS.find((w) => w.key === created)?.label : 'Created at'}
            </button>
            {openMenu && (
              <Popover anchor={menuFor.anchor!} onClose={() => { menuFor.close(); setOpenMenu(null) }} className="rpk-menu" label={openMenu}>
                {openMenu === 'created'
                  ? CREATED_WINDOWS.map((w) => (
                    <button
                      key={w.key || 'any'}
                      type="button"
                      role="menuitemradio"
                      aria-checked={created === w.key}
                      className={`rpk-mrow${created === w.key ? ' is-cur' : ''}`}
                      onClick={() => { setCreated(w.key); menuFor.close(); setOpenMenu(null) }}
                    >
                      <span className="rpk-mt">{w.label}</span>
                      <span className="rpk-mtk">{TICK}</span>
                    </button>
                  ))
                  : menuBody(openMenu as 'type' | 'counterparty' | 'status')}
              </Popover>
            )}
          </div>

          <div className="rk-list">
            <div className="rk-row h">
              <span className="rk-t">
                <span
                  className={`rk-cb${allTicked ? ' on' : someTicked ? ' part' : ''}`}
                  role="checkbox"
                  aria-checked={allTicked}
                  aria-label="Select every match"
                  tabIndex={0}
                  onClick={toggleAll}
                >
                  {TICK}
                </span>
              </span>
              {REPO_HEADINGS.map((h) => (
                <button
                  key={h.field}
                  type="button"
                  className="rk-th"
                  onClick={() => setSort((s) => (!s || s.field !== h.field ? { field: h.field, dir: 'asc' } : s.dir === 'asc' ? { field: h.field, dir: 'desc' } : null))}
                >
                  {h.label}
                  {sort?.field === h.field && <em>{sort.dir === 'asc' ? '↑' : '↓'}</em>}
                </button>
              ))}
            </div>
            {rows.length === 0 && (
              // the filters' own words (legal-review-row.add-from-the-repository.r.picker-empty-no-documents-match);
              // "while no Repository document matches" covers a Repository that holds nothing too
              <div className="rk-none">No documents match these filters. Clear a filter to see more.</div>
            )}
            {rows.map((d) => (
              <div key={d.id} className="rk-row" role="option" aria-selected={selected.has(d.id)} onClick={() => toggle(d.id)}>
                <span className="rk-t">
                  <span className={`rk-cb${selected.has(d.id) ? ' on' : ''}`}>{TICK}</span>
                </span>
                <span className="rk-td nm">{d.name}</span>
                <span className="rk-td">{d.type}</span>
                <span className="rk-td">{d.counterparty}</span>
                <span className="rk-td">{d.status}</span>
                <span className="rk-td">{date(new Date(`${d.createdAt}T00:00:00Z`), { day: 'numeric', month: 'short', year: 'numeric' })}</span>
              </div>
            ))}
          </div>

          <div className="rpk-f">
            <span className="rpk-count">{count} selected</span>
            <span className="sp" />
            <button type="button" className="rv-btn bd" onClick={close}>Cancel</button>
            {/* off with nothing ticked, when the table would go over 10,000 (screen.review-repository-picker.add),
                and while nothing matches the filters (legal-review-row.add-from-the-repository.r.picker-empty-no-documents-match) */}
            <button type="button" className={`rv-btn dark${count && !overLimit && rows.length ? '' : ' off'}`} disabled={!count || overLimit || rows.length === 0} onClick={() => onAdd([...selected])}>
              Add {count} row{count === 1 ? '' : 's'}
            </button>
          </div>
        </div>
      )}
    </ClaviaDialog>
  )
}
