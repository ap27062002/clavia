---
id: hard-parts.slice.legal-template-download
kind: hard-parts
slice: slice.legal-template-download
change: chg.2026-11-30.legal-template-download
status: draft
---

# Hard parts: slice.legal-template-download

Written after the build, by reading the book pages and the code; the finder agents were not run for this slice, so section 1 counts no finder files.

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | the action pages named in cases.md section 2 | not written: read by hand after the build | 0 |
| code | the files in today.md section 3 | not written: read by hand after the build | 0 |
| reference | none: Legal Brain copies no product | not written | 0 |
| findings | prd-work/findings/part-3-templates.md | not written | 0 |
| scale | one template per call; no list read | not written | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.published-version-only-from-the-server | A person who sees only the published version must never get the draft | today the whole template, draft included, is in the browser store, so the role choice is made in the browser | code | fe:clavia/templates/api/word.ts "return { which: 'draft' as const, name: t.name, blocks: t.blocks, fields: t.fields" | o.01; proof: proof.template-download-gives-priya-the-published-version-in-its-style run against the real backend | kept |
| hp.docx-in-the-browser | The .docx is made by our own small writer, not Word | placeholders in the style must survive into Word as plain text | code | fe:clavia/templates/api/word.ts "export function buildWordFile(name: string, blocks: TemplateBlock[], fields: TemplateField[], style: PlaceholderStyle, vals: Record<string, string> = {}): Promise<Blob> {" | proof: proof.template-download-gives-priya-the-published-version-in-its-style | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| two at once | n/a: writes nothing |
| half-done step | n/a: one read |
| linked thing gone | deleted template refused: covered by t.07 |
| people part way | n/a |
| history and privacy | no Activity line by rule; hp.published-version-only-from-the-server for privacy |
