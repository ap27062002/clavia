---
id: cases.legal-template-field-delete-edge
kind: cases
slice: slice.legal-template-field-delete-edge
change: chg.2026-11-29.legal-template-field-delete-edge
status: draft
---

# Cases: slice.legal-template-field-delete-edge

## 1. What changes
The edge rules of legal-template-field.delete (delete a field: its placeholders turn back into words, with undo) are built in the front end with an in-memory backend. No book row changes; each grid row below is answered by the book.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-template-field.delete | legal-template-field | delete | the slice builds its edge rules | yes |

## 3. Ripple rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template-field.delete~legal-template-suggestion.l.field | ripple | legal-template-suggestion.l.field | see the page's Ripple section | keep | a waiting suggestion that names the field. Book: the page's Ripple section. Code: the in-memory delete does not touch suggestions; suggestions are wording-only today (legal-template-suggestion.r.only-wording-is-suggested), so no suggestion names a field. | none | two-way | see legal-template-field.delete |

## 4. Part-way rows
None: deleting a field reaches no wait state (page section 5).

## 5. Step kind rows
None: the action edits no list of kinds with an outside effect.

## 6. History rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template-field.delete~kind.legal-template-activity.field-deleted | history | kind.legal-template-activity.field-deleted | an Activity line names the person and the field or style | copy | the line keeps the name as words, so it reads after the field is gone | none | two-way | see kind.legal-template-activity.field-deleted |

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template-field.delete.k.same-time | other | n/a | legal-template.update.r.two-people-in-one-paragraph | keep | the book's answer stands; the build follows it in memory | none | two-way | see legal-template-field.delete.k.same-time |
| legal-template-field.delete.k.copy | other | n/a | n/a: a delete copies nothing | keep | the book's answer stands; the build follows it in memory | none | two-way | see legal-template-field.delete.k.copy |
| legal-template-field.delete.k.outside | other | n/a | n/a: a delete saves inside the app and is sent nowhere | keep | the book's answer stands; the build follows it in memory | none | two-way | see legal-template-field.delete.k.outside |
| legal-template-field.delete.k.who-may | other | n/a | legal-template-field.delete.r.who-may | block | the book's answer stands; the build follows it in memory | none | two-way | see legal-template-field.delete.k.who-may |
| legal-template-field.delete.k.server-check | other | n/a | legal-template.r.the-server-checks-every-action | block | the book's answer stands; the build follows it in memory | none | two-way | see legal-template-field.delete.k.server-check |
| legal-template-field.delete.k.time | other | n/a | legal-template-field.delete.x.roger-undoes-the-delete | keep | the book's answer stands; the build follows it in memory | none | two-way | see legal-template-field.delete.k.time |
| legal-template-field.delete.k.part-done | other | n/a | n/a: the field and its placeholders are in the one template row and change in one save | keep | the book's answer stands; the build follows it in memory | none | two-way | see legal-template-field.delete.k.part-done |
| legal-template-field.delete.k.call-fails | other | n/a | n/a: the field and its placeholders change in one save of the one row, so a failed save changes neither | keep | the book's answer stands; the build follows it in memory | none | two-way | see legal-template-field.delete.k.call-fails |
| legal-template-field.delete.k.changed-while-open | other | n/a | legal-template.update.r.two-people-in-one-paragraph | keep | the book's answer stands; the build follows it in memory | none | two-way | see legal-template-field.delete.k.changed-while-open |
| legal-template-field.delete.k.empty-input | other | n/a | n/a: Delete takes no input; it acts on the one field whose row it is on | block | the book's answer stands; the build follows it in memory | none | two-way | see legal-template-field.delete.k.empty-input |
| legal-template-field.delete.k.deleted-link | other | n/a | legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends | block | the book's answer stands; the build follows it in memory | none | two-way | see legal-template-field.delete.k.deleted-link |
| legal-template-field.delete.k.confirm-first | other | n/a | legal-template-field.delete.r.placeholders-turn-back-into-words | keep | the book's answer stands; the build follows it in memory | none | two-way | see legal-template-field.delete.k.confirm-first |
| legal-template-field.delete.k.locked | other | n/a | legal-template-field.delete.r.read-only-fields-stay | block | the book's answer stands; the build follows it in memory | none | two-way | see legal-template-field.delete.k.locked |

## 8. Questions
None: every rule of this slice is decided; the build's own choices where the book is silent are in decisions-review.md and questions.md.
