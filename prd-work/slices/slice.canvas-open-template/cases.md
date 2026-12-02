---
id: cases.canvas-open-template
kind: cases
slice: slice.canvas-open-template
change: chg.2026-11-30.canvas-open-template
status: draft
---

# Cases: slice.canvas-open-template

## 1. What changes
A template card under a reply opens the template beside the conversation, drawn as the template page, replacing any template already there; the list still opens it full page. Deleted and no-access cases keep the frame open with words.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| canvas.open-template | canvas | read | the action this slice builds | yes |

## 3. Ripple rows
None: opening writes only the browser's canvas store (canvas.open-template.k.outside)

## 4. Part-way rows
None: the frame keeps a handle, never a record (canvas.open-template.k.changed-while-open)

## 5. Step kind rows
None: one browser step

## 6. History rows
None: n/a: opening writes no history

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| canvas.open-template.k.same-time | other | canvas.r.one-at-a-time | one thing at a time | keep | a second card replaces the first | none | two-way | fe:clavia/artifact/getArtifactState.ts "return `${artifact.type}:${artifact.props.templateId}`" |

## 8. Grid by case
Every case the brief names, answered by a book row or n/a.

| case | answered by |
|---|---|
| happy path | canvas.open-template.r.a-template-opens-beside-the-conversation, canvas.open-template.r.the-frame-draws-the-template-page |
| not allowed | canvas.open-template.r.who-may-not-see-it-sees-nothing-of-it |
| not found | canvas.open-template.r.a-gone-template-keeps-the-frame-open |
| bad / empty input | n/a: no typed input (canvas.open-template.k.empty-input) |
| too many | n/a: one template by key (k.read-cap) |
| two at once | canvas.open-template.k.same-time (canvas.r.one-at-a-time) |
| half-done step | n/a: one browser step |
| linked thing gone | canvas.open-template.k.deleted-link |
| part way | n/a: a handle, not a record |
| history | n/a |
| screen states | normal: the page; deleted: "This template has been deleted."; no access: "You don't have access to this template. Ask its owner to share it." |

## 9. Questions
None: no new questions; the open ones are in questions.md.
