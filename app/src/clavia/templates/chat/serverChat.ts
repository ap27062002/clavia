// Area F, LB-1556 — a template flow's chat with Clavia on the server: where it lives, what tells Clavia which flow it
// is, how its first message goes, and the one call the app makes itself (the blanks card's Apply). The contract is
// CONTRACT.md beside this file. The canned engine (api/chat.ts) is not used here.
import type { BlanksGroup, ChatFile } from '@/clavia/templates/api/chat'
import type { PickedFile } from '@/clavia/templates/chat/repositoryFiles'
import type { ServerCard } from '@/clavia/templates/chat/serverCards'
import { applyRowsOf, applyTargetOf } from '@/clavia/templates/chat/serverCards'
import { FILES_ONLY_TEXT, uploadName, type MessageAttachment } from '@/data/composerAttachments'
import { LEGAL_TEMPLATE_CHANGE } from '@/data/callables'
import { callTemplate, templateWritten } from '@/data/templateCall'

/** The flows a template chat runs: the three that make a template, and Edit with Chat on one. */
export type TemplateFlow = 'upload' | 'extract' | 'describe'

/** Every server template chat's route id starts so; ThreadScreen hands these to TemplateServerThread. */
export const TPL_SES = 'tpl-ses-'
const EDIT = 'edit-'
export const isServerTemplateChat = (id: string | undefined) => !!id?.startsWith(TPL_SES)
export const serverChatId = (flow: TemplateFlow) => `${TPL_SES}${flow}`
export const editServerChatId = (templateKey: string) => `${TPL_SES}${EDIT}${templateKey}`

/** What a route id says: the flow that makes a template, or the template a chat edits. */
export function chatOfRoute(id: string): { flow: TemplateFlow } | { templateKey: string } | undefined {
  if (!id.startsWith(TPL_SES)) return undefined
  const rest = id.slice(TPL_SES.length)
  if (rest.startsWith(EDIT) && rest.length > EDIT.length) return { templateKey: rest.slice(EDIT.length) }
  return rest === 'upload' || rest === 'extract' || rest === 'describe' ? { flow: rest } : undefined
}

/**
 * The runtime context that makes the chat a template chat: Clavia's first reply loads clavia-template-drafting in a
 * chat whose runtime context names a template flow (`templateChat`) or a template (`templateKey`), and Before Turn
 * tells it which template a `templateKey` chat is about (uacode #67443 clavia_agent.json, #67282 Before Turn).
 */
export function runtimeContextOf(route: { flow: TemplateFlow } | { templateKey: string }, first?: Pick<FirstMessage, 'repository'>): Record<string, unknown> {
  const context: Record<string, unknown> = 'flow' in route ? { templateChat: route.flow } : { templateKey: route.templateKey }
  // the first message's Repository documents, by id (LB-1678): each is also one of its attachments, by name, so Clavia
  // passes `{file, repositoryId}` and the server reads it as the Repository document the person may open
  if (first?.repository?.length) context.repositoryFiles = first.repository.map((r) => ({ name: r.name, repositoryId: r.repositoryId }))
  return context
}

/** The keys of server templates opened beside a chat: the panel there reads them from the server, not the store. */
const serverKeys = new Set<string>()
export const openedFromServer = (templateKey: string) => void serverKeys.add(templateKey)
export const isServerTemplateKey = (id: string) => serverKeys.has(id)

/** What the route's state carries to the chat it opens: the first message and the files to go up with it. */
export interface FirstMessage {
  text: string
  /** files from the computer, to go up as the chat's own attachments before the message is sent */
  files?: File[]
  /** files already up (New Chat's box uploads as they are picked; a Repository document's copy) */
  attachments?: MessageAttachment[]
  /** the attachments that are Repository documents, by the attachment's name, with their ids (LB-1678) */
  repository?: { name: string; repositoryId: string }[]
}

/**
 * The first message of a flow, as the dialogs and the Create New Template page say it
 * (legal-template.start-uploading.r.the-context-is-the-first-message, start-extracting, start-describing): the note,
 * else the flow's own words; files alone send no words.
 */
export function firstText(flow: TemplateFlow, note: string, count: number): string {
  if (note.trim()) return note.trim()
  if (flow === 'upload') return count === 1 ? 'Turn this into a template.' : `Turn these ${count} documents into templates.`
  if (flow === 'extract') return count === 1 ? 'Build a template from this signed contract.' : `Build templates from these ${count} signed contracts.`
  return count ? FILES_ONLY_TEXT : ''
}

/**
 * The files from the computer, ready to go up. A file renamed in the Upload dialog goes up under its new name, so the
 * template made from it takes that name (legal-template.start-uploading.r.a-renamed-file-names-its-template); Extract's
 * names stay the contracts' own (start-extracting.r.renaming-a-file-changes-nothing). Spaces become `_`, as the
 * composer's uploads do. A file from the Repository has no File here: it is already up (firstMessageOf).
 */
export function filesToSend(flow: TemplateFlow, picked: readonly ChatFile[]): File[] {
  return picked.flatMap((f) => {
    if (!f.file) return []
    const ext = /\.[a-z0-9]{2,4}$/i.exec(f.file.name)?.[0] ?? ''
    const name = uploadName(flow === 'upload' && f.label ? `${f.label}${ext}` : f.file.name)
    return [name === f.file.name ? f.file : new File([f.file], name, { type: f.file.type, lastModified: f.file.lastModified })]
  })
}

/**
 * The first message of a flow from what the dialog or the box holds: the computer's files to go up, and the Repository
 * documents already copied up, as attachments that keep their ids. A Repository document renamed in the Upload dialog
 * goes under its new name, as a computer file does (the server knows an attachment by its stored source, not its name).
 */
export function firstMessageOf(flow: TemplateFlow, picked: readonly PickedFile[], text: string): FirstMessage {
  const files = filesToSend(flow, picked)
  const attachments: MessageAttachment[] = []
  const repository: { name: string; repositoryId: string }[] = []
  for (const f of picked) {
    if (!f.attachment || !f.repositoryId) continue
    const ext = /\.[a-z0-9]{2,4}$/i.exec(f.attachment.name)?.[0] ?? ''
    const name = flow === 'upload' && f.label ? uploadName(`${f.label}${ext}`) : f.attachment.name
    attachments.push({ ...f.attachment, name })
    repository.push({ name, repositoryId: f.repositoryId })
  }
  return { text, ...(files.length ? { files } : {}), ...(attachments.length ? { attachments, repository } : {}) }
}

/** What Apply answers: the template made (a Draft, v1) or the next version of a kept one. */
export interface Applied {
  key: string
  name?: string
  version?: number
  artifactId?: string
}

/**
 * The blanks card's Apply for one card: Change `apply-placeholders` with the card's doc, the rows as the person left
 * them, the card's `target` sent back as it was given (its `draftName` the type and "Template" for a new template, LB-2139), and the chat (`caseId`), so a file the template keeps is checked
 * against the chat's attachments (templates-api.md "Making a template from files", LB-1106 B). A `target.mode: version`
 * names the kept template's `key`. `cardMessageId` names the card's own message, where the server keeps what was applied. Every Templates read is read again once it lands, so /templates lists the Draft.
 */
export async function applyPlaceholders(card: Extract<ServerCard, { kind: 'placeholders' }>, edited: BlanksGroup, caseId: string | undefined): Promise<Applied> {
  // the new template's name is its type and "Template" (LB-2139); the server numbers a taken one
  const target = applyTargetOf(card)
  const key = typeof target.templateKey === 'string' && target.templateKey ? target.templateKey : card.templateKey || undefined
  const data = await callTemplate<Applied>(LEGAL_TEMPLATE_CHANGE, {
    op: 'apply-placeholders',
    artifactId: card.artifactId,
    // the message that carries the card: the server writes what was applied onto it (`pageInputs.applied`), so the
    // card folds again with these rows when the chat is read back (uacode #68529)
    ...(card.id && !card.id.startsWith('card-') ? { cardMessageId: card.id } : {}),
    rows: applyRowsOf(card, edited),
    target,
    ...(target.mode === 'version' && key ? { key } : {}),
    ...(caseId ? { caseId } : {}),
  })
  templateWritten()
  return data
}

/** A template's chat kept on it (Change `save-chat-id`), so its Edit with Chat opens this conversation again. */
export async function saveTemplateChat(templateKey: string, chatId: string) {
  await callTemplate(LEGAL_TEMPLATE_CHANGE, { op: 'save-chat-id', key: templateKey, chatId })
  templateWritten()
}
