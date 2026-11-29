---
id: cases.legal-template-suggestion-create
kind: cases
slice: slice.legal-template-suggestion-create
change: chg.2026-11-30.legal-template-suggestion-create
status: draft
---

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

# Cases: slice.legal-template-suggestion-create

## 1. What changes
A tracked change to a template is kept as a suggested change. No book row changes: the slice builds rows the book already has, today in the browser with an in-memory backend.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-template-suggestion.create | legal-template-suggestion | create | the gap rows name it | yes |

## 3. Ripple rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template-suggestion.create~legal-template-suggestion.l.template | ripple | legal-template-suggestion.l.template | keep | keep | a suggestion holds its template's id | none | two-way | see legal-template-suggestion.l.template |

## 4. Part-way rows
None: no members, runs or queues are part way through this action.

## 5. Step kind rows
None: these actions have no steps or runs.

## 6. History rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template-suggestion.create~kind.legal-template-activity.change-suggested | history | kind.legal-template-activity.change-suggested | copy | copy | who and when | none | two-way | fe:clavia/templates/api/review.ts "kind: 'change-suggested', who: authorId" |

## 7. Other rows
The case grid, each answered by the book rule that settles it, or n/a with the reason.

| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| slice.legal-template-suggestion-create~happy-path | other | happy path | see the rule | keep | legal-template-suggestion.create.r.a-tracked-change-is-a-suggestion, legal-template-suggestion.create.r.a-suggestion-leaves-the-template-as-it-was, legal-template-suggestion.create.r.how-much-is-one-suggestion | none | two-way | see legal-template-suggestion.create.r.a-tracked-change-is-a-suggestion |
| slice.legal-template-suggestion-create~not-allowed | other | not allowed | see the rule | keep | n/a: who may is the main slice's (legal-template-suggestion.create who_may) | none | two-way | see legal-template-suggestion.create |
| slice.legal-template-suggestion-create~not-found | other | not found | see the rule | keep | n/a: the API throws not-found when the template or thread is gone (api/_shared.ts need) | none | two-way | see legal-template-suggestion.create |
| slice.legal-template-suggestion-create~bad-or-empty-input | other | bad or empty input | see the rule | keep | n/a: no free input beyond the words, covered by legal-template-comment.add.r.an-empty-comment-is-not-sent | none | two-way | see legal-template-suggestion.create |
| slice.legal-template-suggestion-create~too-many | other | too many | see the rule | keep | n/a: one thread, reply, suggestion or person per call; long content is covered by the layout proofs | none | two-way | see legal-template-suggestion.create |
| slice.legal-template-suggestion-create~two-at-once | other | two at once | see the rule | keep | n/a: in memory there is one browser; the backend task owes it | none | two-way | see legal-template-suggestion.create |
| slice.legal-template-suggestion-create~half-done-step | other | half-done step | see the rule | keep | n/a: one write per call | none | two-way | see legal-template-suggestion.create |
| slice.legal-template-suggestion-create~linked-thing-gone | other | linked thing gone | see the rule | keep | n/a: a gone template refuses every call (api/_shared.ts need) | none | two-way | see legal-template-suggestion.create |
| slice.legal-template-suggestion-create~part-way | other | part way | see the rule | keep | n/a: no one is part way through | none | two-way | see legal-template-suggestion.create |
| slice.legal-template-suggestion-create~history | other | history | see the rule | keep | legal-template-suggestion.create.r.writes-a-suggested-a-change-line | none | two-way | see legal-template-suggestion.create.r.writes-a-suggested-a-change-line |
| slice.legal-template-suggestion-create~screen-states | other | screen states | see the rule | keep | normal and error states as the main slice draws them | none | two-way | see normal and error states as the main slice draws them |

## 8. Questions
None: no questions; the book settles every row.
