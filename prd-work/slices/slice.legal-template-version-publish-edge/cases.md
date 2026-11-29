---
id: cases.legal-template-version-publish-edge
kind: cases
slice: slice.legal-template-version-publish-edge
change: chg.2026-11-30.legal-template-version-publish-edge
status: draft
---

# Cases: slice.legal-template-version-publish-edge

## 1. What changes
Publish vN puts the latest version in use, making a new number only for changes no version has, built in the front end on an in-memory backend. No book row changes; each case below is answered by a book rule.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-template-version.publish | legal-template-version | create | this slice builds it | yes |

## 3. Ripple rows
None: this action deletes nothing and moves no link.

## 4. Part-way rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template-version.publish~legal-template.f.editor-file | part-way | legal-template.f.editor-file | stop while a Word session is open | block | Word changes not yet back stay in the draft | q.tpl-publish-word-busy-words | two-way | see legal-template-version.publish.r.word-changes-not-yet-back-stay-in-the-draft |

## 5. Step kind rows
None: the action has no steps of kinds.

## 6. History rows
None: the edge rules write no line beyond the one published line (main slice).

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template-version.publish.k.bad-input | other | legal-template.f.title | a taken name is refused | block | another published template has the name | none | two-way | see legal-template-version.publish.r.a-taken-name-is-refused |
| legal-template-version.publish.k.archived | other | legal-template.s.archived | refused | block | restore it first | none | two-way | see legal-template-version.publish.r.an-archived-template-is-not-published |
| legal-template-version.publish.k.two-at-once | other | none | one version | keep | the second press finds nothing changed | none | two-way | see legal-template-version.publish.r.two-publishes-at-once-make-one-version |
| legal-template-version.publish.k.two-same-name | other | legal-template.f.title | only the first lands | block | name check and status in one step | none | two-way | see legal-template-version.publish.r.two-same-name-publishes-at-once |
| legal-template-version.publish.k.half-done | other | none | version and status together | block | a failed write puts every row back | none | two-way | see legal-template-version.publish.r.the-version-and-the-status-land-together |
| legal-template-version.publish.k.lost-answer | other | none | look again 30 s | keep | says published if it landed | none | two-way | see legal-template-version.publish.r.a-lost-answer-looks-again |
| legal-template-version.publish.k.draft-at-press | other | legal-template.f.draft | the draft at the press | keep | read again inside the step | none | two-way | see legal-template-version.publish.r.the-draft-as-it-stands-at-the-press |
| legal-template-version.publish.k.hand-after-clavia | other | legal-template-version | next number | keep | typing after a Clavia version makes vN+1 | none | two-way | see legal-template-version.publish.r.changes-by-hand-after-a-clavia-version |

## 8. Questions
- q.tpl-publish-word-busy-words: The book says only "tell them that Word editing is still going on"; the build says who has it open and to publish once Word is closed. (two-way; see questions.md)
