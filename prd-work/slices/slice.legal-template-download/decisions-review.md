---
slice: slice.legal-template-download
kind: decision-review
round: 1
reviewer: slice-writer-word (Opus 5.5 agent, did not build the code)
status: done
date: 2026-11-30
---

# Decision review: slice.legal-template-download

The two-way-door choices the build made where the book is silent (the `// PM:` notes in the slice's code, and choices made without one). A one-way door is never decided here; it is in questions.md.

| choice | where | door | why this way | undo cost |
|---|---|---|---|---|
| The .docx is built in the browser with a small writer of our own (docxFile.ts), not a library | fe:clavia/templates/api/word.ts "export function buildWordFile(name: string, blocks: TemplateBlock[], fields: TemplateField[], style: PlaceholderStyle, vals: Record<string, string> = {}): Promise<Blob> {" | two-way | no backend yet; the file only needs title, headings and body | low: the real automation can build it instead |

## Findings
- The row ⋯ Download shows no "Downloading <name>.docx" message (t.06, d.01). Code error in area A's TemplatesListScreen.tsx; fix: use downloadAndSay / downloadMenuItem from page/word/downloadEntry.ts.

Reviewed by slice-writer-word (Opus 5.5 agent, did not build the code): pass, with one code error to fix (row Download message)
