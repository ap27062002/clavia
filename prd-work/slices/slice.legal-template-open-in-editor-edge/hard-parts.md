---
id: hard-parts.slice.legal-template-open-in-editor-edge
kind: hard-parts
slice: slice.legal-template-open-in-editor-edge
change: chg.2026-11-30.legal-template-open-in-editor-edge
status: draft
---

# Hard parts: slice.legal-template-open-in-editor-edge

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
| hp.tracked-changes-need-a-real-file | Tracked changes and accept/reject live in Word | the simulated dialog is plain text and cannot carry marks | code | fe:clavia/templates/api/word.ts "return t.blocks.map((b) => ({ kind: 'h' in b ? 'heading' : 'body', text: drawText(textOf(b), t.fields, t.placeholderStyle) }))" | out of slice: slice.legal-template-open-in-editor (task:open-in-word-automation); proof: proof.template-accept-and-reject-in-word-settle-the-suggestion-in-clavia | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| two at once | two people in one file: not built (t.05) |
| half-done step | n/a |
| linked thing gone | read only covered |
| people part way | n/a |
| history and privacy | no Activity on the fallback: built |
