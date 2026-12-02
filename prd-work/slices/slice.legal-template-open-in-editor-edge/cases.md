---
id: cases.legal-template-open-in-editor-edge
kind: cases
slice: slice.legal-template-open-in-editor-edge
change: chg.2026-11-30.legal-template-open-in-editor-edge
status: draft
---

# Cases: slice.legal-template-open-in-editor-edge

## 1. What changes
Open in Word hidden from a Commenter and on a read-only template, no Activity line on the fallback (all built), and the tracked changes in the Word file and settling them in Word (not built: no real file).

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-template.open-in-editor | legal-template | update | its edge rules | yes |
| legal-template-suggestion.accept | legal-template-suggestion | update | settled from Word | yes |
| legal-template-suggestion.reject | legal-template-suggestion | update | settled from Word | yes |

## 3. Ripple rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template.open-in-editor~legal-template-suggestion.l.template | ripple | legal-template-suggestion.l.template | the file carries every waiting suggestion | keep | not built (t.05) | none | two-way | fe:clavia/templates/api/word.ts "return t.blocks.map((b) => ({ kind: 'h' in b ? 'heading' : 'body', text: drawText(textOf(b), t.fields, t.placeholderStyle) }))" |

## 4. Part-way rows
None: a Commenter is never in the file, so a share change does not leave one part way; an archive while open is legal-template.archive.r.an-open-word-session-goes-into-the-draft (another slice)

## 5. Step kind rows
None: one call

## 6. History rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template.open-in-editor.r.the-fallback-writes-no-activity-line | history | Activity | none on the fallback | keep | nothing was opened | none | two-way | fe:clavia/templates/api/word.ts "if (settings().templateEditMode === 'word' && !settings().sharePointConnected) {" |

## 7. Other rows
None: none

## 8. Grid by case
Every case the brief names, answered by a book row or n/a.

| case | answered by |
|---|---|
| happy path | legal-template.open-in-editor.r.whose-marks-the-word-file-holds (not built) |
| not allowed | legal-template.open-in-editor.r.a-commenter-is-not-offered-open-in-word |
| not found | legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends |
| bad / empty input | n/a: no input |
| too many | n/a |
| two at once | legal-template.open-in-editor.r.whose-marks-the-word-file-holds (two people see every mark) |
| half-done step | n/a: see slice.legal-template-open-in-editor |
| linked thing gone | legal-template.open-in-editor.k.locked, legal-template.open-in-editor.r.not-for-a-read-only-template |
| part way | n/a: see partway |
| history | legal-template.open-in-editor.r.the-fallback-writes-no-activity-line; accept/reject in Word writes the mark's own line (not built) |
| screen states | no button for a Commenter or read only; band hidden when read only |

## 9. Questions
None: no new questions; the open ones are in questions.md.
