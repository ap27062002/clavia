---
id: cases.legal-template-comment-delete
kind: cases
slice: slice.legal-template-comment-delete
change: chg.2026-11-30.legal-template-comment-delete
status: draft
---

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

# Cases: slice.legal-template-comment-delete

## 1. What changes
A thread's author, the owner or a Legal Admin deletes a thread. No book row changes: the slice builds rows the book already has, today in the browser with an in-memory backend.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-template-comment.delete | legal-template-comment | delete | the gap rows name it | yes |

## 3. Ripple rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template-comment.delete~legal-template-comment.l.template | end-of-life | legal-template-comment.l.template | clear | clear | the thread row goes; the template is untouched | none | two-way | see legal-template-comment.delete.r.delete-takes-the-whole-thread |

## 4. Part-way rows
None: no members, runs or queues are part way through this action.

## 5. Step kind rows
None: these actions have no steps or runs.

## 6. History rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template-comment.delete~kind.legal-template-activity.comment-deleted | history | kind.legal-template-activity.comment-deleted | copy | copy | ids only; the commented line stays marked deleted | none | two-way | fe:clavia/templates/api/review.ts "logActivity(t.id, 'comment-deleted', { threadId })" |

## 7. Other rows
The case grid, each answered by the book rule that settles it, or n/a with the reason.

| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| slice.legal-template-comment-delete~happy-path | other | happy path | see the rule | keep | legal-template-comment.delete.r.delete-takes-the-whole-thread | none | two-way | see legal-template-comment.delete.r.delete-takes-the-whole-thread |
| slice.legal-template-comment-delete~not-allowed | other | not allowed | see the rule | keep | legal-template-comment.delete.r.who-may | none | two-way | see legal-template-comment.delete.r.who-may |
| slice.legal-template-comment-delete~not-found | other | not found | see the rule | keep | n/a: the API throws not-found when the template or thread is gone (api/_shared.ts need) | none | two-way | see legal-template-comment.delete |
| slice.legal-template-comment-delete~bad-or-empty-input | other | bad or empty input | see the rule | keep | n/a: no free input beyond the words, covered by legal-template-comment.add.r.an-empty-comment-is-not-sent | none | two-way | see legal-template-comment.delete |
| slice.legal-template-comment-delete~too-many | other | too many | see the rule | keep | n/a: one thread, reply, suggestion or person per call; long content is covered by the layout proofs | none | two-way | see legal-template-comment.delete |
| slice.legal-template-comment-delete~two-at-once | other | two at once | see the rule | keep | n/a: in memory there is one browser; the backend task owes it | none | two-way | see legal-template-comment.delete |
| slice.legal-template-comment-delete~half-done-step | other | half-done step | see the rule | keep | n/a: one write per call | none | two-way | see legal-template-comment.delete |
| slice.legal-template-comment-delete~linked-thing-gone | other | linked thing gone | see the rule | keep | n/a: a gone template refuses every call (api/_shared.ts need) | none | two-way | see legal-template-comment.delete |
| slice.legal-template-comment-delete~part-way | other | part way | see the rule | keep | n/a: no one is part way through | none | two-way | see legal-template-comment.delete |
| slice.legal-template-comment-delete~history | other | history | see the rule | keep | legal-template-comment.delete.r.the-commented-line-stays | none | two-way | see legal-template-comment.delete.r.the-commented-line-stays |
| slice.legal-template-comment-delete~screen-states | other | screen states | see the rule | keep | normal and error states as the main slice draws them | none | two-way | see normal and error states as the main slice draws them |

## 8. Questions
None: no questions; the book settles every row.
