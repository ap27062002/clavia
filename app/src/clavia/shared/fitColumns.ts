// pbFit's arithmetic, apart from the DOM so it can be tested: every column as wide as its
// widest content, the widest one (the lead, never the last) gives way first when space is
// short, and the space left over is shared equally between the columns as the gap.
//
// The tracks and gaps never add up to more than the room there is. They used to, by a
// fraction of a pixel: the room was read as a whole number (clientWidth rounds) and the gap
// was rounded to one decimal, up as often as down. The lead's track is minmax(0, …), so it
// took the overflow — and a lead exactly as wide as its widest name (a list of short names,
// like the Playbooks "Yours" tab) cut that name to "Untitled playbo…" (LB-215).

export const MIN_GAP = 24
export const LEAD_FLOOR = 160
/** How far the gap may close once the lead is at its floor, before the table scrolls. */
export const TIGHT_GAP = 12

export interface FitResult {
  /** Each column's grid track. */
  tracks: string[]
  /** The gap between columns, in px. */
  gap: number
}

/**
 * `shrinkTo`: a list whose cells cut long text with an ellipsis may also narrow its other
 * columns, the widest first, down to this width, once the lead is at its floor and the gaps
 * are closed. Left out, the table scrolls instead, as before.
 */
export function fitColumns(widths: readonly number[], avail: number, shrinkTo?: number): FitResult {
  const w = [...widths]
  const n = w.length
  let lead = 0
  w.forEach((x, i) => {
    if (i < n - 1 && x > w[lead]!) lead = i
  })
  const sum = w.reduce((a, b) => a + b, 0)
  let gap = n > 1 ? (avail - sum) / (n - 1) : 0
  const tight = gap < MIN_GAP
  if (tight) {
    gap = MIN_GAP
    w[lead] = Math.max(LEAD_FLOOR, w[lead]! - (sum + MIN_GAP * (n - 1) - avail))
    // the lead at its floor and still too wide: the gaps close, down to TIGHT_GAP, before the
    // last column is pushed out of sight. Routing rules' 8 columns in Settings' 862px clipped
    // the On switch at a 24px gap (LB-273).
    const left = avail - w.reduce((a, b) => a + b, 0)
    if (left < MIN_GAP * (n - 1)) gap = Math.max(TIGHT_GAP, Math.floor((left / (n - 1)) * 10) / 10)
    // still too wide: the widest of the other columns come down together to one cap, never
    // below `shrinkTo`, so every column stays in sight (Routing rules in a narrow window, LB-273)
    const over = w.reduce((a, b) => a + b, 0) + gap * (n - 1) - avail
    if (shrinkTo !== undefined && over > 0) {
      const cut = (cap: number) => w.reduce((a, x, i) => a + (i !== lead && x > cap ? x - cap : 0), 0)
      let cap = Math.max(...w.filter((_, i) => i !== lead))
      while (cap > shrinkTo && cut(cap) < over) cap--
      w.forEach((x, i) => {
        if (i !== lead && x > cap) w[i] = cap
      })
    }
  } else {
    // down to the tenth, never up, so the row never asks for more than `avail`
    gap = Math.floor(gap * 10) / 10
  }
  // when the columns do not fit even with the lead cut to its floor, a minmax(0, …) lead
  // resolves to 0 and its heading sits on the next one (Intake's Request over Type at
  // ~1100px). Hold the floor and let the table scroll instead.
  const leadTrack = (x: number) => (tight ? `${x}px` : `minmax(0, ${x}px)`)
  return { tracks: w.map((x, i) => (i === lead ? leadTrack(x) : `${x}px`)), gap }
}

/** How wide the tracks and gaps are, all told: more than the room means the table scrolls. */
export function tracksWidth(tracks: readonly string[], gap: number): number {
  const px = tracks.map((t) => parseFloat(t.replace('minmax(0, ', '')))
  return px.reduce((a, b) => a + b, 0) + gap * Math.max(0, tracks.length - 1)
}
