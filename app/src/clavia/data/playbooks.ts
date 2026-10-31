// The playbook shapes the editor and the chat work in. A clause holds a starting
// position (preferred), what we will not accept (walkaway) and the fallbacks in the
// order we would concede them, plus the wording to draft with; clauses are grouped
// into named sections.
// The rows themselves are read live (@/data/playbooks); nothing is seeded here (LB-49).

export type PlaybookStatus = 'live' | 'draft' | 'archived'

export interface ClauseFallback {
  text: string
  language: string
}

export interface Clause {
  id: string
  topic: string
  section: string
  covers: string
  preferred: string
  walkaway: string
  preferred_language: string
  /**
   * The drafting wording for the not-acceptable line — `not_acceptable_drafting`
   * on OBJ_lb_playbook_clause. Optional because the seeded rows in this file
   * predate it; without it a clause read from the object and written back would
   * silently LOSE that column, which is why it is carried through the view model
   * even though no screen edits it yet.
   */
  walkaway_language?: string
  fallbacks: ClauseFallback[]
}

/** What a version keeps: the playbook as it read then. */
export interface PlaybookSnap {
  name: string
  description: string
  clauses: Clause[]
  /** The stored snapshot is there but could not be read: opening this version fails. */
  unreadable?: boolean
}

export interface PlaybookVersion {
  name: string
  when: string
  by: string
  snap: PlaybookSnap
  /**
   * The stored version NUMBER (`OBJ_lb_playbook_version.number`). The chrome
   * works in indexes, but the restore automation takes the number, so it is
   * carried here rather than worked out as `index + 1` — a history with a gap
   * would restore the wrong version.
   */
  number?: number
  /**
   * When this version was taken — `OBJ_lb_playbook_version.created_at`, in epoch
   * milliseconds. `when` is the same instant written for a person to read, which
   * cannot be compared, so the comparable number is carried too: it is what
   * `hasUnpublishedChanges` measures the playbook's `updatedAt` against.
   */
  createdAt?: number
}

export interface Playbook {
  id: string
  name: string
  description: string
  status: PlaybookStatus
  /** The owner's name: the platform user who created the playbook (`ownerUserId`). */
  owner: string
  updated: string
  /** Who saved it last (`lastModifiedBy`), by name. Absent on sample data. */
  updatedBy?: string
  /**
   * The same instant as `updated`, in epoch milliseconds — `OBJ_lb_playbook.updated_at`
   * as it is stored, before it is written out as ISO text. Comparable, which `updated`
   * is not, and the left-hand side of `hasUnpublishedChanges`.
   */
  updatedAt?: number
  /** The number of the latest version (versions.length once the store has made them). */
  version: number
  clauses: Clause[]
  versions?: PlaybookVersion[]
  /** Index of the version reviews use, or null when nothing is published. */
  published?: number | null
}
