---
id: cases.legal-template-comment-reply-edge
kind: cases
slice: slice.legal-template-comment-reply-edge
change: chg.2026-11-30.legal-template-comment-reply-edge
status: draft
---

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

# Cases: slice.legal-template-comment-reply-edge

## 1. What changes
A resolved thread takes no reply until it is reopened; two people on one thread. No book row changes: the slice builds rows the book already has, today in the browser with an in-memory backend.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-template-comment.reply | legal-template-comment | update | the gap rows name it | yes |

## 3. Ripple rows
None: this action touches no link whose other end changes.

## 4. Part-way rows
None: no members, runs or queues are part way through this action.

## 5. Step kind rows
None: these actions have no steps or runs.

## 6. History rows
None: this slice writes no Activity line of its own (the main slice of the action does).

## 7. Other rows
The case grid, each answered by the book rule that settles it, or n/a with the reason.

| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| slice.legal-template-comment-reply-edge~happy-path | other | happy path | see the rule | keep | legal-template-comment.reply.r.a-resolved-thread-takes-no-reply | none | two-way | see legal-template-comment.reply.r.a-resolved-thread-takes-no-reply |
| slice.legal-template-comment-reply-edge~not-allowed | other | not allowed | see the rule | keep | n/a: who may is the main slice's (legal-template-comment.reply who_may) | none | two-way | see legal-template-comment.reply |
| slice.legal-template-comment-reply-edge~not-found | other | not found | see the rule | keep | legal-template-comment.reply.r.two-people-on-one-thread | none | two-way | see legal-template-comment.reply.r.two-people-on-one-thread |
| slice.legal-template-comment-reply-edge~bad-or-empty-input | other | bad or empty input | see the rule | keep | n/a: no free input beyond the words, covered by legal-template-comment.add.r.an-empty-comment-is-not-sent | none | two-way | see legal-template-comment.reply |
| slice.legal-template-comment-reply-edge~too-many | other | too many | see the rule | keep | n/a: one thread, reply, suggestion or person per call; long content is covered by the layout proofs | none | two-way | see legal-template-comment.reply |
| slice.legal-template-comment-reply-edge~two-at-once | other | two at once | see the rule | keep | legal-template-comment.reply.r.two-people-on-one-thread | none | two-way | see legal-template-comment.reply.r.two-people-on-one-thread |
| slice.legal-template-comment-reply-edge~half-done-step | other | half-done step | see the rule | keep | n/a: one write per call | none | two-way | see legal-template-comment.reply |
| slice.legal-template-comment-reply-edge~linked-thing-gone | other | linked thing gone | see the rule | keep | n/a: a gone template refuses every call (api/_shared.ts need) | none | two-way | see legal-template-comment.reply |
| slice.legal-template-comment-reply-edge~part-way | other | part way | see the rule | keep | n/a: no one is part way through | none | two-way | see legal-template-comment.reply |
| slice.legal-template-comment-reply-edge~history | other | history | see the rule | keep | see section 6 | none | two-way | see see section 6 |
| slice.legal-template-comment-reply-edge~screen-states | other | screen states | see the rule | keep | legal-template-comment.reply.r.a-resolved-thread-takes-no-reply | none | two-way | see legal-template-comment.reply.r.a-resolved-thread-takes-no-reply |

## 8. Questions
```question
id: q.legal-template-comment-changed-a-moment-ago-words
slice: slice.legal-template-comment-reply-edge
asks: What words tell a person that someone changed the thread a moment before? The build says "This thread was changed a moment ago."
door: two-way
status: open
```
