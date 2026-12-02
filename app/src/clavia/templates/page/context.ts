// What the template page shell hands every piece of the page (SHARED: owned by the foundation).
// A feature component reads it with `usePage()`; it never loads the template itself.
import { createContext, useContext, type MutableRefObject } from 'react'
import type { Template, TemplateVersion } from '@/clavia/data/templates'
import type { GetAnswer } from '@/clavia/templates/page/pageRead'
import type { TemplateAction, Viewer } from '@/clavia/templates/who'

export type SideTab = 'fields' | 'details' | 'activity'

export interface PageCtx {
  /** the template as the store holds it now (the draft) */
  t: Template
  viewer: Viewer
  /** the older version on show (area B sets it from Versions ▸); undefined = the draft */
  viewing: TemplateVersion | undefined
  setViewing: (v: TemplateVersion | undefined) => void
  /** legal-template.c.is-read-only: Archived, or an older version on show */
  readOnly: boolean
  /** legal-template.c.is-read-only-for-the-person: may not change the draft directly */
  readOnlyForMe: boolean
  /** legal-template.c.wording-is-edited-in-word: content is read only in Clavia */
  wordMode: boolean
  /** who_may for this template, older version on show taken into account */
  can: (action: TemplateAction) => boolean
  /** the template's Read get, when the server knows it; undefined for one only the in-memory store holds */
  serverRead?: GetAnswer
  /** what the wording shows: the older version's blocks/fields when one is on show, else the draft */
  shown: Pick<Template, 'blocks' | 'fields' | 'name' | 'placeholderStyle'>

  /** the side panel (legal-template.r.the-side-panel); null = hidden */
  sideTab: SideTab | null
  setSideTab: (tab: SideTab | null) => void
  /** the Comments pane on the right (one side open at a time: legal-template.r.one-side-open-at-a-time) */
  commentsOpen: boolean
  setCommentsOpen: (open: boolean) => void

  /** the field lit in both the wording and the Fields tab */
  lit: string | null
  setLit: (key: string | null) => void
  /** where the caret last was in the wording (Add Field puts the new placeholder there) */
  caret: MutableRefObject<Range | null>
  /** the wording's article element (the editor owns it; fields and comments read it) */
  sheet: MutableRefObject<HTMLElement | null>
  /** the words selected in the wording, for the Comment button (area C writes it, area D reads it) */
  selection: { blockId: string; text: string; start: number } | null
  setSelection: (s: PageCtx['selection']) => void
}

export const PageContext = createContext<PageCtx | null>(null)

export function usePage(): PageCtx {
  const c = useContext(PageContext)
  if (!c) throw new Error('usePage() outside the template page shell')
  return c
}
