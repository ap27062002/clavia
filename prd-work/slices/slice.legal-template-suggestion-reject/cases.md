---
id: cases.legal-template-suggestion-reject
kind: cases
slice: slice.legal-template-suggestion-reject
change: chg.2026-11-30.legal-template-suggestion-reject
status: draft
---

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

# Cases: slice.legal-template-suggestion-reject

## 1. What changes
The owner or a Legal Admin rejects a suggested change. No book row changes: the slice builds rows the book already has, today in the browser with an in-memory backend.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-template-suggestion.reject | legal-template-suggestion | update | the gap rows name it | yes |

## 3. Ripple rows
None: this action touches no link whose other end changes.

## 4. Part-way rows
None: no members, runs or queues are part way through this action.

## 5. Step kind rows
None: these actions have no steps or runs.

## 6. History rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template-suggestion.reject~kind.legal-template-activity.change-rejected | history | kind.legal-template-activity.change-rejected | copy | copy | who and the author's id | none | two-way | fe:clavia/templates/api/review.ts "kind: to === 'accepted' ? 'change-accepted' : 'change-rejected'" |

## 7. Other rows
The case grid, each answered by the book rule that settles it, or n/a with the reason.

| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| slice.legal-template-suggestion-reject~happy-path | other | happy path | see the rule | keep | legal-template-suggestion.reject.r.how-a-suggestion-is-rejected, legal-template-suggestion.reject.r.a-rejected-change-leaves-the-draft-as-it-was | none | two-way | see legal-template-suggestion.reject.r.how-a-suggestion-is-rejected |
| slice.legal-template-suggestion-reject~not-allowed | other | not allowed | see the rule | keep | n/a: who may is the main slice's (legal-template-suggestion.reject who_may) | none | two-way | see legal-template-suggestion.reject |
| slice.legal-template-suggestion-reject~not-found | other | not found | see the rule | keep | n/a: the API throws not-found when the template or thread is gone (api/_shared.ts need) | none | two-way | see legal-template-suggestion.reject |
| slice.legal-template-suggestion-reject~bad-or-empty-input | other | bad or empty input | see the rule | keep | n/a: no free input beyond the words, covered by legal-template-comment.add.r.an-empty-comment-is-not-sent | none | two-way | see legal-template-suggestion.reject |
| slice.legal-template-suggestion-reject~too-many | other | too many | see the rule | keep | n/a: one thread, reply, suggestion or person per call; long content is covered by the layout proofs | none | two-way | see legal-template-suggestion.reject |
| slice.legal-template-suggestion-reject~two-at-once | other | two at once | see the rule | keep | n/a: in memory there is one browser; the backend task owes it | none | two-way | see legal-template-suggestion.reject |
| slice.legal-template-suggestion-reject~half-done-step | other | half-done step | see the rule | keep | n/a: one write per call | none | two-way | see legal-template-suggestion.reject |
| slice.legal-template-suggestion-reject~linked-thing-gone | other | linked thing gone | see the rule | keep | n/a: a gone template refuses every call (api/_shared.ts need) | none | two-way | see legal-template-suggestion.reject |
| slice.legal-template-suggestion-reject~part-way | other | part way | see the rule | keep | n/a: no one is part way through | none | two-way | see legal-template-suggestion.reject |
| slice.legal-template-suggestion-reject~history | other | history | see the rule | keep | see section 6 | none | two-way | see see section 6 |
| slice.legal-template-suggestion-reject~screen-states | other | screen states | see the rule | keep | normal and error states as the main slice draws them | none | two-way | see normal and error states as the main slice draws them |

## 8. Questions
None: no questions; the book settles every row.
