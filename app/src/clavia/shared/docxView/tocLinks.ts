// Ours: a table of contents drawn as Word shows it, in the paragraph's own colour and with no
// underline. Word writes each contents entry as a link to its heading, its runs in the Hyperlink
// character style, but shows them as plain text; docx-preview drew every entry blue and underlined,
// as a web link. Only the look changes: the link itself is still neutralized (neutralizeDocxLinks).

// docx-preview's class for a style id (its escapeClassName)
const styleClass = (className: string, id: string) =>
  `${className}_${id.replace(/[ .]+/g, '-').replace(/[&]+/g, 'and').toLowerCase()}`

/** The ids of the contents styles ("toc 1" … "toc 9") and of the Hyperlink character style. */
export function contentsStyles(stylesXml: string): { toc: string[]; hyperlink: string[] } {
  const toc: string[] = []
  const hyperlink: string[] = []
  for (const m of stylesXml.matchAll(/<w:style\b([^>]*)>([\s\S]*?)<\/w:style>/g)) {
    const id = /\bw:styleId="([^"]+)"/.exec(m[1])?.[1]
    const name = /<w:name\b[^>]*\bw:val="([^"]+)"/.exec(m[2])?.[1]
    if (!id || !name) continue
    if (/^toc [1-9]$/i.test(name)) toc.push(id)
    else if (/^hyperlink$/i.test(name)) hyperlink.push(id)
  }
  return { toc, hyperlink }
}

/** The frame's rule: links in contents paragraphs, and links to Word's contents bookmarks, as text. */
export function contentsLinkCss(stylesXml: string, className: string): string {
  // a style id that is not a plain name is left out: it is written into a selector
  const plain = (id: string) => /^[\w-]+$/.test(styleClass(className, id))
  const toc = contentsStyles(stylesXml).toc.filter(plain)
  const hyperlink = contentsStyles(stylesXml).hyperlink.filter(plain)
  const c = className
  const scopes = [...toc.map((id) => `.${c} p.${styleClass(c, id)}`), `.${c} a[href^="#_Toc"]`]
  const runs = hyperlink.map((id) => `span.${styleClass(c, id)}`)
  const selectors: string[] = []
  for (const scope of scopes) {
    selectors.push(`${scope} a`, scope.endsWith(']') ? scope : '')
    for (const run of runs) selectors.push(`${scope} ${run}`)
  }
  const list = selectors.filter(Boolean)
  return `${list.join(',')}{color:inherit;text-decoration:none}`
}
