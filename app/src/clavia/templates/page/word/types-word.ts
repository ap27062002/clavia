// Area E — the optional fields Word and Download need that the shared types do not have yet (OWNERS.md rule 5).
// The foundation folds them into data/templates.ts later.
import type { TemplateSettings } from '@/clavia/data/templates'

/** legal-intake-settings.f.template-library-folder: the one shared SharePoint folder every template's Word file lives in. */
export interface TemplateLibraryFolder {
  provider: 'sharepoint'
  siteId: string
  folderId: string
  createdOn: string
}

/** The settings row as Word and Download read it. */
export type WordSettings = TemplateSettings & { templateLibraryFolder?: TemplateLibraryFolder }

/** One paragraph of the Word file as Word gives it back: placeholders are names between brackets. */
export type WordPara = { kind: 'heading' | 'body'; text: string }

/** A change Word tracked (Track changes on) still waiting in the file when it comes back. */
export interface WordTrackedChange {
  /** index of the paragraph in the file */
  para: number
  insert?: string
  delete?: string
  at?: number
  authorId: string
  wordChangeId?: string
}

/** A comment typed in Word, on words of one paragraph. */
export interface WordComment {
  para: number
  quote?: string
  text: string
  authorId: string
}

/** What the editor connector reads from the template's Word file (simulated: there is no real SharePoint). */
export interface FromWord {
  /** the file's paragraphs; absent = the file did not change */
  paras?: WordPara[]
  tracked?: WordTrackedChange[]
  comments?: WordComment[]
  /** the file could not be read (SharePoint down): nothing comes in and the session stays open */
  unreadable?: boolean
  /** who made the untracked changes in `paras` (default: the one person in the session, when there is one).
   *  Someone who may no longer change the template brings none of them back
   *  (legal-template.share.r.a-removed-editors-work-in-progress). */
  editedBy?: string
  /** when the last change reached Clavia from the file; Last updated takes it (default: now) */
  lastChangeAt?: string
}
