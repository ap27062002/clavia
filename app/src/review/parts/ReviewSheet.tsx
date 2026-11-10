import { XIcon } from 'lucide-react'
import type { ReactNode } from 'react'

import { Sheet, SheetBody, SheetClose, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { cn } from '@/lib/utils'

import { useReviewSheetContainer } from '../sheetContainer'

/**
 * The bottom sheets the Playbook tab opens, as www draws its two: the grab handle, a title row
 * with a close button, and what it holds scrolling inside it.
 *
 * - `playbooks` (PlaybookSheet, "Run a playbook"): 20px short of the pane on 16px corners.
 * - `clause` (PlaybookClauseDrawer): as tall as its wordings need, up to 80% of the pane, on 12px
 *   corners.
 *
 * Both sit over the same dimmed review (LB-253), so the band above the run sheet reads grey.
 *
 * Styles in review.css, `.word-rv-sheet*`.
 */
export default function ReviewSheet({
  isOpen,
  onClose,
  title,
  description,
  variant,
  bodyClassName,
  children,
}: {
  isOpen: boolean
  onClose: () => void
  title: ReactNode
  /** Read out by screen readers only. */
  description: ReactNode
  variant: 'playbooks' | 'clause'
  bodyClassName?: string
  children: ReactNode
}) {
  // inside a request document's side pane, the sheet opens in the pane; in Word, over the window
  const container = useReviewSheetContainer()
  return (
    <Sheet onOpenChange={(open) => { if (!open) onClose() }} open={isOpen}>
      <SheetContent
        className="word-rv-sheet word-review-portal"
        container={container}
        data-in-pane={container ? '' : undefined}
        data-variant={variant}
        showCloseButton={false}
        side="bottom"
      >
        <SheetHeader className="gap-0 p-0">
          <div className="word-rv-grab">
            <span aria-hidden className="word-rv-handle" />
          </div>
          <div className="word-rv-sheet-head">
            <SheetTitle className="word-rv-sheet-title">{title}</SheetTitle>
            <SheetClose asChild>
              <button
                aria-label="Close"
                className="word-rv-icon-button"
                data-role={variant === 'playbooks' ? 'close-sheet' : 'close-drawer'}
                type="button"
              >
                <XIcon aria-hidden />
              </button>
            </SheetClose>
          </div>
          <SheetDescription className="sr-only">{description}</SheetDescription>
        </SheetHeader>
        <SheetBody className={cn('gap-0', bodyClassName)}>{children}</SheetBody>
      </SheetContent>
    </Sheet>
  )
}
