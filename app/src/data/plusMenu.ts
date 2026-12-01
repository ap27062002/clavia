// New Chat's Add menu, as the chat input prototype draws it (prototype/chat-input-v1, LB-1562):
// a connected drive's submenu (its most recent files, then Browse), and the Create rows at the end.
// Pure, so every rule is asserted in ./plusMenu.test.ts; Composer.tsx and DriveSubmenu.tsx draw it.
// Decided by Harshal Kotti, 2026-12-01.
import { CLOUD_RECENT_LIMIT, type CloudRow, type CloudRowState } from './cloudDrives'
import type { SharePointRow } from './sharePoint'

export const DRIVE_SUB_TEXT = {
  /** the submenu's heading, drawn in small capitals as the prototype's `.pm-h` */
  recentIn: (name: string) => `Recent in ${name}`,
  browse: (name: string) => `Browse ${name}`,
  loading: 'Loading recent files…',
} as const

/** A drive row opens a submenu only once it is connected and can take files: its `add` state. */
export const cloudRowHasSub = (state: CloudRowState) => state === 'add'
export const sharePointRowHasSub = (row: SharePointRow) => row === 'add'

/**
 * What the submenu shows above Browse. `listed`: the drive has a recent list at all (SharePoint has
 * none on our path: its files are read only through Microsoft's own picker). Empty, or no list:
 * nothing, only Browse.
 */
export type RecentView =
  | { kind: 'none' }
  | { kind: 'loading' }
  | { kind: 'failed'; words: string }
  | { kind: 'files'; files: CloudRow[] }

export function recentView(s: { listed: boolean; loading: boolean; error?: string; rows?: readonly CloudRow[] }): RecentView {
  if (!s.listed) return { kind: 'none' }
  if (s.loading) return { kind: 'loading' }
  if (s.error) return { kind: 'failed', words: s.error }
  const files = (s.rows ?? []).filter((r) => !r.isFolder).slice(0, CLOUD_RECENT_LIMIT)
  return files.length ? { kind: 'files', files } : { kind: 'none' }
}

/** The heading and the line under the rows come only with something to head: rows, a loading line or a failure. */
export const recentHasHead = (v: RecentView) => v.kind !== 'none'

/** The keys of a row with a submenu, and of the submenu itself; Enter and Space press the row, which opens it too. */
export const opensSub = (key: string) => key === 'ArrowRight'
export const closesSub = (key: string) => key === 'ArrowLeft' || key === 'Escape'

/** The prototype's Create rows, in its order, each with its coloured mark (fileMarks.ts). */
export const CREATE_ROWS = [
  { label: 'Document', mark: 'edoc' },
  { label: 'Presentation', mark: 'pres' },
  { label: 'Sheet', mark: 'sheet' },
  { label: 'App', mark: 'app' },
] as const
export type CreateRow = (typeof CREATE_ROWS)[number]
export type CreateMark = CreateRow['mark']

/** The chip a Create row adds, as the prototype's `CMPX.add('doc', 'New ' + kind)`: "New document". */
export const createChipLabel = (row: Pick<CreateRow, 'label'>) => `New ${row.label.toLowerCase()}`
