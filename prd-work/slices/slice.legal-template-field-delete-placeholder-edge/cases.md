---
id: cases.legal-template-field-delete-placeholder-edge
kind: cases
slice: slice.legal-template-field-delete-placeholder-edge
change: chg.2026-11-29.legal-template-field-delete-placeholder-edge
status: draft
---

# Cases: slice.legal-template-field-delete-placeholder-edge

## 1. What changes
The edge rules of legal-template-field.delete-placeholder (delete one placeholder, and its field with its last place) are built in the front end with an in-memory backend. No book row changes; each grid row below is answered by the book.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-template-field.delete-placeholder | legal-template-field | delete | the slice builds its edge rules | yes |

## 3. Ripple rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template-field.delete-placeholder~legal-template-suggestion.l.field | ripple | legal-template-suggestion.l.field | see the page's Ripple section | keep | as for legal-template-field.delete; no suggestion names a field today (legal-template-suggestion.r.only-wording-is-suggested). | none | two-way | see legal-template-field.delete-placeholder |

## 4. Part-way rows
None: no wait state (page section 5).

## 5. Step kind rows
None: the action edits no list of kinds with an outside effect.

## 6. History rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template-field.delete-placeholder~kind.legal-template-activity.field-deleted | history | kind.legal-template-activity.field-deleted | an Activity line names the person and the field or style | copy | the line keeps the name as words, so it reads after the field is gone | none | two-way | see kind.legal-template-activity.field-deleted |

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template-field.delete-placeholder.k.same-time | other | n/a | legal-template.update.r.two-people-in-one-paragraph | keep | the book's answer stands; the build follows it in memory | none | two-way | see legal-template-field.delete-placeholder.k.same-time |
| legal-template-field.delete-placeholder.k.copy | other | n/a | n/a: it copies nothing | keep | the book's answer stands; the build follows it in memory | none | two-way | see legal-template-field.delete-placeholder.k.copy |
| legal-template-field.delete-placeholder.k.outside | other | n/a | n/a: it saves inside the app and is sent nowhere | keep | the book's answer stands; the build follows it in memory | none | two-way | see legal-template-field.delete-placeholder.k.outside |
| legal-template-field.delete-placeholder.k.who-may | other | n/a | legal-template-field.delete-placeholder.r.who-may | block | the book's answer stands; the build follows it in memory | none | two-way | see legal-template-field.delete-placeholder.k.who-may |
| legal-template-field.delete-placeholder.k.server-check | other | n/a | legal-template.r.the-server-checks-every-action | block | the book's answer stands; the build follows it in memory | none | two-way | see legal-template-field.delete-placeholder.k.server-check |
| legal-template-field.delete-placeholder.k.time | other | n/a | legal-template.r.undo-messages-stay-ten-seconds | keep | the book's answer stands; the build follows it in memory | none | two-way | see legal-template-field.delete-placeholder.k.time |
| legal-template-field.delete-placeholder.k.part-done | other | n/a | n/a: the place and, when it was the last, the field are in the one template row and change in one save | keep | the book's answer stands; the build follows it in memory | none | two-way | see legal-template-field.delete-placeholder.k.part-done |
| legal-template-field.delete-placeholder.k.call-fails | other | n/a | n/a: one save of the one row; a failed save changes neither the place nor the field | keep | the book's answer stands; the build follows it in memory | none | two-way | see legal-template-field.delete-placeholder.k.call-fails |
| legal-template-field.delete-placeholder.k.changed-while-open | other | n/a | legal-template.update.r.two-people-in-one-paragraph | keep | the book's answer stands; the build follows it in memory | none | two-way | see legal-template-field.delete-placeholder.k.changed-while-open |
| legal-template-field.delete-placeholder.k.empty-input | other | n/a | n/a: Delete Placeholder takes no input; it acts on the one placeholder whose box is open | block | the book's answer stands; the build follows it in memory | none | two-way | see legal-template-field.delete-placeholder.k.empty-input |
| legal-template-field.delete-placeholder.k.deleted-link | other | n/a | legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends | block | the book's answer stands; the build follows it in memory | none | two-way | see legal-template-field.delete-placeholder.k.deleted-link |
| legal-template-field.delete-placeholder.k.confirm-first | other | n/a | legal-template-field.delete-placeholder.r.removes-that-one-place | keep | the book's answer stands; the build follows it in memory | none | two-way | see legal-template-field.delete-placeholder.k.confirm-first |
| legal-template-field.delete-placeholder.k.locked | other | n/a | legal-template-field.delete-placeholder.r.read-only-placeholders-stay | block | the book's answer stands; the build follows it in memory | none | two-way | see legal-template-field.delete-placeholder.k.locked |

## 8. Questions
None: every rule of this slice is decided; the build's own choices where the book is silent are in decisions-review.md and questions.md.
