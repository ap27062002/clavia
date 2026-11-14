// The view-only Word viewer (request 2026-11-11, q.legal-document-view-only-docx-preview): the
// platform DocViewer's options, frame and limits (unify-apps/www), ported. Pure parts only: the
// test environment has no DOM.
import JSZip from 'jszip'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { trackedChanges } from './changeAuthors'
import { canRetry, failureState, stateLine } from './DocxView'
import { docxMarkupBytes } from './docxMarkupBytes'
import { mapSymbolBullets, suppressUnnumberedLevelIndents } from './fidelityFixups'
import { familiesUsed } from './frameFonts'
import { DOCX_MARKUP_MAX, DOCX_MAX, DocxLoadError, fileRequest, inflatedBytes, loadDocx } from './load'
import { readBodyWithLimit } from './readBodyWithLimit'
import { autoHyphenation, CSP, FRAME_STYLE, OPTIONS, finishSrcDoc, sealStyleText, sealStyles } from './render'
import { collectSectionProps, inheritHeaderFooterRefs } from './sectionInheritance'
import { collectSplitContinuationLeads } from './splitContinuations'
import { buildDefaultRunFontInherit, buildRunFontSizeOverrides, buildTableCellSpacingOverrides } from './styleOverrides'
import { orderNumberingBeforeStyles } from './styleSheetOrder'

async function docx(parts: Record<string, string>): Promise<ArrayBuffer> {
  const zip = new JSZip()
  for (const [name, text] of Object.entries(parts)) zip.file(name, text)
  return await zip.generateAsync({ type: 'arraybuffer' })
}

describe('the docx-preview options are the platform’s', () => {
  it('draws tracked changes, keeps Word’s own page breaks, and keeps images inside the frame', () => {
    expect(OPTIONS).toEqual({
      className: 'docx',
      inWrapper: true,
      breakPages: true,
      ignoreLastRenderedPageBreak: false,
      renderChanges: true,
      // the platform turns comments on; here they stay off (q.legal-document-view-only-word-comments):
      // a file's own Word comments would reach everyone who opens it, where Download gives each
      // person only the threads they may read
      renderComments: false,
      useBase64URL: true,
    })
  })

  it('lets the frame load nothing from outside: images, fonts and media from data: only, no script', () => {
    expect(CSP).toBe("default-src 'none'; img-src data:; style-src 'unsafe-inline'; font-src data:; media-src data:")
    expect(CSP).not.toMatch(/script-src/)
  })

  it('draws an insertion green and underlined and a deletion red and struck, in the app colours (LB-581)', () => {
    expect(FRAME_STYLE).toContain('.docx ins{text-decoration:underline;text-decoration-color:rgba(31,110,70,.45);text-underline-offset:3px;color:#1F6E46;background:#E8F2EC;border-radius:2px}')
    expect(FRAME_STYLE).toContain('.docx del{text-decoration:line-through;text-decoration-color:rgba(180,72,60,.6);color:#B4483C}')
    expect(FRAME_STYLE).not.toContain('comment')
    // Word's 108-twip cell padding, at zero specificity
    expect(FRAME_STYLE).toContain('.docx :where(td,th){padding:4pt 5.4pt}')
  })
})

describe('autoHyphenation: the file’s own setting', () => {
  it('is on only when settings.xml turns it on', () => {
    expect(autoHyphenation('<w:settings><w:autoHyphenation/></w:settings>')).toBe(true)
    expect(autoHyphenation('<w:settings><w:autoHyphenation w:val="true"/></w:settings>')).toBe(true)
    expect(autoHyphenation('<w:settings><w:autoHyphenation w:val="0"/></w:settings>')).toBe(false)
    expect(autoHyphenation('<w:settings><w:autoHyphenation w:val="false"/></w:settings>')).toBe(false)
    expect(autoHyphenation('')).toBe(false)
  })
})

describe('familiesUsed: Word’s stand-in fonts go into the frame only when the document names them', () => {
  it('finds Calibri and Cambria, case blind', () => {
    expect([...familiesUsed('font-family: CALIBRI; x: Cambria')].sort()).toEqual(['Calibri', 'Cambria'])
    expect(familiesUsed('font-family: Times New Roman').size).toBe(0)
  })
})

describe('the parsed-tree fixups (platform fidelityFixups, sectionInheritance, splitContinuations)', () => {
  it('maps a Symbol-font bullet to its Unicode twin and drops the symbol font', () => {
    const level = { levelText: '', rStyle: { 'font-family': 'Symbol' } as Record<string, string> }
    mapSymbolBullets({ numberingPart: { domNumberings: [level] } })
    expect(level.levelText).toBe('•')
    expect(level.rStyle['font-family']).toBeUndefined()
  })

  it('clears the indent of a level that shows no number', () => {
    const level = { format: 'none', pStyle: { 'text-indent': '-18pt', 'margin-inline-start': '36pt', color: 'red' } as Record<string, string> }
    suppressUnnumberedLevelIndents({ numberingPart: { domNumberings: [level] } })
    expect(level.pStyle).toEqual({ color: 'red' })
  })

  it('gives a section with no header or footer reference the one before it', () => {
    const first = { headerRefs: ['h1'], footerRefs: ['f1'] }
    const second: { headerRefs?: unknown[]; footerRefs?: unknown[] } = {}
    const sections = collectSectionProps({ documentPart: { body: { children: [{ sectionProps: first }], props: second } } })
    inheritHeaderFooterRefs(sections)
    expect(second).toEqual({ headerRefs: ['h1'], footerRefs: ['f1'] })
  })

  it('reads the words after Word’s saved page break, so the clone’s phantom number can be taken off', () => {
    const paragraph = {
      type: 'paragraph',
      children: [{ type: 'run', children: [{ text: 'Term. ' }, { type: 'break', break: 'lastRenderedPageBreak' }, { text: 'continues   here' }] }],
    }
    expect(collectSplitContinuationLeads({ documentPart: { body: { children: [paragraph] } } })).toEqual(['continues here'])
  })
})

describe('the stylesheet fixups (platform styleOverrides, styleSheetOrder)', () => {
  it('mirrors a style’s run size onto its paragraph', () => {
    expect(buildRunFontSizeOverrides('p.docx_heading1 span {\r\n  font-size: 8.50pt;\r\n}')).toBe('p.docx_heading1 { font-size: 8.50pt; }')
  })

  it('lets a classless span take the Normal font its paragraph has', () => {
    expect(buildDefaultRunFontInherit('.docx p, p.docx_normal span {\r\n  font-family: Calibri;\r\n  font-size: 10.5pt;\r\n}', 'docx')).toBe(
      '.docx span:where(:not([class])){font-family:inherit;font-size:inherit}',
    )
  })

  it('gives a table style’s zero cell margin a 4pt inset', () => {
    expect(buildTableCellSpacingOverrides('table.docx_grid td {\r\n  padding-top: 0.00pt;\r\n  padding-bottom: 0pt;\r\n}', 'docx')).toBe(
      'table.docx_grid td{padding-top:4pt;padding-bottom:4pt}',
    )
  })

  it('puts the numbering sheet before the document styles, so a style’s own indent wins', () => {
    const node = (nodeType: number, nodeValue: string | null, nodeName: string) => ({ nodeType, nodeValue, nodeName }) as unknown as Node
    const stylesMark = node(8, 'docxjs document styles', '#comment')
    const styles = node(1, null, 'STYLE')
    const numberingMark = node(8, 'docxjs document numbering styles', '#comment')
    const numbering = node(1, null, 'STYLE')
    expect(orderNumberingBeforeStyles([stylesMark, styles, numberingMark, numbering])).toEqual([numberingMark, numbering, stylesMark, styles])
  })
})

describe('the size limits (platform registry: 50 MB of file, 50 MB of markup)', () => {
  afterEach(() => vi.unstubAllGlobals())

  it('weighs the xml parts of a docx, not its media', async () => {
    const buffer = await docx({ 'word/document.xml': 'x'.repeat(1000), 'word/media/image1.png': 'y'.repeat(5000) })
    expect(docxMarkupBytes(buffer)).toBe(1000)
    expect(docxMarkupBytes(new TextEncoder().encode('not a zip').buffer)).toBeUndefined()
  })

  it('stops reading a body once it passes the ceiling', async () => {
    const res = new Response(new Uint8Array(200))
    await expect(readBodyWithLimit(res, 100)).rejects.toThrow('exceeds max bytes')
  })

  it('refuses a file whose size says it is over 50 MB, before reading it', async () => {
    const body = vi.fn()
    vi.stubGlobal('fetch', vi.fn(async () => ({ ok: true, headers: new Headers({ 'content-length': String(DOCX_MAX + 1) }), body: null, arrayBuffer: body })))
    const failure = await loadDocx('/api/file/asset/download/x').catch((e: unknown) => e)
    expect(failure).toBeInstanceOf(DocxLoadError)
    expect((failure as DocxLoadError).reason).toBe('too-large')
    expect(body).not.toHaveBeenCalled()
  })

  it('says an empty file is empty, not unreadable', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response(new Uint8Array(0), { headers: { 'content-length': '0' } })))
    const failure = (await loadDocx('/api/file/x').catch((e: unknown) => e)) as DocxLoadError
    expect(failure.reason).toBe('empty-file')
  })

  it('a file that is gone (404, 410) says so, as a state Try again cannot help', async () => {
    for (const status of [404, 410]) {
      vi.stubGlobal('fetch', vi.fn(async () => new Response('gone', { status })))
      const failure = (await loadDocx('/api/file/x').catch((e: unknown) => e)) as DocxLoadError
      expect(failure.reason).toBe('gone')
    }
    expect(stateLine({ k: 'gone', why: 'The file for this version is no longer available.' })).toBe('The file for this version is no longer available.')
  })

  it('says what the file answered when it cannot be fetched', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response('no', { status: 403 })))
    await expect(loadDocx('/api/file/x')).rejects.toThrow('the file answered 403')
  })

  it('gives the bytes of a file within the limits', async () => {
    const buffer = await docx({ 'word/document.xml': '<w:document/>' })
    vi.stubGlobal('fetch', vi.fn(async () => new Response(buffer)))
    expect((await loadDocx('/api/file/x')).byteLength).toBe(buffer.byteLength)
  })

  it('sends the session’s cookies only to this platform’s own file paths', () => {
    expect(fileRequest('/api/file/asset/download/1')).toEqual(['/api/file/asset/download/1', { credentials: 'include' }])
    expect(fileRequest('https://tenant.example/auth/file/asset/download/2?x=1')).toEqual(['/auth/file/asset/download/2?x=1', { credentials: 'include' }])
    expect(fileRequest('https://elsewhere.example/a.docx')).toEqual(['https://elsewhere.example/a.docx', { credentials: 'omit' }])
  })
})

describe('failureState: a failure in the reader’s words', () => {
  it('a network failure (fetch’s own "Failed to fetch") asks to check the connection', () => {
    const state = failureState(new TypeError('Failed to fetch'), 'load')
    expect(state).toEqual({ k: 'load-failed', why: 'network' })
    expect(stateLine(state)).toBe('The file could not be loaded. Check your connection and try again.')
  })
  it('bytes that are not a Word file say so, and offer no Try again', () => {
    const state = failureState(new Error("Can't find end of central directory : is this a zip file ?"), 'render')
    expect(state.k).toBe('not-docx')
    expect(stateLine(state)).toBe('This file isn’t a Word document that can be shown. Download it to open it.')
    expect(canRetry(state)).toBe(false)
  })
  it('any other failure keeps its reason, and Try again', () => {
    const state = failureState(new Error('the file answered 403'), 'load')
    expect(state).toEqual({ k: 'load-failed', why: 'the file answered 403' })
    expect(canRetry(state)).toBe(true)
  })
})

describe('stateLine: what the viewer says when there is no page to show', () => {
  it('says why, and where the reader can go instead', () => {
    expect(stateLine({ k: 'loading' })).toBe('Opening the document…')
    expect(stateLine({ k: 'too-large', why: 'This document is over 50 MB, too large to show here.' })).toBe(
      'This document is over 50 MB, too large to show here. Download it to read it.',
    )
    expect(stateLine({ k: 'empty-file', why: 'This file is empty.' })).toBe('This file is empty.')
    expect(stateLine({ k: 'load-failed', why: 'the file answered 403' })).toBe('The document could not be loaded: the file answered 403.')
    expect(stateLine({ k: 'render-failed', why: 'end of central directory not found' })).toBe(
      'This file could not be shown: end of central directory not found. Download it to read it.',
    )
  })
})

describe('trackedChanges: who made each change, read from the file', () => {
  it('lists the body’s insertions and deletions in order, leaving out paragraph-mark changes', () => {
    const xml =
      '<w:body><w:p><w:pPr><w:rPr><w:ins w:id="9" w:author="X"/></w:rPr></w:pPr><w:del w:id="1" w:author="Clavia" w:date="2026-11-11T10:00:00Z"><w:r><w:delText>two</w:delText></w:r></w:del><w:ins w:id="2" w:author="Naman Kumar"><w:r><w:t>three</w:t></w:r></w:ins></w:p></w:body>'
    expect(trackedChanges(xml)).toEqual([
      { kind: 'del', author: 'Clavia', date: '2026-11-11T10:00:00Z' },
      { kind: 'ins', author: 'Naman Kumar', date: undefined },
    ])
  })
})

// Review of PR #478 (2026-11-13): the markup weight trusted each part's DECLARED size and counted
// only .xml parts, so a zip whose parts inflate far past what they declare (or a huge image) could
// hang or crash the tab. Every part is now counted, and its ACTUAL inflated bytes are measured while
// unzipping, stopping as soon as a limit is passed.
describe('a zip that inflates past its limits is refused while unzipping', () => {
  // the central directory's declared uncompressed size of every part, set to `size`
  function lieAboutSizes(buffer: ArrayBuffer, size: number): ArrayBuffer {
    const out = buffer.slice(0)
    const view = new DataView(out)
    for (let i = 0; i + 4 <= view.byteLength; i += 1) {
      if (view.getUint32(i, true) === 0x02014b50) view.setUint32(i + 24, size, true)
    }
    return out
  }

  it('measures every part, media too, by what it really inflates to', async () => {
    const buffer = await docx({ 'word/document.xml': 'x'.repeat(1000), 'word/media/image1.png': 'y'.repeat(5000) })
    expect(await inflatedBytes(buffer, { all: 10_000, markup: 10_000 })).toEqual({ all: 6000, markup: 1000 })
  })

  it('stops at the markup limit even when the parts declare they are tiny', async () => {
    const zip = new JSZip()
    zip.file('word/document.xml', 'a'.repeat(2_000_000))
    const honest = await zip.generateAsync({ type: 'arraybuffer', compression: 'DEFLATE' })
    const lying = lieAboutSizes(honest, 10)
    // the old weighing believes the lie
    expect(docxMarkupBytes(lying)).toBe(10)
    await expect(inflatedBytes(lying, { all: 10_000_000, markup: 100_000 })).rejects.toThrow(DocxLoadError)
  })

  it('stops at the all-parts limit for a part that is not markup (an image)', async () => {
    const zip = new JSZip()
    zip.file('word/document.xml', '<w:document/>')
    zip.file('word/media/image1.png', 'z'.repeat(2_000_000))
    const buffer = await zip.generateAsync({ type: 'arraybuffer', compression: 'DEFLATE' })
    const failure = (await inflatedBytes(buffer, { all: 100_000, markup: 100_000 }).catch((e: unknown) => e)) as DocxLoadError
    expect(failure.reason).toBe('too-large')
  })

  it('counts every xml-like part toward the markup limit: .rels, and .XML in capitals', async () => {
    const buffer = await docx({ 'word/document.xml': 'x'.repeat(100), '_rels/.rels': 'r'.repeat(200), 'word/Extra.XML': 'e'.repeat(300), 'word/media/a.png': 'p'.repeat(400) })
    expect(await inflatedBytes(buffer, { all: 10_000, markup: 10_000 })).toEqual({ all: 1000, markup: 600 })
    await expect(inflatedBytes(buffer, { all: 10_000, markup: 500 })).rejects.toThrow(DocxLoadError)
  })

  it('loadDocx refuses a file that inflates past the limits, whatever it declares', async () => {
    const zip = new JSZip()
    zip.file('word/document.xml', 'a'.repeat(DOCX_MARKUP_MAX + 1024))
    const lying = lieAboutSizes(await zip.generateAsync({ type: 'arraybuffer', compression: 'DEFLATE' }), 10)
    vi.stubGlobal('fetch', vi.fn(async () => new Response(lying)))
    const failure = (await loadDocx('/api/file/x').catch((e: unknown) => e)) as DocxLoadError
    expect(failure).toBeInstanceOf(DocxLoadError)
    expect(failure.reason).toBe('too-large')
    vi.unstubAllGlobals()
  })
})

// Review of PR #478 at 779a4542 (2026-11-13): a style id in the uploaded file (w:styleId holding
// `</style><a href=…>`) reached a <style> element's text; serialized into the frame's srcdoc, it
// closed the <style> early, and the <a> after it, never seen by neutralizeDocxLinks, covered the
// frame with a link to an outside page. Style text is sealed so no `</` survives in it, and the
// links are neutralized again on the srcdoc as the frame will parse it.
describe('a crafted style id cannot break out of the frame’s style sheet', () => {
  const crafted = '.docx_x</style><a href="https://evil.example/" style="position:fixed;inset:0">x</a><style>{color:red}'

  it('sealStyleText leaves no "</" in style text, and keeps the CSS meaning with an escape', () => {
    const sealed = sealStyleText(crafted)
    expect(sealed).not.toMatch(/<\//)
    expect(sealed).not.toContain('<')
    expect(sealed).toContain('\\3c /style')
    expect(sealStyleText('.docx p{color:red}')).toBe('.docx p{color:red}')
  })

  it('sealStyles seals every <style> of the drawn tree', () => {
    const el = { textContent: crafted }
    sealStyles({ querySelectorAll: () => [el] } as unknown as ParentNode)
    expect(el.textContent).not.toMatch(/<\//)
  })

  it('finishSrcDoc parses the srcdoc as the frame will and neutralizes every link in it', () => {
    const attrs = new Map<string, string>([['href', 'https://evil.example/']])
    const anchor = {
      getAttribute: (k: string) => attrs.get(k) ?? null,
      setAttribute: (k: string, v: string) => void attrs.set(k, v),
      removeAttribute: (k: string) => void attrs.delete(k),
    }
    class FakeParser {
      parseFromString(html: string) {
        expect(html).toContain('<body>')
        return { documentElement: { querySelectorAll: () => [anchor], get outerHTML() { return `<html data-href="${attrs.get('target')}"></html>` } } }
      }
    }
    vi.stubGlobal('DOMParser', FakeParser)
    const out = finishSrcDoc('<!doctype html><html><head></head><body><a href="https://evil.example/">x</a></body></html>')
    vi.unstubAllGlobals()
    expect(attrs.get('target')).toBe('_blank')
    expect(attrs.get('rel')).toBe('noopener noreferrer')
    expect(out.startsWith('<!doctype html>')).toBe(true)
  })
})
