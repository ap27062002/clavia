---
id: cases.legal-template-archive-edge
kind: cases
slice: slice.legal-template-archive-edge
change: chg.2026-11-30.legal-template-archive-edge
status: draft
---

# Cases: slice.legal-template-archive-edge

## 1. What changes
A change sent to a template after it is archived is refused. The rules are in `part-3-templates/legal-template/archive.md`; the front end is built in memory and the backend is owed.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-template.archive | legal-template | update | the edge rules of archive | yes |
| legal-template.update | legal-template | update | a late save from an open page is refused | yes |
| legal-template.reclaim-into-the-draft | legal-template | update | an open Word session comes in first | yes |

## 3. Ripple rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template.archive~legal-template.editor-session | ripple | legal-template.l.editor-session-users | copy | copy | the session's changes come into the draft, a tracked change as a waiting suggestion | none | two-way | see legal-template.archive.r.an-open-word-session-goes-into-the-draft-first |

## 4. Part-way rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template.archive~a-page-still-open | part-way | a page still open on the template | block | block | a late change is refused and the page shows it Archived and read only | none | two-way | see legal-template.archive.r.a-change-that-arrives-after-the-archive-is-refused |
| legal-template.archive~open-word-session | part-way | a Word session open at the archive | copy | copy | the owner's, a Legal Admin's and an Editor's changes alike come in first | none | two-way | see legal-template.archive.r.an-open-word-session-goes-into-the-draft-first |

## 5. Step kind rows
None: the action is one call with no steps of its own kinds.

## 6. History rows
None: the edge rules write no Activity line of their own; a refused change writes nothing.

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template.archive.k.two-at-once | other | a save racing the archive | block | block | whichever lands after the archive is refused and kept nowhere | none | two-way | see legal-template.archive.r.a-change-that-arrives-after-the-archive-is-refused |

## 8. Questions
None: every row is answered by a decided book rule; open PM notes are in questions.md.
