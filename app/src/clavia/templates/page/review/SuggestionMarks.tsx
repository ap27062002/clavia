// Area D — waiting suggestions drawn over the wording the way Word shows tracked changes: the words a change
// deletes struck through in place, and a mark in the margin with the words it inserts; pointing at a mark shows
// who made it and when, and opening it offers Accept and Reject to the owner or a Legal Admin in Clavia mode
// (legal-template-suggestion.r.shown-as-word-shows-tracked-changes, r.who-sees-the-marks,
// legal-template-suggestion.accept, .reject). Seen by everyone who can see the draft, whoever made it.
// The wording is area C's; this layer only reads its paragraphs (data-block-id) and never writes into them.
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
import { usePage } from '@/clavia/templates/page/context'
import { blockEl, light, rangeIn, sayError, whenFull } from '@/clavia/templates/page/review/reviewUi'
import { maySeeDraft } from '@/clavia/templates/who'
import '@/clavia/templates/page/review/review.css'

/** where a mark sits; `room` is how wide it may be, and a narrow margin gets the compact mark */
type Place = { top: number; left: number; hidden: boolean; room: number }

/** "Matt Rivera via Clavia" for a change asked of Clavia (legal-template-suggestion.r.a-change-asked-of-clavia-carries-both-names). */
export const authorLabel = (name: string, viaClavia: boolean) => (viaClavia ? `${name} via Clavia` : name)

export default function SuggestionMarks() {
  const { t, viewer, viewing, sheet, can } = usePage()
  const all = useTemplateStore((s) => s.suggestions)
  const people = useTemplateStore((s) => s.people)
  // anyone who sees only the published version sees none; an older version on show has other words
  const sees = maySeeDraft(t, viewer.person) && !viewing
  const waiting = useMemo(() => (sees ? (all.filter((s) => s.templateId === t.id && s.state === 'waiting') as SuggestionWithText[]) : []), [all, t.id, sees])
  const [places, setPlaces] = useState<Record<string, Place>>({})
  const [openId, setOpenId] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const maySettle = can('suggestion-settle')

  const layout = useCallback(() => {
    const root = sheet.current
    if (!root || !waiting.length) {
      light('tpl-sugg-del', [])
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
      const el = blockEl(root, s.change.blockId)
      if (!el) continue
      if (s.change.delete) {
        const r = rangeIn(el, s.change.delete, s.change.at)
        if (r) ranges.push(r)
      }
      const k = (perBlock[s.change.blockId] = (perBlock[s.change.blockId] ?? 0) + 1)
      const top = el.getBoundingClientRect().top + (k - 1) * 30
      // the margin right of the page, inside the wording's scroller; when it is too narrow, a compact mark in the page's own margin
      const room = Math.min(220, box.right - doc.right - 22)
      next[s.id] = { top, left: room >= 90 ? doc.right + 8 : doc.right - 40, hidden: top < box.top - 4 || top > box.bottom - 24, room }
    }
    light('tpl-sugg-del', ranges)
    setPlaces((p) => (JSON.stringify(p) === JSON.stringify(next) ? p : next))
  }, [sheet, waiting])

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
  useEffect(() => () => light('tpl-sugg-del', []), [])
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
        const who = authorLabel(personName({ people }, s.authorId), s.viaClavia)
        const standing = suggestionStanding(s, t.blocks)
        return (
          <button
            key={s.id}
            className={`tpl-sg-mark${standing === 'gone' ? ' is-off' : ''}${at.room < 90 ? ' is-compact' : ''}`}
            type="button"
            style={{ top: at.top, left: at.left, maxWidth: at.room >= 90 ? at.room : undefined }}
            title={`${who} · ${whenFull(s.madeOn)}`}
            aria-label={`Suggested change by ${who}`}
            aria-expanded={openId === s.id}
            onClick={() => setOpenId(openId === s.id ? null : s.id)}
          >
            {at.room < 90 ? (
              <span aria-hidden="true">±</span>
            ) : (
              <>
                {s.change.delete ? <del>{s.change.delete}</del> : null}
                {s.change.insert ? <ins>{s.change.insert}</ins> : null}
              </>
            )}
          </button>
        )
      })}
      {open && openAt && !openAt.hidden
        ? (() => {
            const name = personName({ people }, open.authorId)
            const standing = suggestionStanding(open, t.blocks)
            const fromSame = waiting.filter((x) => x.authorId === open.authorId).length
            const first = name.split(' ')[0]
            return (
              <div className="tpl-sg-card" role="dialog" aria-label="Suggested change" style={{ top: openAt.top + 32, left: Math.max(8, Math.min(openAt.left, innerWidth - 312)) }}>
                <div className="tpl-sg-who">
                  <Face name={name} className="pb-av wd-av" />
                  <b>{authorLabel(name, open.viaClavia)}</b>
                  <span>{whenFull(open.madeOn)}</span>
                </div>
                <div className="tpl-sg-chg">
                  {open.change.delete ? <del>{open.change.delete}</del> : null}
                  {open.change.insert ? <ins>{open.change.insert}</ins> : null}
                </div>
                {standing !== 'ok' ? <p className="tpl-sg-note">{STANDING_WORDS[standing]}</p> : null}
                {maySettle ? (
                  <>
                    <div className="tpl-sg-act">
                      <button className="btn btn--primary" type="button" disabled={busy} onClick={() => void settle(() => acceptSuggestion(open.id))}>
                        Accept
                      </button>
                      <button className="btn" type="button" disabled={busy} onClick={() => void settle(() => rejectSuggestion(open.id))}>
                        Reject
                      </button>
                    </div>
                    {fromSame > 1 ? (
                      <div className="tpl-sg-all">
                        All {fromSame} from {first}:{' '}
                        <button type="button" disabled={busy} onClick={() => void settle(() => settleAllFrom(t.id, open.authorId, 'accepted'))}>
                          Accept all
                        </button>{' '}
                        ·{' '}
                        <button type="button" disabled={busy} onClick={() => void settle(() => settleAllFrom(t.id, open.authorId, 'rejected'))}>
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
