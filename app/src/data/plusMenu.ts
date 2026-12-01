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

/**
 * The four drive rows are off until the connectors are supported
 * (dec.2026-12-01.the-drive-rows-are-plain-names-and-off, Harshal Kotti 2026-12-01): each reads only
 * its own name and none of them is choosable, so no submenu, picker or Settings jump is reached from
 * the Add menu. Flipping this to true puts their built behaviour back.
 */
export const DRIVE_ROWS_ENABLED = false

/** A drive row opens a submenu only once it is connected and can take files: its `add` state. */
export const cloudRowHasSub = (state: CloudRowState) => DRIVE_ROWS_ENABLED && state === 'add'
export const sharePointRowHasSub = (row: SharePointRow) => DRIVE_ROWS_ENABLED && row === 'add'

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

/**
 * The prototype's Create rows, in its order, each with its coloured mark (fileMarks.ts). No App row:
 * no capability builds an app, in Clavia or Enterprise Brain (LB-1750, Harshal Kotti 2026-12-01).
 */
export const CREATE_ROWS = [
  { label: 'Document', mark: 'edoc' },
  { label: 'Presentation', mark: 'pres' },
  { label: 'Sheet', mark: 'sheet' },
] as const
export type CreateRow = (typeof CREATE_ROWS)[number]
export type CreateMark = CreateRow['mark']

/**
 * The capability a Create row needs on the answering agent, by mark: the platform's own tool
 * records (LB-1750, chat-thread.attach-context.r.a-create-row-shows-only-when-the-agent-can-make-it).
 */
export const CREATE_CAPABILITY: Record<CreateMark, string> = {
  edoc: 'createDocxOrPdf',
  pres: 'createPPTX',
  sheet: 'createExcel',
}

/**
 * The rows to draw: only the kinds the agent has switched on. `undefined` is the flags still being
 * read, or a read that failed — then every row is kept, never all hidden for a read that did not
 * land. An agent with none of the three on draws no Create heading at all.
 */
export const createRowsFor = (tools: Readonly<Record<string, boolean>> | undefined): readonly CreateRow[] =>
  tools ? CREATE_ROWS.filter((r) => tools[CREATE_CAPABILITY[r.mark]] === true) : CREATE_ROWS

/** The kind a Create row makes, as the platform's own messageContext.create.type (LB-1750). */
export type CreateType = 'DOCUMENT' | 'PRESENTATION' | 'SHEET'

/** A Create row's mark as the type the send carries: edoc → DOCUMENT, pres → PRESENTATION, sheet → SHEET. */
export const createTypeOf = (mark: CreateMark): CreateType =>
  mark === 'edoc' ? 'DOCUMENT' : mark === 'pres' ? 'PRESENTATION' : 'SHEET'

/**
 * A Create row puts the box in that kind's one Create mode, shown in the bar as the kind's mark and
 * these words, as the "Create image" mode Harshal Kotti gave as the look (Harshal Kotti, 2026-12-01;
 * chat-thread.attach-context.r.the-add-menu-ends-with-a-create-section). The words also lead the sent
 * message: "Create document — <words>".
 */
export const createModeLabel = (row: Pick<CreateRow, 'label'>) => `Create ${row.label.toLowerCase()}`

/** The box's empty line while a Create mode is on (dec.2026-12-01.create-shows-as-a-mode-in-the-box). */
export const createModeHint = (row: Pick<CreateRow, 'label'>) => `Describe the ${row.label.toLowerCase()} you want`

/**
 * The box holds one Create mode at a time: picking another kind replaces it, and picking the one
 * already on keeps the list as it is (same array, so nothing re-renders or re-orders).
 */
export function withCreateMode<P extends { create?: CreateMark }>(pills: P[], next: P & { create: CreateMark }): P[] {
  if (pills.some((p) => p.create === next.create)) return pills
  return [...pills.filter((p) => !p.create), next]
}
