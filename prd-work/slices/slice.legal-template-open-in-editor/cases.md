---
id: cases.legal-template-open-in-editor
kind: cases
slice: slice.legal-template-open-in-editor
change: chg.2026-11-30.legal-template-open-in-editor
status: draft
---

# Cases: slice.legal-template-open-in-editor

## 1. What changes
Open in Word, in Word mode, for the owner, Legal Admins and Editors: the library folder and the template's file are made once and reused, the person joins the session, "opened in Word" is written once, and with no SharePoint it falls back to a download. Recorded on the in-memory store; no Word opens.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-template.open-in-editor | legal-template | update | the action this slice builds | yes |
| legal-template.download | legal-template | read | the fallback | yes |

## 3. Ripple rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template.open-in-editor~legal-template.l.editor-session-users | ripple | legal-template.l.editor-session-users | keep: the person joins | keep | a second person joins the one file | none | two-way | fe:clavia/templates/api/word.ts "x.editorFile ??= { provider: 'sharepoint', fileId: `sp-file-${x.id}`, openedBy: [], live: true }" |

## 4. Part-way rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template.open-in-editor~legal-template.s.open-in-word | part-way | legal-template.s.open-in-word | a person already in the file joins the same session | keep | one file, many people (legal-template.open-in-editor.x.roger-joins-graces-file) | none | two-way | fe:clavia/templates/api/word.ts "if (!already) logActivity(id, 'opened-in-word')" |

## 5. Step kind rows
None: one call

## 6. History rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template.open-in-editor~legal-template.history | history | Activity | "opened in Word" | copy | one line per person per session | none | two-way | fe:clavia/templates/api/word.ts "if (!already) logActivity(id, 'opened-in-word')" |

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template.open-in-editor.k.part-done | other | q.legal-template-open-in-editor-folder-made-then-file-fails | unknown | unknown | the book leaves it open | q.legal-template-open-in-editor-folder-made-then-file-fails | one-way | see legal-template.open-in-editor.k.part-done |

## 8. Grid by case
Every case the brief names, answered by a book row or n/a.

| case | answered by |
|---|---|
| happy path | legal-template.open-in-editor.r.a-templates-file-is-made-once, legal-template.open-in-editor.r.the-library-folder-is-made-once |
| not allowed | legal-template.open-in-editor.r.who-may-and-in-which-mode (edge: a-commenter-is-not-offered-open-in-word) |
| not found | legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends |
| bad / empty input | n/a: takes no input (legal-template.open-in-editor.k.empty-input) |
| too many | n/a: one settings row, one template (k.read-cap) |
| two at once | legal-template.open-in-editor.x.roger-joins-graces-file |
| half-done step | q.legal-template-open-in-editor-folder-made-then-file-fails (k.part-done, k.call-fails) |
| linked thing gone | legal-template.open-in-editor.k.deleted-link |
| part way | legal-template.open-in-editor.r.the-page-follows-word |
| history | "opened in Word" in Activity |
| screen states | band names who has it open; SharePoint-missing band; refusal in a toast |

## 9. Questions
None: no new questions; the open ones are in questions.md.
