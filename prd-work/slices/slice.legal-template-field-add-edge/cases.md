---
id: cases.legal-template-field-add-edge
kind: cases
slice: slice.legal-template-field-add-edge
change: chg.2026-11-29.legal-template-field-add-edge
status: draft
---

# Cases: slice.legal-template-field-add-edge

## 1. What changes
The edge rules of legal-template-field.add (add a field by typing a name in brackets, or create in the field list) are built in the front end with an in-memory backend. No book row changes; each grid row below is answered by the book.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-template-field.add | legal-template-field | create | the slice builds its edge rules | yes |

## 3. Ripple rows
None: a new field is an item of its own template's field list; no other record links to it (page section 4).

## 4. Part-way rows
None: adding a field reaches no wait state (page section 5).

## 5. Step kind rows
None: the action edits no list of kinds with an outside effect.

## 6. History rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template-field.add~kind.legal-template-activity.field-added | history | kind.legal-template-activity.field-added | an Activity line names the person and the field or style | copy | the line keeps the name as words, so it reads after the field is gone | none | two-way | see kind.legal-template-activity.field-added |

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template-field.add.k.same-time | other | n/a | legal-template-field.add.r.empty-brackets-and-two-at-once | keep | the book's answer stands; the build follows it in memory | none | two-way | see legal-template-field.add.k.same-time |
| legal-template-field.add.k.copy | other | n/a | n/a: a field is added, not copied; a clone copies the fields with the template (legal-template.clone) | keep | the book's answer stands; the build follows it in memory | none | two-way | see legal-template-field.add.k.copy |
| legal-template-field.add.k.outside | other | n/a | n/a: a field is added inside the app and sent nowhere | keep | the book's answer stands; the build follows it in memory | none | two-way | see legal-template-field.add.k.outside |
| legal-template-field.add.k.who-may | other | n/a | legal-template-field.add.r.who-may | block | the book's answer stands; the build follows it in memory | none | two-way | see legal-template-field.add.k.who-may |
| legal-template-field.add.k.server-check | other | n/a | legal-template.r.the-server-checks-every-action | block | the book's answer stands; the build follows it in memory | none | two-way | see legal-template-field.add.k.server-check |
| legal-template-field.add.k.time | other | n/a | n/a: the field is saved with the paragraph's save (legal-template.update.r.typing-saves-a-moment-after-it-stops) | keep | the book's answer stands; the build follows it in memory | none | two-way | see legal-template-field.add.k.time |
| legal-template-field.add.k.changed-while-open | other | n/a | legal-template.update.r.two-people-in-one-paragraph | keep | the book's answer stands; the build follows it in memory | none | two-way | see legal-template-field.add.k.changed-while-open |
| legal-template-field.add.k.empty-input | other | n/a | legal-template-field.add.r.empty-brackets-and-two-at-once | block | the book's answer stands; the build follows it in memory | none | two-way | see legal-template-field.add.k.empty-input |
| legal-template-field.add.k.deleted-link | other | n/a | legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends | block | the book's answer stands; the build follows it in memory | none | two-way | see legal-template-field.add.k.deleted-link |
| legal-template-field.add.k.lands-where | other | n/a | legal-template-field.r.fields-list-in-the-order-they-first-appear | keep | the book's answer stands; the build follows it in memory | none | two-way | see legal-template-field.add.k.lands-where |
| legal-template-field.add.k.lost-answer | other | n/a | n/a: the field is made with the save of its paragraph; a save whose answer is lost is sent again with the next save, and one field per name (legal-template-field.r.one-field-per-name) means the retry never makes a second field | keep | the book's answer stands; the build follows it in memory | none | two-way | see legal-template-field.add.k.lost-answer |
| legal-template-field.add.k.bad-input | other | n/a | legal-template-field.r.every-bracket-style-makes-a-field | block | the book's answer stands; the build follows it in memory | none | two-way | see legal-template-field.add.k.bad-input |
| legal-template-field.add.k.locked | other | n/a | legal-template.update.r.read-only-takes-no-typing | block | the book's answer stands; the build follows it in memory | none | two-way | see legal-template-field.add.k.locked |
| legal-template-field.add.k.part-done | other | n/a | n/a: a field is an item of its template's field list (legal-template.f.field-list), so the field, its placeholders and Last updated are in the one template row and change in one save | keep | the book's answer stands; the build follows it in memory | none | two-way | see legal-template-field.add.k.part-done |
| legal-template-field.add.k.call-fails | other | n/a | n/a: the field and its placeholders change in one save of the one row, so a failed save leaves no field added | keep | the book's answer stands; the build follows it in memory | none | two-way | see legal-template-field.add.k.call-fails |

## 8. Questions
None: every rule of this slice is decided; the build's own choices where the book is silent are in decisions-review.md and questions.md.
