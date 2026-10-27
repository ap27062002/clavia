import type { ReactNode } from 'react'
import type { Template } from '@/clavia/data/templates'

const BLANK_RE = /\{\{(\w+)\}\}/g

// Renders a template's body with every {{key}} blank either as an editable
// chip (Keep) or filled in from values (Use), matching the reference app's
// in-place document editing.
export default function TemplateDocument({
  template,
  values,
  editableChips,
  onChipClick,
}: {
  template: Template
  values?: Record<string, string>
  editableChips?: boolean
  onChipClick?: (key: string) => void
}) {
  return (
    <div className="cv-serif mx-auto max-w-2xl px-10 py-10 text-[15px] leading-7 text-[var(--cv-text)]">
      {template.body.map((block, i) => {
        if ('h' in block) {
          return (
            <h3 key={i} className="mt-6 mb-2 text-base font-semibold text-[var(--cv-text)]">
              {block.h}
            </h3>
          )
        }
        const parts = renderText(block.p, template, values, editableChips, onChipClick)
        return (
          <p key={i} className="mb-3">
            {parts}
          </p>
        )
      })}
    </div>
  )
}

function renderText(
  text: string,
  template: Template,
  values: Record<string, string> | undefined,
  editableChips: boolean | undefined,
  onChipClick: ((key: string) => void) | undefined,
) {
  const out: (string | ReactNode)[] = []
  let last = 0
  let m: RegExpExecArray | null
  const re = new RegExp(BLANK_RE)
  let i = 0
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index))
    const key = m[1]
    const field = template.fields.find((f) => f.key === key)
    const filled = values?.[key]?.trim()
    out.push(
      <span
        key={`${key}-${i++}`}
        role={editableChips ? 'button' : undefined}
        onClick={editableChips && onChipClick ? () => onChipClick(key) : undefined}
        className={
          filled
            ? 'rounded-sm bg-[var(--success-subtle)] px-1 text-[var(--success-subtle-foreground)]'
            : `rounded-sm px-1 ${editableChips ? 'cursor-pointer bg-[var(--cv-gold)]/15 text-[var(--cv-gold)] hover:bg-[var(--cv-gold)]/25' : 'bg-[var(--warning-subtle)] text-[var(--warning-subtle-foreground)]'}`
        }
      >
        {filled || field?.label || key}
      </span>,
    )
    last = m.index + m[0].length
  }
  if (last < text.length) out.push(text.slice(last))
  return out
}
