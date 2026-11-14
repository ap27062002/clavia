// A .docx drawn INTO the app's own page (the request page's preview, the file viewer, the look
// the live editor reads), made safe first (security review, 2026-11-13).
//
// docx-preview draws what the file says: a w:hyperlink becomes a live <a href> whatever its
// address (javascript: ran in the app's origin), a style id or a style value from the file is
// written into a <style> as it is (a crafted one restyled the whole app), an altChunk becomes a
// same-origin iframe holding the file's own html, and nothing is weighed before drawing (a 120 MB
// markup part froze the tab). The view-only viewer (PR #478) answers this with a sandboxed frame;
// here the preview stays in the page, because comments anchor on its words, so the drawing is made
// in a detached tree, cleaned there, and only then moved in:
// - links: only http(s) and #anchors keep an href; http(s) opens a new tab with no opener
// - every <style> from the file is re-parsed by the browser and written back rule by rule, each
//   selector scoped under this one drawing, so no rule can reach the app; @import, @property,
//   @keyframes and the like are dropped, and any url() that is not data: is dropped
// - class names keep only letters, digits, _ and -; on* attributes and outside addresses go
// - an altChunk's frame is sandboxed with no scripts and a CSP that loads nothing from outside
// - the file is weighed first (load.ts): the whole file, its markup, and what it really inflates to
import { renderAsync, type Options } from 'docx-preview'
import { neutralizeDocxLinks } from './neutralizeDocxLinks'
import { DOCX_INFLATED_MAX, DOCX_MARKUP_MAX, DOCX_MAX, DocxLoadError, inflatedBytes, loadDocx } from './load'
import { docxMarkupBytes } from './docxMarkupBytes'

/** Everything an altChunk frame may load: nothing from outside, no script. */
export const CHUNK_CSP = "default-src 'none'; img-src data:; style-src 'unsafe-inline'; font-src data:; media-src data:"

const TOO_LARGE = 'This document is over 50 MB, too large to show here.'
const TOO_MUCH = 'This document has too much in it to show here.'

/**
 * Throws a DocxLoadError when the file is too big to draw: over 50 MB, more than 50 MB of markup
 * by its own directory, or more than the limits once really inflated (the directory can lie).
 */
export async function weighDocx(buffer: ArrayBuffer): Promise<void> {
  if (buffer.byteLength > DOCX_MAX) throw new DocxLoadError('too-large', TOO_LARGE)
  if ((docxMarkupBytes(buffer) ?? 0) > DOCX_MARKUP_MAX) throw new DocxLoadError('too-large', TOO_MUCH)
  await inflatedBytes(buffer, { all: DOCX_INFLATED_MAX, markup: DOCX_MARKUP_MAX })
}

/** Whether an address from the file may stay on an <a>: http(s) and in-document #anchors. */
export function linkKept(href: string): boolean {
  return href.startsWith('#') || /^https?:/i.test(href)
}

/** Whether an address from the file may stay on an image, a font or a frame: inside the file only. */
export function addressKept(value: string): boolean {
  return /^(data|blob):/i.test(value.trim()) || value.startsWith('#')
}

/** A class name with only letters, digits, `_` and `-`: nothing that reads as markup or a selector. */
export function cleanClassName(name: string): string {
  return name.replace(/[^\p{L}\p{N}_-]/gu, '_')
}

/**
 * Whether a CSS value from the file can stay. Its only outside resource may be a data: url():
 * image-set(), image(), src(), cross-fade() and element() are refused. A custom property (`--x`)
 * keeps its text as written, and an escape in it becomes a url() again once var() puts it to use,
 * so a custom property with a backslash is refused too; an ordinary property is checked as the
 * browser parsed it, where a url() always reads `url(`, so its escapes (Word's bullet glyphs in
 * `content: "\f0b7"`) stay.
 */
export function cssValueKept(value: string, property = ''): boolean {
  if (property.startsWith('--') && value.includes('\\')) return false
  if (/(?:image-set|image|src|cross-fade|element)\s*\(/i.test(value)) return false
  for (const m of value.matchAll(/url\(\s*(['"]?)([^'")]*)/gi)) {
    if (!/^\s*data:/i.test(m[2] ?? '')) return false
  }
  return true
}

/** A length in viewport units (vw, vh, vmin, vmax, and their small, large and dynamic forms). */
const VIEWPORT_UNIT = /\d(?:\.\d+)?\s*[sld]?v(?:w|h|i|b|min|max)\b/i

/**
 * Whether one declaration from the file can stay: its value reaches nothing outside the file
 * (cssValueKept), it is not a fixed or sticky position, and it sizes nothing by the viewport. Each of
 * the last two would let the file's own box be laid over the app (review of #592, 2026-11-14); the
 * preview's host also contains its paint, so whatever is left stays inside the preview's box.
 */
export function declarationKept(name: string, value: string): boolean {
  if (!cssValueKept(value, name)) return false
  if (name === 'position' && /fixed|sticky/i.test(value)) return false
  return !VIEWPORT_UNIT.test(value)
}

/** Splits a selector list at its top-level commas (not those inside :is(), [..] or a string). */
export function splitSelectors(list: string): string[] {
  const out: string[] = []
  let depth = 0
  let quote = ''
  let start = 0
  for (let i = 0; i < list.length; i++) {
    const c = list[i]
    if (quote) {
      if (c === '\\') i++
      else if (c === quote) quote = ''
    } else if (c === '\\') i++
    else if (c === '"' || c === "'") quote = c
    else if (c === '(' || c === '[') depth++
    else if (c === ')' || c === ']') depth--
    else if (c === ',' && depth === 0) {
      out.push(list.slice(start, i))
      start = i + 1
    }
  }
  out.push(list.slice(start))
  return out.map((s) => s.trim()).filter(Boolean)
}

/** The attribute selector naming one drawing: the wrapper inside the host that holds it. */
export function scopeSelector(scope: string): string {
  return `[data-docx-scope="${scope}"]`
}

/**
 * A selector list with every selector put under the drawing: `:root` (docx-preview's root when there
 * is no wrapper) becomes the drawing's own wrapper, never the app's host around it, and anything else
 * must sit inside that wrapper. The wrapper is the host's only child, so `:root ~ *` reaches nothing.
 * `:where()` adds no specificity, so the app's own rules for the preview win or lose as before.
 */
export function scopeSelectors(list: string, scope: string): string {
  const root = `:where(${scopeSelector(scope)})`
  return splitSelectors(list)
    .map((s) => (/^:root(?![\w-])/i.test(s) ? `${root}${s.slice(5)}` : `${root} ${s}`))
    .join(', ')
}

/** Style text with every `<` written as the CSS escape `\3c `, so it can never close a <style>. */
export function sealStyleText(css: string): string {
  return css.replace(/</g, '\\3c ')
}

// CSSRule.type numbers: the only rules a drawing keeps
const STYLE_RULE = 1
const MEDIA_RULE = 4
const FONT_FACE_RULE = 5

/**
 * Takes out of a declaration block every value that reaches outside the file, and a fixed or sticky
 * position (which would lay the file's words over the app). Says how many it took out.
 */
function dropUnsafeDeclarations(style: CSSStyleDeclaration, fonts?: Map<string, string>): number {
  const unsafe: string[] = []
  for (let i = 0; i < style.length; i++) {
    const name = style.item(i)
    if (!declarationKept(name, style.getPropertyValue(name))) unsafe.push(name)
  }
  for (const name of unsafe) style.removeProperty(name)
  if (fonts?.size) {
    const family = style.getPropertyValue('font-family')
    const renamed = family && withOwnFonts(family, fonts)
    if (renamed && renamed !== family) style.setProperty('font-family', renamed, style.getPropertyPriority('font-family'))
  }
  return unsafe.length
}

/**
 * A font-family list with each of the file's embedded fonts named by its drawing's own name first, so
 * the drawing uses the file's font while the page's font of that name stays the app's.
 */
export function withOwnFonts(family: string, fonts: Map<string, string>): string {
  return splitSelectors(family)
    .map((name) => {
      const own = fonts.get(familyName(name))
      return own ? `"${own}", ${name}` : name
    })
    .join(', ')
}

function familyName(value: string): string {
  return value.trim().replace(/^['"]|['"]$/g, '').toLowerCase()
}

function rulesText(rules: CSSRuleList, scope: string, fonts: Map<string, string>): string {
  let out = ''
  for (const rule of Array.from(rules)) {
    if (rule.type === STYLE_RULE) {
      const r = rule as CSSStyleRule
      dropUnsafeDeclarations(r.style, fonts)
      out += `${scopeSelectors(r.selectorText, scope)}{${r.style.cssText}}\n`
    } else if (rule.type === MEDIA_RULE) {
      const r = rule as CSSMediaRule
      out += `@media ${r.media.mediaText}{${rulesText(r.cssRules, scope, fonts)}}\n`
    } else if (rule.type === FONT_FACE_RULE) {
      // a font from the file is global: it is renamed for this drawing, so it can replace no font of the app
      const r = rule as CSSFontFaceRule
      const own = fonts.get(familyName(r.style.getPropertyValue('font-family')))
      if (!own || !cssValueKept(r.style.getPropertyValue('src'))) continue
      r.style.setProperty('font-family', `"${own}"`)
      out += `@font-face{${r.style.cssText}}\n`
    }
    // everything else (@import, @property, @keyframes, @counter-style, @layer, @scope, @supports,
    // @page, @namespace…) is dropped: none is needed to draw a Word file, and each can reach past it
  }
  return out
}

/** Each embedded font of the file (lower case) and the name it has in this drawing. */
function ownFonts(sheets: (CSSRuleList | undefined)[], scope: string): Map<string, string> {
  const fonts = new Map<string, string>()
  for (const rules of sheets) {
    for (const rule of Array.from(rules ?? [])) {
      if (rule.type !== FONT_FACE_RULE) continue
      const name = familyName((rule as CSSFontFaceRule).style.getPropertyValue('font-family'))
      if (name && !fonts.has(name)) fonts.set(name, `${scope}-${name.replace(/[^\p{L}\p{N}_-]/gu, '_')}`)
    }
  }
  return fonts
}

/** The style text as the browser parses it, or undefined when it cannot parse it here. */
function parseSheet(text: string): CSSRuleList | undefined {
  if (typeof CSSStyleSheet !== 'function') return undefined
  try {
    const sheet = new CSSStyleSheet()
    // replaceSync never loads an @import: it drops it
    sheet.replaceSync(text)
    return sheet.cssRules
  } catch {
    return undefined
  }
}

const DROPPED = 'script,object,embed,link,meta,base,form,frame,frameset,portal,noscript,template'
const ADDRESS_ATTRS = ['src', 'srcset', 'href', 'xlink:href', 'poster', 'action', 'formaction', 'background', 'data', 'ping']

/** Every element under `root` stripped of what can run or reach outside the file. */
function cleanElements(root: Element, fonts?: Map<string, string>): void {
  for (const el of Array.from(root.querySelectorAll(DROPPED))) el.remove()
  // links first, as the view-only viewer does, then every address that is left
  neutralizeDocxLinks(root as HTMLElement)
  for (const el of Array.from(root.querySelectorAll('*'))) {
    for (const attr of Array.from(el.attributes)) {
      const name = attr.name.toLowerCase()
      if (name.startsWith('on')) el.removeAttribute(attr.name)
      else if (ADDRESS_ATTRS.includes(name)) {
        const isLink = el.localName === 'a' && (name === 'href' || name === 'xlink:href')
        if (isLink ? !linkKept(attr.value) : !addressKept(attr.value)) el.removeAttribute(attr.name)
        else if (isLink && /^https?:/i.test(attr.value)) {
          el.setAttribute('target', '_blank')
          el.setAttribute('rel', 'noopener noreferrer')
        }
      }
    }
    const cls = el.getAttribute('class')
    if (cls) {
      const clean = cls.split(/\s+/).filter(Boolean).map(cleanClassName).join(' ')
      if (clean !== cls) el.setAttribute('class', clean)
    }
    const inline = (el as HTMLElement).style
    if (inline?.length && el.localName !== 'style' && dropUnsafeDeclarations(inline, fonts) && !inline.length) el.removeAttribute('style')
  }
}

/**
 * An altChunk's html (the file's own page, which docx-preview puts in a same-origin frame), cleaned
 * while inert and given a CSP that loads nothing from outside, for a frame that can run nothing.
 */
export function cleanChunkHtml(html: string): string {
  const parsed = new DOMParser().parseFromString(html, 'text/html')
  cleanElements(parsed.documentElement)
  const csp = parsed.createElement('meta')
  csp.setAttribute('http-equiv', 'Content-Security-Policy')
  csp.setAttribute('content', CHUNK_CSP)
  parsed.head.prepend(csp)
  return `<!doctype html>${parsed.documentElement.outerHTML}`
}

/** The drawn tree, made safe to put into the app's page (see the top of this file). */
export function cleanDrawnDocx(root: HTMLElement, scope: string): void {
  // the frames are taken aside first: their html is the file's, cleaned on its own
  const frames = Array.from(root.querySelectorAll('iframe'))
  for (const frame of frames) {
    frame.setAttribute('sandbox', '')
    frame.removeAttribute('src')
    frame.setAttribute('srcdoc', cleanChunkHtml(frame.getAttribute('srcdoc') ?? ''))
  }
  const styles = Array.from(root.querySelectorAll('style'))
  const sheets = styles.map((style) => parseSheet(style.textContent ?? ''))
  const fonts = ownFonts(sheets, scope)
  cleanElements(root, fonts)
  styles.forEach((style, i) => {
    const rules = sheets[i]
    // a browser that cannot re-parse it gets none of the file's styles rather than unscoped ones
    style.textContent = rules ? sealStyleText(rulesText(rules, scope, fonts)) : ''
  })
}

let drawings = 0

/** A name for one drawing, so its rules reach only it (two previews on a page stay apart). */
function newScope(): string {
  drawings += 1
  return `d${drawings}${Math.random().toString(36).slice(2, 8)}`
}

/** Files whose real size loadDocxWeighed has already measured, so they are not unzipped twice. */
const weighed = new WeakSet<ArrayBuffer>()

/** loadDocx (fetched with its limits, and weighed while inflating), marked so drawing does not weigh it again. */
export async function loadDocxWeighed(url: string): Promise<ArrayBuffer> {
  const buffer = await loadDocx(url)
  weighed.add(buffer)
  return buffer
}

/**
 * docx-preview's renderAsync, made safe for the app's page: the file is weighed, drawn into a
 * detached wrapper, cleaned (cleanDrawnDocx), and only then put into `host` as its one child. The
 * file's styles reach only that wrapper; the host contains its paint and stacking, so nothing the file
 * draws can sit over the app, however it is positioned, sized or transformed (review of #592).
 * Throws a DocxLoadError for a file too big to draw.
 */
export async function drawDocxInPage(data: Blob | ArrayBuffer, host: HTMLElement, options: Partial<Options>): Promise<void> {
  const buffer = data instanceof ArrayBuffer ? data : await data.arrayBuffer()
  if (!weighed.has(buffer)) await weighDocx(buffer)
  const drawing = host.ownerDocument.createElement('div')
  await renderAsync(buffer, drawing, undefined, options)
  const scope = newScope()
  cleanDrawnDocx(drawing, scope)
  drawing.dataset.docxScope = scope
  host.style.contain = 'paint'
  host.style.isolation = 'isolate'
  host.replaceChildren(drawing)
}
