---
id: cases.legal-template-comment-add-edge
kind: cases
slice: slice.legal-template-comment-add-edge
change: chg.2026-11-30.legal-template-comment-add-edge
status: draft
---

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

# Cases: slice.legal-template-comment-add-edge

## 1. What changes
Comments made in Word come back as threads; empty ones are not sent; a lost answer is looked for once. No book row changes: the slice builds rows the book already has, today in the browser with an in-memory backend.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-template-comment.add | legal-template-comment | create | the gap rows name it | yes |

## 3. Ripple rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template-comment.add~legal-template-comment.l.author | ripple | legal-template-comment.l.author | keep | keep | a Word comment's author is the Word user as Word records them | none | two-way | see legal-template-comment.add.r.a-comment-made-in-word |

## 4. Part-way rows
None: no members, runs or queues are part way through this action.

## 5. Step kind rows
None: these actions have no steps or runs.

## 6. History rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template-comment.add~kind.legal-template-activity.commented | history | kind.legal-template-activity.commented | copy | copy | one line per action, ids only | none | two-way | fe:clavia/templates/api/review.ts "logActivity(templateId, 'commented', { threadId: c.id })" |

## 7. Other rows
The case grid, each answered by the book rule that settles it, or n/a with the reason.

| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| slice.legal-template-comment-add-edge~happy-path | other | happy path | see the rule | keep | legal-template-comment.add.r.a-comment-made-in-word, legal-template-comment.add.r.a-lost-answer | none | two-way | see legal-template-comment.add.r.a-comment-made-in-word |
| slice.legal-template-comment-add-edge~not-allowed | other | not allowed | see the rule | keep | n/a: who may is the main slice's (legal-template-comment.add who_may) | none | two-way | see legal-template-comment.add |
| slice.legal-template-comment-add-edge~not-found | other | not found | see the rule | keep | n/a: the API throws not-found when the template or thread is gone (api/_shared.ts need) | none | two-way | see legal-template-comment.add |
| slice.legal-template-comment-add-edge~bad-or-empty-input | other | bad or empty input | see the rule | keep | legal-template-comment.add.r.an-empty-comment-is-not-sent | none | two-way | see legal-template-comment.add.r.an-empty-comment-is-not-sent |
| slice.legal-template-comment-add-edge~too-many | other | too many | see the rule | keep | n/a: one thread, reply, suggestion or person per call; long content is covered by the layout proofs | none | two-way | see legal-template-comment.add |
| slice.legal-template-comment-add-edge~two-at-once | other | two at once | see the rule | keep | n/a: in memory there is one browser; the backend task owes it | none | two-way | see legal-template-comment.add |
| slice.legal-template-comment-add-edge~half-done-step | other | half-done step | see the rule | keep | legal-template-comment.add.r.a-lost-answer | none | two-way | see legal-template-comment.add.r.a-lost-answer |
| slice.legal-template-comment-add-edge~linked-thing-gone | other | linked thing gone | see the rule | keep | n/a: a gone template refuses every call (api/_shared.ts need) | none | two-way | see legal-template-comment.add |
| slice.legal-template-comment-add-edge~part-way | other | part way | see the rule | keep | n/a: no one is part way through | none | two-way | see legal-template-comment.add |
| slice.legal-template-comment-add-edge~history | other | history | see the rule | keep | legal-template-comment.add.r.each-comment-action-writes-its-own-line | none | two-way | see legal-template-comment.add.r.each-comment-action-writes-its-own-line |
| slice.legal-template-comment-add-edge~screen-states | other | screen states | see the rule | keep | legal-template-comment.add.r.comments-on-an-older-version | none | two-way | see legal-template-comment.add.r.comments-on-an-older-version |

## 8. Questions
```question
id: q.legal-template-comment-look-again-wait
slice: slice.legal-template-comment-add-edge
asks: How long after a lost answer does the screen look once for the comment? The book says a few seconds; the build uses 3.
door: two-way
status: open
```

```question
id: q.legal-template-comment-word-comment-activity-line
slice: slice.legal-template-comment-add-edge
asks: Does a comment made in Word write "commented" in Activity, by its author, as one made in Clavia does? The build writes it.
door: two-way
status: open
```
