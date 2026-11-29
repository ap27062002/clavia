---
id: cases.legal-template-comment-reply
kind: cases
slice: slice.legal-template-comment-reply
change: chg.2026-11-30.legal-template-comment-reply
status: draft
---

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

# Cases: slice.legal-template-comment-reply

## 1. What changes
People reply in a template's comment thread. No book row changes: the slice builds rows the book already has, today in the browser with an in-memory backend.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-template-comment.reply | legal-template-comment | update | the gap rows name it | yes |

## 3. Ripple rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template-comment.reply~legal-template-comment.l.reply-author | ripple | legal-template-comment.l.reply-author | keep | keep | the reply author id stays when the person leaves | none | two-way | see legal-template-comment.l.reply-author |

## 4. Part-way rows
None: no members, runs or queues are part way through this action.

## 5. Step kind rows
None: these actions have no steps or runs.

## 6. History rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template-comment.reply~kind.legal-template-activity.comment-replied | history | kind.legal-template-activity.comment-replied | copy | copy | ids only | none | two-way | fe:clavia/templates/api/review.ts "logActivity(t.id, 'comment-replied', { threadId })" |

## 7. Other rows
The case grid, each answered by the book rule that settles it, or n/a with the reason.

| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| slice.legal-template-comment-reply~happy-path | other | happy path | see the rule | keep | legal-template-comment.reply.r.a-reply-joins-the-thread | none | two-way | see legal-template-comment.reply.r.a-reply-joins-the-thread |
| slice.legal-template-comment-reply~not-allowed | other | not allowed | see the rule | keep | n/a: who may is the main slice's (legal-template-comment.reply who_may) | none | two-way | see legal-template-comment.reply |
| slice.legal-template-comment-reply~not-found | other | not found | see the rule | keep | n/a: the API throws not-found when the template or thread is gone (api/_shared.ts need) | none | two-way | see legal-template-comment.reply |
| slice.legal-template-comment-reply~bad-or-empty-input | other | bad or empty input | see the rule | keep | n/a: no free input beyond the words, covered by legal-template-comment.add.r.an-empty-comment-is-not-sent | none | two-way | see legal-template-comment.reply |
| slice.legal-template-comment-reply~too-many | other | too many | see the rule | keep | n/a: one thread, reply, suggestion or person per call; long content is covered by the layout proofs | none | two-way | see legal-template-comment.reply |
| slice.legal-template-comment-reply~two-at-once | other | two at once | see the rule | keep | n/a: in memory there is one browser; the backend task owes it | none | two-way | see legal-template-comment.reply |
| slice.legal-template-comment-reply~half-done-step | other | half-done step | see the rule | keep | n/a: one write per call | none | two-way | see legal-template-comment.reply |
| slice.legal-template-comment-reply~linked-thing-gone | other | linked thing gone | see the rule | keep | n/a: a gone template refuses every call (api/_shared.ts need) | none | two-way | see legal-template-comment.reply |
| slice.legal-template-comment-reply~part-way | other | part way | see the rule | keep | n/a: no one is part way through | none | two-way | see legal-template-comment.reply |
| slice.legal-template-comment-reply~history | other | history | see the rule | keep | see section 6 | none | two-way | see see section 6 |
| slice.legal-template-comment-reply~screen-states | other | screen states | see the rule | keep | normal and error states as the main slice draws them | none | two-way | see normal and error states as the main slice draws them |

## 8. Questions
None: no questions; the book settles every row.
