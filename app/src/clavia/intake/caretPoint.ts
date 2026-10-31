// Where the caret is on screen inside a `textarea`, so a picker can open under it (LB-162).
//
// WHY THIS EXISTS. LB-96 hung the people list off the `@` BUTTON, on the reasoning that the card
// then sits in the same place however the list was opened. In the composers that reasoning does not
// survive contact: the button is in the bottom-right corner of the box, so the card opens in the
// corner, far from the words being typed, and in the document pane it lands on top of the document.
// An autocomplete belongs under the caret, which is where the eye already is.
//
// WHY IT IS FIDDLY. A `textarea` exposes no caret geometry at all — no `Range`, no client rect, only
// `selectionStart`. The one technique that works is a MIRROR: an off-screen element styled exactly
// like the box, holding the text up to the caret, with an empty span where the caret would be. The
// span's own offset inside the mirror is the caret's offset inside the box. Everything that affects
// where a character lands has to be copied for that to hold, which is what `MIRROR_STYLES` is.
//
// The measuring and the arithmetic are split on purpose. `measureCaret` touches the DOM and cannot
// run under vitest's default environment; `caretAnchor` is pure, and it is where the cases that are
// actually easy to get wrong live — a scrolled box, and a caret scrolled out of sight.

/** The measurements `caretAnchor` works from. Every one of them is read off the DOM by `measureCaret`. */
export interface CaretGeometry {
  /** the caret's offset inside the box, from the mirror — already includes the box's padding */
  spanLeft: number
  spanTop: number
  /** the box's own border, which the mirror's offsets are measured inside of */
  borderLeft: number
  borderTop: number
  /** the height of one line, so the anchor can sit UNDER the caret rather than on it */
  lineHeight: number
  /** the box's border rect, in viewport coordinates */
  box: { left: number; top: number; right: number; bottom: number }
  /** how far the box itself is scrolled, which moves the caret against the box */
  scrollLeft: number
  scrollTop: number
}

/** A caret as a popover can be hung off it: a zero-width point with a top and a bottom. */
export interface CaretAnchor {
  left: number
  top: number
  bottom: number
}

const clamp = (v: number, lo: number, hi: number) => (lo > hi ? lo : Math.min(Math.max(v, lo), hi))

/**
 * The caret's point in viewport coordinates, kept inside the box it belongs to.
 *
 * THE CLAMP IS THE POINT, not a safety net. A composer scrolls once it has a few lines in it, and
 * the caret can then sit above or below what is on screen — mid-scroll, or after the box is scrolled
 * by hand. Unclamped, the arithmetic happily returns a point outside the box and the list opens
 * detached from the composer, which is the very bug being fixed. Held to the box's own edges, a
 * caret that has scrolled out of sight parks the list at the edge it went out of, which reads as
 * "it is up there" rather than as a card floating in the page.
 *
 * Horizontal clamping is to the box too, NOT to the window: keeping the list on screen is
 * `usePopover`'s job and it already does it, and doing it twice would fight.
 */
export function caretAnchor(g: CaretGeometry): CaretAnchor {
  const left = clamp(g.box.left + g.borderLeft + g.spanLeft - g.scrollLeft, g.box.left, g.box.right)
  const top = g.box.top + g.borderTop + g.spanTop - g.scrollTop
  return {
    left,
    top: clamp(top, g.box.top, g.box.bottom),
    bottom: clamp(top + g.lineHeight, g.box.top, g.box.bottom),
  }
}

/**
 * Everything that decides where a character lands, copied onto the mirror.
 *
 * `width` carries the wrapping — the mirror has to break lines in the same places — and with
 * `boxSizing` and the paddings and borders beside it the mirror's content box is the box's content
 * box to the pixel. Leave one of these out and long lines drift.
 */
const MIRROR_STYLES = [
  'boxSizing',
  'width',
  'paddingTop',
  'paddingRight',
  'paddingBottom',
  'paddingLeft',
  'borderTopWidth',
  'borderRightWidth',
  'borderBottomWidth',
  'borderLeftWidth',
  'fontFamily',
  'fontSize',
  'fontWeight',
  'fontStyle',
  'fontVariant',
  'fontStretch',
  'letterSpacing',
  'wordSpacing',
  'lineHeight',
  'textTransform',
  'textIndent',
  'textRendering',
  'tabSize',
  'whiteSpace',
  'wordBreak',
  'overflowWrap',
  // Both of these decide which EDGE a line starts from, so leaving them off puts the caret on the
  // wrong side of the box rather than slightly out. This app sets `dir` at run time for RTL
  // locales (`lib/i18n/index.tsx` calls that write the load-bearing line for RTL), so a mirror
  // that always laid out left-to-right would measure an Arabic or Hebrew note backwards.
  'direction',
  'textAlign',
] as const

/** A line's height in pixels, which `line-height: normal` does not give as a number. */
function lineHeightOf(style: CSSStyleDeclaration, measured: number): number {
  const stated = Number.parseFloat(style.lineHeight)
  if (Number.isFinite(stated) && stated > 0) return stated
  if (measured > 0) return measured
  const size = Number.parseFloat(style.fontSize)
  return Number.isFinite(size) && size > 0 ? size * 1.2 : 16
}

/**
 * Measure where the caret is in `box`, by mirroring it.
 *
 * The mirror is built, measured and thrown away inside one call: it is never a live second copy of
 * the composer that could drift out of step with it, and nothing it does is visible — it is
 * `visibility: hidden` and parked off-screen, so it neither paints nor affects layout.
 */
export function measureCaret(box: HTMLTextAreaElement, caret = box.selectionStart ?? 0): CaretAnchor {
  const style = getComputedStyle(box)
  const mirror = document.createElement('div')
  for (const name of MIRROR_STYLES) mirror.style[name] = style[name]
  // A textarea always wraps and never scrolls sideways; the mirror has to do both the same way,
  // whatever the box's own `white-space` computed to.
  mirror.style.whiteSpace = 'pre-wrap'
  mirror.style.overflowWrap = 'break-word'
  mirror.style.position = 'absolute'
  mirror.style.visibility = 'hidden'
  mirror.style.top = '0'
  mirror.style.left = '-9999px'
  // The box's height does not matter — the mirror must grow to the whole text so the caret's line
  // is at its true offset instead of being clipped to the visible rows.
  mirror.style.height = 'auto'
  mirror.style.overflow = 'hidden'

  const upto = box.value.slice(0, caret)
  mirror.textContent = upto
  const span = document.createElement('span')
  // Something has to be in the span or it has no box to measure. The rest of the line is the honest
  // filler: it puts the span where the caret is even on a line that is about to wrap.
  span.textContent = box.value.slice(caret) || '.'
  mirror.appendChild(span)
  document.body.appendChild(mirror)

  try {
    return caretAnchor({
      spanLeft: span.offsetLeft,
      spanTop: span.offsetTop,
      borderLeft: Number.parseFloat(style.borderLeftWidth) || 0,
      borderTop: Number.parseFloat(style.borderTopWidth) || 0,
      lineHeight: lineHeightOf(style, span.offsetHeight),
      box: box.getBoundingClientRect(),
      scrollLeft: box.scrollLeft,
      scrollTop: box.scrollTop,
    })
  } finally {
    mirror.remove()
  }
}
