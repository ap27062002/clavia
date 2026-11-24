// Clause notes in the margin, and who each one is for (LB-163). The drawing half.
//
// Every decision is in `./noteAudience.ts`, which is pure and tested; this file only draws.
// (The two are named apart rather than `ClauseNotes.ts`/`.tsx`, because a case-only
// difference resolves to whichever file macOS hands back first.)
//
// WHY TAILWIND AND `--cv-*` TOKENS, and not a block in `clavia.css`. The review screen is
// built that way throughout — `ContractPane.tsx` styles its margin note with
// `var(--cv-accent)` utilities, and `review/parts/CommentComposer.tsx` styles its box the
// same way. The `clavia.css` classes (`wd-card`, `mx-seg`, `rqp-cpanel`) belong to the intake
// request page and are scoped to its panel. Keeping to this screen's idiom also leaves
// `clavia.css` untouched, which matters: the book cites that file BY LINE NUMBER
// (`clavia.css:5937`), so appending to it is a hazard taken for no gain here.
//
// GOLD IS THIS SCREEN'S AMBER. The prototype turns the connector amber when a note on the
// clause is shared; `--cv-gold` is the token ContractPane already uses for a margin note, so
// the shared accent is gold here rather than the prototype's raw `#E07F0C`.
import { useEffect, useRef, useState } from 'react'
import {
  AUDIENCE_HINT,
  AUDIENCE_LABEL,
  AUDIENCE_ORDER,
  chipLabelFor,
  composerKey,
  hasShared,
  NOT_SAVED_MARK,
  NOT_SAVED_NOTICE,
  placeholderFor,
  type ClauseNote,
  type NoteAudience,
} from './noteAudience'

/* ── the two marks ─────────────────────────────────────────────────────────── */

const LOCK = (
  <svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="5" y="11" width="14" height="9" rx="2" />
    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
  </svg>
)

const SHARE = (
  <svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 12h13M12 6l6 6-6 6" />
  </svg>
)

const MARK: Record<NoteAudience, React.ReactNode> = { internal: LOCK, theirs: SHARE }

/* ── the toggle ────────────────────────────────────────────────────────────── */

/**
 * Internal or For them, as a two-radio segmented control.
 *
 * `role="radiogroup"` with `aria-checked` on each, which is what the prototype does and what
 * the intake page's own `mx-seg` switch does: two states that are both always visible, so the
 * person can see what the other choice is without opening anything.
 */
export function AudienceToggle({
  value,
  onChange,
  disabled,
  small,
}: {
  value: NoteAudience
  onChange: (next: NoteAudience) => void
  disabled?: boolean
  /** the in-card edit toggle, a shade smaller than the composer's */
  small?: boolean
}) {
  return (
    <div
      role="radiogroup"
      aria-label="Who sees this note"
      className="inline-flex flex-none gap-0.5 rounded-lg bg-[var(--cv-tint)] p-[2px]"
    >
      {AUDIENCE_ORDER.map((option) => {
        const on = value === option
        return (
          <button
            key={option}
            type="button"
            role="radio"
            aria-checked={on}
            title={AUDIENCE_HINT[option]}
            disabled={disabled}
            onClick={(e) => {
              e.preventDefault()
              e.stopPropagation()
              onChange(option)
            }}
            className={[
              'inline-flex items-center gap-1 rounded-md whitespace-nowrap transition-colors',
              // Both radios are reachable by Tab and showed NOTHING on focus. The ring is the
              // comments pane's, from PR #132 (`clavia.css:6040 .rqp-cp-seg:focus-visible`),
              // which is the same control in the other surface.
              'focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--cv-line-strong)]',
              small ? 'h-[22px] px-2 text-[11px]' : 'h-6 px-2.5 text-xs',
              on
                ? 'bg-[var(--cv-surface)] text-[var(--cv-text)] shadow-[0_1px_2px_rgba(0,0,0,0.08)]'
                : 'text-[var(--cv-text-soft)] hover:text-[var(--cv-text)]',
              disabled ? 'cursor-not-allowed opacity-60' : '',
            ].join(' ')}
          >
            {MARK[option]}
            <span>{AUDIENCE_LABEL[option]}</span>
          </button>
        )
      })}
    </div>
  )
}

/**
 * The lock-or-arrow badge on a saved note. Gold for them, muted for your team.
 *
 * `unsaved` IS THE OTHER HALF OF THE ADMISSION, and the composer's line cannot carry it: by
 * the time the note is in the margin the composer is gone, and a badge reading "For them" on
 * a saved note is exactly the false confirmation conv.not-built-yet warns about — a person
 * would read it as recorded, and it is not. The audience word stays, because it is still how
 * you tell your own notes apart on screen and what the gold connector is drawn from; what is
 * added is that it was not kept.
 */
export function AudienceBadge({ audience, unsaved }: { audience: NoteAudience; unsaved?: boolean }) {
  return (
    <span
      title={unsaved ? `${AUDIENCE_HINT[audience]}. Not saved: this is gone on reload.` : AUDIENCE_HINT[audience]}
      className={`inline-flex items-center gap-[3px] text-[11px] ${
        audience === 'theirs' ? 'text-[var(--cv-accent)]' : 'text-[var(--cv-text-soft)]'
      }`}
    >
      {MARK[audience]}
      <span>{AUDIENCE_LABEL[audience]}</span>
      {unsaved && <span className="text-[var(--cv-text-faint)] italic">{NOT_SAVED_MARK}</span>}
    </span>
  )
}

/* ── the composer ──────────────────────────────────────────────────────────── */

/**
 * The box a note is typed in.
 *
 * IT OPENS EMPTY, on purpose. The playbook's wording is offered as a chip instead of being
 * put in the box, because a box that arrives full gets sent unread — and what the playbook
 * suggests about a clause is not the same thing as a note somebody chose to write. Typing
 * anything hides the chip; it is an offer, not a template to edit around.
 */
export function ClauseNoteComposer({
  suggestion,
  audience: initial = 'internal',
  busy,
  saveLabel = 'Save',
  onSave,
  onCancel,
}: {
  /** the playbook's wording, '' when it has none */
  suggestion?: string
  audience?: NoteAudience
  busy?: boolean
  saveLabel?: string
  onSave: (text: string, audience: NoteAudience) => void
  onCancel: () => void
}) {
  const [text, setText] = useState('')
  const [audience, setAudience] = useState<NoteAudience>(initial)
  const box = useRef<HTMLTextAreaElement>(null)
  useEffect(() => {
    box.current?.focus()
  }, [])

  const offer = (suggestion ?? '').trim()
  const ready = text.trim().length > 0 && !busy

  const save = () => {
    if (!ready) {
      box.current?.focus()
      return
    }
    onSave(text.trim(), audience)
  }

  return (
    <div className="rounded-lg border border-[var(--cv-line)] bg-[var(--cv-surface)] p-2 font-sans shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
      <textarea
        ref={box}
        rows={2}
        value={text}
        disabled={busy}
        placeholder={placeholderFor(audience)}
        aria-label={placeholderFor(audience)}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => {
          const meant = composerKey(e)
          if (meant === 'save') {
            e.preventDefault()
            save()
          }
          if (meant === 'cancel') {
            e.stopPropagation()
            onCancel()
          }
        }}
        className="w-full resize-none bg-transparent text-[13px] leading-[1.5] text-[var(--cv-text)] outline-none placeholder:text-[var(--cv-text-faint)]"
      />
      {offer && !text && (
        <button
          type="button"
          disabled={busy}
          onClick={() => {
            setText(offer)
            box.current?.focus()
          }}
          className="mb-1 max-w-full truncate rounded-full border border-[var(--cv-line)] bg-[var(--cv-tint)] px-2 py-[3px] text-[11px] text-[var(--cv-text-soft)] transition-colors hover:text-[var(--cv-text)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--cv-line-strong)]"
        >
          {chipLabelFor(audience)}
        </button>
      )}
      {/* THE ADMISSION, and it sits HERE on purpose: immediately above Save, where the eye is
          at the moment the choice is committed, rather than trailing under the box in fine
          print. This composer is the SECOND shape on conv.not-built-yet — a control whose
          choice looks as though it landed — which that page calls worse than a stub, because
          the feedback is a false confirmation rather than an admission. The remedy it models
          is the share dialog's own line (`ShareChat.tsx:524 "Sharing is not live yet: these
          choices stay in this browser and give nobody access."`), so the wording, the size
          and the colour follow `.sh-note` (12.8px, --text-soft) instead of the 10.5px faint
          this used to be. "Yet" is kept because
          conv.not-built-yet.r.a-stub-says-what-it-waits-for asks the message to name what it
          is waiting for, and the second sentence names it. */}
      <p className="mt-2 mb-1.5 border-l-2 border-[var(--cv-accent)] bg-[var(--cv-tint)] py-1 pr-2 pl-2 text-[12.8px] leading-[1.5] text-[var(--cv-text-soft)]">
        {NOT_SAVED_NOTICE}
      </p>
      <div className="flex items-center justify-between gap-2">
        <AudienceToggle value={audience} onChange={setAudience} disabled={busy} />
        <div className="flex flex-none items-center gap-1">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-md px-2 py-1 text-xs text-[var(--cv-text-soft)] transition-colors hover:text-[var(--cv-text)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--cv-line-strong)]"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={!ready}
            onClick={save}
            className="rounded-md bg-[var(--cv-primary)] px-2.5 py-1 text-xs text-[var(--cv-rail-text)] transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cv-line-strong)] disabled:bg-[var(--cv-tint)] disabled:text-[var(--cv-text-faint)]"
          >
            {saveLabel}
          </button>
        </div>
      </div>
    </div>
  )
}

/* ── one saved note ────────────────────────────────────────────────────────── */

/** A saved note: its badge, its words, and Edit / Delete on hover. */
export function ClauseNoteCard({
  note,
  editing,
  onEdit,
  onEditCancel,
  onEditSave,
  onDelete,
}: {
  note: ClauseNote
  editing: boolean
  onEdit: () => void
  onEditCancel: () => void
  onEditSave: (text: string, audience: NoteAudience) => void
  onDelete: () => void
}) {
  const internal = note.audience === 'internal'
  const skin = internal
    ? 'border-dashed border-[var(--cv-line-strong)] bg-[var(--cv-tint)]'
    : 'border-[var(--cv-accent)]/40 bg-[var(--cv-accent)]/10'

  if (editing) {
    return (
      <div className={`rounded-lg border p-2 font-sans ${skin}`}>
        <NoteEditor note={note} onCancel={onEditCancel} onSave={onEditSave} />
      </div>
    )
  }

  return (
    <div className={`group rounded-lg border px-2 py-1.5 font-sans ${skin}`}>
      <div className="flex items-center gap-1.5">
        <b className="text-xs font-semibold text-[var(--cv-text)]">{note.by}</b>
        <AudienceBadge audience={note.audience} unsaved />
        <span className="flex-1" />
        <span className="flex flex-none items-center gap-0.5 opacity-0 transition-opacity group-hover:opacity-100 focus-within:opacity-100">
          <button
            type="button"
            title="Edit"
            aria-label="Edit note"
            onClick={onEdit}
            className="rounded p-0.5 text-[var(--cv-text-soft)] transition-colors hover:text-[var(--cv-text)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--cv-line-strong)]"
          >
            <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 20h4L19 9l-4-4L4 16z" />
              <path d="m13.5 6.5 4 4" />
            </svg>
          </button>
          <button
            type="button"
            title="Delete"
            aria-label="Delete note"
            onClick={onDelete}
            className="rounded p-0.5 text-[var(--cv-text-soft)] transition-colors hover:text-[var(--cv-text)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--cv-line-strong)]"
          >
            <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3" />
            </svg>
          </button>
        </span>
      </div>
      <p className="mt-0.5 text-xs leading-snug whitespace-pre-wrap text-[var(--cv-text)]">{note.text}</p>
    </div>
  )
}

/** The in-place edit, with its own audience toggle so the choice can be changed after the fact. */
function NoteEditor({
  note,
  onCancel,
  onSave,
}: {
  note: ClauseNote
  onCancel: () => void
  onSave: (text: string, audience: NoteAudience) => void
}) {
  const [text, setText] = useState(note.text)
  const [audience, setAudience] = useState<NoteAudience>(note.audience)
  const box = useRef<HTMLTextAreaElement>(null)
  useEffect(() => {
    const el = box.current
    if (!el) return
    el.focus()
    el.setSelectionRange(el.value.length, el.value.length)
  }, [])

  // An emptied note is deleted, which `editNote` does; the button stays enabled so that is
  // reachable rather than looking broken.
  const save = () => onSave(text, audience)

  return (
    <>
      <textarea
        ref={box}
        rows={3}
        value={text}
        aria-label="Edit note"
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => {
          const meant = composerKey(e)
          if (meant === 'save') {
            e.preventDefault()
            save()
          }
          if (meant === 'cancel') {
            e.stopPropagation()
            onCancel()
          }
        }}
        className="w-full resize-none bg-transparent text-xs leading-snug text-[var(--cv-text)] outline-none"
      />
      <div className="mt-1 flex items-center gap-2">
        <AudienceToggle value={audience} onChange={setAudience} small />
        <span className="flex-1" />
        <button
          type="button"
          onClick={onCancel}
          className="rounded-md px-2 py-0.5 text-[11px] text-[var(--cv-text-soft)] transition-colors hover:text-[var(--cv-text)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--cv-line-strong)]"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={save}
          className="rounded-md bg-[var(--cv-primary)] px-2 py-0.5 text-[11px] text-[var(--cv-rail-text)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--cv-line-strong)]"
        >
          Save
        </button>
      </div>
    </>
  )
}

/* ── the margin column ─────────────────────────────────────────────────────── */

/**
 * The notes on one clause, level with it, with the dashed connector back to the paragraph.
 *
 * The connector and its dot go GOLD as soon as any note on the clause is for the other side,
 * which is the one thing a reader scanning the margin needs to see without reading: something
 * here leaves the building.
 */
export function ClauseNotesColumn({
  notes,
  editingId,
  onEdit,
  onEditCancel,
  onEditSave,
  onDelete,
  footer,
  stacked,
}: {
  notes: ClauseNote[]
  editingId: string | null
  onEdit: (id: string) => void
  onEditCancel: () => void
  onEditSave: (id: string, text: string, audience: NoteAudience) => void
  onDelete: (id: string) => void
  /** the composer, when one is open on this clause: the last item in the stack */
  footer?: React.ReactNode
  /** no margin to hang in — the clause has no paragraph of its own on screen */
  stacked?: boolean
}) {
  if (!notes.length && !footer) return null
  const shared = hasShared(notes)
  const line = shared ? 'border-[var(--cv-accent)]/60' : 'border-[var(--cv-line-strong)]'
  const dot = shared ? 'bg-[var(--cv-accent)]' : 'bg-[var(--cv-text-faint)]'

  return (
    <div
      className={
        stacked
          ? 'relative mt-2 flex flex-col gap-2'
          : 'relative mt-2 flex flex-col gap-2 lg:absolute lg:top-1.5 lg:left-[calc(100%+2rem)] lg:mt-0 lg:w-[216px]'
      }
      onClick={(e) => e.stopPropagation()}
    >
      {/* The connector, drawn only in the margin and only where there is room for it. Below
          `lg` the column sits under its clause, where a line across to nothing would mislead. */}
      {!stacked && (
        <>
          <span aria-hidden="true" className={`absolute top-3.5 right-full hidden w-[86px] border-t border-dashed lg:block ${line}`} />
          <span aria-hidden="true" className={`absolute top-[11px] -left-[89px] hidden size-[7px] rounded-full lg:block ${dot}`} />
        </>
      )}
      {notes.map((n) => (
        <ClauseNoteCard
          key={n.id}
          note={n}
          editing={editingId === n.id}
          onEdit={() => onEdit(n.id)}
          onEditCancel={onEditCancel}
          onEditSave={(text, audience) => onEditSave(n.id, text, audience)}
          onDelete={() => onDelete(n.id)}
        />
      ))}
      {footer}
    </div>
  )
}

/** The clause row's bubble: how many notes sit on it, gold when one is for them. */
export function NoteCountMark({ notes }: { notes: ClauseNote[] }) {
  if (!notes.length) return null
  const label = `${notes.length} ${notes.length === 1 ? 'note' : 'notes'}`
  return (
    <span
      title={label}
      aria-label={label}
      className={`inline-flex items-center gap-1 text-[11px] ${
        hasShared(notes) ? 'text-[var(--cv-accent)]' : 'text-[var(--cv-text-soft)]'
      }`}
    >
      <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H10l-4 3v-3H6.5A2.5 2.5 0 0 1 4 13.5z" />
      </svg>
      {notes.length}
    </span>
  )
}
