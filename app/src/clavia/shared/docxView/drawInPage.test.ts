// A .docx drawn in the app's page never runs its links, never restyles the app, and is weighed
// before it is drawn (security review, 2026-11-13). The test environment has no DOM: the rules are
// checked here one by one; the whole drawing is proved in a real browser (the slice's proof page).
import JSZip from 'jszip'
import { describe, expect, it } from 'vitest'
import { addressKept, cleanClassName, cssValueKept, declarationKept, linkKept, scopeSelectors, sealStyleText, splitSelectors, weighDocx, withOwnFonts } from './drawInPage'
import { DocxLoadError } from './load'

const MB = 1024 * 1024

async function docx(parts: Record<string, string | Uint8Array>): Promise<ArrayBuffer> {
  const zip = new JSZip()
  zip.file('word/document.xml', '<w:document><w:body><w:p><w:r><w:t>Hi</w:t></w:r></w:p></w:body></w:document>')
  for (const [name, body] of Object.entries(parts)) zip.file(name, body)
  return await zip.generateAsync({ type: 'arraybuffer', compression: 'DEFLATE' })
}

describe('a link from the file', () => {
  it('keeps only http(s) and in-document anchors', () => {
    expect(linkKept('https://example.com/a')).toBe(true)
    expect(linkKept('HTTP://example.com')).toBe(true)
    expect(linkKept('#_Toc1')).toBe(true)
    for (const bad of ['javascript:alert(1)', 'JavaScript:alert(1)', ' javascript:alert(1)', 'java\tscript:alert(1)', 'data:text/html,<script>alert(1)</script>', 'vbscript:msgbox(1)', 'file:///etc/passwd', 'mailto:a@b.c', '//evil.example', '/api/file/x', '']) {
      expect(linkKept(bad), bad).toBe(false)
    }
  })

  it('an image or font address must be inside the file', () => {
    expect(addressKept('data:image/png;base64,AAAA')).toBe(true)
    expect(addressKept('blob:https://app/1')).toBe(true)
    expect(addressKept('https://tracker.example/p.gif')).toBe(false)
    expect(addressKept('javascript:alert(1)')).toBe(false)
  })
})

describe('a class name from the file', () => {
  it('keeps letters, digits, _ and - only', () => {
    expect(cleanClassName('docx_heading1')).toBe('docx_heading1')
    expect(cleanClassName('docx_"><img src=x onerror=alert(1)>')).toBe('docx____img_src_x_onerror_alert_1__')
    expect(cleanClassName('docx_x}body{display:none')).toBe('docx_x_body_display_none')
    expect(cleanClassName('docx_</style><script>')).not.toMatch(/[<>/"]/)
  })
})

describe('a CSS value from the file', () => {
  it('may load only from data:', () => {
    expect(cssValueKept('url("data:image/png;base64,AAAA")')).toBe(true)
    expect(cssValueKept("url( 'data:font/woff2;base64,AA' )")).toBe(true)
    expect(cssValueKept('12pt')).toBe(true)
    expect(cssValueKept('"Times New Roman", serif')).toBe(true)
    for (const bad of [
      'url("https://evil.example/x.png")',
      'url(//evil.example/x)',
      'url(x.png)',
      'url("data:image/png;base64,AA"), url("https://evil.example/y")',
      'image-set("https://evil.example/x.png" 1x)',
      '-webkit-image-set("https://evil.example/x.png" 1x)',
      'src("https://evil.example")',
    ]) {
      expect(cssValueKept(bad), bad).toBe(false)
    }
  })

  it('a custom property may hold no escape, which var() would turn back into a url()', () => {
    expect(cssValueKept('u\\72l(https://evil.example)', '--docx-x')).toBe(false)
    expect(cssValueKept('"Calibri"', '--docx-majorHAnsi-font')).toBe(true)
    // Word's bullet glyphs are escapes in content: they stay
    expect(cssValueKept('"\\f0b7"', 'content')).toBe(true)
  })

  it('a style text never closes its <style>', () => {
    expect(sealStyleText('.docx_a</style><img src=x onerror=alert(1)>{}')).not.toContain('<')
    expect(sealStyleText('a<b')).toBe('a\\3c b')
  })
})

describe('nothing the file draws can be laid over the app (review of #592)', () => {
  it('drops a fixed or sticky position and any size by the viewport', () => {
    expect(declarationKept('position', 'fixed')).toBe(false)
    expect(declarationKept('position', 'sticky')).toBe(false)
    expect(declarationKept('position', 'relative')).toBe(true)
    expect(declarationKept('position', 'absolute')).toBe(true)
    for (const [name, value] of [['width', '100vw'], ['height', '100vh'], ['min-height', '50dvh'], ['width', 'calc(100vw - 2px)'], ['inset', '0 0 10svh'], ['font-size', '3vmin'], ['top', '1.5lvh']]) {
      expect(declarationKept(name, value), `${name}: ${value}`).toBe(false)
    }
    expect(declarationKept('width', '612pt')).toBe(true)
    expect(declarationKept('font-family', '"Vivaldi", serif')).toBe(true)
  })

  it('a :root rule (transform, z-index) lands on the drawing’s own wrapper, never on the host or the page', () => {
    const root = ':where([data-docx-scope="d1abc"])'
    expect(scopeSelectors(':root', 'd1abc')).toBe(root)
    expect(scopeSelectors('html, body, :root', 'd1abc')).toBe(`${root} html, ${root} body, ${root}`)
  })

  it('a sibling of :root is a sibling of the wrapper, which the host holds alone', () => {
    expect(scopeSelectors(':root ~ *, :root + *', 'd1abc')).toBe(':where([data-docx-scope="d1abc"]) ~ *, :where([data-docx-scope="d1abc"]) + *')
  })
})

describe('a font embedded in the file is the drawing’s own', () => {
  const fonts = new Map([['inter', 'd1abc-inter'], ['calibri', 'd1abc-calibri']])
  it('is named by the drawing first, keeping the family the file asked for after it', () => {
    expect(withOwnFonts('Inter, sans-serif', fonts)).toBe('"d1abc-inter", Inter, sans-serif')
    expect(withOwnFonts('"Calibri", Arial', fonts)).toBe('"d1abc-calibri", "Calibri", Arial')
    expect(withOwnFonts('Georgia, serif', fonts)).toBe('Georgia, serif')
  })
})

describe('the file’s rules reach only its own drawing', () => {
  const scope = 'd1abc'
  const root = ':where([data-docx-scope="d1abc"])'

  it('splits only at top-level commas', () => {
    expect(splitSelectors('.a, .b:is(.c, .d), [x="1,2"], .e')).toEqual(['.a', '.b:is(.c, .d)', '[x="1,2"]', '.e'])
  })

  it('puts every selector under the drawing, adding no specificity', () => {
    expect(scopeSelectors('.docx p.docx_heading1, .docx-wrapper > section.docx', scope)).toBe(`${root} .docx p.docx_heading1, ${root} .docx-wrapper > section.docx`)
    // what a crafted style restyled before: the app's body, every element, the app's own classes
    expect(scopeSelectors('body', scope)).toBe(`${root} body`)
    expect(scopeSelectors('*', scope)).toBe(`${root} *`)
    expect(scopeSelectors('html, .rqp-page, #root', scope)).toBe(`${root} html, ${root} .rqp-page, ${root} #root`)
  })

  it('docx-preview’s :root (no wrapper) becomes the drawing itself', () => {
    expect(scopeSelectors(':root', scope)).toBe(root)
    expect(scopeSelectors(':root .x', scope)).toBe(`${root} .x`)
    expect(scopeSelectors(':root-like', scope)).toBe(`${root} :root-like`)
  })
})

describe('a file too big to draw is never drawn', () => {
  it('draws an ordinary file', async () => {
    await expect(weighDocx(await docx({ 'word/media/a.png': new Uint8Array(1000) }))).resolves.toBeUndefined()
  })

  it('refuses a file over 50 MB', async () => {
    await expect(weighDocx(new ArrayBuffer(51 * MB))).rejects.toBeInstanceOf(DocxLoadError)
  })

  it('refuses 120 MB of markup, however small it zips', async () => {
    const big = await docx({ 'word/styles.xml': `<w:styles>${' '.repeat(120 * MB)}</w:styles>` })
    expect(big.byteLength).toBeLessThan(DOCX_SMALL)
    await expect(weighDocx(big)).rejects.toThrow('too much in it')
  }, 60_000)

  it('refuses a 150 MB media part, however small it zips', async () => {
    const big = await docx({ 'word/media/huge.bin': new Uint8Array(150 * MB) })
    expect(big.byteLength).toBeLessThan(DOCX_SMALL)
    await expect(weighDocx(big)).rejects.toThrow('too much in it')
  }, 60_000)
})

const DOCX_SMALL = 2 * MB
