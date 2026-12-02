// The standard keys for a window (LB-1331, decided by engineering): Tab and Shift+Tab go round the
// open window's own controls and never leave it, and when the window goes the focus goes back to the
// control that opened it, never to the page body. Escape stays each window's own.
//
// The opener is the control last clicked (a mouse click, or Return or Space on a focused button) just
// before the window opened, else whatever had the focus. When the opener is gone or hidden by then (a
// menu row whose menu shut), the focus tries `returnTo`, then what had the focus, then the first
// control near the opener, such as the button that opened the menu.
import { useEffect, useRef, type RefObject } from 'react'

const FOCUSABLE = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]',
  '[contenteditable="true"]',
].join(',')

/** A click this recent opened the window. */
const OPENED_WITHIN_MS = 1000
/** How many parents up from a gone opener the focus looks for a control near it. */
const NEAR_LEVELS = 3

let lastClick: { el: HTMLElement; at: number } | null = null
// the last few controls that took the focus, newest last: a window that focuses its own control as it
// opens (autoFocus) has already moved the focus by the time its effect runs
const trail: HTMLElement[] = []
const TRAIL = 5
if (typeof document !== 'undefined') {
  document.addEventListener(
    'click',
    (e) => {
      const el = (e.target as Element | null)?.closest?.<HTMLElement>(FOCUSABLE)
      if (el) lastClick = { el, at: Date.now() }
    },
    true,
  )
  document.addEventListener(
    'focusin',
    (e) => {
      if (!(e.target instanceof HTMLElement)) return
      trail.push(e.target)
      if (trail.length > TRAIL) trail.shift()
    },
    true,
  )
}

/** What had the focus before the window took it: the newest control on the trail outside the window. */
const focusedBefore = (node: HTMLElement) => {
  const now = document.activeElement
  if (now instanceof HTMLElement && now !== document.body && !node.contains(now)) return now
  for (let i = trail.length - 1; i >= 0; i--) {
    const el = trail[i]
    if (el.isConnected && el !== document.body && !node.contains(el)) return el
  }
  return null
}

// windows open over windows: only the top one takes Tab
const stack: HTMLElement[] = []

const shown = (el: HTMLElement) => {
  if (!el.isConnected || el.closest('[hidden], [inert], [aria-hidden="true"]')) return false
  const check = (el as HTMLElement & { checkVisibility?: (o?: object) => boolean }).checkVisibility
  return typeof check === 'function' ? check.call(el, { visibilityProperty: true }) : true
}

/** The controls Tab stops at, in order. */
export function tabStops(root: HTMLElement): HTMLElement[] {
  return [...root.querySelectorAll<HTMLElement>(FOCUSABLE)].filter((el) => el.tabIndex >= 0 && !(el as HTMLButtonElement).disabled && shown(el))
}

const takes = (el: HTMLElement | null | undefined) => {
  if (!el || !shown(el) || (el as HTMLButtonElement).disabled) return false
  el.focus({ preventScroll: true })
  return document.activeElement === el
}

/** Puts the focus back on the first of these that can take it. */
export function giveBack(opener: HTMLElement | null, returnTo: HTMLElement | null, before: HTMLElement | null, inside: HTMLElement | null) {
  if (takes(opener) || takes(returnTo) || takes(before)) return true
  let up = opener?.parentElement
  for (let i = 0; up && i < NEAR_LEVELS; i++, up = up.parentElement) {
    if (!up.isConnected) continue
    for (const el of up.querySelectorAll<HTMLElement>(FOCUSABLE)) if (!inside?.contains(el) && el.tabIndex >= 0 && takes(el)) return true
  }
  return false
}

export function useFocusTrap(ref: RefObject<HTMLElement | null>, { returnTo }: { returnTo?: RefObject<HTMLElement | null> } = {}) {
  // read once, on the first run: StrictMode's second run (and a control the window focused itself, an
  // autoFocus included) would otherwise take a control inside the window for the opener
  const seen = useRef<{ opener: HTMLElement | null; active: HTMLElement | null } | null>(null)
  useEffect(() => {
    const node = ref.current
    if (!node) return
    if (!seen.current) {
      const active = focusedBefore(node)
      const clicked = lastClick && Date.now() - lastClick.at < OPENED_WITHIN_MS && !node.contains(lastClick.el) ? lastClick.el : null
      seen.current = { opener: clicked ?? active, active }
    }
    const { opener, active } = seen.current
    stack.push(node)

    const key = (e: KeyboardEvent) => {
      if (e.key !== 'Tab' || e.defaultPrevented || stack[stack.length - 1] !== node) return
      const stops = tabStops(node)
      if (!stops.length) {
        e.preventDefault()
        return
      }
      const first = stops[0]
      const last = stops[stops.length - 1]
      const at = document.activeElement as HTMLElement | null
      const out = !at || !node.contains(at)
      if (e.shiftKey && (out || at === first)) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && (out || at === last)) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', key, true)
    return () => {
      document.removeEventListener('keydown', key, true)
      const i = stack.lastIndexOf(node)
      if (i >= 0) stack.splice(i, 1)
      // React's StrictMode runs a pretend unmount with the window still on the page: nothing to give back
      if (node.isConnected) return
      // the host already put the focus somewhere on purpose (the box, after Add to chat): leave it there
      const now = document.activeElement
      if (now instanceof HTMLElement && now !== document.body && now.isConnected) return
      giveBack(opener, returnTo?.current ?? null, active, node)
    }
    // the opener is read once, when the window opens
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
}
