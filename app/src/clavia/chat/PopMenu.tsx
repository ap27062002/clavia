// A small popover menu, anchored to whatever opened it (the reference's
// app.js menu()): it flips up when there is no room below, keeps inside the
// window, and closes on an outside click or Escape.
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { isOutsideMenu, onPressInFrame } from '@/lib/menuOutside'
import { createPortal } from 'react-dom'

/** Line glyphs on a 24 grid, from the reference's GLYPHS. */
export const GLYPHS = {
  files: '<rect x="3.5" y="4.5" width="17" height="15" rx="2"/><path d="M9.5 4.5v15"/>',
  pin: '<path d="M9.5 4.5h5l-.8 5.2 3.3 2.8H7l3.3-2.8z"/><path d="M12 12.5v7"/>',
  unread: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.6 6.5 12 13l8.4-6.5"/>',
  rename: '<path d="M4.5 19.5h4L19 9a2.1 2.1 0 0 0-3-3L5.5 16.5z"/><path d="M14.5 7.5l2 2"/>',
  archive: '<rect x="3.5" y="4.5" width="17" height="4" rx="1.5"/><path d="M5 8.5v9.5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8.5"/><path d="M10 12.5h4"/>',
  trash: '<path d="M4.5 6.5h15"/><path d="M9.5 6.5V5a1.5 1.5 0 0 1 1.5-1.5h2A1.5 1.5 0 0 1 14.5 5v1.5"/><path d="M6.5 6.5v12a2 2 0 0 0 2 2h7a2 2 0 0 0 2-2v-12"/>',
  project: '<path d="M3.5 7.5A2.5 2.5 0 0 1 6 5h3.4a2 2 0 0 1 1.6.8l1 1.35a2 2 0 0 0 1.6.8H18a2.5 2.5 0 0 1 2.5 2.5V18a2.5 2.5 0 0 1-2.5 2.5H6A2.5 2.5 0 0 1 3.5 18z"/>',
  copy: '<rect x="8.5" y="8.5" width="12" height="12" rx="2"/><path d="M15.5 5.5H5.5A2 2 0 0 0 3.5 7.5v10"/>',
  retry: '<path d="M20 12a8 8 0 1 1-2.6-5.9"/><path d="M20 4v4.5h-4.5"/>',
  dots: '<circle cx="5.5" cy="12" r="1.3" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.3" fill="currentColor" stroke="none"/><circle cx="18.5" cy="12" r="1.3" fill="currentColor" stroke="none"/>',
  lock: '<path d="M16 10V7a4 4 0 0 0-8 0v3"/><rect x="5" y="10" width="14" height="10" rx="2.4"/>',
  open: '<path d="M14 5h5v5"/><path d="M19 5l-8 8"/><path d="M18 14v3.5a1.5 1.5 0 0 1-1.5 1.5h-10A1.5 1.5 0 0 1 5 17.5v-10A1.5 1.5 0 0 1 6.5 6H10"/>',
  share: '<circle cx="9" cy="7.8" r="3.3"/><path d="M3 19.4a6 6 0 0 1 12 0"/><path d="M16 5.2a3.3 3.3 0 0 1 0 5.2"/><path d="M17.4 13.8a6 6 0 0 1 3.6 5.1"/>',
  /* the row menus' Follow and Mark as Completed (modules.js mxGlyphs) */
  look: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>',
  use: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  download: '<path d="M12 4v11M7.5 10.5 12 15l4.5-4.5"/><path d="M4.5 17v1.5A1.5 1.5 0 0 0 6 20h12a1.5 1.5 0 0 0 1.5-1.5V17"/>',
  /* the Repository's Upload Files (repository.js rpUpload) */
  upload: '<path d="M12 15.5V3.5M8 7.5l4-4 4 4"/><path d="M4 14v5a1.5 1.5 0 0 0 1.5 1.5h13A1.5 1.5 0 0 0 20 19v-5"/>',
  /* a playbook's Rename: a T, for its title (playbooks.js pbMenu) */
  retitle: '<path d="M5.5 7V5.5h13V7"/><path d="M12 5.5v13"/><path d="M9.5 18.5h5"/>',
  /* the request menu's Message <requester>: the reference's own `ask` bubble, copied off it
     rather than drawn again (proto:src/modules-work.js:1162 mxGlyphs) */
  ask: '<path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H10l-4.2 3.4c-.5.4-1.3 0-1.3-.6V16.9A2.5 2.5 0 0 1 4 14.5z"/><path d="M8.5 9h7M8.5 12h4.5"/>',
  /* the document menu's Compare (modules-work.js docDots, LB-194): the reference's up/down arrows */
  compare: '<path d="M7 4v16M7 20l-3-3M7 20l3-3M17 20V4M17 4l-3 3M17 4l3 3"/>',
  /* The review table's column menu, copied off the prototype's own rows
     (proto:review-tables/review-tables.html `#rv .rv-cm`) */
  sortAZ: '<path d="M7 5v14M4 16l3 3 3-3M14 7h6M14 12h4.5M14 17h3"/>',
  sortZA: '<path d="M7 5v14M4 8l3-3 3 3M14 7h3M14 12h4.5M14 17h6"/>',
  hideCol: '<path d="M4 4l16 16M9.9 5.7A9.6 9.6 0 0 1 12 5.5c6 0 9.5 6.5 9.5 6.5a17 17 0 0 1-3 3.8M6.3 7.3C3.9 9 2.5 12 2.5 12s3.5 6.5 9.5 6.5c1.4 0 2.7-.4 3.8-.9M10 10.2a2.8 2.8 0 0 0 3.9 3.9"/>',
  filterCol: '<path d="M4.5 6.5h15M7.5 12h9M10.5 17.5h3"/>',
  /* the document menu's Send for Signature (LB-286): the pen of the header's "Select docs for signature" */
  sign: '<path d="M15.75 3.75l4.5 4.5L9 19.5H4.5V15L15.75 3.75z"/>',
} as const
export type GlyphKey = keyof typeof GLYPHS

export const MI = ({ g }: { g: GlyphKey }) => (
  <svg
    className="ic"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
    dangerouslySetInnerHTML={{ __html: GLYPHS[g] }}
  />
)

export type MenuEntry =
  | { rule: true }
  /** a small label over the rows after it, e.g. the Repository upload menu's "Add from" */
  | { head: string }
  | {
      label: string
      icon?: GlyphKey
      /** a picture in place of a glyph, e.g. a brand logo */
      img?: string
      /** a drawn mark in place of a glyph, e.g. a status's own coloured circle */
      mark?: ReactNode
      keyHint?: string
      danger?: boolean
      more?: boolean
      tick?: boolean
      /** Runs with the menu left open, so the row can say what it did (Copy Link → Copied). */
      stay?: boolean
      /** Shown but not pickable; `why` says what stops it, as the item's tooltip. */
      disabled?: boolean
      why?: string
      /**
       * A cascade off this row (the reference's titleMenu `sub`): it opens beside the row
       * under the pointer, or on a click, and the row itself runs nothing.
       */
      sub?: (close: () => void) => ReactNode
      run: () => void
    }

export default function PopMenu({
  anchor,
  items,
  onClose,
  align = 'end',
  maxHeight,
  className,
}: {
  anchor: HTMLElement
  items: MenuEntry[]
  onClose: () => void
  /** which edge of the opener the menu lines up with: its right (the default), or its left */
  align?: 'start' | 'end'
  /** the tallest it may be before it scrolls, for a list that can run long (a request's documents) */
  maxHeight?: number
  /** one screen's own look for the card, where the prototype draws it differently (LB-1988's `.rv-cm`) */
  className?: string
}) {
  const el = useRef<HTMLDivElement>(null)
  const subEl = useRef<HTMLDivElement>(null)
  const [sub, setSub] = useState<{ label: string; row: DOMRect } | null>(null)
  const subItem = sub ? items.find((it): it is Extract<MenuEntry, { label: string }> => 'label' in it && it.label === sub.label) : undefined

  // beside its row, flipped to the left when it would leave the window (artifacts.js versionsSub)
  useLayoutEffect(() => {
    const m = subEl.current
    if (!m || !sub) return
    const w = m.offsetWidth
    const h = m.offsetHeight
    m.style.left = `${sub.row.right + 4 + w > innerWidth - 12 ? sub.row.left - w - 4 : sub.row.right + 4}px`
    m.style.top = `${Math.max(12, Math.min(sub.row.top - 5, innerHeight - h - 12))}px`
  }, [sub])

  // A press anywhere outside closes it, read in the capture phase: the document click below
  // never hears a click whose target stops it (a list row's ⋯ cell does, so opening another
  // row's menu left this one open, LB-224). Its own opener is left to toggle it.
  useEffect(() => {
    const away = (e: PointerEvent) => {
      if (isOutsideMenu(e.target as Node | null, [el.current, subEl.current, anchor])) onClose()
    }
    document.addEventListener('pointerdown', away, true)
    // a press in the Word preview's frame never reaches `away` (LB-901)
    const offFrame = onPressInFrame(onClose, (n) => !isOutsideMenu(n, [el.current, subEl.current]))
    return () => {
      document.removeEventListener('pointerdown', away, true)
      offFrame()
    }
  }, [anchor, onClose])

  useLayoutEffect(() => {
    const m = el.current
    if (!m) return
    const r = anchor.getBoundingClientRect()
    // below the opener, or above it when it does not fit below and there is more room above;
    // never past the window's edge — a menu taller than its side scrolls inside it
    m.style.maxHeight = ''
    m.style.overflowY = ''
    const below = innerHeight - r.bottom - 6 - 12
    const above = r.top - 6 - 12
    const h = Math.min(m.offsetHeight, maxHeight ?? Infinity)
    const flip = h > below && above > below
    const room = flip ? above : below
    const shown = Math.min(h, room)
    if (m.offsetHeight > shown) {
      m.style.maxHeight = `${shown}px`
      m.style.overflowY = 'auto'
    }
    m.style.top = `${flip ? r.top - 6 - shown : r.bottom + 6}px`
    m.style.left = `${Math.max(12, Math.min(align === 'start' ? r.left : r.right - m.offsetWidth, innerWidth - m.offsetWidth - 12))}px`
    m.classList.add('opening')
  }, [anchor, align, maxHeight])

  useEffect(() => {
    const close = () => onClose()
    const keys = (e: KeyboardEvent) => {
      const m = el.current
      const at = document.activeElement
      const inMenu = !!m && !!at && m.contains(at)
      if (e.key === 'Escape') {
        onClose()
        // a close from inside the menu gives the focus back to its opener, not the page body
        if (inMenu) anchor.focus()
        return
      }
      // ↓ and ↑ move from the opener into the menu and between its items, wrapping round
      // (legal-repository-document.r.the-keys-the-request-does-not-give); Enter then presses the item
      if ((e.key !== 'ArrowDown' && e.key !== 'ArrowUp') || !m || (!inMenu && at !== anchor)) return
      const rows = [...m.querySelectorAll<HTMLButtonElement>('[role="menuitem"]:not([aria-disabled="true"])')]
      if (!rows.length) return
      e.preventDefault()
      const i = rows.indexOf(at as HTMLButtonElement)
      const down = e.key === 'ArrowDown'
      const n = i < 0 ? (down ? 0 : rows.length - 1) : (i + (down ? 1 : rows.length - 1)) % rows.length
      rows[n]!.focus()
    }
    // the click that opened it is still bubbling; listen from the next tick
    const t = setTimeout(() => document.addEventListener('click', close))
    document.addEventListener('keydown', keys)
    return () => {
      clearTimeout(t)
      document.removeEventListener('click', close)
      document.removeEventListener('keydown', keys)
    }
  }, [anchor, onClose])

  // The cascade is the menu's sibling, not its child: the menu animates in with a
  // transform, and a fixed box inside a transformed one is placed against it, not the window.
  return createPortal(
    <>
    <div className={`cv-app menu${className ? ` ${className}` : ''}`} role="menu" ref={el} style={{ position: 'fixed' }} onClick={(e) => e.stopPropagation()}>
      {items.map((it, i) =>
        'rule' in it ? (
          <div key={i} className="menu-rule" />
        ) : 'head' in it ? (
          <div key={i} className="menu-h">
            {it.head}
          </div>
        ) : (
          <button
            key={it.label}
            className={`menu-item${it.danger ? ' danger' : ''}`}
            type="button"
            role="menuitem"
            aria-disabled={it.disabled || undefined}
            title={it.why}
            onMouseEnter={(e) => setSub(it.sub ? { label: it.label, row: e.currentTarget.getBoundingClientRect() } : null)}
            onClick={(e) => {
              if (it.disabled) return
              if (it.sub) return setSub({ label: it.label, row: e.currentTarget.getBoundingClientRect() })
              if (!it.stay) {
                // a pick made from the keys gives the focus back to the opener, not the page body
                // (legal-repository-document.r.the-keys-the-request-does-not-give, LB-1403)
                if (el.current?.contains(document.activeElement)) anchor.focus()
                onClose()
              }
              it.run()
            }}
          >
            {it.icon && <MI g={it.icon} />}
            {it.img && <img className="ic" src={it.img} alt="" width={16} height={16} />}
            {it.mark}
            <span className="menu-label">{it.label}</span>
            {it.keyHint && <kbd className="menu-key">{it.keyHint}</kbd>}
            {/* the one already chosen is marked at the end of the row (app.js menu's tick) */}
            {it.tick && (
              <span className="menu-tick" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12.5l4.5 4.5L19 7" />
                </svg>
              </span>
            )}
            {(it.more || it.sub) && <span className="menu-more" aria-hidden="true" />}
          </button>
        ),
      )}
    </div>
    {subItem?.sub && (
      <div className="cv-app menu menu-sub" role="menu" ref={subEl} style={{ position: 'fixed' }} onClick={(e) => e.stopPropagation()}>
        {subItem.sub(onClose)}
      </div>
    )}
    </>,
    document.body,
  )
}
