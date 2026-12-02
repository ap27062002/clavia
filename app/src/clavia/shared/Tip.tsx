// A tooltip for a control that carries no word of its own, in the reference's dress
// (proto:src/composer.js:541, the `.tip` bubble): the workspace's ink, centred over the thing it
// names, a moment after the pointer arrives. Built on the app's own tooltip
// (@/components/ui/tooltip, Radix), so focus, Escape and screen readers come with it.
import type { ReactElement } from 'react'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'

/** `lines` keeps the label's line breaks and lets it wrap: a list, such as a document's signers (LB-540).
 * A bubble near the window's edge keeps 8px from it (LB-1598). */
export function Tip({ label, lines, children }: { label: string; lines?: boolean; children: ReactElement<{ disabled?: boolean }> }) {
  // a disabled button sends no pointer events, so its label hangs on a wrapper while it is off
  const off = children.props.disabled === true
  return (
    <Tooltip delayDuration={240}>
      <TooltipTrigger asChild>{off ? <span className="cv-tip-off">{children}</span> : children}</TooltipTrigger>
      <TooltipContent side="top" sideOffset={8} collisionPadding={8} className={lines ? 'cv-tip cv-tip--lines' : 'cv-tip'}>
        {label}
      </TooltipContent>
    </Tooltip>
  )
}
