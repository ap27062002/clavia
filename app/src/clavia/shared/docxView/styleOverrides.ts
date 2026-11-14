// Ported from the platform's DocViewer (unify-apps/www, packages/carbon/src/components/DocViewer/adapters/docx/styleOverrides.ts).
// Kept close to the original so a fix there can be carried here; only the code style differs.

// Stylesheet-text fixups that close the gap between docx-preview's generated CSS and
// Word's own rendering. They run on the disconnected staging tree before it is
// serialised into the frame, so they parse the generated CSS text directly — a
// detached <style> has no CSSOM sheet to read. Parsed-tree and DOM fixups live in
// fidelityFixups.ts.
import { COMMENT_NODE } from './styleSheetOrder'

const RULE_PATTERN = /(?<selectors>[^{}]+)\{(?<declarations>[^{}]*)\}/g
const FONT_SIZE_PATTERN = /font-size\s*:\s*(?<size>[^;]+);/

// docx-preview puts each style's run font-size on `<sel> span` only, EXCEPT the
// default style, which it also writes onto the bare paragraph (`.docx p`). A block's
// own font-size sets the line-box strut, so a 12pt <p> holding 8.5pt spans gets 12pt
// line boxes — visibly looser leading than Word — and ::before numbering markers
// inherit the 12pt too. Mirroring every `<sel> span` size onto `<sel>` itself, in a
// sheet placed after the document styles, wins on source order at tied specificity
// and puts each paragraph's strut and marker on its style's real size.
export function buildRunFontSizeOverrides(documentStylesCss: string): string {
  const overrides: string[] = []
  for (const rule of documentStylesCss.matchAll(RULE_PATTERN)) {
    const size = FONT_SIZE_PATTERN.exec(rule.groups?.declarations ?? '')?.groups?.size.trim()
    if (!size) continue
    for (const selectorPart of (rule.groups?.selectors ?? '').split(',')) {
      const selector = selectorPart.trim()
      if (selector.endsWith(' span')) {
        overrides.push(`${selector.slice(0, -' span'.length)} { font-size: ${size}; }`)
      }
    }
  }
  return overrides.join('\n')
}

// docx-preview writes the DEFAULT paragraph style's run font onto `.docx p` and
// `p.docx_normal span` — but a bare `<p><span>` (every table cell, most body text) never carries
// the docx_normal class, so its span falls to the library's `.docx span { <docDefaults> }` rule —
// the THEME font and the docDefaults size — instead of the Normal font/size Word would resolve
// (a 10.5pt Normal doc rendered its table cells at docDefaults' 11pt, wrapping text Word keeps on
// one line). Letting the classless span inherit from its paragraph (which DOES get the Normal
// props) closes that. Each property is emitted only when the default style actually declares it
// on `.docx p`: without that, inherit would walk past the docDefaults value to the browser
// default. `:where(:not([class]))` keeps this at (0,1,1) — it beats `.docx span` on source order
// alone and still loses to any style's own `p.docx_<style> span` at (0,1,2).
export function buildDefaultRunFontInherit(documentStylesCss: string, className: string): string {
  for (const rule of documentStylesCss.matchAll(RULE_PATTERN)) {
    const declarations = rule.groups?.declarations ?? ''
    // boundary-anchored so a value or `font-size-adjust` can't false-positive the check
    const inherited = ['font-family', 'font-size'].filter((property) =>
      new RegExp(`(?:^|;)\\s*${property}\\s*:`).test(declarations),
    )
    if (inherited.length === 0) continue
    const selectors = (rule.groups?.selectors ?? '').split(',').map((selector) => selector.trim())
    if (selectors.includes(`.${className} p`)) {
      const body = inherited.map((property) => `${property}:inherit`).join(';')
      return `.${className} span:where(:not([class])){${body}}`
    }
  }
  return ''
}

const ZERO_PT = /^0(?:\.0+)?(?:pt)?$/
// unitless 1 is what lineRule="auto" line=240 becomes — "exact"/"atLeast" produce pt values
const SINGLE_LINE_HEIGHT = /^1(?:\.0+)?$/

function extractDeclaration(declarations: string, property: string): string | undefined {
  return new RegExp(`(?:^|;)\\s*${property}\\s*:\\s*([^;]+)`).exec(declarations)?.[1]?.trim()
}

// Word table styles carry two pieces of boilerplate that browsers take literally where Word
// does not: `w:tblCellMar` top/bottom of 0 (inherited from TableNormal by effectively every
// style) and `w:spacing line=240 lineRule=auto` (single spacing). Word still shows breathing
// room — its line boxes come from font metrics, and viewers like Pages add a ~4pt cell inset —
// while a browser's 0-padding cell with line-height:1.0 puts crushed text right on the border.
//
// Both overrides are emitted PER STYLE RULE, same selector, in the override sheet that lands
// after the document styles — so they win purely on source order, and only where the style's
// own value is the boilerplate: a style with a designed nonzero vertical margin, or a real
// line spacing (1.5 → line-height:1.50, "exact" → a pt value), keeps it. A per-cell inline
// w:tcMar always wins over both.
export function buildTableCellSpacingOverrides(
  documentStylesCss: string,
  className: string,
): string {
  const docDefaultLineHeight = new RegExp(
    `\\.${className} p\\s*\\{[^}]*line-height\\s*:\\s*([^;}]+)`,
  )
    .exec(documentStylesCss)?.[1]
    ?.trim()

  const overrides: string[] = []
  for (const rule of documentStylesCss.matchAll(RULE_PATTERN)) {
    const declarations = rule.groups?.declarations ?? ''
    for (const selectorPart of (rule.groups?.selectors ?? '').split(',')) {
      const selector = selectorPart.trim()
      if (!selector.startsWith(`table.${className}_`)) continue

      if (selector.endsWith(' td')) {
        const insets: string[] = []
        for (const side of ['padding-top', 'padding-bottom']) {
          const value = extractDeclaration(declarations, side)
          if (!value || ZERO_PT.test(value)) insets.push(`${side}:4pt`)
        }
        if (insets.length > 0) overrides.push(`${selector}{${insets.join(';')}}`)
      }

      if (docDefaultLineHeight && selector.endsWith(' p')) {
        const lineHeight = extractDeclaration(declarations, 'line-height')
        if (lineHeight && SINGLE_LINE_HEIGHT.test(lineHeight)) {
          overrides.push(`${selector}{line-height:${docDefaultLineHeight}}`)
        }
      }
    }
  }
  return overrides.join('\n')
}

export function hoistRunFontSizes(root: HTMLElement, docStylesMarker: string, className: string) {
  for (const styleEl of root.querySelectorAll('style')) {
    const prev = styleEl.previousSibling
    if (prev?.nodeType !== COMMENT_NODE || prev.nodeValue !== docStylesMarker) continue

    const docCss = styleEl.textContent ?? ''
    const css = [
      buildRunFontSizeOverrides(docCss),
      buildDefaultRunFontInherit(docCss, className),
      buildTableCellSpacingOverrides(docCss, className),
    ]
      .filter(Boolean)
      .join('\n')
    if (css) {
      const overrideEl = root.ownerDocument.createElement('style')
      overrideEl.textContent = css
      styleEl.after(overrideEl)
    }
    return
  }
}
