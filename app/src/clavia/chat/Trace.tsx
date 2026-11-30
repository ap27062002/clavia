// What the assistant did before it answered (the reference's trace.js). Open
// while the turn runs, folded behind one line once the answer lands — it is
// evidence, not the reply — and the summary says how many kinds of work there
// were, in the tense they are in.
//
// A template flow's reply (kind 'template') reads the design's way: the line leads with "Reasoned over the
// results · …", and each step names what it did and, after a middle dot, its result
// (conv.template-drafting.r.working-steps-name-what-and-the-result). Every other chat is drawn as before.
import { useLayoutEffect, useRef } from 'react'
import { ClaviaQuill } from '@/clavia/Quill'
import { DOING, Glyph, SOURCES } from '@/clavia/chat/sources'
import type { TraceKind, TraceRow, TraceStep } from '@/clavia/chat/types'

function Row({ row }: { row: TraceRow & { source: NonNullable<TraceRow['source']> } }) {
  return (
    <div className="trow">
      <span className="trow-ico">
        <Glyph source={row.source} cls="row-ico" />
      </span>
      <span className="trow-title">{row.title}</span>
      {row.meta && <span className="trow-meta">{row.meta}</span>}
    </div>
  )
}

function Step({ step, fresh, kind }: { step: TraceStep; fresh: boolean; kind?: TraceKind }) {
  const rows = step.rows ?? []
  const count = step.running ? null : step.count ?? (rows.length > 1 ? `${rows.length} results` : null)
  const cls = `step${step.running ? ' step-running' : ''}${rows.length ? '' : ' step-line'}${fresh ? ' step-new' : ''}`
  return (
    <div className={cls}>
      <div className="step-head">
        <span className="step-mark">
          <Glyph source={step.source} cls="step-ico" />
        </span>
        <span className="step-query">{step.query}</span>
        {count && <span className="step-count">{kind === 'template' ? `· ${count}` : count}</span>}
      </div>
      {/* one result is a fact, not a list — a card around it is packaging */}
      {rows.length === 1 ? (
        <div className="step-one">
          <span className="trow-ico">
            <Glyph source={rows[0]!.source ?? step.source} cls="row-ico" />
          </span>
          <span className="trow-title">{rows[0]!.title}</span>
          {rows[0]!.meta && <span className="trow-meta">{rows[0]!.meta}</span>}
        </div>
      ) : rows.length ? (
        <div className="step-rows">
          {rows.map((r, i) => (
            <Row key={i} row={{ ...r, source: r.source ?? step.source }} />
          ))}
        </div>
      ) : null}
    </div>
  )
}

export function traceSummary(steps: TraceStep[], busy: boolean, kind?: TraceKind) {
  const seen: string[] = []
  for (const s of steps) {
    if (kind === 'template' && s.source === 'think') continue
    const src = SOURCES[s.source] ?? SOURCES.web
    const verb = (busy && s.running && DOING[src.verb]) || src.verb
    const k = `${verb} ${src.label}`
    if (!seen.includes(k)) seen.push(k)
  }
  if (kind === 'template') {
    // the design's "Reasoned over the results · …" line: the reasoning leads, whatever else the steps did follows
    const think = SOURCES.think
    const thinking = busy && steps.some((s) => s.source === 'think' && s.running)
    seen.unshift(`${(thinking && DOING[think.verb]) || think.verb} ${think.label}`)
  }
  // a label, not an inventory — past two it says how many more
  return seen.length <= 2 ? seen.join(' · ') : `${seen.slice(0, 2).join(' · ')} · +${seen.length - 2} more`
}

export default function Trace({
  steps,
  open,
  busy,
  onToggle,
  seenCount,
  kind,
}: {
  steps: TraceStep[]
  open: boolean
  busy: boolean
  onToggle: (open: boolean) => void
  /** Steps already shown once; later ones get the arrival animation. */
  seenCount: number
  kind?: TraceKind
}) {
  const body = useRef<HTMLDivElement>(null)
  // height is animated, so it has to be a number, measured once laid out
  useLayoutEffect(() => {
    const el = body.current
    if (el) el.style.height = open ? `${el.scrollHeight}px` : '0px'
  })

  return (
    <div className="trace" data-open={String(open)}>
      <button className="trace-head" type="button" aria-expanded={open} onClick={() => onToggle(!open)}>
        {busy && <ClaviaQuill tone="paper" state="work" className="trace-load" />}
        {traceSummary(steps, busy, kind)}
        <span className="caret" aria-hidden="true" />
      </button>
      <div className="trace-body" ref={body}>
        {steps.map((s, i) => (
          <Step key={i} step={s} fresh={i >= seenCount} kind={kind} />
        ))}
      </div>
    </div>
  )
}
