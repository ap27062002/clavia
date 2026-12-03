// The Create New Review Table page's own logic, away from React (LB-1987, screen.review-create-page):
// which files the box takes, what a chip is, when Send is on, the table's name and its sources. The
// book's rows decide all of it — legal-review-chat.send-from-the-create-page.r.the-create-page-refuses-
// other-types (PDF, DOC and DOCX only, refused before upload), .r.chips-show-what-was-chosen (one chip
// per added file), .r.send-is-on-with-text-or-a-chip, and legal-review-row.add-from-the-computer.t.only-
// pdf-doc-and-docx for the refusal's exact words.
import type { ReviewTableColumn, ReviewTableSource } from '@/data/reviewTables'

/** The three kinds the page takes, as the book names them (PDF, DOC and DOCX only). */
export const ADD_FILE_TYPES = ['.pdf', '.doc', '.docx'] as const

/**
 * The + menu's two ways, as the book's row now names them
 * (screen.review-create-page.plus-menu, dec.2026-12-03.the-create-pages-plus-menu-has-two-items):
 * the prototype's own two items. SharePoint and Google Drive left this menu.
 */
export const PLUS_MENU_WAYS = [
  { key: 'upload', label: 'Upload files' },
  { key: 'repository', label: 'Add from Repository' },
] as const

export type PlusMenuWay = (typeof PLUS_MENU_WAYS)[number]['key']

/** The refusal's words, exactly as legal-review-row.add-from-the-computer.t.only-pdf-doc-and-docx has them. */
export const REFUSED_FILE_WORDS = 'Only PDF, DOC and DOCX files can be added.'
/** While the table is being started (legal-review-chat.send-from-the-create-page.k.input-while-busy). */
export const SETTING_UP_WORDS = 'Setting up the table…'
/** What the page says when starting the table failed (legal-review-chat.send-from-the-create-page.r.send-opens-a-new-chat). */
export const COULD_NOT_START_WORDS = "I couldn't set up the table."
/** The table's name when nothing better is on the page (the book names no rule for it). */
export const FALLBACK_TABLE_NAME = 'New review table'

/** How a chip got onto the page; a template names the table, the rest are documents. */
export type ChipSource = 'template' | 'computer' | 'repository' | 'sharepoint' | 'google-drive'

export interface AskChip {
  name: string
  source: ChipSource
  /** A template chip's picked fields, as the picker handed them over (screen.review-template-picker). */
  fields?: string[]
  /** The picked fields with their question and answer type, as the picker's Edit field card left them. */
  columns?: { name: string; question: string; type: ReviewTableColumn['type'] }[]
}

/** One file on its way in, from the computer, a drop, or one of the pickers. */
export interface AddingFile {
  name: string
  source: ChipSource
}

/**
 * How long the start's own steps wait between them: reading the documents, then the read list, then
 * the columns (the prototype's 900ms `tStep` steps). Tests set it to 0.
 */
let STEP_MS = 900
export const setCreateFlowStepMs = (ms: number) => void (STEP_MS = ms)
export const createFlowStepMs = () => STEP_MS

/** The kind of a file from its name, or undefined when it is not one the page takes. */
export function fileKindOf(name: string): 'pdf' | 'doc' | 'docx' | undefined {
  const ext = /\.([a-z0-9]+)$/i.exec(name)?.[1]?.toLowerCase()
  return ext === 'pdf' || ext === 'doc' || ext === 'docx' ? ext : undefined
}

/** Whether the Create page takes a file, by its name. */
export function isAllowedFile(name: string): boolean {
  return fileKindOf(name) !== undefined
}

/**
 * The chips a pick or a drop adds: every PDF, DOC and DOCX becomes one chip, a file already on the
 * page is left out, and every other type is refused before upload with no chip
 * (legal-review-chat.send-from-the-create-page.r.the-create-page-refuses-other-types).
 */
export function chipsAfterAdd(have: readonly AskChip[], adding: readonly AddingFile[]): { kept: AskChip[]; refused: number } {
  const kept: AskChip[] = []
  let refused = 0
  for (const f of adding) {
    if (!isAllowedFile(f.name)) {
      refused += 1
      continue
    }
    if ([...have, ...kept].some((c) => c.name === f.name)) continue
    kept.push({ name: f.name, source: f.source })
  }
  return { kept, refused }
}

/** Send is on once the box has text other than spaces, or a chip (…r.send-is-on-with-text-or-a-chip). */
export function sendIsOn(text: string, chips: readonly AskChip[]): boolean {
  return text.trim().length > 0 || chips.length > 0
}

/** The Source column words for one way in; a template names the table and is no document. */
const SOURCE_OF: Partial<Record<ChipSource, ReviewTableSource>> = {
  computer: 'Uploaded',
  repository: 'Repository',
  sharepoint: 'SharePoint',
  'google-drive': 'Google Drive',
}

/** The Source column words for one chip's way in, or undefined for a template chip. */
export function sourceFor(source: ChipSource): ReviewTableSource | undefined {
  return SOURCE_OF[source]
}

/** Every way the page's documents came in, for the table's Source column, in the order first used. */
export function sourcesOf(chips: readonly AskChip[]): ReviewTableSource[] {
  const out: ReviewTableSource[] = []
  for (const c of chips) {
    const s = SOURCE_OF[c.source]
    if (s && !out.includes(s)) out.push(s)
  }
  return out
}

/**
 * What the table is called. A template chip names it (the prototype's "Supplier contracts"); with no
 * template the person's own words do, then the first chip, and the page's own heading last.
 */
export function tableNameFor(text: string, chips: readonly AskChip[]): string {
  const template = chips.find((c) => c.source === 'template')
  if (template) return template.name
  const words = text.trim()
  // the person's own words, kept as typed and cut only at the book's 100 characters
  // (legal-review-table.r.table-name-100-characters-empty-name)
  if (words) return words.length > 100 ? words.slice(0, 100) : words
  return chips[0]?.name ?? FALLBACK_TABLE_NAME
}
