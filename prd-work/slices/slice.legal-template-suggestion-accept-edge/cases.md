---
id: cases.legal-template-suggestion-accept-edge
kind: cases
slice: slice.legal-template-suggestion-accept-edge
change: chg.2026-11-30.legal-template-suggestion-accept-edge
status: draft
---

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

# Cases: slice.legal-template-suggestion-accept-edge

## 1. What changes
A suggestion is accepted whole or not at all, and only once. No book row changes: the slice builds rows the book already has, today in the browser with an in-memory backend.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-template-suggestion.accept | legal-template-suggestion | update | the gap rows name it | yes |

## 3. Ripple rows
None: this action touches no link whose other end changes.

## 4. Part-way rows
None: no members, runs or queues are part way through this action.

## 5. Step kind rows
None: these actions have no steps or runs.

## 6. History rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template-suggestion.accept~kind.legal-template-activity.field-added | history | kind.legal-template-activity.field-added | copy | copy | the field's own line beside the accepted line | none | two-way | fe:clavia/templates/api/review.ts "kind: 'field-added', who: store().me, at, detail: f.name" |

## 7. Other rows
The case grid, each answered by the book rule that settles it, or n/a with the reason.

| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| slice.legal-template-suggestion-accept-edge~happy-path | other | happy path | see the rule | keep | legal-template-suggestion.accept.r.a-suggestion-already-settled | none | two-way | see legal-template-suggestion.accept.r.a-suggestion-already-settled |
| slice.legal-template-suggestion-accept-edge~not-allowed | other | not allowed | see the rule | keep | n/a: who may is the main slice's (legal-template-suggestion.accept who_may) | none | two-way | see legal-template-suggestion.accept |
| slice.legal-template-suggestion-accept-edge~not-found | other | not found | see the rule | keep | legal-template-suggestion.accept.r.a-suggestion-already-settled | none | two-way | see legal-template-suggestion.accept.r.a-suggestion-already-settled |
| slice.legal-template-suggestion-accept-edge~bad-or-empty-input | other | bad or empty input | see the rule | keep | n/a: no free input beyond the words, covered by legal-template-comment.add.r.an-empty-comment-is-not-sent | none | two-way | see legal-template-suggestion.accept |
| slice.legal-template-suggestion-accept-edge~too-many | other | too many | see the rule | keep | n/a: one thread, reply, suggestion or person per call; long content is covered by the layout proofs | none | two-way | see legal-template-suggestion.accept |
| slice.legal-template-suggestion-accept-edge~two-at-once | other | two at once | see the rule | keep | legal-template-suggestion.accept.r.a-suggestion-already-settled, legal-template-suggestion.accept.r.two-suggestions-on-the-same-words | none | two-way | see legal-template-suggestion.accept.r.a-suggestion-already-settled |
| slice.legal-template-suggestion-accept-edge~half-done-step | other | half-done step | see the rule | keep | legal-template-suggestion.accept.r.an-accept-lands-whole-or-not-at-all | none | two-way | see legal-template-suggestion.accept.r.an-accept-lands-whole-or-not-at-all |
| slice.legal-template-suggestion-accept-edge~linked-thing-gone | other | linked thing gone | see the rule | keep | n/a: a gone template refuses every call (api/_shared.ts need) | none | two-way | see legal-template-suggestion.accept |
| slice.legal-template-suggestion-accept-edge~part-way | other | part way | see the rule | keep | n/a: no one is part way through | none | two-way | see legal-template-suggestion.accept |
| slice.legal-template-suggestion-accept-edge~history | other | history | see the rule | keep | legal-template-suggestion.accept.r.which-activity-lines-an-accept-writes | none | two-way | see legal-template-suggestion.accept.r.which-activity-lines-an-accept-writes |
| slice.legal-template-suggestion-accept-edge~screen-states | other | screen states | see the rule | keep | legal-template-suggestion.accept.r.nothing-is-settled-while-read-only | none | two-way | see legal-template-suggestion.accept.r.nothing-is-settled-while-read-only |

## 8. Questions
None: no questions; the book settles every row.
