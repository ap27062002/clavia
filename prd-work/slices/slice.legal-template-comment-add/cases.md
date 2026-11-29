---
id: cases.legal-template-comment-add
kind: cases
slice: slice.legal-template-comment-add
change: chg.2026-11-30.legal-template-comment-add
status: draft
---

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

# Cases: slice.legal-template-comment-add

## 1. What changes
People comment on a template's words or on the whole template. No book row changes: the slice builds rows the book already has, today in the browser with an in-memory backend.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-template-comment.add | legal-template-comment | create | the gap rows name it | yes |

## 3. Ripple rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template-comment.add~legal-template-comment.l.template | ripple | legal-template-comment.l.template | keep | keep | a thread holds its template's id; a template delete takes its threads (legal-template.delete) | none | two-way | see legal-template-comment.l.template |
| legal-template-comment.add~legal-template-comment.l.author | ripple | legal-template-comment.l.author | keep | keep | the author id stays on the thread when the person leaves | none | two-way | see legal-template-comment.l.author |

## 4. Part-way rows
None: no members, runs or queues are part way through this action.

## 5. Step kind rows
None: these actions have no steps or runs.

## 6. History rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template-comment.add~kind.legal-template-activity.commented | history | kind.legal-template-activity.commented | copy | copy | the line holds who, when and the thread id, never the words | none | two-way | fe:clavia/templates/api/review.ts "logActivity(templateId, 'commented', { threadId: c.id })" |

## 7. Other rows
The case grid, each answered by the book rule that settles it, or n/a with the reason.

| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| slice.legal-template-comment-add~happy-path | other | happy path | see the rule | keep | legal-template-comment.add.r.a-comment-on-selected-words | none | two-way | see legal-template-comment.add.r.a-comment-on-selected-words |
| slice.legal-template-comment-add~not-allowed | other | not allowed | see the rule | keep | legal-template-comment.add.r.only-those-who-may-comment | none | two-way | see legal-template-comment.add.r.only-those-who-may-comment |
| slice.legal-template-comment-add~not-found | other | not found | see the rule | keep | n/a: the API throws not-found when the template or thread is gone (api/_shared.ts need) | none | two-way | see legal-template-comment.add |
| slice.legal-template-comment-add~bad-or-empty-input | other | bad or empty input | see the rule | keep | n/a: no free input beyond the words, covered by legal-template-comment.add.r.an-empty-comment-is-not-sent | none | two-way | see legal-template-comment.add |
| slice.legal-template-comment-add~too-many | other | too many | see the rule | keep | n/a: one thread, reply, suggestion or person per call; long content is covered by the layout proofs | none | two-way | see legal-template-comment.add |
| slice.legal-template-comment-add~two-at-once | other | two at once | see the rule | keep | n/a: in memory there is one browser; the backend task owes it | none | two-way | see legal-template-comment.add |
| slice.legal-template-comment-add~half-done-step | other | half-done step | see the rule | keep | n/a: one write per call | none | two-way | see legal-template-comment.add |
| slice.legal-template-comment-add~linked-thing-gone | other | linked thing gone | see the rule | keep | n/a: a gone template refuses every call (api/_shared.ts need) | none | two-way | see legal-template-comment.add |
| slice.legal-template-comment-add~part-way | other | part way | see the rule | keep | n/a: no one is part way through | none | two-way | see legal-template-comment.add |
| slice.legal-template-comment-add~history | other | history | see the rule | keep | legal-template-comment.add.r.writes-a-commented-line | none | two-way | see legal-template-comment.add.r.writes-a-commented-line |
| slice.legal-template-comment-add~screen-states | other | screen states | see the rule | keep | legal-template-comment.r.the-empty-pane-says-how-to-comment | none | two-way | see legal-template-comment.r.the-empty-pane-says-how-to-comment |

## 8. Questions
```question
id: q.legal-template-comment-empty-pane-for-a-reader
slice: slice.legal-template-comment-add
asks: What does someone who may not comment see in the empty Comments pane? The hint asks them to comment.
door: two-way
status: open
```
