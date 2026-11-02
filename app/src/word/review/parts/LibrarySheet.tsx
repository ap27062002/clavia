import type { PlaybookSummary } from '../types'
import { PlaybookPicker } from './LibraryList'
import ReviewSheet from './ReviewSheet'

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
    <ReviewSheet
      bodyClassName="overflow-hidden"
      description="Pick a playbook to run on this document, or open one already run."
      isOpen={isOpen}
      onClose={onClose}
      title="Run a playbook"
      variant="playbooks"
    >
      {/* the picker scrolls its own list under its search */}
      <PlaybookPicker
        currentPlaybookId={currentPlaybookId}
        onOpen={(id) => { onClose(); onOpen(id) }}
        onRerun={onRerun && (() => { onClose(); onRerun() })}
        onRun={onRun && ((id) => { onClose(); onRun(id) })}
        playbooks={playbooks}
      />
    </ReviewSheet>
  )
}
