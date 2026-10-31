import { Sheet, SheetBody, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet'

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
      <SheetContent className="max-h-[85vh] gap-0 rounded-t-2xl px-0 pt-4 pb-0" side="bottom">
        <SheetHeader className="px-4 pb-3">
          <SheetTitle className="text-[15px]">Run a playbook</SheetTitle>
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
