// Ported from the platform's DocViewer (unify-apps/www, packages/carbon/src/components/DocViewer/adapters/docx/splitContinuations.ts).
// Kept close to the original so a fix there can be carried here; only the code style differs.

export const SPLIT_CONTINUATION_CLASS = 'docx-split-cont'

const LEAD_TEXT_LENGTH = 40

interface ParsedInline {
  type?: string
  break?: string
  text?: string
}

interface ParsedRun {
  type?: string
  children?: ParsedInline[]
}

interface ParsedParagraph {
  type?: string
  children?: ParsedRun[]
}

function isSavedPageBreak(inline: ParsedInline) {
  return inline.type === 'break' && inline.break === 'lastRenderedPageBreak'
}

function continuationLeadText(runs: ParsedRun[], runIndex: number, inlineIndex: number): string {
  let lead = ''
  for (let currentRun = runIndex; currentRun < runs.length; currentRun += 1) {
    const inlines = runs[currentRun].children ?? []
    const from = currentRun === runIndex ? inlineIndex + 1 : 0
    for (let currentInline = from; currentInline < inlines.length; currentInline += 1) {
      lead += inlines[currentInline].text ?? ''
      if (lead.length >= LEAD_TEXT_LENGTH) return lead.slice(0, LEAD_TEXT_LENGTH)
    }
  }
  return lead
}

// Word saves its pagination as a lastRenderedPageBreak marker INSIDE the paragraph it
// split. docx-preview honours the marker by cloning the paragraph — and the clone keeps
// the numbering style, so the continuation half re-increments the list counter and
// renders a phantom number ("8. Term…" breaks, its tail becomes "9.", every clause
// after shifts by one). The break itself renders as nothing, so the DOM alone cannot
// tell a continuation from a genuinely consecutive item; the parsed tree can. This
// captures each continuation's leading text before render so the DOM pass below can
// find and neutralise exactly those paragraphs.
export function collectSplitContinuationLeads(parsedDocument: unknown): string[] {
  const body = (parsedDocument as { documentPart?: { body?: { children?: ParsedParagraph[] } } })
    .documentPart?.body

  const leads: string[] = []
  for (const paragraph of body?.children ?? []) {
    if (paragraph.type !== 'paragraph') continue
    const runs = paragraph.children ?? []
    for (const [runIndex, run] of runs.entries()) {
      const inlineIndex = run.children?.findIndex(isSavedPageBreak) ?? -1
      if (inlineIndex < 0) continue
      const lead = continuationLeadText(runs, runIndex, inlineIndex)
      // a break with nothing after it ends the paragraph cleanly — no clone, no phantom
      if (lead) leads.push(lead.replace(/\s+/g, ' ').trim())
      break
    }
  }
  return leads
}

// Known limitation: the lead-text match takes the FIRST numbered paragraph that starts
// with a lead, so when two numbered items carry identical text and only the later one is
// split across pages, the earlier duplicate loses its number instead of the real phantom.
// Accepted — disambiguating would need positional data the parsed tree doesn't expose,
// and identical numbered items are rare enough that the wrong-victim case is rarer still.
export function markSplitContinuations(root: HTMLElement, leads: string[]) {
  if (leads.length === 0) return

  const numberedParagraphs = root.querySelectorAll<HTMLElement>('p[class*="docx-num-"]')
  const pending = new Set(leads)
  for (const paragraph of numberedParagraphs) {
    const text = paragraph.textContent?.replace(/\s+/g, ' ').trim() ?? ''
    for (const lead of pending) {
      if (text.startsWith(lead)) {
        paragraph.classList.add(SPLIT_CONTINUATION_CLASS)
        pending.delete(lead)
        break
      }
    }
  }
}
