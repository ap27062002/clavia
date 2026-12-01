import { describe, expect, it } from 'vitest'
import {
  isImageSent,
  isShownImage,
  previewKindOf,
  sentFilesLayout,
  fileGlyph,
  fileTypeName,
  imagesFirst,
  FILES_ONLY_TEXT,
  shownText,
  hasNoWords,
  sentFilesOf,
  MAX_FILES,
  checkFiles,
  defaultToolsOf,
  folderNote,
  landCopies,
  pendingChip,
  planFolders,
  sendHeld,
  skippedNote,
  toAttachment,
  toolsOffered,
  uploadName,
} from './composerAttachments'

const MB = 1024 * 1024
const f = (name: string, size = 10, type = 'application/pdf') => ({ name, size, type })

describe('which picked files may go up', () => {
  it('takes a file of any type (dec.2026-11-28.an-upload-takes-any-type-under-a-size-ceiling)', () => {
    const { take, refused } = checkFiles([f('a.pdf'), f('b.exe', 10, 'application/octet-stream'), f('c')], 0)
    expect(take.map((x) => x.name)).toEqual(['a.pdf', 'b.exe', 'c'])
    expect(refused).toEqual([])
  })
  it('holds a file to 50 MB and an image to 7 MB', () => {
    const { take, refused } = checkFiles([f('big.pdf', 51 * MB), f('ok.pdf', 49 * MB), f('p.png', 8 * MB, 'image/png')], 0)
    expect(take.map((x) => x.name)).toEqual(['ok.pdf'])
    expect(refused.map((r) => r.reason)).toEqual([
      'File size exceeds the maximum allowed size i.e 50 MB',
      'File size exceeds the maximum allowed size i.e 7 MB',
    ])
  })
  it('counts the files already on the message toward the 30', () => {
    const { take, refused } = checkFiles([f('a.pdf'), f('b.pdf')], MAX_FILES - 1)
    expect(take).toHaveLength(1)
    expect(refused[0]!.reason).toBe('Maximum number of files exceeded, allowed only 30 files')
  })
  it('turns spaces into underscores before a file goes up', () => {
    expect(uploadName('my  draft nda.docx')).toBe('my_draft_nda.docx')
  })
})

describe('a folder', () => {
  const file = (rel: string, size = 10) => ({ name: rel.split('/').pop()!, size, webkitRelativePath: rel })
  it('becomes one plan per top-level folder, system files dropped and every other type kept', () => {
    const { folders, loose } = planFolders([file('deals/a.pdf'), file('deals/sub/b.docx'), file('deals/.DS_Store'), file('deals/._a.pdf'), file('deals/run.exe')])
    expect(loose).toEqual([])
    expect(folders).toHaveLength(1)
    expect(folders[0]!.folder).toBe('deals')
    expect(folders[0]!.skipped).toEqual([])
  })
  it('keeps each path whole, the folder name first, as the enterprise chat zips it', () => {
    const { folders } = planFolders([file('deals/a.pdf'), file('deals/sub/b.docx'), { name: 'c.txt', size: 1, webkitRelativePath: '', relativePath: '/deals/c.txt' }])
    expect(folders[0]!.files.map((x) => x.path)).toEqual(['deals/a.pdf', 'deals/sub/b.docx', 'deals/c.txt'])
  })
  it('sends a file with no folder path as itself', () => {
    const lone = { name: 'x.pdf', size: 1, webkitRelativePath: '' }
    const { folders, loose } = planFolders([lone, file('d/a.pdf')])
    expect(loose).toEqual([lone])
    expect(folders.map((p) => p.folder)).toEqual(['d'])
  })
  it('makes one plan for each top-level folder dropped together', () => {
    expect(planFolders([file('a/1.txt'), file('b/2.txt'), file('a/3.txt')]).folders.map((p) => [p.folder, p.files.length])).toEqual([
      ['a', 2],
      ['b', 1],
    ])
  })
  it('is left out when nothing in it is kept, or it is over 50 MB together', () => {
    expect(planFolders([file('x/.DS_Store')]).folders).toEqual([])
    expect(planFolders([file('y/a.pdf', 30 * MB), file('y/b.pdf', 30 * MB)]).folders).toEqual([])
  })
  it('notes what it holds and names what it left out', () => {
    expect(folderNote(1, 0)).toBe('1 file')
    expect(folderNote(12, 2)).toBe('12 files · 2 skipped')
    expect(skippedNote([])).toBeUndefined()
    expect(skippedNote(['a.exe'])).toBe('Not added (unsupported type): a.exe')
    const many = Array.from({ length: 12 }, (_, i) => `f${i}.exe`)
    expect(skippedNote(many)).toBe(`Not added (unsupported type): ${many.slice(0, 10).join(', ')}, +2`)
  })
})

describe('sending', () => {
  it('waits while a file is going up, and while one failed', () => {
    expect(sendHeld([{ status: 'success' }])).toBeUndefined()
    expect(sendHeld([{ status: 'uploading' }, { status: 'error' }])).toBe('uploading')
    expect(sendHeld([{ status: 'error' }])).toBe('failed')
  })
  it('carries a finished upload as the enterprise chat FileType', () => {
    const a = toAttachment({ id: 'u1', name: 'nda.pdf', size: 5, type: 'application/pdf', status: 'success', progress: 100, url: 'https://x/nda.pdf', key: 'k/nda.pdf' })
    expect(a).toEqual({ id: 'u1', name: 'nda.pdf', url: 'https://x/nda.pdf', source: 'k/nda.pdf', sourceType: 'CLOUD_STORAGE', fileType: 'pdf', size: 5, type: 'FILE', mimeType: 'application/pdf' })
    expect(toAttachment({ id: 'u2', name: 'a.txt', size: 1, type: 'text/plain', status: 'uploading', progress: 10 })).toBeUndefined()
  })
  it('sends defaultTools only while a tool is on, with web search off', () => {
    expect(defaultToolsOf(new Set())).toBeUndefined()
    expect(defaultToolsOf(new Set(['deepResearch']))).toEqual({ webSearch: false, deepResearch: true, documentVision: false, enableKnowledge: false, generateImageTool: false })
    expect(defaultToolsOf(new Set(['webSearch']))).toEqual({ webSearch: true, deepResearch: false, documentVision: false, enableKnowledge: false, generateImageTool: false })
  })
})

describe('which tools the menu offers', () => {
  it('offers Deep Research unless the agent turns it off, and nothing else', () => {
    expect(toolsOffered(undefined)).toEqual([])
    expect(toolsOffered({ webSearch: true, generateImageTool: true })).toEqual(['webSearch', 'deepResearch'])
    expect(toolsOffered({ webSearch: false })).toEqual(['deepResearch'])
    expect(toolsOffered({})).toEqual(['deepResearch'])
    expect(toolsOffered({ deepResearch: false })).toEqual([])
  })
})

describe('sentFilesOf', () => {
  it('reads the files off a message’s Media blocks', () => {
    expect(
      sentFilesOf({
        message: [
          { blockType: 'Typography', data: { text: 'hi' } },
          { blockType: 'Media', data: [{ name: 'a.png', url: 'https://u/a', mimeType: 'image/png', fileType: 'png' }, { name: 'b.pdf' }, { nope: 1 }] },
        ],
      }),
    ).toEqual([{ name: 'a.png', url: 'https://u/a', mimeType: 'image/png', fileType: 'png' }, { name: 'b.pdf' }])
    expect(sentFilesOf(undefined)).toEqual([])
  })
  it('prefers the attachments create-case stored on the message', () => {
    expect(
      sentFilesOf({ attachments: [{ name: 'n.txt', url: '/api/file/download/x', fileType: 'txt', mimeType: 'text/plain', size: '49' }], message: [] }),
    ).toEqual([{ name: 'n.txt', url: '/api/file/download/x', fileType: 'txt', mimeType: 'text/plain' }])
  })
  it('tells an image from a file', () => {
    expect(isImageSent({ name: 'x', mimeType: 'image/png' })).toBe(true)
    expect(isImageSent({ name: 'shot.JPG' })).toBe(true)
    expect(isImageSent({ name: 'nda.pdf' })).toBe(false)
  })
})

describe('how a file looks', () => {
  it('picks the glyph by type', () => {
    expect(fileGlyph('a.PDF')).toMatch(/\/pdf-artifact-02\.svg$/)
    expect(fileGlyph('a.doc')).toMatch(/\/docx-artifact-02\.svg$/)
    expect(fileGlyph('a.txt')).toMatch(/\/text-artifact-02\.svg$/)
    expect(fileGlyph('photo', 'image/png')).toMatch(/\/image-artifact-02\.svg$/)
    expect(fileGlyph('run.py')).toMatch(/\/generic-artifact-02\.svg$/)
  })
  it('names Office files by product, others by type', () => {
    expect(fileTypeName('MSA.docx')).toBe('Microsoft Word')
    expect(fileTypeName('a.xls')).toBe('Microsoft Excel')
    expect(fileTypeName('deck.pptx')).toBe('Microsoft PowerPoint')
    expect(fileTypeName('terms.csv')).toBe('CSV')
    expect(fileTypeName('Vendor.zip')).toBe('ZIP')
  })
  it('puts images first, keeping order', () => {
    expect(imagesFirst(['a.pdf', 'b.png', 'c.csv', 'd.jpg'], (n) => /png|jpg/.test(n))).toEqual(['b.png', 'd.jpg', 'a.pdf', 'c.csv'])
  })
  it('hides the files-only stand-in', () => {
    expect(shownText(FILES_ONLY_TEXT)).toBe('')
  })
  it('reads a files-only message as having no words (LB-443)', () => {
    expect(hasNoWords(FILES_ONLY_TEXT)).toBe(true)
    expect(hasNoWords(`\n${FILES_ONLY_TEXT} \n`)).toBe(true)
    expect(hasNoWords('')).toBe(true)
    expect(hasNoWords('Take inspiration')).toBe(false)
  })
})

describe("a sent message's files", () => {
  const f = (name: string, mimeType?: string) => ({ name, ...(mimeType ? { mimeType } : {}) })
  it('draws pictures alone as tiles, five at most', () => {
    expect(sentFilesLayout([f('a.png'), f('b.jpg')])).toEqual({ tiles: true, upfront: 5 })
  })
  it('draws any mix as cards, ten at most, four as 2x2', () => {
    expect(sentFilesLayout([f('a.png'), f('b.pdf')])).toEqual({ tiles: false, upfront: 10 })
    expect(sentFilesLayout([f('b.pdf')])).toEqual({ tiles: false, upfront: 10 })
    expect(sentFilesLayout([f('1.pdf'), f('2.pdf'), f('3.pdf'), f('4.pdf')]).upfront).toBe(4)
  })
  it('treats HEIC and TIFF as files, not pictures', () => {
    expect(isShownImage(f('a.heic', 'image/heic'))).toBe(false)
    expect(sentFilesLayout([f('a.heic'), f('b.png')]).tiles).toBe(false)
  })
  it('previews what the viewer can show and downloads the rest', () => {
    expect(previewKindOf(f('a.png'))).toBe('image')
    expect(previewKindOf(f('a.mp4'))).toBe('video')
    expect(previewKindOf(f('a.pdf'))).toBe('pdf')
    expect(previewKindOf(f('a.csv'))).toBe('csv')
    expect(previewKindOf(f('a.docx'))).toBe('docx')
    expect(previewKindOf(f('a.pptx'))).toBe('pptx')
    expect(previewKindOf(f('a.json'))).toBe('code')
    for (const n of ['a.xlsx', 'a.doc', 'a.md', 'a.html', 'a.xml', 'a.zip', 'a.heic', 'a.mp3']) expect(previewKindOf(f(n))).toBeUndefined()
  })
})

// chat-thread.attach-context.r.every-attachment-is-the-same-chip: a cloud copy is held under the
// count while it runs, and read against the size rule when it lands, in the disk upload's words
describe('a stored copy landing in its held chip', () => {
  const held = [pendingChip('a', 'Acme.pdf'), pendingChip('b', 'Photo.png'), pendingChip('c', 'Gone.pdf')]
  it('lands a copy under the size rule and refuses one over it, from its real size and type', () => {
    const { land, refused } = landCopies(held.slice(0, 2), [
      { id: 'a', name: 'Acme.pdf', file: { link: '/l/a', name: 'Acme.pdf', mimeType: 'application/pdf', size: 40 * MB } },
      { id: 'b', name: 'Photo.png', file: { link: '/l/b', name: 'Photo.png', mimeType: 'image/png', size: 8 * MB } },
      { id: 'c', name: 'Gone.pdf', file: { link: '/l/c', mimeType: 'application/pdf', size: 1 } },
    ])
    expect(land.map((x) => [x.id, x.status])).toEqual([['a', 'success']])
    expect(refused).toEqual([{ id: 'b', name: 'Photo.png', reason: 'File size exceeds the maximum allowed size i.e 7 MB' }])
  })
  it('a held chip holds Send until it lands', () => {
    expect(sendHeld(held)).toBe('uploading')
  })
})
