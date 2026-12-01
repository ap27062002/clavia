// Area D — waiting suggestions drawn over the wording the way Word shows tracked changes: the words a change
// deletes struck through in place, and a mark in the margin with the words it inserts; pointing at a mark shows
// who made it and when, and opening it offers Accept and Reject to the owner or a Legal Admin in Clavia mode
// (legal-template-suggestion.r.shown-as-word-shows-tracked-changes, r.who-sees-the-marks,
// legal-template-suggestion.accept, .reject). Seen by everyone who can see the draft, whoever made it.
// The wording is area C's; this layer only reads its paragraphs (data-block-id) and never writes into them.
//
// A server template (LB-1548): a suggestion is a tracked change in the draft's doc, read off its markdown
// (dec.2026-11-30.a-suggestion-lives-only-as-a-tracked-change), and Accept / Reject go to Legal Template | Manage
// (api/reviewServer.ts). The wording itself draws its marks in place, inserted and struck (area C, LB-1491), so this
// layer lights nothing there and keeps the margin marks with Accept and Reject.
// A template only the store holds keeps its store suggestions.
import { useCallback, useEffect, useLayoutEffect, useMemo, useState } from 'react'
import { createPortal } from 'react-dom'
import { personName, useTemplateStore } from '@/clavia/data/templateStore'
import { Face } from '@/clavia/shared/Face'
import {
  STANDING_WORDS,
  acceptSuggestion,
  rejectSuggestion,
  settleAllFrom,
  suggestionStanding,
  type SuggestionWithText,
} from '@/clavia/templates/api/review'
import { docBlocksOf, useServerDrafts } from '@/clavia/templates/api/editorDoc'
import { settleSuggestion, suggestionsInDoc } from '@/clavia/templates/api/reviewServer'
import { usePage } from '@/clavia/templates/page/context'
import { blockEl, light, rangeIn, sayError, whenFull, whenShort } from '@/clavia/templates/page/review/reviewUi'
import { maySeeDraft } from '@/clavia/templates/who'
import '@/clavia/templates/page/review/review.css'

/** where a mark sits; `room` is how wide it may be, and a narrow margin gets the compact mark */
type Place = { top: number; left: number; hidden: boolean; room: number }

/** "Matt Rivera via Clavia" for a change asked of Clavia (legal-template-suggestion.r.a-change-asked-of-clavia-carries-both-names). */
export const authorLabel = (name: string, viaClavia: boolean) => (viaClavia ? `${name} via Clavia` : name)

/** One waiting suggestion as the marks draw it, from the store or from the draft's doc. */
interface Mark {
  id: string
  /** the page's paragraph */
  blockId: string
  insert?: string
  delete?: string
  /** where its words sit in the paragraph, when known */
  at?: number
  /** the words lit in the wording: the struck words (store) or the words put in (server, whose struck words are not shown) */
  lit?: string
  name: string
  viaClavia: boolean
  /** ISO, when known */
  when?: string
  /** one author's marks are settled together by Accept all / Reject all */
  author: string
  /** "The text changed since this was suggested" and the rest, when the source works it out */
  note?: string
  off?: boolean
  mayAct: boolean
  settle: (to: 'accept' | 'reject', all: boolean) => Promise<unknown>
}

/** The marks: a server template's from its doc (LB-1548), else the store's. */
export default function SuggestionMarks() {
  const { serverRead } = usePage()
  return serverRead ? <ServerMarks /> : <StoreMarks />
}

function StoreMarks() {
  const { t, viewer, viewing, can } = usePage()
  const all = useTemplateStore((s) => s.suggestions)
  const people = useTemplateStore((s) => s.people)
  // anyone who sees only the published version sees none; an older version on show has other words
  const sees = maySeeDraft(t, viewer.person) && !viewing
  const maySettle = can('suggestion-settle')
  const marks = useMemo<Mark[]>(() => {
    if (!sees) return []
    return (all.filter((s) => s.templateId === t.id && s.state === 'waiting') as SuggestionWithText[]).map((s) => {
      const standing = suggestionStanding(s, t.blocks)
      return {
        id: s.id,
        blockId: s.change.blockId,
        insert: s.change.insert,
        delete: s.change.delete,
        at: s.change.at,
        lit: s.change.delete,
        name: personName({ people }, s.authorId),
        viaClavia: s.viaClavia,
        when: s.madeOn,
        author: s.authorId,
        ...(standing !== 'ok' ? { note: STANDING_WORDS[standing] } : {}),
        off: standing === 'gone',
        mayAct: maySettle,
        settle: (to, every) => (every ? settleAllFrom(t.id, s.authorId, to === 'accept' ? 'accepted' : 'rejected') : to === 'accept' ? acceptSuggestion(s.id) : rejectSuggestion(s.id)),
      }
    })
  }, [all, people, t.id, t.blocks, sees, maySettle])
  return <Marks marks={marks} />
}

const isoOf = (ms: string) => (/^\d+$/.test(ms) ? new Date(Number(ms)).toISOString() : undefined)

function ServerMarks() {
  const { t, serverRead, viewing, can } = usePage()
  // who sees the draft sees the marks (legal-template-suggestion.r.who-sees-the-marks); an older version has none
  const sees = !!serverRead?.rights?.seeDraft && !viewing
  const maySettle = can('suggestion-settle')
  // read again each time the wording is read or typed (t.blocks) or its read lands
  const wording = useServerDrafts((s) => s.wording[t.id])
  const blocks = t.blocks
  const marks = useMemo<Mark[]>(() => {
    void wording
    void blocks
    if (!sees) return []
    // PM: "The text changed since this was suggested" needs the paragraph's words when the change was made, which the
    // mark does not carry; nothing is shown for it on a server template yet (a finding)
    return suggestionsInDoc(docBlocksOf(t.id)).map((s) => ({
      id: s.id,
      blockId: s.pageId,
      insert: s.insert,
      delete: s.delete,
      // the wording draws the marks in place (WordingEditor paintMarked, LB-1491): nothing more is lit
      name: s.name || 'Someone',
      viaClavia: s.viaClavia,
      when: isoOf(s.at),
      author: s.by,
      // Manage finds a suggestion by its author: a mark that names none cannot be settled from here
      mayAct: maySettle && !!s.by,
      settle: (to, every) => settleSuggestion(t.id, s, to, every),
    }))
  }, [t.id, blocks, sees, maySettle, wording])
  return <Marks marks={marks} litAs="ins" />
}

/** `litAs`: how the lit words look: struck (the words a change takes out) or underlined (the words it puts in). */
function Marks({ marks: waiting, litAs = 'del' }: { marks: Mark[]; litAs?: 'del' | 'ins' }) {
  const hl = `tpl-sugg-${litAs}`
  const { t, sheet } = usePage()
  const [places, setPlaces] = useState<Record<string, Place>>({})
  const [openId, setOpenId] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  const layout = useCallback(() => {
    const root = sheet.current
    if (!root || !waiting.length) {
      light(hl, [])
      setPlaces((p) => (Object.keys(p).length ? {} : p))
      return
    }
    const scroller = (root.closest('.mx-tpl-doc') as HTMLElement | null) ?? root.parentElement ?? root
    const box = scroller.getBoundingClientRect()
    const doc = root.getBoundingClientRect()
    const ranges: Range[] = []
    const next: Record<string, Place> = {}
    const perBlock: Record<string, number> = {}
    for (const s of waiting) {
      const el = blockEl(root, s.blockId)
      if (!el) continue
      if (s.lit) {
        const r = rangeIn(el, s.lit, s.at)
        if (r) ranges.push(r)
      }
      const k = (perBlock[s.blockId] = (perBlock[s.blockId] ?? 0) + 1)
      const top = el.getBoundingClientRect().top + (k - 1) * 30
      // the margin right of the page, inside the wording's scroller; when it is too narrow, a compact mark in the page's own margin
      const room = Math.min(220, box.right - doc.right - 22)
      next[s.id] = { top, left: room >= 90 ? doc.right + 8 : doc.right - 40, hidden: top < box.top - 4 || top > box.bottom - 24, room }
    }
    light(hl, ranges)
    setPlaces((p) => (JSON.stringify(p) === JSON.stringify(next) ? p : next))
  }, [sheet, waiting, hl])

  useLayoutEffect(() => {
    layout()
    const raf = requestAnimationFrame(layout)
    return () => cancelAnimationFrame(raf)
  }, [layout, t.blocks])
  useEffect(() => {
    const again = () => requestAnimationFrame(layout)
    addEventListener('scroll', again, true)
    addEventListener('resize', again)
    const ro = typeof ResizeObserver === 'function' && sheet.current ? new ResizeObserver(again) : null
    if (ro && sheet.current) ro.observe(sheet.current)
    return () => {
      removeEventListener('scroll', again, true)
      removeEventListener('resize', again)
      ro?.disconnect()
    }
  }, [layout, sheet])
  useEffect(() => () => light(hl, []), [hl])
  useEffect(() => {
    if (!openId) return
    const key = (e: KeyboardEvent) => e.key === 'Escape' && setOpenId(null)
    const away = (e: MouseEvent) => {
      const el = e.target as HTMLElement
      if (!el.closest('.tpl-sg-card') && !el.closest('.tpl-sg-mark')) setOpenId(null)
    }
    addEventListener('keydown', key)
    addEventListener('mousedown', away)
    return () => {
      removeEventListener('keydown', key)
      removeEventListener('mousedown', away)
    }
  }, [openId])

  if (!waiting.length) return null

  const settle = async (run: () => Promise<unknown>) => {
    if (busy) return
    setBusy(true)
    try {
      await run()
      setOpenId(null)
    } catch (e) {
      // r.a-suggestion-already-settled: the first answer stands, and the mark goes from this screen with it
      sayError(e, 'That did not go through. Try again.')
      setOpenId(null)
    } finally {
      setBusy(false)
    }
  }

  const open = waiting.find((s) => s.id === openId)
  const openAt = open ? places[open.id] : undefined
  const host = document.querySelector('.cv-app') ?? document.body

  return createPortal(
    <>
      {waiting.map((s) => {
        const at = places[s.id]
        if (!at || at.hidden) return null
        const who = authorLabel(s.name, s.viaClavia)
        return (
          <button
            key={s.id}
            className={`tpl-sg-mark${s.off ? ' is-off' : ''}${at.room < 90 ? ' is-compact' : ''}`}
            type="button"
            style={{ top: at.top, left: at.left, maxWidth: at.room >= 90 ? at.room : undefined }}
            title={s.when ? `${who} · ${whenFull(s.when)}` : who}
            aria-label={`Suggested change by ${who}`}
            aria-expanded={openId === s.id}
            onClick={() => setOpenId(openId === s.id ? null : s.id)}
          >
            {at.room < 90 ? (
              <span aria-hidden="true">±</span>
            ) : (
              <>
                {s.delete ? <del>{s.delete}</del> : null}
                {s.insert ? <ins>{s.insert}</ins> : null}
              </>
            )}
          </button>
        )
      })}
      {open && openAt && !openAt.hidden
        ? (() => {
            const name = open.name
            const fromSame = open.author ? waiting.filter((x) => x.author === open.author).length : 1
            const first = name.split(' ')[0]
            return (
              <div className="tpl-sg-card" role="dialog" aria-label="Suggested change" style={{ top: openAt.top + 32, left: Math.max(8, Math.min(openAt.left, innerWidth - 312)) }}>
                <div className="tpl-sg-who">
                  <Face name={name} className="pb-av wd-av" />
                  <b>{authorLabel(name, open.viaClavia)}</b>
                  {open.when ? <span title={whenFull(open.when)}>{whenShort(open.when)}</span> : null}
                </div>
                <div className="tpl-sg-chg">
                  {open.delete ? <del>{open.delete}</del> : null}
                  {open.insert ? <ins>{open.insert}</ins> : null}
                </div>
                {open.note ? <p className="tpl-sg-note">{open.note}</p> : null}
                {open.mayAct ? (
                  <>
                    <div className="tpl-sg-act">
                      <button className="btn btn--primary" type="button" disabled={busy} onClick={() => void settle(() => open.settle('accept', false))}>
                        Accept
                      </button>
                      <button className="btn" type="button" disabled={busy} onClick={() => void settle(() => open.settle('reject', false))}>
                        Reject
                      </button>
                    </div>
                    {fromSame > 1 ? (
                      <div className="tpl-sg-all">
                        All {fromSame} from {first}:{' '}
                        <button type="button" disabled={busy} onClick={() => void settle(() => open.settle('accept', true))}>
                          Accept all
                        </button>{' '}
                        ·{' '}
                        <button type="button" disabled={busy} onClick={() => void settle(() => open.settle('reject', true))}>
                          Reject all
                        </button>
                      </div>
                    ) : null}
                  </>
                ) : null}
              </div>
            )
          })()
        : null}
    </>,
    host,
  )
}
