---
id: cases.legal-template-update-edge
kind: cases
slice: slice.legal-template-update-edge
change: chg.2026-11-29.legal-template-update-edge
status: draft
---

# Cases: slice.legal-template-update-edge

## 1. What changes
The edge rules of legal-template.update (type into a template's wording, or rename it) are built in the front end with an in-memory backend. No book row changes; each grid row below is answered by the book.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-template.update | legal-template | update | the slice builds its edge rules | yes |

## 3. Ripple rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template.update~legal-template-suggestion.l.template | ripple | legal-template-suggestion.l.template | see the page's Ripple section | keep | a save marks waiting suggestions on the paragraph it changes (legal-template.update.r.a-save-and-its-suggestion-marks-land-together). legal-template-comment.l.template: keep, a comment stays on its paragraph. | none | two-way | see legal-template.update |

## 4. Part-way rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template.update~legal-template.s.open-in-word | part-way | legal-template.s.open-in-word | new-for-all | new-for-all | People with the template open in Word just after a mode switch: legal-intake-settings.set-template-edit-mode.r.someone-is-editing-when-it-is-switched. Code: no Word session exists in this build. | none | two-way | see legal-template.update |

## 5. Step kind rows
None: the action edits no list of kinds with an outside effect.

## 6. History rows
None: legal-template.update writes no Activity line (writes_history: []).

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template.update.k.same-time | other | n/a | legal-template.update.r.two-people-in-one-paragraph | keep | the book's answer stands; the build follows it in memory | none | two-way | see legal-template.update.k.same-time |
| legal-template.update.k.copy | other | n/a | n/a: typing copies nothing | keep | the book's answer stands; the build follows it in memory | none | two-way | see legal-template.update.k.copy |
| legal-template.update.k.outside | other | n/a | n/a: typing saves into the draft inside the app; the Word file follows it when it is next opened (legal-template.open-in-editor) | keep | the book's answer stands; the build follows it in memory | none | two-way | see legal-template.update.k.outside |
| legal-template.update.k.who-may | other | n/a | legal-template.update.r.who-may | block | the book's answer stands; the build follows it in memory | none | two-way | see legal-template.update.k.who-may |
| legal-template.update.k.server-check | other | n/a | legal-template.r.the-server-checks-every-action | block | the book's answer stands; the build follows it in memory | none | two-way | see legal-template.update.k.server-check |
| legal-template.update.k.time | other | n/a | legal-template.update.r.typing-saves-a-moment-after-it-stops | keep | the book's answer stands; the build follows it in memory | none | two-way | see legal-template.update.k.time |
| legal-template.update.k.changed-while-open | other | n/a | legal-template.update.r.two-people-in-one-paragraph | keep | the book's answer stands; the build follows it in memory | none | two-way | see legal-template.update.k.changed-while-open |
| legal-template.update.k.empty-input | other | n/a | legal-template.update.r.a-blank-name-puts-the-old-one-back | block | the book's answer stands; the build follows it in memory | none | two-way | see legal-template.update.k.empty-input |
| legal-template.update.k.deleted-link | other | n/a | legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends | block | the book's answer stands; the build follows it in memory | none | two-way | see legal-template.update.k.deleted-link |
| legal-template.update.k.locked | other | n/a | legal-template.update.r.read-only-takes-no-typing | block | the book's answer stands; the build follows it in memory | none | two-way | see legal-template.update.k.locked |
| legal-template.update.k.bad-input | other | n/a | legal-template-field.r.every-bracket-style-makes-a-field | block | the book's answer stands; the build follows it in memory | none | two-way | see legal-template.update.k.bad-input |
| legal-template.update.k.part-done | other | n/a | legal-template.update.r.a-save-and-its-suggestion-marks-land-together | keep | the book's answer stands; the build follows it in memory | none | two-way | see legal-template.update.k.part-done |
| legal-template.update.k.call-fails | other | n/a | legal-template.update.r.a-save-and-its-suggestion-marks-land-together | keep | the book's answer stands; the build follows it in memory | none | two-way | see legal-template.update.k.call-fails |

## 8. Questions
None: every rule of this slice is decided; the build's own choices where the book is silent are in decisions-review.md and questions.md.
