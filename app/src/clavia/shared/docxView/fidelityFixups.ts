// Ported from the platform's DocViewer (unify-apps/www, packages/carbon/src/components/DocViewer/adapters/docx/fidelityFixups.ts).
// Kept close to the original so a fix there can be carried here; only the code style differs.

// Parsed-tree and DOM fixups that close the gap between docx-preview's output and
// Word's own rendering. The parsed-tree passes run between parseAsync and
// renderDocument (the renderer bakes their inputs into the numbering stylesheet)
// the DOM pass runs on the disconnected staging tree before serialisation.
// Stylesheet-text fixups live in styleOverrides.ts.

interface NumberingLevel {
  format?: string
  levelText?: string
  pStyle?: Record<string, string>
  rStyle?: Record<string, string>
}

// Word's stock bullets live in the Symbol/Wingdings fonts, addressed through the
// private-use plane (U+F0xx). No browser ships those fonts, so the characters
// render as tofu boxes. Map the common ones to their Unicode twins; anything
// unrecognised still becomes a plain bullet — wrong glyph beats a hollow box.
const SYMBOL_BULLET_MAP: Record<number, string> = {
  61623: '•', // Symbol bullet
  61607: '▪', // Wingdings small black square
  61608: '◆', // Wingdings black diamond
  61656: '➢', // Wingdings arrowhead
  61692: '✓', // Wingdings check mark
  61558: '❖', // Wingdings ornament diamond
}

const PRIVATE_USE_START = 0xf000
const PRIVATE_USE_END = 0xf0ff

export function mapSymbolBullets(parsedDocument: unknown) {
  const levels = (parsedDocument as { numberingPart?: { domNumberings?: NumberingLevel[] } })
    .numberingPart?.domNumberings

  for (const level of levels ?? []) {
    if (!level.levelText) continue
    let mappedAny = false
    const mapped = [...level.levelText]
      .map((char) => {
        const code = char.codePointAt(0) ?? 0
        if (code < PRIVATE_USE_START || code > PRIVATE_USE_END) return char
        mappedAny = true
        return SYMBOL_BULLET_MAP[code] ?? '•'
      })
      .join('')
    if (mappedAny) {
      level.levelText = mapped
      // the symbol font would remap the substitute right back to a missing glyph
      delete level.rStyle?.['font-family']
    }
  }
}

// A numbering level with numFmt="none" shows no number, and Word and LibreOffice
// suppress its indents along with it — LibreOffice's "chapter numbering: None"
// still WRITES w:ind into the level, trusting renderers to ignore it. docx-preview
// applies the level's pStyle unconditionally, so every heading bound to such a
// level picks up a hanging indent Word never shows. Cleared on the parsed tree
// because the renderer bakes these into the numbering stylesheet.
export function suppressUnnumberedLevelIndents(parsedDocument: unknown) {
  const levels = (parsedDocument as { numberingPart?: { domNumberings?: NumberingLevel[] } })
    .numberingPart?.domNumberings

  for (const level of levels ?? []) {
    if (level.format !== 'none' || !level.pStyle) continue
    delete level.pStyle['text-indent']
    delete level.pStyle['margin-inline-start']
  }
}

// CSS multi-column defaults to column-fill: balance, which spreads a short remainder
// evenly across both columns. Word fills column one to the page bottom first, so the
// tail of a multi-column section that spans pages shows up as a single filled column.
// Only the LAST page of a multi-page columns run gets auto — earlier pages are full,
// where balance already matches Word — and single-page runs stay balanced because with
// no height cap column-fill: auto would collapse them into one column.
export function fillLastColumnsPageSequentially(root: HTMLElement) {
  // Walk every page, not just the multi-column ones: a single-column page sitting between
  // two column sections ENDS the first run. Filtering it out beforehand would make the two
  // sections look adjacent, and the earlier one would then be treated as a mid-run page and
  // handed column-fill: auto — the very collapse the note above says to avoid.
  const pages = [...root.querySelectorAll<HTMLElement>('section article')]

  let runLength = 0
  for (const [index, page] of pages.entries()) {
    const { columnCount } = page.style
    if (Number(columnCount) > 1) {
      runLength += 1
      const next = pages[index + 1]
      if (next && next.style.columnCount === columnCount) continue
      if (runLength > 1) page.style.columnFill = 'auto'
    }
    runLength = 0
  }
}
