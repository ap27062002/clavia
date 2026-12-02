// The Clavia quill, ported from the reference's src/quill.js: the mark from the
// "Clavia Marks" identity study (round 6), drawn as it was — one quadratic
// curve for the shaft, barbs grown off it on both sides, a gold nib with its
// slit. It is the assistant, so it has the assistant's states (styles in
// clavia.css, the cq- rules):
//
//   static  the mark, still
//   idle    the feather sways, as if resting in an inkwell
//   greet   it rises into place, the barbs unfurl, it signs a flourish
//   work    the nib writes a line of looping script
//   done    the signature is finished with a dot of ink
//
// `tone` is the ground it sits on: 'paper' on the canvas, 'rail' on the dark rail.
import { useEffect, useState } from 'react'

export type QuillState = 'static' | 'idle' | 'greet' | 'work' | 'done'

function quillSVG() {
  const f2 = (n: number) => n.toFixed(2)
  const A = [8.6, 42.3] as const
  const C = [17.5, 23.5] as const
  const B = [41.8, 5.2] as const
  const P = (t: number) => {
    const u = 1 - t
    return [u * u * A[0] + 2 * u * t * C[0] + t * t * B[0], u * u * A[1] + 2 * u * t * C[1] + t * t * B[1]] as const
  }
  const T = (t: number) => {
    const u = 1 - t
    const x = 2 * u * (C[0] - A[0]) + 2 * t * (B[0] - C[0])
    const y = 2 * u * (C[1] - A[1]) + 2 * t * (B[1] - C[1])
    const l = Math.hypot(x, y)
    return [x / l, y / l] as const
  }
  const rad = Math.PI / 180

  // the shaft: the curve, thickened, tapering to the tip
  const L: string[] = []
  const R: string[] = []
  for (let i = 0; i <= 40; i++) {
    const t = i / 40
    const p = P(t)
    const tg = T(t)
    const n = [-tg[1], tg[0]]
    const hw = 0.95 - 0.78 * t
    L.push(`${f2(p[0] + n[0]! * hw)} ${f2(p[1] + n[1]! * hw)}`)
    R.unshift(`${f2(p[0] - n[0]! * hw)} ${f2(p[1] - n[1]! * hw)}`)
  }
  const shaft = `M${L.concat(R).join(' L')}Z`

  // the nib and its slit
  const tg0 = T(0)
  const n0 = [-tg0[1], tg0[0]] as const
  const tip = [A[0] - tg0[0] * 4.2, A[1] - tg0[1] * 4.2] as const
  const nib = `M${f2(A[0] + n0[0])} ${f2(A[1] + n0[1])} L${f2(tip[0])} ${f2(tip[1])} L${f2(A[0] - n0[0])} ${f2(A[1] - n0[1])} Z`
  const slit =
    `<line class="cq-slit" x1="${f2(tip[0] + tg0[0] * 0.7)}" y1="${f2(tip[1] + tg0[1] * 0.7)}" ` +
    `x2="${f2(tip[0] + tg0[0] * 2.6)}" y2="${f2(tip[1] + tg0[1] * 2.6)}"/>`

  // the barbs: a wide vane on one side, a narrow one on the other, each split
  // the way a real feather parts
  const t0 = 0.2
  const N = 46
  let barbs = ''
  for (const sd of [
    { s: 1, W: 7.4, split: [Math.round(N * 0.3), Math.round(N * 0.6)] },
    { s: -1, W: 4.4, split: [Math.round(N * 0.46)] },
  ]) {
    for (let k = 0; k < N; k++) {
      const u = k / (N - 1)
      const tt = t0 + (0.985 - t0) * u
      const pp = P(tt)
      const g = T(tt)
      const nn = [-g[1], g[0]] as const
      let w = sd.W * Math.pow(Math.sin(Math.PI * Math.pow(u, 0.8)), 0.6)
      let a = (52 - 24 * u) * rad
      if (sd.split.includes(k) || sd.split.includes(k - 1)) {
        a += 10 * rad
        w *= 0.9
      }
      if (w < 0.3) continue
      const d1 = [g[0] * Math.cos(a) + sd.s * nn[0] * Math.sin(a), g[1] * Math.cos(a) + sd.s * nn[1] * Math.sin(a)]
      const a2 = a + 12 * rad
      const d2 = [g[0] * Math.cos(a2) + sd.s * nn[0] * Math.sin(a2), g[1] * Math.cos(a2) + sd.s * nn[1] * Math.sin(a2)]
      const Ln = w / Math.sin(a)
      const E = [pp[0] + d1[0]! * Ln, pp[1] + d1[1]! * Ln]
      const Q = [pp[0] + d2[0]! * Ln * 0.55, pp[1] + d2[1]! * Ln * 0.55]
      barbs +=
        `<path class="cq-qb" style="--u:${f2(u)};transform-origin:${f2(pp[0])}px ${f2(pp[1])}px" ` +
        `d="M${f2(pp[0])} ${f2(pp[1])} Q${f2(Q[0]!)} ${f2(Q[1]!)} ${f2(E[0]!)} ${f2(E[1]!)}"/>`
    }
  }

  const pen = `${barbs}<path class="cq-qs" d="${shaft}"/><path class="cq-qn" d="${nib}"/>${slit}`
  return (
    '<svg class="cq-svg" viewBox="0 0 48 48" aria-hidden="true" focusable="false">' +
    '<path class="cq-swash" pathLength="100" d="M6.8 46.1 C13 44.2 18 47.6 25 45.8 S37 44.2 43.5 45.6"/>' +
    '<path class="cq-cursive" pathLength="100" d="M7 46 C9 43.5 11.5 43.8 10.6 45.4 C9.9 46.6 9.4 47 11 46.6 ' +
    'C13.5 45.9 15 43.6 16.9 44.2 C18.2 44.7 16.4 46.8 17.6 46.6 C19.9 46.2 21.4 43.8 23.3 44.4 ' +
    'C24.6 44.9 22.8 47 24 46.8 C26.3 46.4 27.8 44 29.7 44.6 C31 45.1 29.2 47.2 30.4 47 ' +
    'C32.6 46.6 34 45.2 36.5 45.5"/>' +
    '<circle class="cq-inkdot" cx="45.3" cy="45.3" r=".9"/>' +
    `<g class="cq-body"><g class="cq-pen">${pen}</g></g></svg>`
  )
}

// The drawing never changes, so it is built once. The object is built once too: React compares
// `dangerouslySetInnerHTML` by identity, so a fresh `{ __html }` on every render re-set innerHTML
// and replaced the svg, restarting the state's CSS animation (LB-1733).
const QUILL_HTML = { __html: quillSVG() }
const QUILL_SVG = QUILL_HTML.__html

// The paper-tone quill, still, as a file of its own: what an <img> shows with none of
// clavia.css around it (the copilot's agent avatar, LB-265). The cq- rules it needs are written
// into the drawing; the flourish and the ink dot stay hidden, as in the static state.
const STANDALONE_STYLE =
  '.cq-qb{fill:none;stroke:#0E5B45;stroke-width:.8;stroke-linecap:round}' +
  '.cq-qs{fill:#093D2F}.cq-qn{fill:#B08A4E}' +
  '.cq-slit{stroke:#FFFFFF;stroke-width:.35;stroke-linecap:round}' +
  '.cq-swash,.cq-cursive,.cq-inkdot{display:none}'
// a slow fade while the assistant thinks, in place of the moving pen it has in the app
const STANDALONE_PULSE =
  '@keyframes cqPulse{0%,100%{opacity:1}50%{opacity:.4}}' +
  '.cq-body{animation:cqPulse 1.4s ease-in-out infinite}' +
  '@media (prefers-reduced-motion:reduce){.cq-body{animation:none}}'

/** The quill as a standalone SVG document; `pulse` fades it in and out. */
export function quillSvgDocument(motion: 'still' | 'pulse' = 'still'): string {
  const style = `<style>${STANDALONE_STYLE}${motion === 'pulse' ? STANDALONE_PULSE : ''}</style>`
  return QUILL_SVG.replace(
    '<svg class="cq-svg" viewBox="0 0 48 48" aria-hidden="true" focusable="false">',
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">${style}`,
  )
}

/** The same, as a data: URL an <img> can load. */
export const quillDataUrl = (motion: 'still' | 'pulse' = 'still') =>
  `data:image/svg+xml;charset=utf-8,${encodeURIComponent(quillSvgDocument(motion))}`

// how long each one-off runs before it settles
const QUILL_ONCE: Partial<Record<QuillState, number>> = { greet: 2800, done: 1400 }

export function ClaviaQuill({
  tone = 'rail',
  size,
  className = '',
  state = 'static',
  then,
}: {
  tone?: 'paper' | 'rail'
  /** Pixel size; leave unset when the class sizes it (brand-symbol, home-glyph). */
  size?: number
  className?: string
  state?: QuillState
  /** The state to settle into once a one-off (greet, done) ends. */
  then?: QuillState
}) {
  const [shown, setShown] = useState(state)
  useEffect(() => {
    setShown(state)
    const ms = QUILL_ONCE[state]
    if (!then || !ms) return
    const t = setTimeout(() => setShown(then), ms)
    return () => clearTimeout(t)
  }, [state, then])

  return (
    <span
      className={`cq cq-t-${tone} cq-s-${shown}${className ? ` ${className}` : ''}`}
      data-state={shown}
      aria-hidden="true"
      style={size ? { width: size, height: size } : undefined}
      dangerouslySetInnerHTML={QUILL_HTML}
    />
  )
}
