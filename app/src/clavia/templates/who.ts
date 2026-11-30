// Who may do what on a template: the book's conditions (prd/part-3-templates/legal-template/00-about.md
// section 8) and each action page's `who_may`, in one place. Screens use it to show a control
// only to who may use it (legal-template.r.every-control-shows-only-to-who-may); the API uses the
// same test to refuse (legal-template.r.the-server-checks-every-action).
//
// SHARED: owned by the foundation. A feature agent that needs a new test adds it in a comment
// in OWNERS.md, or computes it locally from these exports; it does not edit this file.
import { useMemo } from 'react'
import { useTemplateStore, type TemplateStore } from '@/clavia/data/templateStore'
import type { ShareRole, Template, TemplatePerson } from '@/clavia/data/templates'

export type Viewer = { person: TemplatePerson | undefined; settings: TemplateStore['settings'] }

/** Every action the book names on Templates, by its action page (legal-template.<action>, legal-template-<thing>.<action>). */
export type TemplateAction =
  // list (area A)
  | 'create' // New Template, any way (legal-template.c.may-create)
  | 'clone'
  | 'archive'
  | 'restore'
  | 'delete'
  // publish, versions, details (area B)
  | 'publish'
  | 'restore-a-version'
  | 'set-detail'
  | 'set-template-edit-mode'
  // editor, fields, placeholders (area C)
  | 'update' // type into the wording
  | 'rename' // the template's name; allowed in Word mode too
  | 'field-add'
  | 'field-rename'
  | 'field-delete'
  | 'field-delete-placeholder'
  | 'set-placeholder-style'
  // review (area D)
  | 'comment' // add, reply
  | 'comment-resolve' // resolve, reopen
  | 'comment-delete' // needs the thread's author too: see mayDeleteThread
  | 'suggestion-create'
  | 'suggestion-settle' // accept, reject
  | 'share'
  // word and download, use (area E)
  | 'open-in-editor'
  | 'download'
  | 'use' // Use Template, make a draft, fill with Clavia, download filled
  // chat (area F)
  | 'describe' // also upload, extract (the three New Template ways)
  | 'edit-with-chat' // send an ask in the template's conversation (and rework)
  | 'take-a-new-version-from-a-file'

export const isLegal = (p: TemplatePerson | undefined) => p?.actor === 'legal-admin' || p?.actor === 'lawyer'
export const isLegalAdmin = (p: TemplatePerson | undefined) => p?.actor === 'legal-admin'
export const isOwner = (t: Template, p: TemplatePerson | undefined) => !!p && t.owner === p.id
export const shareRoleOf = (t: Template, p: TemplatePerson | undefined): ShareRole | undefined => (p ? t.sharedWith.find((s) => s.userId === p.id)?.role : undefined)

/** legal-template.c.may-see-the-draft */
export const maySeeDraft = (t: Template, p: TemplatePerson | undefined) => isOwner(t, p) || isLegalAdmin(p) || !!shareRoleOf(t, p)
/** legal-template.c.may-see (an Archived template is seen as a draft is) */
export const maySee = (t: Template, p: TemplatePerson | undefined) => !!p && !t.deleted && (t.status === 'published' || maySeeDraft(t, p))
/** legal-template.c.may-manage */
export const mayManage = (t: Template, p: TemplatePerson | undefined) => isOwner(t, p) || isLegalAdmin(p)
/** legal-template.c.is-read-only (the older-version half is the page's: pass `viewingOlder`) */
export const isReadOnly = (t: Template, viewingOlder = false) => t.status === 'archived' || viewingOlder
/** legal-template.c.wording-is-edited-in-word (an empty setting counts as Clavia; Word counts as Clavia while the
 *  SharePoint connection is down: legal-intake-settings.set-template-edit-mode.r.word-mode-needs-sharepoint) */
/** legal-template.c.wording-is-edited-in-word: the mode follows the setting, even while SharePoint is down
 * (legal-intake-settings.set-template-edit-mode.r.word-mode-needs-sharepoint) */
export const isWordMode = (settings: TemplateStore['settings']) => settings.templateEditMode === 'word'
/** legal-template.c.may-change, without the read-only half */
export const mayChangeRole = (t: Template, p: TemplatePerson | undefined) => isOwner(t, p) || isLegalAdmin(p) || shareRoleOf(t, p) === 'editor'
/** legal-template.c.may-comment */
export const mayCommentRole = (t: Template, p: TemplatePerson | undefined) => mayChangeRole(t, p) || shareRoleOf(t, p) === 'commenter'
/** legal-template.c.is-offered */
export const isOffered = (t: Template) => t.status === 'published' && !t.deleted

/** May this person do this action on this template now? `viewingOlder`: the page shows an older version. */
export function can(action: TemplateAction, t: Template | undefined, v: Viewer, viewingOlder = false): boolean {
  const p = v.person
  if (!p) return false
  if (action === 'create' || action === 'describe' || action === 'take-a-new-version-from-a-file') return isLegal(p)
  if (action === 'set-template-edit-mode') return isLegalAdmin(p)
  if (!t || !maySee(t, p)) return false
  const ro = isReadOnly(t, viewingOlder)
  const word = isWordMode(v.settings)
  const change = mayChangeRole(t, p) && !ro
  switch (action) {
    case 'clone':
      // Legal roles; a template never published is cloned by its owner only (legal-template.clone.r.no-published-version-no-clone-for-others)
      return isLegal(p) && (isOwner(t, p) || t.versions.some((x) => x.publishedOn))
    case 'archive':
      return mayManage(t, p) && t.status !== 'archived'
    case 'restore':
      return mayManage(t, p) && t.status === 'archived'
    case 'delete':
      return mayManage(t, p)
    case 'publish':
    case 'restore-a-version':
      return mayManage(t, p) && t.status !== 'archived'
    case 'set-detail':
    case 'rename':
      // Details and rename work in Word mode too (legal-template.set-detail.r.details-work-in-word-mode)
      return change
    case 'update':
    case 'field-add':
    case 'field-rename':
    case 'field-delete':
    case 'field-delete-placeholder':
    case 'set-placeholder-style':
    case 'suggestion-create':
      // content is read only in Clavia in Word mode (legal-template.r.in-word-mode-the-content-is-read-only-in-clavia)
      return change && !word
    case 'suggestion-settle':
      return mayManage(t, p) && !ro && !word
    case 'comment':
    case 'comment-resolve':
    case 'comment-delete':
      return mayCommentRole(t, p) && t.status !== 'archived'
    case 'share':
      return mayChangeRole(t, p)
    case 'open-in-editor':
      return change && word
    case 'download':
      return true
    case 'use':
      return isOffered(t)
    case 'edit-with-chat':
      return change
  }
}

/** legal-template-comment.delete: the thread's author, the owner or a Legal Admin. */
export const mayDeleteThread = (t: Template, authorId: string, v: Viewer) => can('comment-delete', t, v) && (v.person?.id === authorId || mayManage(t, v.person))

/** The viewer as the store holds it now (for the API). */
export function viewerNow(s: Pick<TemplateStore, 'people' | 'me' | 'settings'> = useTemplateStore.getState()): Viewer {
  return { person: s.people.find((x) => x.id === s.me), settings: s.settings }
}

/** The viewer, for a screen: re-renders when the signed-in person or the settings change. */
export function useViewer(): Viewer {
  const people = useTemplateStore((s) => s.people)
  const me = useTemplateStore((s) => s.me)
  const settings = useTemplateStore((s) => s.settings)
  return useMemo(() => ({ person: people.find((x) => x.id === me), settings }), [people, me, settings])
}
