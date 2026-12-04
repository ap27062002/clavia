// The New review table page (LB-1987): the two ways New review table opens it, drawn as the
// prototype draws them (prototype/review-tables/review-tables.html):
//
//   - Start from a template ends here with the template as a chip (`tplHome()`): the back link, the
//     heading New review table, the sub-line, the ask box with its chips, + and Send, and after Send
//     the read ticked list, the column cards and Build table (screens 7-14);
//   - Start in chat opens it question-first (`home()`): What do you want to find out?, one ask box
//     with All sources under it and the example questions under that, then Clavia's reply — what it
//     found, every document ticked, the columns it will add — and Build table and answer
//     (screens 16-22). The prototype draws both on its own #review/new address, chosen by whether a
//     template was picked; this page does the same.
//
// Behaviour is the book's: the + menu is the prototype's two items — Upload files and Add from
// Repository (screen.review-create-page.plus-menu, dec.2026-12-03.the-create-pages-plus-menu-has-two-
// items); a file that is not PDF, DOC or DOCX is refused before upload with the book's own words
// (legal-review-chat.send-from-the-create-page.r.the-create-page-refuses-other-types); files picked or
// dragged show as chips and nothing is added until Send (…r.chips-show-what-was-chosen); Send is on
// once there is text or a chip (…r.send-is-on-with-text-or-a-chip); what was typed is kept as a draft
// for that person until sent or cleared (…r.typed-words-are-kept-as-a-draft); a start sent with no
// documents asks for them (legal-review-table.start-from-a-template.r.with-no-documents-clavia-asks-
// for-them); a question searches and lists what it found, every document ticked, and proposes the
// columns, one of them holding the person's own question marked Answers your question with no ×
// (legal-review-table.start-from-a-question.r.clavia-says-what-it-found-and-lists-it-ticked,
// .r.clavia-proposes-columns-as-cards, .r.which-columns-are-proposed); and the table is made from the
// documents still ticked and the columns still there, on the press of Build table (…r.the-table-is-
// made-from-what-is-kept).
//
// Everything it reads and writes goes to app/src/data/reviewTables.ts, which answers from SAMPLE DATA:
// there is no backend (decided by Harshal Kotti, 2 Dec 2026). The table screen itself is LB-1988, so
// its route shows a plain placeholder until then.
import { useEffect, useRef, useState, type DragEvent, type ReactNode } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { ClaviaQuill } from '@/clavia/Quill'
import { SearchGlyph } from '@/clavia/icons'
import {
  addColumn,
  addRow,
  createReviewTable,
  listTemplates,
  sampleCurrentUser,
  startColumnsFor,
  startDocumentsFor,
  startFromQuestion,
  type ReviewTableColumn,
  type ReviewTableSource,
  type ReviewTableTemplate,
} from '@/data/reviewTables'
import {
  ADD_FILE_TYPES,
  REFUSED_FILE_WORDS,
  PLUS_MENU_WAYS,
  chipsAfterAdd,
  createFlowStepMs,
  sendIsOn,
  sourceFor,
  sourcesOf,
  tableNameFor,
  type AskChip,
  type ChipSource,
  type PlusMenuWay,
} from './createPageModel'
import type { TemplateChip } from './templatePicker'
import './reviewTables.css'

/** The prototype's own words for a start sent with no documents (screen 15 of the design). */
export const WHICH_DOCUMENTS_WORDS =
  'Which documents should I read? The template sets the columns; the rows come from the documents you add.'

/** The question-first page's title and line (screen.review-question-page.ask-box). */
export const QUESTION_TITLE = 'What do you want to find out?'
export const QUESTION_LINE =
  'Ask a question about your contracts. Clavia finds the ones that matter, sets up the columns and answers.'

/** The example questions the page offers to start from. Sample data, as the design's own are. */
export const EXAMPLE_QUESTIONS = [
  'Which NDAs renew in the next 90 days?',
  'Which of our NDAs are one-way?',
  'Which NDAs need notice to stop them renewing?',
] as const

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
const CHECK = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
)
/** Clavia's quill mark, the prototype's `Q` (`.qi`). */
const QUILL = (
  <svg viewBox="3.3 3.6 19 19" fill="none" aria-hidden="true">
    <path d="M19.6 3.2c-5.4.4-9.6 3.9-11.4 9.8l-1.3 4.7 1.2.4 1-2.4c4.9-.6 8.4-3.9 10.5-12.5Z" fill="currentColor" />
    <path d="M8.1 17.9 5.4 21" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
)
/** The type mark a column card carries, by the column's answer type (the design's own glyphs). */
const TYPE_ICON: Record<string, ReactNode> = {
  text: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" aria-hidden="true">
      <path d="M5 6.5h14M5 11h14M5 15.5h9" />
    </svg>
  ),
  single: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
      <circle cx="12" cy="12" r="7.5" />
      <circle cx="12" cy="12" r="2.5" />
    </svg>
  ),
  multi: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="4.5" y="4.5" width="15" height="15" rx="3.5" />
      <path d="m8.5 12.2 2.4 2.3 4.6-5" />
    </svg>
  ),
  'yes-no': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="8" />
      <path d="m8.5 12.2 2.4 2.4 4.6-4.8" />
    </svg>
  ),
  date: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" aria-hidden="true">
      <rect x="4.5" y="5.5" width="15" height="14" rx="2.5" />
      <path d="M4.5 10h15M9 3.5v3.5M15 3.5v3.5" />
    </svg>
  ),
  number: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" aria-hidden="true">
      <path d="M9.5 4.5 8 19.5M16 4.5l-1.5 15M5 9h14.5M4.5 15H19" />
    </svg>
  ),
  currency: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" aria-hidden="true">
      <path d="M12 4v16M16 7.5c-.8-1.3-2.2-2-4-2-2.4 0-4 1.2-4 3s1.6 2.6 4 3.2 4 1.5 4 3.3-1.6 3-4 3c-1.9 0-3.4-.8-4.2-2.2" />
    </svg>
  ),
}

/** The page's stages: the ask box, the ask for documents, reading, the read list, the columns. */
type Stage = 'ask' | 'need-docs' | 'reading' | 'read' | 'columns'
/** Which of the two ways this page opened on: a template's fields, or a question. */
type Mode = 'create' | 'question'

/** One document the start read, as its row shows it. */
interface ReadDoc {
  id: string
  name: string
  pages: number
  signedOn: string
}

/** The Create page's draft: its chips and words. */
const DRAFT_KEY = (personId: string) => `clavia.reviewTables.createDraft.${personId}`
/** The Start in chat page's own draft: its words, and never the Create page's chips. */
const QUESTION_DRAFT_KEY = (personId: string) => `clavia.reviewTables.questionDraft.${personId}`

/** The draft kept in this browser for that person (…r.typed-words-are-kept-as-a-draft). */
function readDraft(key: string): { text: string; chips: AskChip[] } | null {
  try {
    const raw = window.localStorage.getItem(key)
    if (!raw) return null
    const held = JSON.parse(raw) as { text?: string; chips?: AskChip[] }
    return { text: held.text ?? '', chips: Array.isArray(held.chips) ? held.chips : [] }
  } catch {
    return null
  }
}

function writeDraft(key: string, text: string, chips: AskChip[]): void {
  try {
    if (!text.trim() && chips.length === 0) window.localStorage.removeItem(key)
    else window.localStorage.setItem(key, JSON.stringify({ text, chips }))
  } catch {
    /* a preference only: failing to write it never breaks the page */
  }
}

export default function CreateReviewTablePage() {
  const navigate = useNavigate()
  const handed = (useLocation().state ?? null) as { templateChips?: TemplateChip[]; question?: boolean } | null
  const me = sampleCurrentUser()

  // Start from a template hands its picked fields over; with none the page is question-first, as the
  // prototype's `#review/new` is (`home()` until `rnTpl` sets a template)
  const [mode] = useState<Mode>(() => (handed?.templateChips?.length && !handed.question ? 'create' : 'question'))
  // each way in keeps its own draft, so visiting one never writes over the other's
  const draftKey = mode === 'question' ? QUESTION_DRAFT_KEY(me.id) : DRAFT_KEY(me.id)
  const draft = useRef(readDraft(draftKey))
  const [text, setText] = useState(() => draft.current?.text ?? '')
  const [chips, setChips] = useState<AskChip[]>(() => {
    const fromPicker = (handed?.templateChips ?? []).map((c) => ({
      name: c.name,
      source: 'template' as const,
      fields: [...c.fields],
      columns: c.columns?.map((f) => ({ ...f })),
    }))
    const kept = mode === 'create' ? (draft.current?.chips ?? []) : []
    return [...fromPicker, ...kept.filter((k) => !fromPicker.some((c) => c.name === k.name))]
  })
  const [menu, setMenu] = useState(false)
  const [over, setOver] = useState(false)
  const [refused, setRefused] = useState(false)
  const [stage, setStage] = useState<Stage>('ask')
  const [docs, setDocs] = useState<ReadDoc[]>([])
  const [ticked, setTicked] = useState<Set<string>>(new Set())
  const [line, setLine] = useState('')
  const [columns, setColumns] = useState<{ key: string; name: string; question: string; type: ReviewTableColumn['type'] }[]>([])
  const [off, setOff] = useState<Set<string>>(new Set())
  const [templates, setTemplates] = useState<ReviewTableTemplate[]>([])
  const [busy, setBusy] = useState(false)
  const input = useRef<HTMLInputElement>(null)
  const timers = useRef<number[]>([])

  // anything typed is kept for that person, until it is sent or cleared, on both ways into the page
  // (legal-review-chat.send-from-the-question-page.r.examples-empty-box-and-draft)
  useEffect(() => {
    if (stage !== 'ask') return
    writeDraft(draftKey, text, chips)
  }, [draftKey, text, chips, stage])

  useEffect(() => {
    let live = true
    listTemplates().then((t) => live && setTemplates(t))
    return () => {
      live = false
    }
  }, [])

  useEffect(() => () => timers.current.forEach((t) => clearTimeout(t)), [])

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
  const documentChips = chips.filter((c) => c.source !== 'template')

  /** After Send: reading, then the documents it read, then the columns. */
  const runFlow = (read: ReadDoc[], cols: { key: string; name: string; question: string; type: ReviewTableColumn['type'] }[], said: string) => {
    setDocs(read)
    setColumns(cols)
    setTicked(new Set(read.map((d) => d.id)))
    setOff(new Set())
    setLine(said)
    const step = createFlowStepMs()
    timers.current.push(
      window.setTimeout(() => setStage('read'), step),
      window.setTimeout(() => setStage('columns'), step * 2),
    )
  }

  /** Send on the Create page: the chips' documents are read, then the columns show. */
  const sendCreate = async () => {
    if (!ready) return
    if (!documentChips.length) {
      // with no documents yet, Clavia asks for them
      // (legal-review-table.start-from-a-template.r.with-no-documents-clavia-asks-for-them)
      setStage('need-docs')
      return
    }
    setBusy(true)
    setRefused(false)
    setStage('reading')
    const [read, cols] = await Promise.all([startDocumentsFor(sourcesOf(chips)), startColumnsFor(chips, templates, text)])
    writeDraft(draftKey, '', [])
    setBusy(false)
    runFlow(read, cols, '')
  }

  /** Send on the question-first page: Clavia searches, says what it found and proposes the columns. */
  const sendQuestion = async (question: string) => {
    const said = question.trim()
    if (!said || busy) return
    setBusy(true)
    setStage('reading')
    writeDraft(draftKey, '', [])
    const answer = await startFromQuestion(said)
    setBusy(false)
    runFlow(
      answer.found.map((d) => ({ id: d.id, name: d.name, pages: d.pages, signedOn: d.signedOn })),
      answer.columns,
      answer.line,
    )
  }

  /** Build table: the documents still ticked and the columns still there make the table. */
  const build = async () => {
    const kept = docs.filter((d) => ticked.has(d.id))
    if (!kept.length) return
    setBusy(true)
    try {
      const template = chips.find((c) => c.source === 'template')
      const table = await createReviewTable(tableNameFor(text, chips), sourcesOf(chips))
      for (const d of kept) {
        const source: ReviewTableSource = template
          ? 'Repository'
          : mode === 'question'
            ? 'Repository'
            : (sourceFor(documentChips[0]?.source ?? 'computer') ?? 'Uploaded')
        await addRow(table.id, d.name, source)
      }
      for (const c of columns.filter((x) => !off.has(x.key))) {
        await addColumn(table.id, c.name, c.question, c.type)
      }
      navigate(`/review-tables/${table.id}`)
    } catch {
      setBusy(false)
    }
  }

  const pick = (way: PlusMenuWay) => {
    setMenu(false)
    if (way === 'upload') input.current?.click()
    // the Repository's own picker is screen.review-repository-picker; its documents come back as one
    // chip (legal-review-chat.send-from-the-create-page.r.chips-show-what-was-chosen)
    else setChips((have) => [...have, { name: '6 documents from the Repository', source: 'repository' }])
  }

  const chipsRow = (withRemove: boolean) => (
    <div className="rt-tq-chips">
      {chips.map((c, i) => (
        <span key={`${c.name}-${i}`} className={c.source === 'template' ? 'rt-tq-tp' : 'rt-tq-at'}>
          {c.source === 'template' ? LAYERS : c.source === 'repository' ? REPOSITORY : DOC}
          {c.name}
          {withRemove && (
            <button type="button" aria-label="Remove" onClick={() => setChips((have) => have.filter((_, at) => at !== i))}>
              {X}
            </button>
          )}
        </span>
      ))}
    </div>
  )

  const backLink = (
    <button className="rt-cr-back" type="button" onClick={() => navigate('/review-tables')}>
      {BACK}
      Review tables
    </button>
  )

  const filePicker = (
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
  )

  // ── after Send: reading, the read ticked list, the column cards, Build table (screens 10-14, 17-21)
  if (stage === 'reading' || stage === 'read' || stage === 'columns') {
    const kept = columns.filter((c) => !off.has(c.key))
    const templateNames = chips.filter((c) => c.source === 'template').map((c) => c.name)
    const from =
      templateNames.length > 1
        ? `${templateNames.slice(0, -1).join(', ')} and ${templateNames[templateNames.length - 1]}`
        : (templateNames[0] ?? 'your question')
    return (
      <div className="rt-create">
        <div className="rt-qf">
          {backLink}
          <div className="rt-qf-u">
            {text.trim() && <p>{text}</p>}
            {chipsRow(false)}
          </div>
          <div className="rt-qf-s1">
            <span className="rt-qi">{QUILL}</span>
            <div>
              <p className={`rt-qf-l${stage === 'reading' ? ' shim' : ''}`}>
                {stage === 'reading'
                  ? mode === 'question'
                    ? 'Searching your vaults…'
                    : `Reading ${docs.length} documents…`
                  : mode === 'question'
                    ? line
                    : `Read ${docs.length} documents`}
              </p>
              {stage !== 'reading' && (
                <div className="rt-qf-docs">
                  {docs.map((d) => (
                    <label key={d.id}>
                      <input
                        type="checkbox"
                        checked={ticked.has(d.id)}
                        onChange={() =>
                          setTicked((have) => {
                            const next = new Set(have)
                            if (next.has(d.id)) next.delete(d.id)
                            else next.add(d.id)
                            return next
                          })
                        }
                      />
                      <span className="rt-cbx2">{CHECK}</span>
                      <span className="doc">{DOC}</span>
                      <span className="n">
                        <b>{d.name}</b>
                        <small>
                          {d.pages} pages · signed {d.signedOn}
                        </small>
                      </span>
                    </label>
                  ))}
                </div>
              )}
              {stage === 'columns' && (
                <>
                  <p className="rt-qf-l">
                    {mode === 'question' ? "I'll add these columns to answer it" : `These columns come from ${from}${text.trim() ? ', plus one for your question' : ''}`}
                  </p>
                  <div className="rt-qf-cols">
                    {/* the design draws the card holding the person's own question first on the Create
                        page, and last on the question-first page */}
                    {[...kept]
                      .sort((a, b) => (a.key === 'tq' ? -1 : b.key === 'tq' ? 1 : 0) * (mode === 'question' ? -1 : 1))
                      .map((c) => {
                      const key = c.key === 'tq'
                      return (
                        <div key={c.key} className={`rt-qf-col${key ? ' key' : ''}`}>
                          <span className="ti">{TYPE_ICON[c.type] ?? TYPE_ICON.text}</span>
                          <span className="n">
                            <b>{c.name}</b>
                            <small>{c.question}</small>
                          </span>
                          {key ? (
                            // the design marks the card that holds the words: Your question on the
                            // Create page, Answers your question on the question-first page
                            <em>{mode === 'question' ? 'Answers your question' : 'Your question'}</em>
                          ) : (
                            <button type="button" aria-label={`Remove ${c.name}`} onClick={() => setOff((have) => new Set([...have, c.key]))}>
                              {X}
                            </button>
                          )}
                        </div>
                      )
                    })}
                  </div>
                  <div className="rt-qf-act">
                    <button className={`primary${ticked.size ? '' : ' off'}`} type="button" onClick={() => void build()}>
                      {mode === 'question' ? 'Build table and answer' : 'Build table'}
                    </button>
                    <span>
                      {ticked.size} documents · {kept.length} columns
                    </span>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    )
  }

  // ── sent with no documents: Clavia asks for them (screen 15) ────────────────
  if (stage === 'need-docs') {
    return (
      <div className="rt-create">
        <div className="rt-qf">
          {backLink}
          <div className="rt-qf-u">
            {text.trim() && <p>{text}</p>}
            {chipsRow(false)}
          </div>
          <div className="rt-qf-s1">
            <span className="rt-qi">{QUILL}</span>
            <div>
              <p className="rt-qf-l">{WHICH_DOCUMENTS_WORDS}</p>
              <div className="rt-qf-ask">
                <button
                  type="button"
                  onClick={() => setChips((have) => [...have, { name: '6 documents from the Repository', source: 'repository' }])}
                >
                  {REPOSITORY}
                  Supplier contracts
                  <small>Repository · 6 documents</small>
                </button>
                <button type="button" onClick={() => input.current?.click()}>
                  {UPLOAD}
                  Upload files
                  <small>From your computer</small>
                </button>
              </div>
            </div>
          </div>
        </div>
        {filePicker}
      </div>
    )
  }

  // ── the question-first page (screens 16-17) ─────────────────────────────────
  if (mode === 'question') {
    return (
      <div className="rt-create">
        <div className="rt-qf">
          {backLink}
          <h2 className="rt-qf-t">{QUESTION_TITLE}</h2>
          <p className="rt-cr-sub">{QUESTION_LINE}</p>
          <form
            className="rt-cr-box"
            onSubmit={(e) => {
              e.preventDefault()
              void sendQuestion(text)
            }}
          >
            <textarea
              rows={2}
              placeholder="For example: which NDAs renew in the next 90 days?"
              aria-label="Your question"
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
            <div className="rt-cr-foot">
              <span className="rt-qf-scope">
                <SearchGlyph />
                All sources
              </span>
              <button className="rt-cr-go" type="submit" aria-label="Send" disabled={!sendIsOn(text, []) || busy} aria-busy={busy || undefined}>
                {SEND}
              </button>
            </div>
          </form>
          <div className="rt-qf-ch">
            {EXAMPLE_QUESTIONS.map((q) => (
              <button key={q} type="button" disabled={busy} onClick={() => void sendQuestion(q)}>
                {q}
              </button>
            ))}
          </div>
        </div>
      </div>
    )
  }

  // ── the Create page with the template's chip and the + menu (screens 7-9) ───
  return (
    <div className="rt-create">
      <div className="rt-qf">
        {backLink}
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
            void sendCreate()
          }}
          onDragOver={(e) => {
            e.preventDefault()
            setOver(true)
          }}
          onDragLeave={() => setOver(false)}
          onDrop={onDrop}
        >
          {chipsRow(true)}
          <textarea
            rows={2}
            placeholder="Add the documents, and say what you need to know from them"
            aria-label="What you need to know"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault()
                void sendCreate()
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
                <div className="rt-tq-m" role="menu">
                  {PLUS_MENU_WAYS.map((w) => (
                    <button key={w.key} className="rt-cr-mrow" type="button" role="menuitem" data-tq={w.key} onClick={() => pick(w.key)}>
                      <span className="rt-cr-mic">{w.key === 'upload' ? UPLOAD : REPOSITORY}</span>
                      {w.label}
                    </button>
                  ))}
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
        {filePicker}
      </div>
    </div>
  )
}
