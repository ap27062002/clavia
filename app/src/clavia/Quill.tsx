// The Clavia quill mark, ported from src/quill.js / src/quill.css (Clavia Marks
// identity study, round 6): one curved shaft, barbs grown off both sides, a gold
// nib with its slit. Rendered static here (no greet/work animation states) — the
// static mark is what the sidebar lockup and the rail wordmark need.
const TONES = {
  paper: { f: '#0E5B45', s: '#093D2F', n: '#B08A4E' },
  rail: { f: '#F1ECDF', s: '#D8D0BC', n: '#D4B173' },
} as const

export function ClaviaQuill({
  tone = 'rail',
  size = 22,
  className = '',
}: {
  tone?: keyof typeof TONES
  size?: number
  className?: string
}) {
  const t = TONES[tone]
  return (
    <svg
      viewBox="0 0 48 48"
      width={size}
      height={size}
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {/* shaft */}
      <path
        fill={t.s}
        d="M9.2 41.9 C13 33 20 21 28 14 C33 9.6 38 7 41.5 5.6 C38.4 9 31 17 24.4 24.8 C18.8 31.4 13.6 38 10.8 42.2 Z"
      />
      {/* nib */}
      <path fill={t.n} d="M9.6 42.8 L4.6 44.2 L8.2 38 L12.4 39.6 Z" />
      {/* a few barb strokes, each side */}
      {[0.2, 0.38, 0.56, 0.74].map((u, i) => (
        <path
          key={'r' + i}
          fill="none"
          stroke={t.f}
          strokeWidth={0.9}
          strokeLinecap="round"
          d={`M${9 + u * 32} ${41 - u * 34} q 5 -2 8 -6`}
        />
      ))}
      {[0.28, 0.48, 0.68].map((u, i) => (
        <path
          key={'l' + i}
          fill="none"
          stroke={t.f}
          strokeWidth={0.9}
          strokeLinecap="round"
          d={`M${9 + u * 32} ${41 - u * 34} q -4 -3 -5 -7`}
        />
      ))}
    </svg>
  )
}
