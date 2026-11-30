// The row's chips from what the composer holds today (LB-1562): the files of useComposerAttachments,
// the tools that are on, and the skills picked with "/". Pure, so the composer can switch its own
// cards and pills for <ContextChips chips={chipsFrom(...)} /> in one line, and every rule is asserted
// in ./chipsFrom.test.ts.
import type { UploadedFile } from '@unifyapps/app-builder-sdk/hooks/upload'
import { TOOL_LABEL, type ComposerTool } from '@/data/composerAttachments'
import type { ContextChip } from './types'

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

const TOOL_KEY: Record<ComposerTool, string> = { deepResearch: 'tool:deep' }
/** The prototype's Web search chip, by its Add menu row's name. */
export const WEB_CHIP: ContextChip = { key: 'tool:web', kind: 'tool', label: 'Web search' }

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

/** One chip per tool that is on, named as the Add menu names it ("Deep research"); Web search after, when on. */
export function toolChips(on: Iterable<ComposerTool>, web = false): ContextChip[] {
  const out: ContextChip[] = [...on].map((t) => ({ key: TOOL_KEY[t], kind: 'tool', label: TOOL_LABEL[t].menu }))
  if (web) out.push(WEB_CHIP)
  return out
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

/** The whole row: tools, then skills, then files in the order added, as the prototype appends. */
export function chipsFrom(src: {
  tools?: Iterable<ComposerTool>
  web?: boolean
  skills?: readonly ChipSkill[]
  files?: readonly ChipFile[]
  notes?: FolderNotes
}): ContextChip[] {
  return [...toolChips(src.tools ?? [], src.web), ...skillChips(src.skills ?? []), ...fileChips(src.files ?? [], src.notes)]
}

/** What a chip's key points back at, so one onRemove can take off a file, a tool or a skill. */
export type ChipTarget =
  | { kind: 'tool'; tool: ComposerTool }
  | { kind: 'web' }
  | { kind: 'skill'; skillId: string }
  | { kind: 'file'; id: string }

export function chipTarget(key: string): ChipTarget {
  if (key === WEB_CHIP.key) return { kind: 'web' }
  const tool = (Object.keys(TOOL_KEY) as ComposerTool[]).find((t) => TOOL_KEY[t] === key)
  if (tool) return { kind: 'tool', tool }
  if (key.startsWith('skill:')) return { kind: 'skill', skillId: key.slice(6) }
  return { kind: 'file', id: key }
}
