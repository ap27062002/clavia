import { XIcon } from 'lucide-react'
import type { ReactNode } from 'react'

import { Button } from '@/components/ui/button'
import { Sheet, SheetBody, SheetClose, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { cn } from '@/lib/utils'

/**
 * The one bottom sheet the Playbook tab opens, as the reference add-in draws it (LB-261,
 * LB-262): a drag handle, a rounded top, the review dimmed behind, and one tall height, about
 * three quarters of the pane, whatever it holds. What it holds scrolls inside it, so a short
 * clause and a long playbook list open to the same sheet.
 */
export default function ReviewSheet({
  isOpen,
  onClose,
  title,
  description,
  hideDescription = false,
  bodyClassName,
  children,
}: {
  isOpen: boolean
  onClose: () => void
  title: ReactNode
  description: ReactNode
  /** Read out by screen readers only. */
  hideDescription?: boolean
  bodyClassName?: string
  children: ReactNode
}) {
  return (
    <Sheet onOpenChange={(open) => { if (!open) onClose() }} open={isOpen}>
      <SheetContent
        className="gap-0 rounded-t-2xl px-0 pt-2 pb-0 data-[side=bottom]:h-[min(75vh,640px)]"
        showCloseButton={false}
        side="bottom"
      >
        {/* the handle sits inside the header: SheetContent puts the header first */}
        <SheetHeader className="gap-0 px-4 pe-3 pb-3">
          <span aria-hidden className="mx-auto mb-4 h-1 w-9 shrink-0 rounded-full bg-[var(--cv-line-strong)]" />
          <div className="flex items-center justify-between gap-2">
            <SheetTitle className="min-w-0 truncate text-[15px]">{title}</SheetTitle>
            <SheetClose asChild>
              <Button aria-label="Close" size="icon-sm" variant="ghost">
                <XIcon className="size-4" />
              </Button>
            </SheetClose>
          </div>
          <SheetDescription className={hideDescription ? 'sr-only' : 'text-xs'}>{description}</SheetDescription>
        </SheetHeader>
        <SheetBody className={cn('gap-0', bodyClassName)}>{children}</SheetBody>
      </SheetContent>
    </Sheet>
  )
}
