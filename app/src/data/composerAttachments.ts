// What the chat box's + menu adds to a message, as the enterprise chat's composer does it
// (request-2026-10-31-composer-plus-menu; www carbon MessageInput AddAttachmentAndTools, and
// the Homepage composer's addAttachments action in ua-enterprise-chat.json):
//
// - FILES: the 34 types its Homepage accepts, many at once, at most 30 to a message, 50 MB a
//   file and 7 MB an image, readable by every user of the app (fileVisibility ALL_USERS).
//   Each goes up the moment it is picked; the message cannot be sent while one is still going
//   up or one failed.
// - A FOLDER: every top-level folder picked becomes one `<folder>.zip` of the files in it that
//   are of an accepted type; the system files are dropped without a word, the others are
//   named as skipped; a folder left empty or over 50 MB is dropped.
// - TOOLS: Deep Research stays on until taken off, and travels with the message as
//   `defaultTools`, the enterprise chat's create-case parameter.
//
// Pure, so every rule is asserted in ./composerAttachments.test.ts.
import type { UploadedFile } from '@unifyapps/app-builder-sdk/hooks/upload'

/** The Homepage composer's `supportedFileTypes`, in its order. */
export const ACCEPTED_FILE_TYPES = [
  '.pdf', '.doc', '.docx', '.ppt', '.pptx', '.xlsx', '.xls', '.csv', '.odt', '.txt', '.md', '.html', '.htm',
  '.json', '.xml', '.rtf', '.png', '.jpg', '.jpeg', '.gif', '.webp', '.heic', '.heif', '.tif', '.tiff', '.svg',
  '.mp3', '.wav', '.mp4', '.mov', '.zip', '.py', '.java', '.c', '.js',
] as const

/** What the file picker is told to accept, as the composer joins it. */
export const ACCEPT = ACCEPTED_FILE_TYPES.join(', ')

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

export const isAccepted = (name: string) => (ACCEPTED_FILE_TYPES as readonly string[]).includes(extOf(name))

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
  opts: { skipTypeCheck?: boolean } = {},
): { take: F[]; refused: Refusal[] } {
  const take: F[] = []
  const refused: Refusal[] = []
  for (const f of picked) {
    if (!opts.skipTypeCheck && !isAccepted(f.name)) {
      refused.push({ name: f.name, reason: `Selected file type not allowed, allowed file types are ${ACCEPT}` })
    } else if (f.size > limitMbOf(f) * MB) {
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

// ─── folders ──────────────────────────────────────────────────────────────

/** Files a folder carries that nobody meant to send; dropped without a word. */
export const isSystemFile = (name: string) =>
  name === '.DS_Store' || name.startsWith('._') || name === 'Thumbs.db' || name === 'desktop.ini'

export interface FolderPlan<F> {
  folder: string
  /** each kept file with its path inside the folder */
  files: { path: string; file: F }[]
  skipped: string[]
}

/**
 * The picked files of a folder upload, one plan per top-level folder (zipFolders.ts): the
 * files of an accepted type are kept, system files dropped, the rest named as skipped. A
 * folder with nothing kept, or over the file limit in total, is left out.
 */
export function planFolders<F extends { name: string; size: number; webkitRelativePath: string }>(picked: readonly F[]): FolderPlan<F>[] {
  const by = new Map<string, FolderPlan<F>>()
  for (const f of picked) {
    const rel = f.webkitRelativePath || f.name
    const [top, ...rest] = rel.split('/')
    const folder = rest.length ? top! : ''
    const plan = by.get(folder) ?? { folder, files: [], skipped: [] }
    by.set(folder, plan)
    if (isSystemFile(f.name)) continue
    if (!isAccepted(f.name)) plan.skipped.push(f.name)
    else plan.files.push({ path: rest.length ? rest.join('/') : f.name, file: f })
  }
  return [...by.values()].filter(
    (p) => p.folder && p.files.length && p.files.reduce((n, x) => n + x.file.size, 0) <= MAX_FILE_MB * MB,
  )
}

/** The note under a folder's zip: "12 files · 2 skipped" (common:Uppy.FolderFileCount…). */
export function folderNote(kept: number, skipped: number): string {
  const files = `${kept} file${kept === 1 ? '' : 's'}`
  return skipped ? `${files} · ${skipped} skipped` : files
}

/** Its tooltip: up to ten of the names left out. */
export function skippedNote(names: readonly string[]): string | undefined {
  if (!names.length) return undefined
  const shown = names.slice(0, 10).join(', ')
  return `Not added (unsupported type): ${names.length > 10 ? `${shown}, …` : shown}`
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
 * (prd-work/findings.md).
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
  const save = (href: string) => {
    const a = document.createElement('a')
    a.href = href
    a.download = f.name
    a.rel = 'noreferrer'
    document.body.appendChild(a)
    a.click()
    a.remove()
  }
  try {
    const res = await fetch(f.url, { credentials: API_BASE ? 'include' : 'same-origin' })
    if (!res.ok) throw new Error(String(res.status))
    const href = URL.createObjectURL(await res.blob())
    save(href)
    setTimeout(() => URL.revokeObjectURL(href), 0)
  } catch {
    window.open(f.url, '_blank', 'noopener,noreferrer')
  }
}

/**
 * The SDK's send drops a message with no text, though the enterprise chat sends files alone.
 * A message of files only goes with this one invisible character as its text, which no
 * screen shows (prd-work/findings.md).
 */
export const FILES_ONLY_TEXT = '\u200B'
export const shownText = (text: string) => text.replace(/\u200B/g, '')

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
 * row, an odd last card under the right column, ten at most with "+N more" on the tenth.
 */
export function sentFilesLayout(files: readonly SentFile[]): { tiles: boolean; cols: number; upfront: number } {
  const tiles = files.length > 0 && files.every(isShownImage)
  if (tiles) return { tiles, cols: 0, upfront: 5 }
  return { tiles, cols: Math.min(2, files.length), upfront: files.length === 4 ? 4 : 10 }
}

// ─── tools ────────────────────────────────────────────────────────────────

export type ComposerTool = 'deepResearch'

export const TOOL_LABEL: Record<ComposerTool, { menu: string; pill: string }> = {
  deepResearch: { menu: 'Deep Research', pill: 'Research' },
}

/**
 * Which tools the menu offers for an agent, by its standard-action records (name → enabled),
 * as toolDefinitions.ts decides: Deep Research stays on unless a record turns it off. Its
 * other tools (Create Image and the rest) are not wanted here.
 */
export function toolsOffered(records: Readonly<Record<string, boolean>> | undefined): ComposerTool[] {
  if (!records) return []
  const out: ComposerTool[] = []
  if (records.deepResearch !== false) out.push('deepResearch')
  return out
}

/**
 * The create-case `defaultTools` for the tools that are on (getCreateCaseParams.ts): absent
 * while none is, so a plain message asks for what it always did. Web search is off on the
 * enterprise chat's Homepage composer, so it goes as false.
 */
export function defaultToolsOf(on: ReadonlySet<ComposerTool>) {
  if (!on.size) return undefined
  return {
    webSearch: false,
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
