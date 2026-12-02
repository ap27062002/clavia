// Text that may be cut off by its box: one line ending in "…" (or `lines` lines, clamped). When,
// and only when, the words do not fit, pointing at them shows the whole text in the app's tooltip
// (the same dark bubble as Tip). Text that fits shows no tooltip. Built on the app's own tooltip
// (@/components/ui/tooltip, Radix), so Escape and screen readers come with it.
import { useRef, useState, type ElementType } from 'react'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { cn } from '@/lib/utils'

/** Whether an element's text is cut: wider than its box on one line, or taller than its clamp. */
export const isCut = (el: Element | null): boolean => !!el && (el.scrollWidth > el.clientWidth + 0.5 || el.scrollHeight > el.clientHeight + 0.5)

export function TruncatedText({
  text,
  as: As = 'span',
  className,
  lines,
  side = 'top',
}: {
  text: string
  as?: ElementType
  /** the class that already sizes and styles the words; the cut itself is added here */
  className?: string
  /** clamp to this many lines instead of one */
  lines?: number
  side?: 'top' | 'bottom' | 'left' | 'right'
}) {
  const el = useRef<HTMLElement>(null)
  const [open, setOpen] = useState(false)
  return (
    // nothing in the bubble to reach for, so it closes as soon as the pointer leaves the words
    <Tooltip delayDuration={300} disableHoverableContent open={open} onOpenChange={(o) => setOpen(o && isCut(el.current))}>
      <TooltipTrigger asChild>
        <As ref={el} className={cn(lines ? 'cv-trunc-lines' : 'cv-trunc', className)} style={lines ? { WebkitLineClamp: lines } : undefined}>
          {text}
        </As>
      </TooltipTrigger>
      <TooltipContent side={side} sideOffset={6} className="cv-tip cv-tip--lines cv-tip--full">
        {text}
      </TooltipContent>
    </Tooltip>
  )
}
