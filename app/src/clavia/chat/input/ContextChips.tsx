// The row of chips above the text (LB-1562), as the chat input prototype's renderChips() draws it
// (prototype/chat-input-v1/chat-input.html): one white 32px chip per file, folder, tool or skill,
// its mark, its name and its own Remove. The prototype has no upload, so the three states it lacks
// (going up, failed, a picture's preview) are drawn here in its style.
import { memo, useId, useMemo } from 'react'
import Ring from '@/clavia/shared/Ring'
import type { ContextChip } from './types'
import { fileMarkKind, fileMarkSvg, lineMarkSvg, type LineMarkKind } from './fileMarks'
import './context-chips.css'
import { TruncatedText } from '@/clavia/shared/TruncatedText'

export const FAILED_TITLE = 'File upload failed'

// the prototype's svg('x', 12, 1.6)
const X = (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M18 6 6 18M6 6l12 12" />
  </svg>
)

const lineOf = (c: ContextChip): LineMarkKind | undefined => {
  if (c.kind === 'folder') return 'folder'
  if (c.kind === 'skill') return 'skill'
  if (c.kind === 'tool') return c.key === 'tool:web' ? 'web' : 'deep'
  return undefined
}

function Mark({ chip }: { chip: ContextChip }) {
  const uid = useId()
  const line = lineOf(chip)
  const html = useMemo(() => {
    if (line) return lineMarkSvg(line, 14)
    // an image with no preview yet still reads as a picture, whatever its name says
    const kind = chip.mark ?? (chip.kind === 'image' ? 'img' : fileMarkKind(chip.label))
    return fileMarkSvg(kind, 18, uid)
  }, [line, chip.kind, chip.label, chip.mark, uid])

  if (chip.state === 'uploading') return <Ring label={`Uploading ${chip.label}`} className="ctx-ring" />
  if (chip.state === 'failed') {
    return (
      <span className="ctx-bang" role="img" aria-label={FAILED_TITLE}>
        !
      </span>
    )
  }
  if (chip.kind === 'image' && chip.thumbUrl) return <img className="ctx-thumb" src={chip.thumbUrl} alt="" />
  // the marks are the prototype's own fixed drawings, never user text
  return <span className={line ? 'ctx-lic' : 'fti'} dangerouslySetInnerHTML={{ __html: html }} />
}

const Chip = memo(function Chip({ chip, onRemove }: { chip: ContextChip; onRemove: (key: string) => void }) {
  const failed = chip.state === 'failed'
  return (
    <span
      className={`ctx-chip${failed ? ' is-failed' : ''}${chip.state === 'uploading' ? ' is-uploading' : ''}`}
      data-kind={chip.kind}
      title={failed ? FAILED_TITLE : chip.title !== chip.label ? chip.title : undefined}
    >
      <Mark chip={chip} />
      <TruncatedText className="cn" text={chip.label} />
      <button
        type="button"
        className="cx"
        aria-label={`Remove ${chip.label}`}
        // as ToolPill: removing a chip leaves the text box focused
        onMouseDown={(e) => e.preventDefault()}
        onClick={() => onRemove(chip.key)}
      >
        {X}
      </button>
    </span>
  )
})

/** The chips above the text, in the order given. Draws nothing when there are none, as `.chips:empty`. */
export default function ContextChips({
  chips,
  onRemove,
  className,
}: {
  chips: readonly ContextChip[]
  onRemove: (key: string) => void
  className?: string
}) {
  if (!chips.length) return null
  return (
    <div className={`ctx-chips${className ? ` ${className}` : ''}`} aria-label="Attachments">
      {chips.map((c) => (
        <Chip key={c.key} chip={c} onRemove={onRemove} />
      ))}
    </div>
  )
}
