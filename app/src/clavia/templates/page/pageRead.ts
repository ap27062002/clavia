// SHELL — opening a template page (LB-1544): Legal Template | Read, op get, by the key in the page address.
// The answer becomes the template the page draws (the store row the unwired areas still work on), and the
// server's rights decide the controls W1 wires (archive, restore, delete, clone) and the editor's (LB-1550: the
// wording, the name, fields, placeholders, the placeholder style). The draft's doc is remembered for the editor.
// Book: legal-template.r.the-template-page-has-its-own-address, legal-template.r.a-deleted-templates-link-says-so,
// legal-template.r.a-draft-you-may-not-see-says-ask-the-owner, legal-template.r.the-server-checks-every-action.
import { useEffect } from 'react'
import { queryOptions, useQuery } from '@tanstack/react-query'
import { useTemplateStore, type TemplateStore } from '@/clavia/data/templateStore'
import type { ContractType, PlaceholderStyle, Template, TemplateBlock, TemplateField, TemplateStatus } from '@/clavia/data/templates'
import { isTemplateError } from '@/clavia/templates/api/_shared'
import { rememberServerTemplate } from '@/clavia/templates/api/editorDoc'
import { adoptEditSettings, type ServerEditSettings } from '@/clavia/templates/api/editSettings'
import type { TemplateAction } from '@/clavia/templates/who'
import { LEGAL_TEMPLATE_READ } from '@/data/callables'
import { TEMPLATE_READS, callTemplate, templateRetry } from '@/data/templateCall'

/** The template as Read get sends it to someone who sees the draft. Times are epoch ms. */
export interface ServerTemplate {
  id: string
  key: string
  name?: string
  publishedName?: string
  status: TemplateStatus
  version?: number
  latestVersion?: number
  publishedVersion?: number
  owner?: string
  type?: string
  language?: string
  jurisdiction?: string
  placeholderStyle?: string
  description?: string
  fields?: { key: string; name: string; example?: string; from?: string; places?: number }[]
  suggestedFields?: unknown[]
  /** the draft's wording is an editable doc, read through the Doc data source (not wired in W1) */
  artifactId?: string
  chatId?: string
  clonedFrom?: string
  lastUpdated?: number
  createdOn?: number
  rev?: number
  revision?: number
}

/** What this person may do on this template, as the server says. */
export interface PageRights {
  owner?: boolean
  admin?: boolean
  legal?: boolean
  role?: string
  seeDraft?: boolean
  change?: boolean
  editContent?: boolean
  manage?: boolean
  comment?: boolean
  readOnly?: boolean
  wordMode?: boolean
  clone?: boolean
  share?: boolean
  publish?: boolean
}

/** A version's wording as the server keeps it: `t` is p or h1–h6. */
export type ServerBlock = { id?: string; t?: string; v?: string }

export interface GetAnswer {
  template?: ServerTemplate
  rights?: PageRights
  mode?: string
  /** the company's edit-mode setting and its SharePoint connection (LB-1545), which the store follows */
  settings?: ServerEditSettings
  hasUnpublishedChanges?: boolean
  waitingSuggestions?: number
  legacy?: boolean
  publish?: { nothing?: boolean; next?: number; makesNew?: boolean; firstTime?: boolean }
  /** for a viewer who sees only the published version, in place of the draft */
  published?: {
    n?: number
    blocks?: ServerBlock[]
    fields?: ServerTemplate['fields']
    details?: { name?: string; type?: string; language?: string; jurisdiction?: string; placeholderStyle?: string }
  }
}

/** An epoch-ms time as ISO; 0 (or less) is a time the server has not set, so it falls back, never to 1 Jan 1970. */
const iso = (ms: number | undefined, or: string) => (typeof ms === 'number' && Number.isFinite(ms) && ms > 0 ? new Date(ms).toISOString() : or)

/** `t: 'p'` becomes {p: v}, and a heading becomes {h: v} (the guide's model table). */
export const blockOf = (b: ServerBlock): TemplateBlock => ({ ...(b.t && /^h[1-6]$/.test(b.t) ? { h: b.v ?? '' } : { p: b.v ?? '' }), ...(b.id ? { id: b.id } : {}) })

const fieldOf = (f: NonNullable<ServerTemplate['fields']>[number]): TemplateField => ({ key: f.key, name: f.name, example: f.example ?? '', ...(f.from ? { from: f.from } : {}) })

/**
 * The template the page draws from one Read get. What the answer does not carry stays as the page last had it
 * (the draft's wording lives in the template's doc, its versions and share list in reads W1 does not wire), so a
 * re-read after a write never wipes them. A published-only viewer gets the published version's wording, fields
 * and details, never the draft's.
 */
export function templateOf(answer: GetAnswer, asked: string, before?: Template): Template {
  const s = answer.template
  const pub = answer.published
  const d = pub?.details
  const now = new Date().toISOString()
  return {
    id: s?.id || before?.id || asked,
    name: (s && !pub ? s.name : d?.name ?? s?.publishedName ?? s?.name) || before?.name || '',
    status: s?.status ?? before?.status ?? 'published',
    type: ((pub ? d?.type : s?.type) ?? before?.type ?? 'other') as ContractType,
    language: (pub ? d?.language : s?.language) ?? before?.language ?? '',
    jurisdiction: (pub ? d?.jurisdiction : s?.jurisdiction) ?? before?.jurisdiction ?? '',
    placeholderStyle: ((pub ? d?.placeholderStyle : s?.placeholderStyle) ?? before?.placeholderStyle ?? 'square') as PlaceholderStyle,
    fields: (pub?.fields ?? s?.fields)?.map(fieldOf) ?? before?.fields ?? [],
    blocks: pub?.blocks ? pub.blocks.map(blockOf) : (before?.blocks ?? []),
    description: s?.description ?? before?.description ?? '',
    owner: s?.owner ?? before?.owner ?? '',
    createdOn: iso(s?.createdOn, before?.createdOn ?? now),
    lastUpdated: iso(s?.lastUpdated, before?.lastUpdated ?? now),
    ...(s?.chatId || before?.chatId ? { chatId: s?.chatId || before?.chatId } : {}),
    sharedWith: before?.sharedWith ?? [],
    versions: before?.versions ?? [],
    ...(before?.editorFile ? { editorFile: before.editorFile } : {}),
    serverKey: s?.key || before?.serverKey || asked,
  }
}

/** Does this answer carry wording the page can draw? Only a published-only viewer's `published.blocks` does: the draft's is in the doc. */
export const hasWording = (answer: GetAnswer) => Array.isArray(answer.published?.blocks)

/**
 * Who may do what on a template the server read, from its rights alone (legal-template.r.every-control-shows-only-to-who-may).
 * Only the actions wired to a call are offered (W1: archive, restore, delete, clone; LB-1546: publish, restore a
 * version, set a detail; LB-1550: the editor's; LB-1552: download; LB-1548: comments, and accepting or rejecting a suggestion; LB-1491: making one with Track changes; LB-1588: share); every other action has no server call yet, so it is offered to no one. No rights at all offers nothing: never the stand-in's rule.
 */
export function serverMay(action: TemplateAction, rights: PageRights | undefined, status: TemplateStatus): boolean {
  if (!rights) return false
  return rightsSay(action, rights, status) ?? false
}

/** The wired actions the server's rights decide on the page; every other control keeps the stand-in's rule. */
export function rightsSay(action: TemplateAction, rights: PageRights, status: TemplateStatus): boolean | undefined {
  // the wording and what is in it: never read only, never in Word mode (legal-template.r.in-word-mode-the-content-is-read-only-in-clavia)
  const content = !!rights.editContent && !rights.readOnly && !rights.wordMode && status !== 'archived'
  switch (action) {
    case 'update':
    case 'field-add':
    case 'field-rename':
    case 'field-delete':
    case 'field-delete-placeholder':
    case 'set-placeholder-style':
      return content
    case 'rename':
      // the name works in Word mode too (legal-template.update.r.renaming-in-word-mode)
      return !!rights.change && !rights.readOnly && status !== 'archived'
    // legal-template.start-editing-with-chat.r.who-may-send: who may change the template (c.may-change), never on an
    // archived one; Word mode does not stop it (content changes may be asked of Clavia in the chat)
    case 'edit-with-chat':
      return !!rights.change && !rights.readOnly && status !== 'archived'
    case 'archive':
      return !!rights.manage && status !== 'archived'
    case 'restore':
      return !!rights.manage && status === 'archived'
    case 'delete':
      return !!rights.manage
    case 'clone':
      return !!rights.clone
    // LB-1546. publish.r.who-may and r.an-archived-template-is-not-published
    case 'publish':
      return !!rights.publish && status !== 'archived'
    // LB-1552. download.r.who-may: everyone who may see the template, in any status; a page the server read with rights
    // is one the person sees. The server gives the draft or the published version (r.who-gets-which-version).
    case 'download':
      return true
    // restore-a-version.r.who-may (c.may-manage) and r.not-on-an-archived-template
    case 'restore-a-version':
      return !!rights.manage && status !== 'archived'
    // set-detail.r.who-may (c.may-change) and r.read-only-details-take-no-change; Word mode does not stop it
    case 'set-detail':
      return !!rights.change && !rights.readOnly && status !== 'archived'
    // LB-1548. Threads are seen only by who sees the draft (legal-template-comment.r.who-sees-the-threads-on-the-draft),
    // and an Archived template's take no change (r.an-archived-templates-threads-are-read-only). Word mode does not
    // stop them: comments are made in Clavia.
    // add.r.only-those-who-may-comment: the owner, Legal Admins, Editors and Commenters (the server's `comment`)
    case 'comment':
      return !!rights.comment && !!rights.seeDraft && !rights.readOnly && status !== 'archived'
    // resolve.r.who-may-resolve-and-reopen and delete.r.who-may: the owner, a Legal Admin or the thread's author;
    // the author half is the thread's own (serverMayOnThread)
    case 'comment-resolve':
    case 'comment-delete':
      return !!rights.seeDraft && !rights.readOnly && status !== 'archived'
    // legal-template-suggestion.accept.r.only-the-owner-and-legal-admins-settle (c.may-manage), r.how-a-suggestion-is-accepted
    // (none in Clavia in Word mode) and r.nothing-is-settled-while-read-only
    case 'suggestion-settle':
      return !!rights.manage && !!rights.seeDraft && !rights.readOnly && !rights.wordMode && status !== 'archived'
    // LB-1491, LB-1492. Track changes in Clavia's editor: who may change the draft (legal-template.c.may-suggest holds
    // when c.may-change does), in Clavia mode, never read only or archived (legal-template.update.r.tracked-changes-in-the-clavia-editor,
    // legal-template-suggestion.create.r.only-who-may-change-makes-one, r.no-suggestion-while-read-only)
    case 'suggestion-create':
      return !!rights.change && content
    // LB-1588. share.r.who-may: the owner, Legal Admins and the Editors on its list (the server's `share`), in any status
    case 'share':
      return !!rights.share
    default:
      return undefined
  }
}

/**
 * Resolve, reopen or delete one thread on a server template: the page allows it (serverMay, with an older version
 * on show taken into account by the caller's `can`) and the person is the owner or a Legal Admin (`manage`) or the
 * thread's author (legal-template-comment.resolve.r.who-may-resolve-and-reopen, legal-template-comment.delete.r.who-may).
 */
export function serverMayOnThread(allowed: boolean, rights: PageRights | undefined, authorId: string, me: string | undefined): boolean {
  return allowed && (!!rights?.manage || (!!me && !!authorId && authorId === me))
}

export type PageRead =
  | { kind: 'loading' }
  /** `server`: the row is the server's (rights decide, wording waits for the doc unless `wording`); else a store-only template.
   * `answer`: the whole Read get, for the controls that read more than the rights (LB-1546: Publish, Details, Versions). */
  | { kind: 'ready'; id: string; server: boolean; rights?: PageRights; wording: boolean; answer?: GetAnswer }
  /** legal-template.r.a-deleted-templates-link-says-so */
  | { kind: 'gone' }
  /** legal-template.r.a-draft-you-may-not-see-says-ask-the-owner */
  | { kind: 'no-access' }
  | { kind: 'failed'; retry: () => void }

/** A template only the store holds (one an unwired area, a Clavia flow, made in this session), by its id, which is its key. */
const storeOnly = (s: Pick<TemplateStore, 'templates'>, asked: string | undefined) => s.templates.find((t) => !t.deleted && !t.serverKey && t.id === asked)
/** The row a server read wrote for this address: by the record id it answered, or by the key in the address. */
const serverRow = (s: Pick<TemplateStore, 'templates'>, asked: string | undefined, id: string | undefined) =>
  s.templates.find((t) => !t.deleted && !!t.serverKey && ((!!id && t.id === id) || t.serverKey === asked))

const refusal = (e: unknown) => (isTemplateError(e) && (e.code === 'not-found' || e.code === 'not-allowed') ? e.code : null)

/**
 * The one Read get of a template, as this person: the page's read, and the template chat's header (LB-1993), which
 * names a template only when this read of it answers (q.template-chat-header-name-for-unseen-template). One key, so
 * the two share one call and one answer.
 */
export const templateReadQuery = (asked: string | undefined) =>
  queryOptions({
    queryKey: [TEMPLATE_READS, 'get', asked],
    // `meta` is the provider's: passed on as the SDK's own query does (data/templateCall.ts)
    queryFn: ({ signal, meta }) => callTemplate<GetAnswer>(LEGAL_TEMPLATE_READ, { op: 'get', key: asked }, { signal, meta }),
    enabled: !!asked,
    retry: templateRetry,
  })

/**
 * Opens a template page: Read get by the address's key, the answer put where the page draws from. A refusal wins
 * over what the cache still holds, so a template deleted or taken away never opens from cache; its row goes from the
 * store too. A template the server does not know or cannot be asked about, but that the store alone holds, opens from
 * the store as before.
 */
export function useTemplatePage(asked: string | undefined): PageRead {
  const q = useQuery(templateReadQuery(asked))
  const data = q.data
  const refused = q.isError ? refusal(q.error) : null
  useEffect(() => {
    if (!data || !asked || refused) return
    const s = useTemplateStore.getState()
    const before = serverRow(s, asked, data.template?.id)
    const next = templateOf(data, asked, before)
    if (before) s.update(before.id, next)
    else s.add(next)
    // the editor reads and writes the draft's doc (LB-1550); a published-only viewer has none to read
    rememberServerTemplate(next.id, { key: data.template?.key, artifactId: data.template?.artifactId, seeDraft: !!data.rights?.seeDraft && !hasWording(data) })
    // the mode as the server keeps it: a switch in Settings › Templates reaches an open page on its next read
    // (legal-intake-settings.set-template-edit-mode.r.someone-is-editing-when-it-is-switched)
    adoptEditSettings(data.settings)
  }, [data, asked, refused])
  useEffect(() => {
    if (!refused || !asked) return
    const s = useTemplateStore.getState()
    const gone = serverRow(s, asked, data?.template?.id)
    if (gone) s.remove(gone.id)
  }, [refused, asked, data])
  const local = useTemplateStore((s) => storeOnly(s, asked))
  const fromServer = useTemplateStore((s) => (data && !refused ? serverRow(s, asked, data.template?.id) : undefined))
  if (!asked) return { kind: 'gone' }
  const fromStore = local ? ({ kind: 'ready', id: local.id, server: false, wording: true } as const) : null
  if (refused === 'not-allowed') return { kind: 'no-access' }
  if (refused === 'not-found') return fromStore ?? { kind: 'gone' }
  if (data) return fromServer ? { kind: 'ready', id: fromServer.id, server: true, rights: data.rights, wording: hasWording(data), answer: data } : { kind: 'loading' }
  if (q.isPending) return { kind: 'loading' }
  // the call did not land (or no screen bound the caller): a store-only template still opens
  return fromStore ?? { kind: 'failed', retry: () => void q.refetch() }
}
