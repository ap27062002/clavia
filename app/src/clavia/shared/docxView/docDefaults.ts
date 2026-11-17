// Ours: the font size Word uses when a file sets none. Word's own default run size is 10pt (sz 20),
// used whenever w:docDefaults/w:rPrDefault names no w:sz; docx-preview writes no size then, so the
// words fell to the browser's 16px (loop3 bug hunt: uk-lambert6, the "Mutual" templates, ca-ipp
// drew at 12pt and wrapped well before Word). The size goes into the run defaults, where Word reads
// it from: every style that sets no size of its own then inherits it, as in Word.
// (ECMA-376 Part 1, 17.7.5.2 rPrDefault: "if this element is omitted ... the default ... is
// application-defined"; Word's is 10pt.)

const WORD_DEFAULT_SIZE = '20'
const DEFAULT_SIZES = `<w:sz w:val="${WORD_DEFAULT_SIZE}"/><w:szCs w:val="${WORD_DEFAULT_SIZE}"/>`
const RUN_DEFAULTS = `<w:rPrDefault><w:rPr>${DEFAULT_SIZES}</w:rPr></w:rPrDefault>`

/**
 * The styles part with Word's 10pt written into its run defaults where they set no size (w:sz,
 * w:szCs each added only when missing). A part with no w:styles element is returned as it is.
 */
export function withDefaultFontSize(stylesXml: string): string {
  const stylesOpen = /<w:styles\b[^>]*>/.exec(stylesXml)
  if (!stylesOpen) return stylesXml
  const defaults = /<w:docDefaults\b[^>]*?(?:\/>|>([\s\S]*?)<\/w:docDefaults>)/.exec(stylesXml)
  if (!defaults) {
    const at = stylesOpen.index + stylesOpen[0].length
    return `${stylesXml.slice(0, at)}<w:docDefaults>${RUN_DEFAULTS}</w:docDefaults>${stylesXml.slice(at)}`
  }
  const inner = defaults[1] ?? ''
  let next: string
  const runDefaults = /<w:rPrDefault\b[^>]*?(?:\/>|>([\s\S]*?)<\/w:rPrDefault>)/.exec(inner)
  if (!runDefaults) next = RUN_DEFAULTS + inner
  else {
    // greedy to the LAST </w:rPr>: a tracked format change (w:rPrChange) holds an inner w:rPr whose
    // close a lazy match would stop at, reading the old size and writing into the change (review of #770)
    const rPr = /<w:rPr\b[^>]*?(?:\/>|>([\s\S]*)<\/w:rPr>)/.exec(runDefaults[1] ?? '')
    let props: string
    if (!rPr) props = `<w:rPr>${DEFAULT_SIZES}</w:rPr>`
    else {
      const all = rPr[1] ?? ''
      const change = /<w:rPrChange\b[\s\S]*<\/w:rPrChange>/.exec(all)?.[0] ?? ''
      const own = change ? all.replace(change, '') : all
      const missing =
        (/<w:sz\b/.test(own) ? '' : `<w:sz w:val="${WORD_DEFAULT_SIZE}"/>`) + (/<w:szCs\b/.test(own) ? '' : `<w:szCs w:val="${WORD_DEFAULT_SIZE}"/>`)
      if (!missing) return stylesXml
      props = `<w:rPr>${own}${missing}${change}</w:rPr>`
    }
    const rest = rPr ? (runDefaults[1] ?? '').replace(rPr[0], () => '') : (runDefaults[1] ?? '')
    next = inner.replace(runDefaults[0], () => `<w:rPrDefault>${props}${rest}</w:rPrDefault>`)
  }
  return stylesXml.replace(defaults[0], () => `<w:docDefaults>${next}</w:docDefaults>`)
}
