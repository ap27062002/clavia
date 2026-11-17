import { canSee, isOwner } from '@/data/playbookAccess'
import type { PlaybookRow as StoredPlaybookRow } from '@/data/playbooks'

// The playbooks the Word pane lists: Legal Brain's own (OBJ_lb_playbook), the live ones the
// signed-in reader may see, by the same rule the app's Playbooks list applies.

/** One live playbook as the pane lists and runs it. */
export interface PlaybookRow {
  /**
   * The playbook's KEY (`playbook_key`), not its record id: the review automation takes the
   * key, and the session keeps each review under it.
   */
  id: string
  name: string
  description?: string
  /** How many clauses it has; absent while the count is not known in full. */
  clauseCount?: number
  /** The version reviews are scored against; its snapshot is the clause list the pane draws. */
  publishedVersion?: number
  /**
   * The Enterprise Brain artifact an imported playbook came from. Edit with AI still looks a
   * playbook up by an artifact id, so it is handed this one when there is one.
   */
  sourceArtifactId?: string
}

/**
 * The live playbooks this reader may see: anyone's once published to them (`canSee`), or only
 * their own while the app's settings turn sharing off, as the app's Playbooks list has it. The
 * rule is the app's, not the platform's (see `@/data/playbookAccess`), so it is applied here too.
 */
export function visiblePlaybooks(
  rows: StoredPlaybookRow[],
  me: string | undefined,
  sharing: boolean,
): StoredPlaybookRow[] {
  // the picker's own effective rights, by design: an Admin's or a chat-sharer's extra reach
  // does not widen which PUBLISHED playbook a review may pick, only which one they may see
  // elsewhere in the app, so this stays `admin: false, chat: undefined` on purpose, not an
  // oversight the required `PlaybookViewer` would otherwise catch
  const viewer = (userId: string | undefined) => ({ userId, admin: false, chat: undefined })
  return rows.filter((row) => row.status === 'live' && (sharing ? canSee(row, viewer(me)) : isOwner(row, me)))
}

const text = (value: unknown) => (typeof value === 'string' ? value.trim() : '')

/** The visible playbooks as the pane's rows, each with its clause count when that is known. */
export function toPlaybookRows(
  rows: StoredPlaybookRow[],
  clauseCounts: ReadonlyMap<string, number>,
  countsComplete: boolean,
): PlaybookRow[] {
  return rows.flatMap((row) => {
    const id = text(row.playbook_key)
    if (!id) return []
    const description = text(row.description)
    const sourceArtifactId = text(row.source_eb_artifact_id)
    return [
      {
        id,
        name: text(row.name),
        ...(description ? { description } : {}),
        // a count read past the clause read's limit would undercount, so it is not shown
        ...(countsComplete ? { clauseCount: clauseCounts.get(id) ?? 0 } : {}),
        ...(typeof row.published_version === 'number' ? { publishedVersion: row.published_version } : {}),
        ...(sourceArtifactId ? { sourceArtifactId } : {}),
      },
    ]
  })
}
