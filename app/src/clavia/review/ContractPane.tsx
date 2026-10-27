import type { ReactNode } from 'react'
import type { ReviewRun } from '@/clavia/data/review'

// Renders the contract with tracked changes inline, from the simple
// [DEL:...][/DEL][INS:...][/INS] markers in the seed data.
function renderRedline(text: string) {
  const parts: ReactNode[] = []
  const re = /\[(DEL|INS):([^\]]*)\]\[\/\1\]/g
  let last = 0
  let m: RegExpExecArray | null
  let i = 0
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index))
    const tag = m[1] === 'DEL' ? 'del' : 'ins'
    parts.push(
      tag === 'del' ? (
        <del key={i++} className="bg-[var(--destructive-subtle)] text-[var(--destructive-subtle-foreground)] no-underline">
          {m[2]}
        </del>
      ) : (
        <ins key={i++} className="bg-[var(--success-subtle)] text-[var(--success-subtle-foreground)] no-underline">
          {m[2]}
        </ins>
      ),
    )
    last = m.index + m[0].length
  }
  if (last < text.length) parts.push(text.slice(last))
  return parts
}

export default function ContractPane({ review, marginNotes }: { review: ReviewRun; marginNotes: Record<string, string> }) {
  return (
    <div className="cv-serif mx-auto max-w-xl px-8 py-8 text-[14.5px] leading-7 text-[var(--cv-text)]">
      <h2 className="mb-6 text-base font-semibold">{review.contractName}</h2>
      {review.contract.map((block) => (
        <div key={block.heading} className="relative mb-6">
          <h3 className="mb-1 text-[15px] font-semibold">{block.heading}</h3>
          <p>{renderRedline(block.redline)}</p>
          {marginNotes[block.heading] && (
            <div className="mt-1 rounded-md border border-[var(--cv-gold)]/40 bg-[var(--cv-gold)]/10 px-2 py-1 text-xs text-[var(--cv-text)]">
              <b>Margin note:</b> {marginNotes[block.heading]}
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
