// The tab bar at the foot of the Word pane (LB-198, LB-245), in its own file so the Google Docs
// sidebar (src/gdocs, LB-1077) draws the same bar without bringing in the Word pane's Office code.

import { ClaviaQuill } from '@/clavia/Quill'
import { BookOpenSolidIcon } from '@/ask/icons'

/**
 * The tab bar at the foot of the pane, as the UnifyApps add-in draws it (LB-245): a solid grey
 * open book for Playbook, the full green Clavia quill for Ask Clavia, each over its label.
 */
export function WordTabBar({
  isPlaybook,
  onSwitch,
  label = 'Word pane',
}: {
  isPlaybook: boolean
  onSwitch: (playbook: boolean) => void
  /** the bar's accessible name: the Google Docs sidebar names its own (LB-1077) */
  label?: string
}) {
  return (
    <nav className="word-tabs" aria-label={label}>
      <button type="button" className="word-tab" aria-current={isPlaybook ? 'page' : undefined} onClick={() => onSwitch(true)}>
        <BookOpenSolidIcon className="word-tab-icon word-tab-book" />
        <span>Playbook</span>
      </button>
      <button type="button" className="word-tab" aria-current={isPlaybook ? undefined : 'page'} onClick={() => onSwitch(false)}>
        <ClaviaQuill tone="paper" className="word-tab-icon word-tab-quill" />
        <span>Ask Clavia</span>
      </button>
    </nav>
  )
}
