// Area C — Placeholder Style, under the Fields list (feat.template-page.scope.placeholder-style,
// legal-template.set-placeholder-style): one dropdown, the chosen marks and their name; the menu lists the five
// (kinds-legal-template-placeholder-style.md). A pick saves at once and restyles every placeholder. Who may not
// change the template, Word mode and read only: the style shown as words, with nothing to open
// (legal-template.set-placeholder-style.r.in-word-mode-only-through-the-chat, r.a-read-only-template-keeps-its-style).
// Drawn as the prototype draws it (modules.js blankBtn, pbWaysMenu small): the menu as wide as the dropdown, opening
// upward from the side's foot, each row its marks and name, the chosen one ticked in ink.
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { PLACEHOLDER_STYLES, type PlaceholderStyle } from '@/clavia/data/templates'
import { setPlaceholderStyle } from '@/clavia/templates/api/editor'
import { usePage } from '@/clavia/templates/page/context'
import { say } from '@/clavia/templates/page/editor/notify'
import { marksOf } from '@/clavia/templates/page/placeholders/chips'
import { isOutsideMenu } from '@/lib/menuOutside'

const glyph = (style: PlaceholderStyle) => {
  const m = marksOf(style)
  return <span className="mx-bk-g">{`${m.open} ${m.close}`}</span>
}

const TICK = (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3.5 8.5l3 3 6-7" />
  </svg>
)

function StyleMenu({ anchor, cur, onPick, onClose }: { anchor: HTMLElement; cur: PlaceholderStyle; onPick: (s: PlaceholderStyle) => void; onClose: () => void }) {
  const el = useRef<HTMLDivElement>(null)
  // as wide as the dropdown; over it when there is room (it sits at the side's foot), under it when not
  useLayoutEffect(() => {
    const m = el.current
    if (!m) return
    const r = anchor.getBoundingClientRect()
    m.style.width = `${r.width}px`
    m.style.left = `${r.left}px`
    const h = m.offsetHeight
    m.style.top = `${r.top - h - 6 >= 12 ? r.top - h - 6 : Math.min(r.bottom + 6, innerHeight - h - 12)}px`
    m.classList.add('opening')
  }, [anchor])
  useEffect(() => {
    const away = (e: PointerEvent) => isOutsideMenu(e.target as Node | null, [el.current, anchor]) && onClose()
    const keys = (e: KeyboardEvent) => {
      const m = el.current
      if (e.key === 'Escape') {
        e.preventDefault()
        e.stopPropagation()
        if (m?.contains(document.activeElement)) anchor.focus()
        return onClose()
      }
      if ((e.key !== 'ArrowDown' && e.key !== 'ArrowUp') || !m) return
      const rows = [...m.querySelectorAll<HTMLButtonElement>('[role="menuitemradio"]')]
      e.preventDefault()
      const i = rows.indexOf(document.activeElement as HTMLButtonElement)
      const down = e.key === 'ArrowDown'
      rows[i < 0 ? (down ? 0 : rows.length - 1) : (i + (down ? 1 : rows.length - 1)) % rows.length]?.focus()
    }
    document.addEventListener('pointerdown', away, true)
    window.addEventListener('keydown', keys, true)
    return () => {
      document.removeEventListener('pointerdown', away, true)
      window.removeEventListener('keydown', keys, true)
    }
  }, [anchor, onClose])
  return createPortal(
    <div className="cv-app menu mx-bk-menu" role="menu" aria-label="Placeholder Style" ref={el} style={{ position: 'fixed' }}>
      {PLACEHOLDER_STYLES.map((s) => (
        <button
          key={s.value}
          type="button"
          role="menuitemradio"
          aria-checked={s.value === cur}
          className={`mx-bk-way${s.value === cur ? ' is-on' : ''}`}
          onClick={() => {
            if (el.current?.contains(document.activeElement)) anchor.focus()
            onClose()
            onPick(s.value)
          }}
        >
          {glyph(s.value)}
          <span className="mx-bk-n">{s.label}</span>
          {s.value === cur && <span className="mx-bk-tick">{TICK}</span>}
        </button>
      ))}
    </div>,
    document.body,
  )
}

const CHEV = (
  <svg className="mx-bk-chev" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 6l4 4 4-4" />
  </svg>
)

export default function PlaceholderStylePicker() {
  const { t, shown, can } = usePage()
  const [at, setAt] = useState<HTMLElement | null>(null)
  const may = can('set-placeholder-style')
  const cur = shown.placeholderStyle
  const label = marksOf(cur).label
  return (
    <div className="mx-blank-row">
      <span className="mx-blank-lab" id="tpl-style-lab">
        Placeholder Style
      </span>
      {may ? (
        <button
          className="mx-bk-dd"
          type="button"
          aria-haspopup="menu"
          aria-expanded={!!at}
          aria-labelledby="tpl-style-lab tpl-style-cur"
          onClick={(e) => setAt(at ? null : e.currentTarget)}
          onKeyDown={(e) => {
            // ↓ opens the menu from the keys, as a select does
            if (e.key === 'ArrowDown' && !at) {
              e.preventDefault()
              const b = e.currentTarget
              setAt(b)
              requestAnimationFrame(() => document.querySelector<HTMLElement>('.mx-bk-menu [role="menuitemradio"]')?.focus({ preventScroll: true }))
            }
          }}
        >
          {glyph(cur)}
          <span className="mx-bk-n" id="tpl-style-cur">
            {label}
          </span>
          {CHEV}
        </button>
      ) : (
        <div className="mx-bk-dd" aria-labelledby="tpl-style-lab">
          {glyph(cur)}
          <span className="mx-bk-n">{label}</span>
        </div>
      )}
      {at && <StyleMenu anchor={at} cur={cur} onClose={() => setAt(null)} onPick={(s) => void setPlaceholderStyle(t.id, s).catch(say)} />}
    </div>
  )
}
