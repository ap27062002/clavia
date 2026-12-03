// The Create New Review Table page (LB-1987, screen.review-create-page): the page New review table ›
// Start from a template ends on. Its look is ported from the prototype the book reads as a screens
// source (prototype/review-tables/review-tables.html, `tplHome()`): the back link, the heading New
// review table, the sub-line, and the ask box with its + and Send. Clavia's quill is drawn beside the
// heading, as the book's row names it (screen.review-create-page.ask-box).
//
// Behaviour is the book's: the + menu is the book's four ways — Upload files, Repository, SharePoint,
// Google Drive (screen.review-create-page.plus-menu); a file that is not PDF, DOC or DOCX is refused
// before upload with the book's own words
// (legal-review-chat.send-from-the-create-page.r.the-create-page-refuses-other-types); files picked or
// dragged show as chips and nothing is added until Send (…r.chips-show-what-was-chosen); Send is on
// once there is text or a chip (…r.send-is-on-with-text-or-a-chip); what was typed is kept as a draft
// for that person until sent or cleared (…r.typed-words-are-kept-as-a-draft).
//
// Everything it writes goes to app/src/data/reviewTables.ts, which answers from SAMPLE DATA: there is
// no backend (decided by Harshal Kotti, 2 Dec 2026). Send makes the table there and opens it; the table
// screen itself is LB-1988, so its route shows a plain placeholder until then.
import { useEffect, useRef, useState, type DragEvent, type ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { ClaviaQuill } from '@/clavia/Quill'
import sharepointLogo from '@/clavia/icons/brand/sharepoint.svg'
import driveLogo from '@/clavia/icons/brand/drive.svg'
import { addRow, createReviewTable, sampleCurrentUser } from '@/data/reviewTables'
import {
  ADD_FILE_TYPES,
  COULD_NOT_START_WORDS,
  REFUSED_FILE_WORDS,
  SETTING_UP_WORDS,
  chipsAfterAdd,
  sendIsOn,
  sourceFor,
  sourcesOf,
  tableNameFor,
  type AskChip,
  type ChipSource,
} from './createPageModel'
import './reviewTables.css'

const BACK = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M15 6l-6 6 6 6" />
  </svg>
)
const SEND = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 19V5M6 11l6-6 6 6" />
  </svg>
)
const PLUS = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" aria-hidden="true">
    <path d="M12 5v14M5 12h14" />
  </svg>
)
const X = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 7l10 10M17 7 7 17" />
  </svg>
)
const UPLOAD = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 16V5M7.5 9.5 12 5l4.5 4.5" />
    <path d="M5 15v2.5A1.5 1.5 0 0 0 6.5 19h11a1.5 1.5 0 0 0 1.5-1.5V15" />
  </svg>
)
/** The Repository's mark, drawn as the prototype's vault glyph (its name changed, its shape did not). */
const REPOSITORY = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
    <rect x="4" y="5" width="16" height="14" rx="2.5" />
    <circle cx="12" cy="12" r="3" />
  </svg>
)
/** A document's own mark, the prototype's DOC. */
const DOC = (
  <svg viewBox="0 0 24 30" fill="none" aria-hidden="true">
    <path d="M4.5 1.5h10.2c.5 0 .9.2 1.2.5l4.6 4.6c.3.3.5.7.5 1.2v19.7a1 1 0 0 1-1 1H4.5a1 1 0 0 1-1-1V2.5a1 1 0 0 1 1-1Z" fill="#fff" stroke="rgba(24,24,24,.28)" strokeWidth=".9" />
    <path d="M15 1.6v4.9c0 .6.4 1 1 1h4.9" fill="#eee" stroke="rgba(24,24,24,.24)" strokeWidth=".9" strokeLinejoin="round" />
    <path d="M7 13h10M7 16.5h10M7 20h10M7 23.5h6" stroke="#bcbcbc" strokeWidth="1.3" strokeLinecap="round" />
  </svg>
)
/** A template's mark, the prototype's layers glyph. */
const LAYERS = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m12 4 8 4-8 4-8-4Z" />
    <path d="m4 12 8 4 8-4M4 16l8 4 8-4" />
  </svg>
)

/** The + menu's four ways, in the book's order (screen.review-create-page.plus-menu). */
type WayKey = 'upload' | 'repository' | 'sharepoint' | 'google-drive'

/** The words the book gives an unconnected folder source (legal-review-row.add-from-a-folder-service.t.connect-in-settings). */
const NOT_CONNECTED: Record<'sharepoint' | 'google-drive', { label: string; why: string }> = {
  sharepoint: { label: 'Connect SharePoint in Settings', why: 'The platform team connects it until Settings can.' },
  'google-drive': { label: 'Connect Google Drive in Settings', why: 'The platform team connects it until Settings can.' },
}

const DRAFT_KEY = (personId: string) => `clavia.reviewTables.createDraft.${personId}`

/** The draft kept in this browser for that person (…r.typed-words-are-kept-as-a-draft). */
function readDraft(personId: string): { text: string; chips: AskChip[] } | null {
  try {
    const raw = window.localStorage.getItem(DRAFT_KEY(personId))
    if (!raw) return null
    const held = JSON.parse(raw) as { text?: string; chips?: AskChip[] }
    return { text: held.text ?? '', chips: Array.isArray(held.chips) ? held.chips : [] }
  } catch {
    return null
  }
}

function writeDraft(personId: string, text: string, chips: AskChip[]): void {
  try {
    if (!text.trim() && chips.length === 0) window.localStorage.removeItem(DRAFT_KEY(personId))
    else window.localStorage.setItem(DRAFT_KEY(personId), JSON.stringify({ text, chips }))
  } catch {
    /* a preference only: failing to write it never breaks the page */
  }
}

export default function CreateReviewTablePage() {
  const navigate = useNavigate()
  const me = sampleCurrentUser()
  const draft = useRef(readDraft(me.id))

  const [text, setText] = useState(draft.current?.text ?? '')
  const [chips, setChips] = useState<AskChip[]>(draft.current?.chips ?? [])
  const [menu, setMenu] = useState(false)
  const [over, setOver] = useState(false)
  const [refused, setRefused] = useState(false)
  const [busy, setBusy] = useState(false)
  const [failed, setFailed] = useState(false)
  const input = useRef<HTMLInputElement>(null)

  // anything typed is kept for that person, until it is sent or cleared
  useEffect(() => {
    writeDraft(me.id, text, chips)
  }, [me.id, text, chips])

  const add = (adding: { name: string; source: ChipSource }[]) => {
    const { kept, refused: no } = chipsAfterAdd(chips, adding)
    // the box says the refusal, in the book's words
    // (legal-review-row.add-from-the-computer.t.only-pdf-doc-and-docx); no toast repeats it
    setRefused(no > 0)
    if (kept.length) setChips((have) => [...have, ...kept])
  }
  const fromComputer = (list: FileList | null | undefined) =>
    add([...(list ?? [])].map((f) => ({ name: f.name, source: 'computer' as const })))
  const onDrop = (e: DragEvent) => {
    e.preventDefault()
    setOver(false)
    fromComputer(e.dataTransfer?.files)
  }

  const ready = sendIsOn(text, chips) && !busy

  const send = async () => {
    if (!ready) return
    setBusy(true)
    setFailed(false)
    try {
      const table = await createReviewTable(tableNameFor(text, chips), sourcesOf(chips))
      // the chips' documents are sent with the message and become the table's rows
      // (legal-review-chat.send-from-the-create-page.r.send-opens-new-chat-person-words)
      for (const c of chips) {
        const source = sourceFor(c.source)
        if (source) await addRow(table.id, c.name, source)
      }
      // the message was sent: the draft goes
      writeDraft(me.id, '', [])
      navigate(`/review-tables/${table.id}`)
    } catch {
      setBusy(false)
      setFailed(true)
    }
  }

  const pick = (way: WayKey) => {
    setMenu(false)
    if (way === 'upload') input.current?.click()
    else if (way === 'repository') toast.info('Choosing documents from the Repository opens its picker.')
    // SharePoint and Google Drive have no company connection here: their items are off, and the
    // book gives them the Connect-in-Settings words with the platform-team hover
  }

  const menuRow = (way: WayKey, label: string, icon: ReactNode, off = false) => (
    <button
      key={way}
      className="rt-cr-mrow"
      type="button"
      role="menuitem"
      data-tq={way}
      disabled={off}
      title={off ? NOT_CONNECTED[way as 'sharepoint' | 'google-drive'].why : undefined}
      onClick={() => pick(way)}
    >
      <span className="rt-cr-mic">{icon}</span>
      {off ? NOT_CONNECTED[way as 'sharepoint' | 'google-drive'].label : label}
    </button>
  )

  return (
    <div className="rt-create">
      <button className="rt-cr-back" type="button" onClick={() => navigate('/review-tables')}>
        {BACK}
        Review tables
      </button>
      <div className="rt-cr-head">
        <h2>
          New review table
          <ClaviaQuill tone="paper" className="rt-cr-quill" state="static" />
        </h2>
      </div>
      <p className="rt-cr-sub">Add the documents, and say anything else you need to know from them. Each field in the template becomes a column.</p>
      <form
        className={`rt-cr-box${over ? ' is-over' : ''}`}
        onSubmit={(e) => {
          e.preventDefault()
          void send()
        }}
        onDragOver={(e) => {
          e.preventDefault()
          setOver(true)
        }}
        onDragLeave={() => setOver(false)}
        onDrop={onDrop}
      >
        <div className="rt-cr-chips">
          {chips.map((c, i) => (
            <span key={`${c.name}-${i}`} className={c.source === 'template' ? 'rt-cr-tp' : 'rt-cr-at'}>
              {c.source === 'template' ? LAYERS : c.source === 'repository' ? REPOSITORY : DOC}
              {c.name}
              <button type="button" aria-label="Remove" onClick={() => setChips((have) => have.filter((_, at) => at !== i))}>
                {X}
              </button>
            </span>
          ))}
        </div>
        <textarea
          rows={2}
          placeholder="Add the documents, and say what you need to know from them"
          aria-label="What you need to know"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault()
              void send()
            }
          }}
        />
        <div className="rt-cr-foot">
          <span className="rt-cr-pw">
            <button
              type="button"
              className="rt-cr-plus"
              data-tq="plus"
              aria-label="Add documents"
              aria-haspopup="menu"
              aria-expanded={menu}
              onClick={() => setMenu((o) => !o)}
            >
              {PLUS}
            </button>
            {menu && (
              <div className="rt-cr-menu" role="menu">
                {menuRow('upload', 'Upload files', UPLOAD)}
                {menuRow('repository', 'Repository', REPOSITORY)}
                {menuRow('sharepoint', 'SharePoint', <img className="rt-cr-logo" src={sharepointLogo} alt="" />, true)}
                {menuRow('google-drive', 'Google Drive', <img className="rt-cr-logo" src={driveLogo} alt="" />, true)}
              </div>
            )}
          </span>
          <button className="rt-cr-go" type="submit" aria-label="Send" disabled={!ready} aria-busy={busy || undefined}>
            {SEND}
          </button>
        </div>
      </form>
      {refused && (
        <p className="rt-cr-err" role="alert">
          {REFUSED_FILE_WORDS}
        </p>
      )}
      {busy && <p className="rt-cr-busy">{SETTING_UP_WORDS}</p>}
      {failed && (
        <p className="rt-cr-err" role="alert">
          {COULD_NOT_START_WORDS}{' '}
          <button
            type="button"
            onClick={() => {
              setFailed(false)
              void send()
            }}
          >
            Try again
          </button>
        </p>
      )}
      <input
        ref={input}
        type="file"
        multiple
        hidden
        accept={ADD_FILE_TYPES.join(',')}
        onChange={(e) => {
          fromComputer(e.target.files)
          e.target.value = ''
        }}
      />
    </div>
  )
}
