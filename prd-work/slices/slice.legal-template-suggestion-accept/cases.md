---
id: cases.legal-template-suggestion-accept
kind: cases
slice: slice.legal-template-suggestion-accept
change: chg.2026-11-30.legal-template-suggestion-accept
status: draft
---

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

# Cases: slice.legal-template-suggestion-accept

## 1. What changes
The owner or a Legal Admin accepts a suggested change into the draft. No book row changes: the slice builds rows the book already has, today in the browser with an in-memory backend.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-template-suggestion.accept | legal-template-suggestion | update | the gap rows name it | yes |

## 3. Ripple rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template-suggestion.accept~legal-template-suggestion.l.field | ripple | legal-template-suggestion.l.field | copy | copy | a placeholder among accepted words adds its field | none | two-way | see legal-template-suggestion.accept.r.an-accepted-change-goes-into-the-draft |

## 4. Part-way rows
None: no members, runs or queues are part way through this action.

## 5. Step kind rows
None: these actions have no steps or runs.

## 6. History rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template-suggestion.accept~kind.legal-template-activity.change-accepted | history | kind.legal-template-activity.change-accepted | copy | copy | who, the author's id and the section | none | two-way | fe:clavia/templates/api/review.ts "kind: to === 'accepted' ? 'change-accepted' : 'change-rejected'" |

## 7. Other rows
The case grid, each answered by the book rule that settles it, or n/a with the reason.

| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| slice.legal-template-suggestion-accept~happy-path | other | happy path | see the rule | keep | legal-template-suggestion.accept.r.how-a-suggestion-is-accepted, legal-template-suggestion.accept.r.an-accepted-change-goes-into-the-draft | none | two-way | see legal-template-suggestion.accept.r.how-a-suggestion-is-accepted |
| slice.legal-template-suggestion-accept~not-allowed | other | not allowed | see the rule | keep | legal-template-suggestion.accept.r.only-the-owner-and-legal-admins-settle | none | two-way | see legal-template-suggestion.accept.r.only-the-owner-and-legal-admins-settle |
| slice.legal-template-suggestion-accept~not-found | other | not found | see the rule | keep | n/a: the API throws not-found when the template or thread is gone (api/_shared.ts need) | none | two-way | see legal-template-suggestion.accept |
| slice.legal-template-suggestion-accept~bad-or-empty-input | other | bad or empty input | see the rule | keep | n/a: no free input beyond the words, covered by legal-template-comment.add.r.an-empty-comment-is-not-sent | none | two-way | see legal-template-suggestion.accept |
| slice.legal-template-suggestion-accept~too-many | other | too many | see the rule | keep | n/a: one thread, reply, suggestion or person per call; long content is covered by the layout proofs | none | two-way | see legal-template-suggestion.accept |
| slice.legal-template-suggestion-accept~two-at-once | other | two at once | see the rule | keep | n/a: in memory there is one browser; the backend task owes it | none | two-way | see legal-template-suggestion.accept |
| slice.legal-template-suggestion-accept~half-done-step | other | half-done step | see the rule | keep | n/a: one write per call | none | two-way | see legal-template-suggestion.accept |
| slice.legal-template-suggestion-accept~linked-thing-gone | other | linked thing gone | see the rule | keep | n/a: a gone template refuses every call (api/_shared.ts need) | none | two-way | see legal-template-suggestion.accept |
| slice.legal-template-suggestion-accept~part-way | other | part way | see the rule | keep | n/a: no one is part way through | none | two-way | see legal-template-suggestion.accept |
| slice.legal-template-suggestion-accept~history | other | history | see the rule | keep | legal-template-suggestion.accept.r.the-editor-sees-it-in-activity | none | two-way | see legal-template-suggestion.accept.r.the-editor-sees-it-in-activity |
| slice.legal-template-suggestion-accept~screen-states | other | screen states | see the rule | keep | normal and error states as the main slice draws them | none | two-way | see normal and error states as the main slice draws them |

## 8. Questions
None: no questions; the book settles every row.
