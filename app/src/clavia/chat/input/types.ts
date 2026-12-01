// The chat input's own model, as the chat input prototype draws it (prototype/chat-input-v1,
// LB-1562): the box is a run of plain text with mention pills inside it, and a row of context chips
// (files, tools, skills) above it. Nothing here touches the DOM or React: richDoc.ts edits a doc,
// richDom.ts draws and reads one, RichInput.tsx is the box, ContextChips.tsx the row, and
// improveWire.ts carries a doc to Improve Prompt and back.
import type { TagItem } from '@/clavia/chat/tagSources'
import type { FileMarkKind } from './fileMarks'

/** What a pill points at: a person or a tagged source (playbook, template, artifact, review table, web). */
export type MentionKind = TagItem['kind']

export interface Mention {
  kind: MentionKind
  /** the item's own id; two items of one name stay two pills */
  id: string
  /** the words on the pill, and what `@<label>` reads as in plain text */
  label: string
  /** a hint shown on hover (a playbook's description, a person's email) */
  sub?: string
}

/** One run of the box: plain text, or one pill. */
export type Seg = { t: 'text'; v: string } | { t: 'mention'; m: Mention }

/** The box's whole content, in order. Kept normalized: no empty text runs, no two text runs side by side. */
export type Doc = Seg[]

/**
 * A place in the box, counted in plain-text characters: a text character is 1, a newline is 1, and a
 * pill is the length of `@<label>`, as the prototype's `ser()` counts it. The @ menu, dictation and
 * Improve Prompt all speak in these offsets.
 */
export type Offset = number

/** A chip in the row above the text. */
export interface ContextChip {
  /** stable key: a file's upload id, `tool:deep`, `skill:<id>`, `create:<label>` */
  key: string
  /** `create`: a thing to make, from the Add menu's Create rows ("New document") */
  kind: 'file' | 'folder' | 'tool' | 'skill' | 'image' | 'create'
  label: string
  /** the hover text */
  title?: string
  /** a file still going up, or one that failed */
  state?: 'uploading' | 'failed'
  /** an image's preview */
  thumbUrl?: string
  /** the mark to draw, when not read from the label (a Create chip's coloured mark) */
  mark?: FileMarkKind
}
