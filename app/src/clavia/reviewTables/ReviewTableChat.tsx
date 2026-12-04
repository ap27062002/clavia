// The chat column beside a review table (feat.review-table-chat, LB-1989): the header with the
// table's name and × Close chat, the first-open intro turn, the fixed sample answers with their
// underlined document citations, up to three suggestions under the latest answer, the question and
// offer cards, and the reading row with Stop.
//
// Its look is the prototype the book reads as a screens source
// (prototype/review-tables/review-tables.html, `aside.sx`): the same markup, words, order and icons,
// with the book's own corrections where the two differ — Stop stands on the reading row and no line
// promises table versions (`.loop/design.json` accepted B). The ask box is the app's own Composer
// (screen.composer.send), so Enter sends, Shift+Enter breaks the line and Send is greyed while there
// is nothing to send.
//
// Every read and write goes through app/src/data/reviewTables.ts, which answers from SAMPLE DATA:
// there is no backend (decided by Harshal Kotti, 2 Dec 2026).
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { toast } from 'sonner'
import Composer from '@/clavia/chat/Composer'
import {
  aReading,
  advanceChatReading,
  answerChatCard,
  answerInChat,
  applyChatChange,
  chatDocument,
  clearChatViewFilter,
  listChatTurns,
  readTheRestOf,
  reviewTablesVersion,
  sayInChat,
  startChatReading,
  startReadTheRest,
  stopChatReading,
  subscribeReviewTables,
  undoChatChange,
  type ChatAnswer,
  type ChatCard,
  type ChatChangeDone,
  type ChatChip,
  type ChatCitation,
  type ChatDocument,
  type ChatSeg,
  type ChatTurn,
  type ReadingRest,
  type ReviewTableReading,
  type ReviewTableRecord,
} from '@/data/reviewTables'

/** How long the reading row stands before the answer lands, as the design's own 900ms. */
const READING_MS = 900
/** How often the reading row's bar moves while it runs. */
const TICK_MS = 220

/** The step line's table mark, as the design draws it (`.sx-st`). */
const TableStep = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="4" y="5" width="16" height="14" rx="2" />
    <path d="M4 10h16M10 10v9" />
  </svg>
)

/** The × in the chat's header (`.sx-h button`). */
const CloseX = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
)

/** The ↳ before a suggestion, drawn as an icon (the design's accepted D row). */
const CornerDownRight = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M6 5v6a4 4 0 0 0 4 4h8M15 12l3 3-3 3" />
  </svg>
)

/** One paragraph of an answer: its plain words, its cited documents and its chips, in order. */
function Body({
  para,
  onCite,
  onChip,
}: {
  para: ChatSeg[]
  onCite: (c: ChatCitation) => void
  /** a which-ones chip opens its cell; Show all N clears the asker's own filter */
  onChip: (c: ChatChip) => void
}) {
  return (
    <p>
      {para.map((seg, i) =>
        typeof seg === 'string' ? (
          <span key={i}>{seg}</span>
        ) : 'documentId' in seg ? (
          <button key={i} className="sx-c" type="button" onClick={() => onCite(seg)}>
            {seg.text}
          </button>
        ) : (
          // a chip carries the value it matched, so the person can check the answer
          // (legal-review-chat.answer-which-ones.t.these-n)
          <button key={i} className="sx-chip" type="button" onClick={() => onChip(seg)}>
            {seg.text}
            {seg.value && <em>{seg.value}</em>}
          </button>
        ),
      )}
    </p>
  )
}

export default function ReviewTableChat({
  table,
  draft = '',
  onClose,
  onOpenDocument,
  onOpenCell,
  onTableChanged,
}: {
  table: ReviewTableRecord
  /**
   * Words the ask box starts holding, read once when the column mounts: the host keys this column on
   * it, so opening beside a document hands the box `About <document>: `
   * (feat.review-table-chat "Ask about this document (⌘J)").
   */
  draft?: string
  /** × Close chat: the table stays, the chat column goes (screen.review-table.show-chat). */
  onClose: () => void
  /** A citation's press: the document opens in the table's place, at the cited passage. */
  onOpenDocument: (doc: ChatDocument) => void
  /**
   * A which-ones chip's press: the table beside opens that document's cell
   * (legal-review-chat.answer-which-ones.t.these-n "each a chip that selects its cell").
   */
  onOpenCell?: (rowId: string, columnId: string) => void
  /** A chat change was made, so the table beside redraws from the one store. */
  onTableChanged: () => void
}) {
  const version = useSyncExternalStore(subscribeReviewTables, reviewTablesVersion)
  const [turns, setTurns] = useState<ChatTurn[]>([])
  const [reading, setReading] = useState<ReviewTableReading | null>(null)
  // the rest of a stopped reading, drawn beside it, so the stopped reading's own line stays
  // Stopped after N of M (legal-review-reading.stop.r.the-row-becomes-stopped-after, hp.one-reading-row)
  const [restRun, setRestRun] = useState<ReviewTableReading | null>(null)
  // what Read the other N counts and whether it is still offered (legal-review-reading.read-the-rest)
  const [rest, setRest] = useState<ReadingRest | null>(null)
  const [card, setCard] = useState<ChatCard | null>(null)
  const [change, setChange] = useState<ChatChangeDone | null>(null)
  const feed = useRef<HTMLDivElement>(null)

  const refresh = useCallback(async () => {
    setTurns(await listChatTurns(table.id))
  }, [table.id])

  useEffect(() => {
    void refresh()
  }, [refresh, version])

  useEffect(() => {
    const el = feed.current
    if (el) el.scrollTop = el.scrollHeight
  }, [turns, reading, card])

  // a reading runs while its answer is on its way, so the row moves; Stop keeps what it read
  useEffect(() => {
    if (!reading || reading.status !== 'running') return
    const t = setInterval(() => {
      void advanceChatReading(reading.id).then((r) => r && setReading(r))
    }, TICK_MS)
    return () => clearInterval(t)
  }, [reading])

  // the rest runs as its own row beside the stopped reading, which keeps its own line
  // (hp.one-reading-row, legal-review-reading.read-the-rest.r.a-second-press-reads-nothing-twice)
  useEffect(() => {
    if (!restRun || restRun.status !== 'running') return
    const t = setInterval(() => {
      void advanceChatReading(restRun.id).then((r) => r && setRestRun(r))
    }, TICK_MS)
    return () => clearInterval(t)
  }, [restRun])

  // on a stopped reading the row also offers Read the other N, counted as the rows stand at the press
  // (legal-review-reading.read-the-rest.t.read-the-other-n)
  useEffect(() => {
    if (!reading || reading.status !== 'stopped') {
      setRest(null)
      return
    }
    let live = true
    void readTheRestOf(reading.id).then((r) => {
      if (live) setRest(r)
    })
    return () => {
      live = false
    }
  }, [reading, version])

  // up to 3 suggestions stand under the latest answer only (legal-review-chat.offer-suggestions)
  let latest = -1
  for (let i = turns.length - 1; i >= 0; i -= 1) {
    if (turns[i]?.answer) {
      latest = i
      break
    }
  }

  const send = async (text: string) => {
    const words = text.trim()
    if (!words) return
    setCard(null)
    setChange(null)
    await sayInChat(table.id, words)
    await refresh()
    setReading(await startChatReading(table.id))
    window.setTimeout(async () => {
      const reply = await answerInChat(table.id, words)
      // a stopped reading keeps its row after the answer lands
      // (legal-review-reading.stop.r.the-row-becomes-stopped-after)
      setReading((r) => (r && r.status === 'stopped' ? r : null))
      if (reply?.answer.card) setCard(reply.answer.card)
      if (reply?.done) setChange(reply.done)
      await refresh()
      onTableChanged()
    }, READING_MS)
  }

  const stop = async () => {
    if (!reading) return
    setReading(await stopChatReading(reading.id))
  }

  // the rest is its own reading, so its own row carries Stop
  const stopRest = async () => {
    if (!restRun) return
    setRestRun(await stopChatReading(restRun.id))
  }

  // Read the other N: one new reading of the rest, drawn as the row the chat ticks; a second press
  // while that rest is running or read starts nothing
  // (legal-review-reading.read-the-rest.r.a-second-press-reads-nothing-twice)
  const readRest = async () => {
    if (!reading) return
    const next = await startReadTheRest(reading.id)
    if (next) setRestRun(next)
  }

  const answerCard = async (choice: number) => {
    if (!card) return
    const made = await answerChatCard(table.id, card, choice)
    setCard(null)
    if (made) setChange(made)
    await refresh()
    onTableChanged()
  }

  const undo = async () => {
    if (!change) return
    await undoChatChange(table.id, change)
    setChange(null)
    await refresh()
    onTableChanged()
  }

  const openCitation = async (c: ChatCitation) => {
    const doc = await chatDocument(c.documentId)
    if (doc) onOpenDocument(doc)
  }

  /**
   * A chip's press: a which-ones chip opens its document's cell in the table beside; Show all N
   * clears the asker's own view filter and says so
   * (legal-review-chat.answer-which-ones.t.these-n, legal-review-view.change-from-chat.r.show-all-…).
   */
  const pressChip = (c: ChatChip) => {
    if (c.showAll) {
      void clearChatViewFilter(table.id).then(async () => {
        setChange(null)
        await refresh()
        onTableChanged()
      })
      return
    }
    if (c.rowId && c.columnId) onOpenCell?.(c.rowId, c.columnId)
  }

  return (
    <aside className="sx" aria-label="Chat">
      <div className="sx-h">
        <b>{table.name}</b>
        <button type="button" aria-label="Close chat" data-tip="Close chat" onClick={onClose}>
          <CloseX />
        </button>
      </div>

      <div className="sx-f" ref={feed}>
        {turns.map((turn, i) =>
          turn.who === 'me' ? (
            <div className="sx-u" key={turn.id}>
              {turn.text}
            </div>
          ) : (
            <div className="sx-a" key={turn.id}>
              <div className="sx-st">
                <TableStep />
                {turn.answer?.step}
              </div>
              {turn.answer?.body.map((para, p) => (
                <Body key={p} para={para} onCite={openCitation} onChip={pressChip} />
              ))}
              {turn.answer?.action && (
                <button className="sx-act" type="button" onClick={() => toast.info('Review mode opens with its own ticket.')}>
                  {turn.answer.action}
                </button>
              )}
              {i === latest && turn.answer && turn.answer.suggestions.length > 0 && (
                <div className="sx-sg">
                  <small>Suggestions</small>
                  {turn.answer.suggestions.slice(0, 3).map((s) => (
                    <button key={s} type="button" onClick={() => void send(s)}>
                      <span>
                        <CornerDownRight />
                      </span>
                      {s}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ),
        )}

        {reading && reading.status !== 'done' && (
          <div className="sx-a">
            <div className={`sx-st run${reading.status === 'stopped' ? ' stopped' : ''}`}>
              <i />
              {reading.status === 'running' ? 'Reading the table…' : `Stopped after ${reading.done} of ${reading.total}`}
            </div>
            <div className="sx-bar">
              <span className="sx-bp">
                <i style={{ width: `${reading.total ? Math.round((reading.done / reading.total) * 100) : 0}%` }} />
              </span>
              <span className="sx-bn">
                {reading.done} of {reading.total}
              </span>
              {reading.status === 'running' && (
                <button className="sx-stop" type="button" onClick={() => void stop()}>
                  Stop
                </button>
              )}
              {reading.status === 'stopped' && rest?.offered && (
                <button className="sx-stop" type="button" onClick={() => void readRest()}>
                  Read the other {rest.count}
                </button>
              )}
            </div>
          </div>
        )}

        {/* the rest runs beside the stopped reading, whose own line stays Stopped after N of M
            (legal-review-reading.read-the-rest.r.a-second-press-reads-nothing-twice, hp.one-reading-row) */}
        {restRun && restRun.status !== 'done' && (
          <div className="sx-a">
            <div className={`sx-st run${restRun.status === 'stopped' ? ' stopped' : ''}`}>
              <i />
              {restRun.status === 'running' ? 'Reading the table…' : `Stopped after ${restRun.done} of ${restRun.total}`}
            </div>
            <div className="sx-bar">
              <span className="sx-bp">
                <i style={{ width: `${restRun.total ? Math.round((restRun.done / restRun.total) * 100) : 0}%` }} />
              </span>
              <span className="sx-bn">
                {restRun.done} of {restRun.total}
              </span>
              {restRun.status === 'running' && (
                <button className="sx-stop" type="button" onClick={() => void stopRest()}>
                  Stop
                </button>
              )}
            </div>
          </div>
        )}

        {card && (
          <div className="sx-card" role="group" aria-label={card.question}>
            <p className="sx-cq">{card.question}</p>
            {/* the offer card shows the column's name and prompt, both editable
                (legal-review-column.offer-from-a-question.r.a-typed-question-needing-a-column-gets-the-offer-card) */}
            {card.name !== undefined && (
              <input
                className="sx-cin"
                aria-label="Column name"
                value={card.name}
                onChange={(e) => setCard({ ...card, name: e.target.value })}
              />
            )}
            {card.prompt !== undefined && (
              <input
                className="sx-cin"
                aria-label="Column prompt"
                value={card.prompt}
                onChange={(e) => setCard({ ...card, prompt: e.target.value })}
              />
            )}
            {card.options.map((o, i) => (
              <button key={o.label} className="sx-copt" type="button" onClick={() => void answerCard(i)}>
                {o.label}
                {o.recommended && <span className="sx-rec">Recommended</span>}
              </button>
            ))}
          </div>
        )}

        {change && (
          <div className="sx-done" role="status">
            {/* a view change by chat says so with Undo (legal-review-view.change-from-chat.r.filter-value-…,
                legal-review-chat.answer-which-ones.t.filtered-to-n) */}
            {change.kind === 'add-column'
              ? 'The column was added.'
              : change.kind === 'filter'
                ? 'The table was filtered.'
                : 'The new documents were added.'}
            <button type="button" onClick={() => void undo()}>
              Undo
            </button>
          </div>
        )}
      </div>

      <div className="sx-d">
        <Composer
          // the box is keyed on the draft: opening beside a document hands it its opening words
          key={draft}
          className="sx-ask"
          // the box's own bar carries + Add and Send; Auto stands on the row under it, as the app's
          // own model chooser draws it (screen.composer.model-chooser)
          modelPicker
          initialText={draft}
          placeholder="Ask about the table, or tell Clavia what to change…"
          ariaLabel="Message"
          onSend={(text) => {
            void send(text)
          }}
        />
      </div>
    </aside>
  )
}
