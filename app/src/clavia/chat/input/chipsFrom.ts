// The row's chips from what the composer holds today (LB-1562): the files of useComposerAttachments,
// the tools that are on, and the skills picked with "/". Pure, so the composer can switch its own
// cards and pills for <ContextChips chips={chipsFrom(...)} /> in one line, and every rule is asserted
// in ./chipsFrom.test.ts.
import type { UploadedFile } from '@unifyapps/app-builder-sdk/hooks/upload'
import { TOOL_LABEL, type ComposerTool } from '@/data/composerAttachments'
import type { ContextChip } from './types'
import type { FileMarkKind } from './fileMarks'

/** The part of an attached file a chip reads. */
export type ChipFile = Pick<UploadedFile, 'id' | 'name' | 'type' | 'status' | 'previewUrl'>

/** useComposerAttachments' note on a folder's zip, by its upload name. */
export type FolderNotes = Readonly<Record<string, { note: string; skipped?: string }>>

/** The part of a composer pill a skill chip reads. */
export interface ChipSkill {
  label: string
  skillId?: string
  description?: string
}

const TOOL_KEY: Record<ComposerTool, string> = { webSearch: 'tool:web', deepResearch: 'tool:deep' }

/**
 * One chip per attached file, in the order added. A folder went up as `<folder>.zip`: its chip is
 * the folder, by its own name, as the prototype's folder chip, and its hover is what was left out.
 */
export function fileChips(files: readonly ChipFile[], notes: FolderNotes = {}): ContextChip[] {
  return files.map((f) => {
    const folder = notes[f.name]
    const image = !folder && f.type.startsWith('image/')
    const state = f.status === 'uploading' ? 'uploading' : f.status === 'error' ? 'failed' : undefined
    const chip: ContextChip = {
      key: f.id,
      kind: folder ? 'folder' : image ? 'image' : 'file',
      label: folder ? f.name.replace(/\.zip$/i, '') : f.name,
      title: folder ? (folder.skipped ?? folder.note) : f.name,
    }
    if (state) chip.state = state
    if (image && f.previewUrl) chip.thumbUrl = f.previewUrl
    return chip
  })
}

/** One chip per tool that is on, in the order turned on, named as the Add menu names it ("Web search"). */
export function toolChips(on: Iterable<ComposerTool>): ContextChip[] {
  return [...on].map((t) => ({ key: TOOL_KEY[t], kind: 'tool', label: TOOL_LABEL[t].menu }))
}

/**
 * One chip per skill picked with "/": only pills with a skillId are skills, and the chip shows its
 * name without the slash, as the prototype's skill chip; its hover is the skill's description.
 */
export function skillChips(pills: readonly ChipSkill[]): ContextChip[] {
  return pills
    .filter((p): p is ChipSkill & { skillId: string } => !!p.skillId)
    .map((p) => {
      const label = p.label.replace(/^\//, '')
      return { key: `skill:${p.skillId}`, kind: 'skill', label, title: p.description || label }
    })
}

/** The part of a composer pill a Create chip reads. */
export interface ChipCreate {
  label: string
  create?: FileMarkKind
}

/** One chip per thing to make, picked from the Add menu's Create rows: "New document", in its coloured mark. */
export function createChips(pills: readonly ChipCreate[]): ContextChip[] {
  return pills
    .filter((p): p is ChipCreate & { create: FileMarkKind } => !!p.create)
    .map((p) => ({ key: `create:${p.label}`, kind: 'create', label: p.label, title: p.label, mark: p.create }))
}

/**
 * The whole row, in the order the chips were added whatever their kind, as the prototype appends, so
 * the last chip shown is the one Backspace takes off (r.every-attachment-is-the-same-chip).
 * `addedAt` reads a chip's place by its key; without it, or for a key it does not know, the row is
 * tools, then skills, then files, and the sort keeps that order among equals.
 */
export function chipsFrom(src: {
  tools?: Iterable<ComposerTool>
  skills?: readonly ChipSkill[]
  creates?: readonly ChipCreate[]
  files?: readonly ChipFile[]
  notes?: FolderNotes
  addedAt?: (key: string) => number | undefined
}): ContextChip[] {
  const row = [...toolChips(src.tools ?? []), ...skillChips(src.skills ?? []), ...createChips(src.creates ?? []), ...fileChips(src.files ?? [], src.notes)]
  const at = src.addedAt
  if (!at) return row
  return row
    .map((c, i) => ({ c, i, n: at(c.key) ?? 0 }))
    .sort((a, b) => a.n - b.n || a.i - b.i)
    .map((x) => x.c)
}

/** What a chip's key points back at, so one onRemove can take off a file, a tool, a skill or a Create chip. */
export type ChipTarget =
  | { kind: 'tool'; tool: ComposerTool }
  | { kind: 'skill'; skillId: string }
  | { kind: 'create'; label: string }
  | { kind: 'file'; id: string }

export function chipTarget(key: string): ChipTarget {
  const tool = (Object.keys(TOOL_KEY) as ComposerTool[]).find((t) => TOOL_KEY[t] === key)
  if (tool) return { kind: 'tool', tool }
  if (key.startsWith('skill:')) return { kind: 'skill', skillId: key.slice(6) }
  if (key.startsWith('create:')) return { kind: 'create', label: key.slice(7) }
  return { kind: 'file', id: key }
}
