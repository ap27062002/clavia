---
id: cases.legal-template-set-placeholder-style-edge
kind: cases
slice: slice.legal-template-set-placeholder-style-edge
change: chg.2026-11-29.legal-template-set-placeholder-style-edge
status: draft
---

# Cases: slice.legal-template-set-placeholder-style-edge

## 1. What changes
The edge rules of legal-template.set-placeholder-style (choose how a template's placeholders look) are built in the front end with an in-memory backend. No book row changes; each grid row below is answered by the book.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-template.set-placeholder-style | legal-template | update | the slice builds its edge rules | yes |

## 3. Ripple rows
None: the style is a field of the template row; nothing else links to it.

## 4. Part-way rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template.set-placeholder-style~legal-template.s.open-in-word | part-way | legal-template.s.open-in-word | new-for-all | new-for-all | A person with the template open in Word: the book syncs the new style into the open file (legal-template.set-placeholder-style.r.an-open-word-file-and-two-picks). Code: no Word session exists; the Word file is built at download from the stored style. | none | two-way | see legal-template.set-placeholder-style |

## 5. Step kind rows
None: the action edits no list of kinds with an outside effect.

## 6. History rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template.set-placeholder-style~kind.legal-template-activity.placeholder-style-changed | history | kind.legal-template-activity.placeholder-style-changed | an Activity line names the person and the field or style | copy | the line keeps the name as words, so it reads after the field is gone | none | two-way | see kind.legal-template-activity.placeholder-style-changed |

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template.set-placeholder-style.k.same-time | other | n/a | legal-template.set-placeholder-style.r.an-open-word-file-and-two-picks | keep | the book's answer stands; the build follows it in memory | none | two-way | see legal-template.set-placeholder-style.k.same-time |
| legal-template.set-placeholder-style.k.copy | other | n/a | n/a: a style change copies nothing; a clone copies the style (legal-template.clone) | keep | the book's answer stands; the build follows it in memory | none | two-way | see legal-template.set-placeholder-style.k.copy |
| legal-template.set-placeholder-style.k.outside | other | n/a | n/a: the style is saved on the template; its own Word file takes it at once while open (legal-template.set-placeholder-style.r.an-open-word-file-and-two-picks), or when it is next made or opened, and nothing else outside the app changes | keep | the book's answer stands; the build follows it in memory | none | two-way | see legal-template.set-placeholder-style.k.outside |
| legal-template.set-placeholder-style.k.who-may | other | n/a | legal-template.set-placeholder-style.r.who-may | block | the book's answer stands; the build follows it in memory | none | two-way | see legal-template.set-placeholder-style.k.who-may |
| legal-template.set-placeholder-style.k.server-check | other | n/a | legal-template.r.the-server-checks-every-action | block | the book's answer stands; the build follows it in memory | none | two-way | see legal-template.set-placeholder-style.k.server-check |
| legal-template.set-placeholder-style.k.time | other | n/a | n/a: the style saves at once | keep | the book's answer stands; the build follows it in memory | none | two-way | see legal-template.set-placeholder-style.k.time |
| legal-template.set-placeholder-style.k.changed-while-open | other | n/a | legal-template.set-placeholder-style.r.an-open-word-file-and-two-picks | keep | the book's answer stands; the build follows it in memory | none | two-way | see legal-template.set-placeholder-style.k.changed-while-open |
| legal-template.set-placeholder-style.k.empty-input | other | n/a | n/a: the style is one of five choices, one always picked (Square brackets by default); there is no empty choice | block | the book's answer stands; the build follows it in memory | none | two-way | see legal-template.set-placeholder-style.k.empty-input |
| legal-template.set-placeholder-style.k.deleted-link | other | n/a | legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends | block | the book's answer stands; the build follows it in memory | none | two-way | see legal-template.set-placeholder-style.k.deleted-link |
| legal-template.set-placeholder-style.k.locked | other | n/a | legal-template.set-placeholder-style.r.in-word-mode-only-through-the-chat | block | the book's answer stands; the build follows it in memory | none | two-way | see legal-template.set-placeholder-style.k.locked |

## 8. Questions
None: every rule of this slice is decided; the build's own choices where the book is silent are in decisions-review.md and questions.md.
