import { XIcon } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Sheet, SheetBody, SheetClose, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet'

import type { PlaybookSummary } from '../types'
import { PlaybookPicker } from './LibraryList'

/** The sheet that slides up from the review to run or open another playbook. */
export default function LibrarySheet({
  isOpen,
  onClose,
  playbooks,
  currentPlaybookId,
  onRun,
  onOpen,
  onRerun,
}: {
  isOpen: boolean
  onClose: () => void
  playbooks: PlaybookSummary[]
  currentPlaybookId?: string
  onRun?: (playbookId: string) => void
  onOpen: (playbookId: string) => void
  onRerun?: () => void
}) {
  return (
    <Sheet onOpenChange={(open) => { if (!open) onClose() }} open={isOpen}>
      {/* a bottom sheet as the add-in draws it (LB-253): it stops well short of the top so the
          dimmed review shows above it, with a drag handle and room above the title */}
      <SheetContent
        className="max-h-[min(72vh,560px)] gap-0 rounded-t-2xl px-0 pt-2 pb-0"
        showCloseButton={false}
        side="bottom"
      >
        {/* the handle sits inside the header: SheetContent puts the header first */}
        <SheetHeader className="gap-0 px-4 pe-3 pb-3">
          <span aria-hidden className="mx-auto mb-4 h-1 w-9 shrink-0 rounded-full bg-[var(--cv-line-strong)]" />
          <div className="flex items-center justify-between gap-2">
            <SheetTitle className="text-[15px]">Run a playbook</SheetTitle>
            <SheetClose asChild>
              <Button aria-label="Close" size="icon-sm" variant="ghost">
                <XIcon className="size-4" />
              </Button>
            </SheetClose>
          </div>
          <SheetDescription className="sr-only">Pick a playbook to run on this document, or open one already run.</SheetDescription>
        </SheetHeader>
        <SheetBody className="gap-0 overflow-hidden">
          <PlaybookPicker
            currentPlaybookId={currentPlaybookId}
            onOpen={(id) => { onClose(); onOpen(id) }}
            onRerun={onRerun && (() => { onClose(); onRerun() })}
            onRun={onRun && ((id) => { onClose(); onRun(id) })}
            playbooks={playbooks}
          />
        </SheetBody>
      </SheetContent>
    </Sheet>
  )
}
