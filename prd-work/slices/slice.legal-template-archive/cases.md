---
id: cases.legal-template-archive
kind: cases
slice: slice.legal-template-archive
change: chg.2026-11-30.legal-template-archive
status: draft
---

# Cases: slice.legal-template-archive

## 1. What changes
The owner or a Legal Admin can archive a template, with Undo. The rules are in `part-3-templates/legal-template/archive.md`; the front end is built in memory and the backend is owed.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-template.archive | legal-template | update | the action this slice builds | yes |

## 3. Ripple rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template.archive~legal-template-version.l.template | ripple | legal-template-version.l.template | keep | keep | versions stay so a Restore brings them back | none | two-way | see legal-template.archive.r.archive-keeps-versions-comments-and-activity |
| legal-template.archive~legal-template-comment.l.template | ripple | legal-template-comment.l.template | keep | keep | threads stay unchanged | none | two-way | see legal-template.archive.r.archive-keeps-versions-comments-and-activity |
| legal-template.archive~legal-template-suggestion.l.template | ripple | legal-template-suggestion.l.template | keep | keep | a waiting suggestion stays waiting and cannot be accepted while Archived | none | two-way | see legal-template.archive.r.archive-keeps-versions-comments-and-activity |
| legal-template.archive~intake.offered-templates | ripple | Intake and Use Template | clear | clear | an Archived template is offered nowhere; a picked form says no longer available | none | two-way | see legal-template.archive.r.an-archived-template-is-read-only-and-offered-nowhere |
| legal-template.archive~drafted-documents | ripple | documents drafted from it | keep | keep | documents already drafted stay as they are | none | two-way | see legal-template.archive.r.drafted-documents-are-untouched |

## 4. Part-way rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template.archive~open-word-session | part-way | a Word session open at the archive | keep | copy | the session's changes come into the draft first | none | two-way | see legal-template.archive.r.an-open-word-session-goes-into-the-draft-first |

## 5. Step kind rows
None: the action is one call with no steps of its own kinds.

## 6. History rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template.archive~legal-template.history | history | Activity | one "archived" line after the message goes | copy | written once, never written then removed | none | two-way | see legal-template.archive.r.archive-with-no-dialog-and-undo |

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template.archive.k.not-allowed | other | who may | refuse | block | a Junior who does not own it, an Editor or a Commenter is not offered Archive and the server refuses | none | two-way | see legal-template.archive.r.who-may |

## 8. Questions
None: every row is answered by a decided book rule; open PM notes are in questions.md.
