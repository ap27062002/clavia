// Whether the composer has grown past one line.
//
// CSS cannot answer this. The box is `field-sizing: content`, so it grows with what is typed,
// but there is no selector for "taller than one line" — `:has()` matches structure, not size.
// So the measurement is made once per keystroke and handed back as a class.
//
// It exists as a pure function because the thing that can be wrong is the THRESHOLD, not the
// plumbing: too low and a single line reads as tall the moment a descender nudges the scroll
// height, too high and two lines still draw as a pill.

/** How much of a second line has to appear before the box stops being a pill. */
export const TALL_AT = 1.6

/**
 * `true` once the content needs more than about one and a half lines.
 *
 * Measured against the element's OWN computed line-height rather than a pixel constant, so it
 * holds when the type scale changes or a user zooms. A line-height that cannot be read — the
 * computed value is `normal`, which `parseFloat` gives up on — falls back to not-tall, because
 * a pill that should have squared off is a smaller wrong than a box that squares off for one
 * line of text.
 */
export function isTall(scrollHeight: number, lineHeight: number): boolean {
  if (!Number.isFinite(scrollHeight) || !Number.isFinite(lineHeight) || lineHeight <= 0) return false
  return scrollHeight > lineHeight * TALL_AT
}
