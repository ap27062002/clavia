import JSZip from 'jszip'
import { renderAsync } from 'docx-preview'
import { drawDocxInPage } from '@/clavia/shared/docxView/drawInPage'

const W = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"'
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const LINKS: [string, string][] = [
  ['rJs', 'javascript:alert(document.domain)'],
  ['rJs2', ' JavaScript:alert(2)'],
  ['rData', 'data:text/html,<script>alert(3)</script>'],
  ['rVb', 'vbscript:msgbox(4)'],
  ['rHttp', 'https://example.com/ok'],
]
const BAD_ID_1 = 'x</style><img src=x onerror=alert(5)>'
const BAD_ID_2 = '"><img src=x onerror=alert(6)>'
const BAD_ID_3 = 'x{}#app-chrome{color:rgb(0,0,255)!important}.y'
// a font name that closes the rule and restyles the whole page, and loads from outside
const BAD_FONT = "x'; } body { background: rgb(255, 0, 0) !important; background-image: url(https://evil.example/leak.png) !important; } #app-chrome { display: none !important; } .q { font-family: 'y"

function craftedParts(): Record<string, string> {
  const links = LINKS.map(([id, t]) => `<w:p><w:hyperlink r:id="${id}"><w:r><w:t>${esc(t)}</w:t></w:r></w:hyperlink></w:p>`).join('')
  return {
    '[Content_Types].xml': `<?xml version="1.0"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Default Extension="html" ContentType="text/html"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/></Types>`,
    '_rels/.rels': `<?xml version="1.0"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>`,
    'word/_rels/document.xml.rels': `<?xml version="1.0"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rSt" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>${LINKS.map(([id, t]) => `<Relationship Id="${id}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink" Target="${esc(t)}" TargetMode="External"/>`).join('')}<Relationship Id="rChunk" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/aFChunk" Target="chunk.html"/></Relationships>`,
    'word/chunk.html': `<html><body><p>chunk</p><img src="https://evil.example/chunk.png"><script>parent.alert(7)</script><img src=x onerror="parent.alert(8)"></body></html>`,
    'word/styles.xml': `<?xml version="1.0"?><w:styles ${W}><w:style w:type="paragraph" w:styleId="${esc(BAD_ID_1)}"><w:name w:val="a"/><w:rPr><w:rFonts w:ascii="${esc(BAD_FONT)}" w:hAnsi="${esc(BAD_FONT)}"/></w:rPr></w:style><w:style w:type="paragraph" w:styleId="${esc(BAD_ID_2)}"><w:name w:val="b"/></w:style><w:style w:type="paragraph" w:styleId="${esc(BAD_ID_3)}"><w:name w:val="c"/><w:rPr><w:b/></w:rPr></w:style><w:style w:type="paragraph" w:styleId="Normal"><w:name w:val="Normal"/></w:style></w:styles>`,
    'word/document.xml': `<?xml version="1.0"?><w:document ${W}><w:body><w:p><w:pPr><w:pStyle w:val="${esc(BAD_ID_1)}"/></w:pPr><w:bookmarkStart w:id="0" w:name="top"/><w:r><w:t>Crafted file</w:t></w:r></w:p><w:p><w:pPr><w:pStyle w:val="${esc(BAD_ID_2)}"/></w:pPr><w:r><w:t>second</w:t></w:r></w:p><w:p><w:pPr><w:pStyle w:val="${esc(BAD_ID_3)}"/></w:pPr><w:r><w:t>third</w:t></w:r></w:p>${links}<w:p><w:hyperlink w:anchor="top"><w:r><w:t>to top</w:t></w:r></w:hyperlink></w:p><w:altChunk r:id="rChunk"/><w:sectPr><w:pgSz w:w="12240" w:h="15840"/></w:sectPr></w:body></w:document>`,
  }
}

async function build(parts: Record<string, string | Uint8Array>) {
  const zip = new JSZip()
  for (const [k, v] of Object.entries(parts)) zip.file(k, v)
  return await zip.generateAsync({ type: 'arraybuffer', compression: 'DEFLATE' })
}

const params = new URLSearchParams(location.search)
const mode = params.get('mode') ?? 'safe'
const which = params.get('file') ?? 'crafted'
const host = document.getElementById('host')!
const out = document.getElementById('out')!
;(async () => {
  let parts: Record<string, string | Uint8Array> = craftedParts()
  if (which === 'markup') parts = { ...parts, 'word/settings.xml': `<w:settings ${W}>${' '.repeat(120 * 1024 * 1024)}</w:settings>` }
  if (which === 'media') parts = { ...parts, 'word/media/huge.bin': new Uint8Array(150 * 1024 * 1024) }
  if (which === 'plain') parts = { ...craftedParts(), 'word/styles.xml': `<?xml version="1.0"?><w:styles ${W}><w:style w:type="paragraph" w:styleId="Heading1"><w:name w:val="heading 1"/><w:rPr><w:b/><w:sz w:val="40"/><w:color w:val="1F4E79"/><w:rFonts w:ascii="Cambria" w:hAnsi="Cambria"/></w:rPr></w:style></w:styles>`, 'word/document.xml': `<?xml version="1.0"?><w:document ${W}><w:body><w:p><w:pPr><w:pStyle w:val="Heading1"/></w:pPr><w:r><w:t>A heading</w:t></w:r></w:p><w:p><w:r><w:rPr><w:i/></w:rPr><w:t>Body words</w:t></w:r></w:p><w:p><w:hyperlink r:id="rHttp"><w:r><w:t>a site</w:t></w:r></w:hyperlink></w:p></w:body></w:document>` }
  const bytes = which === 'rich' ? await (await fetch('/rich.docx')).arrayBuffer() : await build(parts)
  const opts = { className: 'docx', inWrapper: params.get('wrap') !== '0', breakPages: params.get('wrap') !== '0', useBase64URL: true, renderChanges: false, renderComments: false }
  const t0 = performance.now()
  try {
    if (mode === 'unsafe') await renderAsync(bytes, host, undefined, opts)
    else await drawDocxInPage(bytes, host, opts)
    out.textContent = `drawn ${Math.round(performance.now() - t0)}ms zip=${bytes.byteLength}`
  } catch (e) {
    out.textContent = `refused: ${(e as Error).message} zip=${bytes.byteLength}`
  }
  document.body.dataset.done = '1'
})()
