---
id: cases.legal-template-restore
kind: cases
slice: slice.legal-template-restore
change: chg.2026-11-30.legal-template-restore
status: draft
---

# Cases: slice.legal-template-restore

## 1. What changes
An archived template can be restored, and always comes back a draft. The rules are in `part-3-templates/legal-template/restore.md`; the front end is built in memory and the backend is owed.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-template.restore | legal-template | update | the action this slice builds | yes |

## 3. Ripple rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template.restore~legal-template-version.l.template | ripple | versions | keep | keep | as the archive kept them | none | two-way | see legal-template.archive.r.archive-keeps-versions-comments-and-activity |
| legal-template.restore~intake.offered-templates | ripple | Intake and Use Template | keep | keep | still offered nowhere until published again | none | two-way | see legal-template.restore.r.restore-always-comes-back-as-a-draft |

## 4. Part-way rows
None: an Archived template has no one part way through it.

## 5. Step kind rows
None: the action is one call with no steps of its own kinds.

## 6. History rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template.restore~legal-template.history | history | Activity | one "restored" line | copy | written at once; restore has no Undo | none | two-way | see legal-template.restore.r.restore-always-comes-back-as-a-draft |

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template.restore.k.not-allowed | other | who may | refuse | block | a Commenter or an Editor is not offered Restore and the server refuses | none | two-way | see legal-template.restore.r.who-may |

## 8. Questions
None: every row is answered by a decided book rule; open PM notes are in questions.md.
