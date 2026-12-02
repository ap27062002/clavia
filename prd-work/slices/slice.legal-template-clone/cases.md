---
id: cases.legal-template-clone
kind: cases
slice: slice.legal-template-clone
change: chg.2026-11-30.legal-template-clone
status: draft
---

# Cases: slice.legal-template-clone

## 1. What changes
Any Legal role can clone a template into a new Draft. The rules are in `part-3-templates/legal-template/clone.md`; the front end is built in memory and the backend is owed.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-template.clone | legal-template | create | the action this slice builds | yes |

## 3. Ripple rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template.clone~legal-template-comment.l.template | copy | comment threads | clear | clear | the copy carries no threads | none | two-way | see legal-template.clone.r.the-copy-carries-no-comments-activity-versions-or-sharing |
| legal-template.clone~legal-template.l.share | copy | share list | clear | clear | the copy's share list holds only its owner | none | two-way | see legal-template.clone.r.the-copy-carries-no-comments-activity-versions-or-sharing |
| legal-template.clone~legal-template-version.l.template | copy | published versions | clear | clear | the copy starts at v1 with no published versions | none | two-way | see legal-template.clone.r.the-copy-is-a-draft-v1-owned-by-the-cloner |
| legal-template.clone~legal-template.l.editor-session-users | copy | the original's Word session | keep | keep | the original's session stays open; the copy has no Word file | none | two-way | see legal-template.clone~legal-template.l.editor-session-users |

## 4. Part-way rows
None: a clone makes a new template; nobody is part way through it.

## 5. Step kind rows
None: the action is one call with no steps of its own kinds.

## 6. History rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template.clone~legal-template.history | history | Activity of the copy | one line "cloned this from <name>" | copy | the original's name is copied into the line | none | two-way | see legal-template.clone.r.the-copy-carries-no-comments-activity-versions-or-sharing |

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template.clone.k.not-allowed | other | who may | refuse | block | a person not on the Legal side is not offered Clone and the server refuses | none | two-way | see legal-template.clone.r.who-may |

## 8. Questions
None: every row is answered by a decided book rule; open PM notes are in questions.md.
