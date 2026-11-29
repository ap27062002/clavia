---
id: cases.legal-template-field-rename-edge
kind: cases
slice: slice.legal-template-field-rename-edge
change: chg.2026-11-29.legal-template-field-rename-edge
status: draft
---

# Cases: slice.legal-template-field-rename-edge

## 1. What changes
The edge rules of legal-template-field.rename (rename a field everywhere it is used) are built in the front end with an in-memory backend. No book row changes; each grid row below is answered by the book.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-template-field.rename | legal-template-field | update | the slice builds its edge rules | yes |

## 3. Ripple rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template-field.rename~legal-template-suggestion.l.field | ripple | legal-template-suggestion.l.field | see the page's Ripple section | keep | no suggestion names a field today (legal-template-suggestion.r.only-wording-is-suggested); a rename changes no key, so nothing that holds the key breaks. | none | two-way | see legal-template-field.rename |

## 4. Part-way rows
None: no wait state (page section 5).

## 5. Step kind rows
None: the action edits no list of kinds with an outside effect.

## 6. History rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template-field.rename~kind.legal-template-activity.field-renamed | history | kind.legal-template-activity.field-renamed | an Activity line names the person and the field or style | copy | the line keeps the name as words, so it reads after the field is gone | none | two-way | see kind.legal-template-activity.field-renamed |

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template-field.rename.k.same-time | other | n/a | legal-template.update.r.two-people-in-one-paragraph | keep | the book's answer stands; the build follows it in memory | none | two-way | see legal-template-field.rename.k.same-time |
| legal-template-field.rename.k.copy | other | n/a | n/a: a rename copies nothing | keep | the book's answer stands; the build follows it in memory | none | two-way | see legal-template-field.rename.k.copy |
| legal-template-field.rename.k.outside | other | n/a | n/a: a rename saves inside the app and is sent nowhere | keep | the book's answer stands; the build follows it in memory | none | two-way | see legal-template-field.rename.k.outside |
| legal-template-field.rename.k.who-may | other | n/a | legal-template-field.rename.r.who-may | block | the book's answer stands; the build follows it in memory | none | two-way | see legal-template-field.rename.k.who-may |
| legal-template-field.rename.k.server-check | other | n/a | legal-template.r.the-server-checks-every-action | block | the book's answer stands; the build follows it in memory | none | two-way | see legal-template-field.rename.k.server-check |
| legal-template-field.rename.k.time | other | n/a | n/a: the rename takes effect on Enter | keep | the book's answer stands; the build follows it in memory | none | two-way | see legal-template-field.rename.k.time |
| legal-template-field.rename.k.changed-while-open | other | n/a | legal-template.update.r.two-people-in-one-paragraph | keep | the book's answer stands; the build follows it in memory | none | two-way | see legal-template-field.rename.k.changed-while-open |
| legal-template-field.rename.k.empty-input | other | n/a | legal-template-field.rename.r.a-taken-or-empty-name | block | the book's answer stands; the build follows it in memory | none | two-way | see legal-template-field.rename.k.empty-input |
| legal-template-field.rename.k.deleted-link | other | n/a | legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends | block | the book's answer stands; the build follows it in memory | none | two-way | see legal-template-field.rename.k.deleted-link |
| legal-template-field.rename.k.locked | other | n/a | legal-template-field.rename.r.read-only-names-stay | block | the book's answer stands; the build follows it in memory | none | two-way | see legal-template-field.rename.k.locked |
| legal-template-field.rename.k.part-done | other | n/a | n/a: a field is an item of its template's field list (legal-template.f.field-list), so the field, its placeholders and Last updated are in the one template row and change in one save | keep | the book's answer stands; the build follows it in memory | none | two-way | see legal-template-field.rename.k.part-done |
| legal-template-field.rename.k.call-fails | other | n/a | n/a: the field and its placeholders change in one save of the one row, so a failed save leaves no field renamed | keep | the book's answer stands; the build follows it in memory | none | two-way | see legal-template-field.rename.k.call-fails |

## 8. Questions
None: every rule of this slice is decided; the build's own choices where the book is silent are in decisions-review.md and questions.md.
