// What the chat box's + menu adds to a message, as the enterprise chat's composer does it
// (request-2026-10-31-composer-plus-menu; www carbon MessageInput AddAttachmentAndTools, and
// the Homepage composer's addAttachments action in ua-enterprise-chat.json):
//
// - FILES: any type, many at once (dec.2026-11-28.an-upload-takes-any-type-under-a-size-ceiling),
//   at most 30 to a message, 50 MB a file and 7 MB an image until engineering names the ceiling, readable by every user of the app (fileVisibility ALL_USERS).
//   Each goes up the moment it is picked; the message cannot be sent while one is still going
//   up or one failed.
// - A FOLDER: every top-level folder picked becomes one `<folder>.zip` of the files in it that
//   are not system files, which are dropped without a word; a folder left empty or over 50 MB is
//   dropped. The zip keeps each file's path with the folder's name first and holds no folder
//   entries, as the enterprise chat's stored fflate zip; it counts as one file of the 30.
// - TOOLS: Deep Research stays on until taken off, and travels with the message as
//   `defaultTools`, the enterprise chat's create-case parameter.
//
// Pure, so every rule is asserted in ./composerAttachments.test.ts.
import type { UploadedFile } from '@unifyapps/app-builder-sdk/hooks/upload'
import { saveFromUrl } from '@/lib/saveFile'
import type { CopiedFile } from './cloudDrives'
import type { CreateType } from './plusMenu'

/** At most this many files on one message, those already attached included. */
export const MAX_FILES = 30
export const MAX_FILE_MB = 50
export const MAX_IMAGE_MB = 7
const MB = 1024 * 1024

/** Who may read a file attached here: every user of the app (the Homepage's ALL_USERS). */
export const ATTACHMENT_SCOPE = 'ALL_USERS' as const

/** The banner over the box while files are attached (copilot:AttachmentWarning). */
export const ATTACHMENT_WARNING = 'Uploaded files are stored for up to 15 days. Avoid sharing sensitive documents.'

const extOf = (name: string) => {
  const i = name.lastIndexOf('.')
  return i < 0 ? '' : name.slice(i).toLowerCase()
}

/** A file's own limit, in MB: images have the smaller one. */
export const limitMbOf = (file: { type: string }) => (file.type.startsWith('image/') ? MAX_IMAGE_MB : MAX_FILE_MB)

/** The composer's spaces-to-underscores, before a file goes up. */
export const uploadName = (name: string) => name.replace(/\s+/g, '_')

export interface Refusal {
  name: string
  reason: string
}

/**
 * Which of the picked files may go up, and why each other one may not, in the enterprise
 * chat's words (common:Uppy.*). Past the count, the rest are refused together.
 */
export function checkFiles<F extends { name: string; size: number; type: string }>(
  picked: readonly F[],
  alreadyAttached: number,
): { take: F[]; refused: Refusal[] } {
  const take: F[] = []
  const refused: Refusal[] = []
  // any type is taken; only the size and the count turn a file away
  for (const f of picked) {
    if (f.size > limitMbOf(f) * MB) {
      refused.push({ name: f.name, reason: `File size exceeds the maximum allowed size i.e ${limitMbOf(f)} MB` })
    } else if (alreadyAttached + take.length >= MAX_FILES) {
      refused.push({ name: f.name, reason: `Maximum number of files exceeded, allowed only ${MAX_FILES} files` })
    } else take.push(f)
  }
  return { take, refused }
}

/** The attachment a message carries: the enterprise chat's FileType for a finished upload. */
export interface MessageAttachment {
  id: string
  name: string
  url: string
  source: string
  sourceType: 'URL' | 'CLOUD_STORAGE'
  fileType: string
  size: number
  type: 'FILE'
  mimeType: string
}

export function toAttachment(file: UploadedFile): MessageAttachment | undefined {
  if (file.status !== 'success' || !file.url) return undefined
  const byUrl = !file.key
  return {
    id: file.id,
    name: file.name,
    url: file.url,
    source: byUrl ? file.url : file.key!,
    sourceType: byUrl ? 'URL' : 'CLOUD_STORAGE',
    fileType: extOf(file.name).slice(1),
    size: file.size,
    type: 'FILE',
    mimeType: file.type,
  }
}

/** Why the message may not go yet, or undefined when it may (useCopilotInputActions). */
export function sendHeld(files: readonly Pick<UploadedFile, 'status'>[]): 'uploading' | 'failed' | undefined {
  if (files.some((f) => f.status === 'uploading')) return 'uploading'
  if (files.some((f) => f.status === 'error')) return 'failed'
  return undefined
}

// ─── stored copies ────────────────────────────────────────────────────────
// A file already in chat storage when it reaches the box (a cloud drive's copy, a Repository
// document) rides as the same chip as a disk upload, with no second upload
// (chat-thread.attach-context.r.every-attachment-is-the-same-chip).

/** A stored copy as an upload that already finished: its link is the URL, its key the source. */
export function storedChip(id: string, copied: CopiedFile, fallbackName: string): UploadedFile {
  const url = copied.link!
  const type = copied.mimeType || ''
  return {
    id,
    name: copied.name || fallbackName,
    size: copied.size ?? 0,
    type,
    status: 'success',
    progress: 100,
    url,
    ...(type.startsWith('image/') ? { previewUrl: url } : {}),
    ...(copied.source ? { key: copied.source } : {}),
  }
}

/** A chip held while its copy runs: it takes its slot at once and holds Send until it lands. */
export function pendingChip(id: string, name: string): UploadedFile {
  return { id, name, size: 0, type: '', status: 'uploading', progress: 0 }
}

/**
 * Finished copies for their held chips. The count was taken when each was held; the size rule is
 * read here, from the copy's own size and type, in the disk upload's words. A copy whose chip was
 * removed meanwhile is neither landed nor refused.
 */
export function landCopies(
  held: readonly Pick<UploadedFile, 'id'>[],
  done: readonly { id: string; file: CopiedFile; name: string }[],
): { land: UploadedFile[]; refused: (Refusal & { id: string })[] } {
  const still = new Set(held.map((f) => f.id))
  const land: UploadedFile[] = []
  const refused: (Refusal & { id: string })[] = []
  for (const d of done) {
    if (!still.has(d.id)) continue
    const chip = storedChip(d.id, d.file, d.name)
    const [r] = checkFiles([chip], 0).refused
    if (r) refused.push({ ...r, id: d.id })
    else land.push(chip)
  }
  return { land, refused }
}

// ─── folders ──────────────────────────────────────────────────────────────

/** Files a folder carries that nobody meant to send; dropped without a word. */
export const isSystemFile = (name: string) =>
  name === '.DS_Store' || name.startsWith('._') || name === 'Thumbs.db' || name === 'desktop.ini'

export interface FolderPlan<F> {
  folder: string
  /** each kept file with its whole path from the folder picked, the folder's own name first,
   *  so the zip opens to the folder (the enterprise chat's zip entries) */
  files: { path: string; file: F }[]
  skipped: string[]
}

/** A picked file's path from the folder picked, leading slashes off; undefined for a loose file. */
const relPathOf = (f: { webkitRelativePath?: string; relativePath?: string | null }) => {
  const rel = f.relativePath || f.webkitRelativePath
  return rel ? rel.replace(/^\/+/, '') : undefined
}

/**
 * The picked files of a folder upload, as the enterprise chat splits them (Copilot chunk EZ/CZ):
 * a file with no folder path goes up as itself; the rest make one plan per top-level folder, every
 * file kept but the system files, which are dropped. A folder with nothing kept, or over the file
 * limit in total, is left out without a word.
 */
export function planFolders<F extends { name: string; size: number; webkitRelativePath?: string; relativePath?: string | null }>(
  picked: readonly F[],
): { loose: F[]; folders: FolderPlan<F>[] } {
  const loose: F[] = []
  const by = new Map<string, FolderPlan<F>>()
  for (const f of picked) {
    const path = relPathOf(f)
    if (!path) {
      loose.push(f)
      continue
    }
    const folder = path.split('/')[0]!
    const plan = by.get(folder) ?? { folder, files: [], skipped: [] }
    by.set(folder, plan)
    if (isSystemFile(f.name)) continue
    plan.files.push({ path, file: f })
  }
  const folders = [...by.values()].filter(
    (p) => p.files.length && p.files.reduce((n, x) => n + x.file.size, 0) <= MAX_FILE_MB * MB,
  )
  return { loose, folders }
}

/** The note under a folder's zip: "12 files · 2 skipped" (common:Uppy.FolderFileCount…). */
export function folderNote(kept: number, skipped: number): string {
  const files = `${kept} file${kept === 1 ? '' : 's'}`
  return skipped ? `${files} · ${skipped} skipped` : files
}

/** Its tooltip: up to ten of the names left out, then "+N" (common:Uppy.FolderSkippedFiles). */
export function skippedNote(names: readonly string[]): string | undefined {
  if (!names.length) return undefined
  const shown = names.slice(0, 10)
  const more = names.length - shown.length
  return `Not added (unsupported type): ${more ? `${shown.join(', ')}, +${more}` : shown.join(', ')}`
}

// ─── how a file looks ─────────────────────────────────────────────────────

const GLYPH_BASE = 'https://assets.unifyapps.com/images/platform/enterprise-search'
const GLYPH_BY_EXT: Record<string, string> = {
  pdf: 'pdf', doc: 'docx', docx: 'docx', odt: 'docx', rtf: 'docx', ppt: 'pptx', pptx: 'pptx', xls: 'xlsx', xlsx: 'xlsx',
  csv: 'csv', md: 'md', txt: 'text', json: 'json', html: 'html', htm: 'html', zip: 'zip',
}
const IMAGE_EXT = /^(png|jpe?g|gif|webp|svg|heic|heif|tiff?)$/i
const extName = (name: string) => (name.includes('.') ? name.split('.').pop()!.toLowerCase() : '')

/** The enterprise chat's file glyph for a file (its `*-artifact-02.svg` set), by type. */
export function fileGlyph(name: string, mimeType = ''): string {
  const ext = extName(name)
  const key = mimeType.startsWith('image/') || IMAGE_EXT.test(ext) ? 'image' : (GLYPH_BY_EXT[ext] ?? 'generic')
  return `${GLYPH_BASE}/${key}-artifact-02.svg`
}

/** The line under a file's name (getFileTypeName): Office files by product, others by type. */
export function fileTypeName(name: string, mimeType = ''): string {
  const ext = extName(name)
  if (/^docx?$/.test(ext) || mimeType.includes('wordprocessingml') || mimeType === 'application/msword') return 'Microsoft Word'
  if (/^xlsx?$/.test(ext) || mimeType.includes('spreadsheetml') || mimeType === 'application/vnd.ms-excel') return 'Microsoft Excel'
  if (/^pptx?$/.test(ext) || mimeType.includes('presentationml') || mimeType === 'application/vnd.ms-powerpoint') return 'Microsoft PowerPoint'
  return ext.toUpperCase()
}

/** Images first, then the other files, each in the order attached (as the box shows them). */
export function imagesFirst<F>(files: readonly F[], isImage: (f: F) => boolean): F[] {
  return [...files.filter(isImage), ...files.filter((f) => !isImage(f))]
}

/**
 * The platform stores a message's files last first, so they go reversed to read back in the
 * order attached; the files a page shows for a send are kept in that same order
 * (prd-work/findings/before-2026-11-15.md).
 */
export const platformOrder = <F>(files: readonly F[]): F[] => [...files].reverse()

const API_BASE = import.meta.env.VITE_ENTITY_API_BASE || ''

/**
 * A file the viewer cannot show goes to the person's downloads. A file on another origin
 * ignores the anchor's `download`, so it is fetched first and saved from memory; one that
 * cannot be fetched opens in a new tab, never in place of the chat.
 */
export async function downloadSentFile(f: SentFile) {
  if (!f.url) return
  await saveFromUrl(f.url, f.name, API_BASE ? 'include' : 'same-origin')
}

/**
 * The SDK's send drops a message with no text, though the enterprise chat sends files alone.
 * A message of files only goes with this one invisible character as its text, which no
 * screen shows (prd-work/findings/before-2026-11-15.md).
 */
export const FILES_ONLY_TEXT = '\u200B'
export const shownText = (text: string) => text.replace(/\u200B/g, '')
/** A sent message with no words a person wrote: only the stand-in, or blank (LB-443). */
export const hasNoWords = (text: string) => !shownText(text).trim()

// ─── a sent message's files (generateMediaBlock, Media, MediaViewer) ─────

const extOfSent = (f: SentFile) => (f.fileType || f.name.split('.').pop() || '').toLowerCase().replace(/^\./, '')

/** A picture the browser can draw; HEIC and TIFF are files, as there (isBrowserUnsupportedImage). */
export function isShownImage(f: SentFile): boolean {
  const ext = extOfSent(f)
  const mime = (f.mimeType ?? '').toLowerCase()
  if (/^(heic|heif|tiff?)$/.test(ext) || /image\/(heic|heif|tiff)/.test(mime)) return false
  return mime.startsWith('image/') || /^(png|jpe?g|gif|webp|svg|avif|bmp)$/.test(ext)
}

const CODE_EXT = new Set(['txt', 'log', 'json', 'js', 'ts', 'tsx', 'jsx', 'py', 'java', 'go', 'rb', 'rs', 'yaml', 'yml', 'sh', 'sql', 'css'])

export type PreviewKind = 'image' | 'video' | 'pdf' | 'csv' | 'docx' | 'pptx' | 'code'

/**
 * What the viewer opens a sent file as, or undefined when a click downloads it instead
 * (getMediaPreviewKind with DocViewer's registry): pictures, videos, PDFs, CSVs, Word and
 * PowerPoint, and plain-text and code files. Excel, legacy Office, Markdown, HTML, XML, zips and
 * the rest download.
 */
export function previewKindOf(f: SentFile): PreviewKind | undefined {
  const ext = extOfSent(f)
  const mime = (f.mimeType ?? '').toLowerCase()
  if (isShownImage(f)) return 'image'
  if (mime.startsWith('video/') || /^(mp4|mov|webm|m4v)$/.test(ext)) return 'video'
  if (ext === 'pdf' || mime === 'application/pdf') return 'pdf'
  if (ext === 'csv' || mime === 'text/csv') return 'csv'
  if (ext === 'docx') return 'docx'
  if (ext === 'pptx') return 'pptx'
  if (CODE_EXT.has(ext)) return 'code'
  return undefined
}

/**
 * How a person's sent files are laid out. Pictures alone are 88px tiles in a row that wraps,
 * five at most with "+N" on the fifth, and four as a 2x2. Anything else is file cards, two to a
 * row while the chat column has room (the CSS wraps them), ten at most with "+N more" on the tenth.
 */
export function sentFilesLayout(files: readonly SentFile[]): { tiles: boolean; upfront: number } {
  const tiles = files.length > 0 && files.every(isShownImage)
  if (tiles) return { tiles, upfront: 5 }
  return { tiles, upfront: files.length === 4 ? 4 : 10 }
}

// ─── tools ────────────────────────────────────────────────────────────────

export type ComposerTool = 'webSearch' | 'deepResearch'

export const TOOL_LABEL: Record<ComposerTool, { menu: string; pill: string }> = {
  webSearch: { menu: 'Web search', pill: 'Web search' },
  deepResearch: { menu: 'Deep research', pill: 'Research' },
}

/**
 * Which tools the menu offers for an agent, by its standard-action records (name → enabled),
 * in the prototype's order: Web search, then Deep research
 * (chat-thread.tag-in-an-ask.r.web-is-not-a-kind-to-tag). Deep Research stays on unless a record
 * turns it off, as toolDefinitions.ts decides; Web search shows only when the agent has its record
 * switched on. Its other tools (Create Image and the rest) are not wanted here.
 */
export function toolsOffered(records: Readonly<Record<string, boolean>> | undefined): ComposerTool[] {
  if (!records) return []
  const out: ComposerTool[] = []
  if (records.webSearch === true) out.push('webSearch')
  if (records.deepResearch !== false) out.push('deepResearch')
  return out
}

/**
 * The create-case `defaultTools` for the tools that are on (getCreateCaseParams.ts): absent
 * while none is, so a plain message asks for what it always did.
 */
export function defaultToolsOf(on: ReadonlySet<ComposerTool>) {
  if (!on.size) return undefined
  return {
    webSearch: on.has('webSearch'),
    deepResearch: on.has('deepResearch'),
    documentVision: false,
    enableKnowledge: false,
    generateImageTool: false,
  }
}

/** What a send carries beside its text. */
export interface ComposerExtra {
  attachments?: MessageAttachment[]
  defaultTools?: NonNullable<ReturnType<typeof defaultToolsOf>>
  /** the skills picked with "/" for this message, by record id (LB-870) */
  skillIds?: string[]
  /** the resources tagged with @ or the Source picker, for the agent to read by type and id
   *  (chat-thread.tag-in-an-ask); people are not here */
  mentions?: ReferenceMention[]
  /** the model New Chat's picker chose for this message (LB-1562); absent for Auto, the agent's default */
  modelId?: string | null
  /** a Create chip on this message: the kind, sent as the platform's messageContext.create.type
   *  (LB-1750); absent when no Create chip is on the message */
  create?: CreateType
}

/** A tagged resource as the copilot's send carries it (`referenceMentions`, sent as `mentions`). */
export interface ReferenceMention {
  /** PLAYBOOK, TEMPLATE or ARTIFACT: the types the agent's `read_mentioned_item` reads */
  type: string
  id: string
  metadata: { name: string; [key: string]: unknown }
}

// ─── on a sent message ────────────────────────────────────────────────────

/** What a sent message shows of a file it carried. */
export interface SentFile {
  name: string
  url?: string
  mimeType?: string
  fileType?: string
}

const isImageFile = (f: SentFile) =>
  (f.mimeType ?? '').startsWith('image/') || /^(png|jpe?g|gif|webp|svg|heic|heif|tiff?)$/i.test(f.fileType ?? f.name.split('.').pop() ?? '')

export const isImageSent = isImageFile

const readFile = (d: unknown): SentFile | undefined => {
  const f = d as Record<string, unknown> | null
  if (!f || typeof f.name !== 'string') return undefined
  return {
    name: f.name,
    ...(typeof f.url === 'string' ? { url: f.url } : {}),
    ...(typeof f.mimeType === 'string' ? { mimeType: f.mimeType } : {}),
    ...(typeof f.fileType === 'string' ? { fileType: f.fileType } : {}),
  }
}

/**
 * The files a person's message carried: the message's own `attachments` (what create-case
 * stores), else its Media blocks (useGetBlockJson → generateMediaBlock,
 * `{blockType: 'Media', data: FileType[]}`). Sent in the order they were attached.
 */
export function sentFilesOf(m: { attachments?: unknown; message?: unknown } | undefined): SentFile[] {
  const own = Array.isArray(m?.attachments) ? m.attachments : []
  const fromBlocks = Array.isArray(m?.message)
    ? m.message.flatMap((b) => {
        const block = b as { blockType?: unknown; data?: unknown } | null
        return block?.blockType === 'Media' && Array.isArray(block.data) ? block.data : []
      })
    : []
  return (own.length ? own : fromBlocks).map(readFile).filter((f): f is SentFile => !!f)
}
