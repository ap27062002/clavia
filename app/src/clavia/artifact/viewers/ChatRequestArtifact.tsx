// The request beside a Submit with AI chat (the prototype's rqRender, proto:src/intake-ai.js).
// It is open from the moment the chat opens: empty ("Your request takes shape here") until the
// agent's first update_draft makes the draft, then filled in as the agent learns more.
//
// The card is the backend's, not this screen's. `Legal Intake | Show Request` runs on every
// update_draft and again on Submit, works out the whole card and stores it on the request as
// `legal_request.view`: the status line, title, summary, the rows the request type shows, what
// legal still needs, and the button with its label and parameters. This draws that as given
// and words nothing of its own, so the card here and the one the platform chat opens can
// never disagree. The read stays fresh through useChatDraftRefresh (realtime event, then the
// reply-end and while-busy reads).
//
// Submit calls Create Request with the view's own `submit.params` (through the gated wrapper,
// LB-108), then reads the row again: Show Request has turned the button into "Open RQ-…".
//
// A row the view marks with `edit` is drawn as an input of its kind, the Details tab's own
// controls: a choice as FieldPicker, a date as our calendar, text and numbers as FieldText
// (LB-425). Every other row of a draft is too, from `cardEditOf`'s own map of the row keys
// Show Request does not mark yet (the counterparty's register facts, the deal, the contact and
// the document's blanks); only the files rows stay text. Only for the person who started the
// request, and only while it is a draft; every row for anybody else stays text. A change saves
// through Update Draft with `byForm`, then the row is read again, as after Submit.
//
// LB-559: the working card stands in the card's place on two waits, as the prototype's rqWork
// draws it. Building your request, while the agent answers and the draft has no type yet; and
// Sending <title> to legal, from Submit until the row is read again. A failed Submit turns its
// step red, with Try again (the same Create Request) and Close (back to the card).
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { useArtifactStore } from '@/clavia/artifact/artifactStore'
import { CLOSE_D, CONTRACT_D, EXPAND_D, Ic } from '@/clavia/artifact/components/icons'
import { useAssistantBridge } from '@/clavia/assistant/assistantBridge'
import { useChatDraft, useChatDraftLoading, useChatDraftReread } from '@/clavia/assistant/useChatDraft'
import { RingNote } from '@/clavia/shared/Ring'
import { RunCard } from '@/clavia/shared/WorkingCard'
import { WAIT, buildWork, submitSub, submitWork, templateOf, type Work } from '@/clavia/shared/waitCards'
import { FINISH_GONE_MS, runWork, startRun, type WorkRun } from '@/clavia/shared/workingSteps'
import salesforce from '@/clavia/icons/brand/salesforce.svg'
import { CellPick, FieldPicker, FieldText, useDatePicker } from '@/clavia/intake/common'
import {
  cardEditCurrent,
  cardEditOf,
  cardNumberOf,
  choiceCode,
  dayToMs,
  failureMessage,
  mayEditCard,
  msToDay,
  msToWords,
  useCreateRequest,
  useSignedInUser,
  useUpdateDraftCard,
  type CardEdit,
  type CardRow,
  type IntakeCardView,
  wordsToMs,
} from '@/data'

/** a small icon at its own size; the canvas's Ic is fixed at the header's */
const Sm = ({ d, size }: { d: string; size: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" dangerouslySetInnerHTML={{ __html: d }} />
)
const DONE_D = '<path d="m5.5 12.5 4 4 9-9.5"/>'
const CLIP_D = '<path d="M20.5 11.5 12.6 19.4a5 5 0 0 1-7.1-7.1l8-8a3.3 3.3 0 0 1 4.7 4.7l-8 8a1.7 1.7 0 0 1-2.4-2.4l7.3-7.3"/>'
const REG_D = '<path d="M4 20.5h16M5.5 20.5V10M18.5 20.5V10M9.5 20.5V10M14.5 20.5V10M3.5 10h17L12 3.5z"/>'
const WEB_D = '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17"/><path d="M12 3.5c2.4 2.7 2.4 14.3 0 17M12 3.5c-2.4 2.7-2.4 14.3 0 17"/>'
/** where a filled value came from, as the prototype marks it: the register, the web or Salesforce */
function Source({ s }: { s: CardRow['source'] }) {
  if (!s?.kind) return null
  return (
    <span className="rqb-src" title={s.label}>
      {s.kind === 'crm' ? <img src={salesforce} alt="" /> : <Sm d={s.kind === 'register' ? REG_D : WEB_D} size={12} />}
    </span>
  )
}

/** the request's icon, for the chat header's way back to this panel */
export const CHAT_REQUEST_D = '<path d="M7 3.5h7l4 4v13H7z"/><path d="M14 3.5v4h4"/><path d="M10 12h5M10 15.5h5"/>'

/** Submit with AI's Submit, while it runs: the card's words and its run (LB-559). */
type Submitting = { requestId: string; work: Work; run: WorkRun }

/** Submit, and what it waits on: Create Request with the view's own requestId, then the row
 *  read again, which brings "Open RQ-…". `show` gets the card's state; the run it answers is
 *  done or failed, never left turning. */
function useSubmit(view: IntakeCardView | undefined, from: string | undefined, show: (s: Submitting | null) => void) {
  const reread = useChatDraftReread()
  const { createRequest } = useCreateRequest()
  const hold = useRef<ReturnType<typeof setTimeout>>(undefined)
  useEffect(() => () => clearTimeout(hold.current), [])
  return async (after?: Submitting) => {
    // Try again submits the request the card names, whatever the panel shows by then
    const requestId = after?.requestId ?? (typeof view?.submit?.params?.requestId === 'string' ? view.submit.params.requestId : undefined)
    if (!requestId) return void toast.error('The request was not submitted. Try again.')
    const startsFrom = view?.sections?.flatMap((x) => x.rows ?? []).find((row) => /^starts from$/i.test(row.label ?? ''))?.text
    let work = after?.work ?? submitWork({ title: view?.title ?? null, number: null, from: from ?? null, template: templateOf(startsFrom) })
    const count = work.steps.length
    const end = await runWork(
      async (reached) => {
        const made = await createRequest({ requestId })
        // the number it was given is the first step's result, and leads the line under the title
        work = {
          ...work,
          sub: made.number ? submitSub(made.number, from ?? null) : work.sub,
          steps: work.steps.map((x, i) => (i === 0 ? { ...x, meta: made.number ?? x.meta } : x)),
        }
        reached(count - 1)
        await reread()
      },
      (run) => show({ requestId, work, run }),
      // Create Request says when it is done, so Creating the request stays until it does
      { count, beatMs: WAIT.submit.beatMs, after: after?.run, hold: true, why: (e) => failureMessage(e, 'The request was not submitted. Try again.') },
    )
    if (end.done) hold.current = setTimeout(() => show(null), FINISH_GONE_MS)
    else void reread()
  }
}

function SubmitButton({ view, busy, onSubmit }: { view: IntakeCardView | undefined; busy: boolean; onSubmit: () => void }) {
  const navigate = useNavigate()
  const submit = view?.submit
  const open = submit?.open?.number
  // before the first draft: the button as the empty card shows it, waiting
  if (!submit)
    return (
      <button className="xp-btn rqa-submit" type="button" disabled>
        Submit Request
      </button>
    )
  return (
    <button
      className={`xp-btn rqa-submit${open ? ' is-done' : ''}`}
      type="button"
      // busy from the click until the card goes, so a second click sends nothing
      disabled={!open && (!submit.enabled || !submit.params || busy)}
      onClick={() => (open ? navigate(`/intake/${open}`) : onSubmit())}
    >
      {open && (
        <span className="rqa-submit-ic">
          <Sm d={DONE_D} size={13} />
        </span>
      )}
      {submit.label}
    </button>
  )
}

/** Building your request, while the agent reads the first message (LB-559): paced from when
 *  the card first showed; it goes when the reply ends or the draft has a type. */
function BuildCard() {
  const [run] = useState(() => startRun(Date.now()))
  return (
    <div className="rqart rqart-wc">
      <RunCard work={buildWork(null)} run={run} beatMs={WAIT.build.beatMs} slow={WAIT.build.slow} />
    </div>
  )
}

/** a date row's value as the control that changes it: our calendar, as the Details tab's Due */
function DateEdit({ row, edit, busy, shown, onSave }: { row: CardRow; edit: CardEdit; busy: boolean; shown: ReactNode; onSave: (day: string) => void }) {
  const current = cardEditCurrent(row, edit)
  // a document's date blank is sent in words, as the document reads it; every other date as YYYY-MM-DD
  const picker = useDatePicker(edit.words ? wordsToMs(current) : dayToMs(current), (ms) => {
    const day = edit.words ? msToWords(ms) : msToDay(ms)
    if (day !== current) onSave(day)
  })
  return (
    <>
      <CellPick disabled={busy} label={`${row.label ?? 'Date'}. Change`} onClick={picker.open}>
        {shown}
      </CellPick>
      {picker.picker}
    </>
  )
}

/** a row marked `edit`, drawn as an input of its kind; the value it sends is the view's own option value */
function EditValue({ row, edit, busy, onSave }: { row: CardRow; edit: CardEdit; busy: boolean; onSave: (value: string | boolean | number) => void }) {
  const empty = row.empty || row.text == null || row.text === ''
  const shown = empty ? <span className="rqv-none">Empty</span> : row.text
  if (edit.input === 'date') return <DateEdit row={row} edit={edit} busy={busy} shown={shown} onSave={onSave} />
  if (edit.input === 'text' || edit.input === 'number') {
    const current = cardEditCurrent(row, edit) ?? ''
    return (
      <FieldText
        value={empty ? '' : current}
        label={row.label ?? 'Value'}
        placeholder="Empty"
        // a text value is free words (a purpose, an address): it wraps in the box rather than
        // scrolling sideways on one line (LB-588); a number stays one line
        multiline={edit.input === 'text'}
        busy={busy}
        // TextMenu trims and offers no Save for an empty value
        onSave={(v) => {
          if (v === current) return
          if (edit.input === 'text') return onSave(v)
          const n = cardNumberOf(v)
          if (n === null) return void toast.error(`${row.label ?? 'The value'} must be a number.`)
          onSave(n)
        }}
      />
    )
  }
  const options = edit.options ?? []
  return (
    <FieldPicker
      cell
      value={choiceCode(row.value)}
      display={row.text}
      options={options.map((o) => ({ code: choiceCode(o.value), label: o.label }))}
      placeholder="Empty"
      disabled={busy}
      onPick={(code) => {
        const picked = options.find((o) => choiceCode(o.value) === code)
        if (picked && code !== choiceCode(row.value)) onSave(picked.value)
      }}
    />
  )
}

function Card({ view, editable, building }: { view: IntakeCardView | undefined; editable: boolean; building: boolean }) {
  const { save, isPending } = useUpdateDraftCard()
  const reread = useChatDraftReread()
  const draftLoading = useChatDraftLoading()
  // the row being saved, so it reads as busy while every input waits
  const [saving, setSaving] = useState<string | null>(null)
  const change = async (row: CardRow, edit: CardEdit, value: string | boolean | number) => {
    if (!view?.requestId) return
    setSaving(row.key)
    try {
      await save({ requestId: view.requestId, field: edit.field, value, base: edit.base })
      await reread()
    } catch (e) {
      toast.error(failureMessage(e, `${row.label ?? 'The change'} was not saved. Try again.`))
      void reread()
    } finally {
      setSaving(null)
    }
  }
  const busy = isPending || saving !== null

  // no draft yet, or a draft with no type: Building your request while the agent answers
  // (LB-559), else the empty card, in the view's words once there is one
  if ((!view || view.state === 'empty') && building) return <BuildCard />
  // a saved chat's draft still on its first read: the ring, not the empty card (LB-571)
  if (!view && draftLoading)
    return (
      <div className="rqart">
        <RingNote label="Loading the request…" />
      </div>
    )
  if (!view || view.state === 'empty')
    return (
      <div className="rqart">
        <div className="rqb-empty">
          <div className="rqb-ghost">
            {['w60', 'w90', 'w75', 'w40', 'w85', 'w55'].map((w) => (
              <i key={w} className={w} />
            ))}
          </div>
          <b>{view?.empty?.title ?? 'Your request takes shape here'}</b>
          <p>{view?.empty?.text ?? 'As you talk, the details fill in: who it is with, the deal, the dates, and what legal still needs.'}</p>
        </div>
      </div>
    )

  return (
    <div className="rqart">
      <article className="rqb-page">
        {view.status?.text && (
          <div className={`rqa-status${view.status.kind === 'draft' ? ' is-draft' : ''}`}>
            <span className="rqa-status-dot" />
            {view.status.text}
          </div>
        )}
        {view.title && <h2 className="rqb-title">{view.title}</h2>}
        {view.summary && <p className="rqb-sum">{view.summary}</p>}
        {(view.sections ?? []).map((sec) => (
          <section key={sec.id} className="rqv">
            {sec.title && <h3 className="rqv-h">{sec.title}</h3>}
            <div className="rqv-rows">
              {(sec.rows ?? []).map((row) => {
                const empty = row.empty || row.text == null || row.text === ''
                const edit = editable ? cardEditOf(row) : null
                return (
                  <div key={row.key} className={`rqd-c rqb-row${empty ? ' is-wait' : ''}`} aria-busy={saving === row.key || undefined}>
                    <span className="rqd-l">{row.label}</span>
                    <span className="rqd-v">
                      {edit ? (
                        <EditValue row={row} edit={edit} busy={busy} onSave={(v) => void change(row, edit, v)} />
                      ) : empty ? (
                        'Empty'
                      ) : (
                        row.text
                      )}
                      {!empty && <Source s={row.source} />}
                    </span>
                  </div>
                )
              })}
            </div>
          </section>
        ))}
        {view.need?.title && (
          <section className="rqb-need">
            <span className="rqb-need-ic">
              <Sm d={CLIP_D} size={15} />
            </span>
            <span className="rqb-need-t">
              <b>{view.need.title}</b>
              {view.need.text && <span>{view.need.text}</span>}
            </span>
          </section>
        )}
      </article>
    </div>
  )
}

/** The panel: the request's name, Submit, full screen and close, and the card. No comment button (LB-315). */
export default function ChatRequestArtifact() {
  const expanded = useArtifactStore((s) => s.expanded)
  const { close, setExpanded } = useArtifactStore.getState()
  const draft = useChatDraft()
  const view = draft?.view
  const me = useSignedInUser()
  const agentBusy = useAssistantBridge((s) => s.busy)
  const [submitting, setSubmitting] = useState<Submitting | null>(null)
  const submit = useSubmit(view, me.name, setSubmitting)
  return (
    <div className="deck-view" data-kind="request" data-banner="false">
      <header className="deck-top">
        <div className="deck-top-l">
          <div className="deck-title">
            <span className="deck-title-name">{view?.title ?? 'New request'}</span>
          </div>
        </div>
        <div className="deck-top-actions">
          <SubmitButton view={view} busy={!!submitting} onSubmit={() => void submit()} />
          <button className="icon-btn icon-btn-canvas" type="button" aria-label={expanded ? 'Exit full screen' : 'Full screen'} title={expanded ? 'Exit full screen' : 'Full screen'} onClick={() => setExpanded(!expanded)}>
            <Ic d={expanded ? CONTRACT_D : EXPAND_D} />
          </button>
          <button className="icon-btn icon-btn-canvas" type="button" aria-label="Close" title="Close" onClick={close}>
            <Ic d={CLOSE_D} />
          </button>
        </div>
      </header>
      <div className="artifact-shell" data-readonly="false">
        {submitting ? (
          <div className="rqart rqart-wc">
            <RunCard
              work={submitting.work}
              run={submitting.run}
              beatMs={WAIT.submit.beatMs}
              slow={WAIT.submit.slow}
              onRetry={() => void submit(submitting)}
              onClose={() => setSubmitting(null)}
            />
          </div>
        ) : (
          <Card view={view} editable={mayEditCard(view, me, draft)} building={agentBusy} />
        )}
      </div>
    </div>
  )
}
