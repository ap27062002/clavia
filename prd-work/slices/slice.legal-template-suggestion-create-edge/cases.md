---
id: cases.legal-template-suggestion-create-edge
kind: cases
slice: slice.legal-template-suggestion-create-edge
change: chg.2026-11-30.legal-template-suggestion-create-edge
status: draft
---

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

# Cases: slice.legal-template-suggestion-create-edge

## 1. What changes
Only someone who may change a template suggests a change to it. No book row changes: the slice builds rows the book already has, today in the browser with an in-memory backend.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-template-suggestion.create | legal-template-suggestion | create | the gap rows name it | yes |

## 3. Ripple rows
None: this action touches no link whose other end changes.

## 4. Part-way rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template-suggestion.create~legal-template-suggestion.l.author | part-way | legal-template-suggestion.l.author | keep | keep | a removed Editor's waiting suggestions keep waiting, named as theirs | none | two-way | see legal-template-suggestion.create.r.a-removed-editors-suggestions-still-wait |

## 5. Step kind rows
None: these actions have no steps or runs.

## 6. History rows
None: this slice writes no Activity line of its own (the main slice of the action does).

## 7. Other rows
The case grid, each answered by the book rule that settles it, or n/a with the reason.

| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| slice.legal-template-suggestion-create-edge~happy-path | other | happy path | see the rule | keep | legal-template-suggestion.create.r.a-removed-editors-suggestions-still-wait | none | two-way | see legal-template-suggestion.create.r.a-removed-editors-suggestions-still-wait |
| slice.legal-template-suggestion-create-edge~not-allowed | other | not allowed | see the rule | keep | legal-template-suggestion.create.r.an-editor-taken-off-the-list-suggests-no-more, legal-template-suggestion.create.r.only-who-may-change-makes-one | none | two-way | see legal-template-suggestion.create.r.an-editor-taken-off-the-list-suggests-no-more |
| slice.legal-template-suggestion-create-edge~not-found | other | not found | see the rule | keep | n/a: the API throws not-found when the template or thread is gone (api/_shared.ts need) | none | two-way | see legal-template-suggestion.create |
| slice.legal-template-suggestion-create-edge~bad-or-empty-input | other | bad or empty input | see the rule | keep | n/a: no free input beyond the words, covered by legal-template-comment.add.r.an-empty-comment-is-not-sent | none | two-way | see legal-template-suggestion.create |
| slice.legal-template-suggestion-create-edge~too-many | other | too many | see the rule | keep | n/a: one thread, reply, suggestion or person per call; long content is covered by the layout proofs | none | two-way | see legal-template-suggestion.create |
| slice.legal-template-suggestion-create-edge~two-at-once | other | two at once | see the rule | keep | n/a: in memory there is one browser; the backend task owes it | none | two-way | see legal-template-suggestion.create |
| slice.legal-template-suggestion-create-edge~half-done-step | other | half-done step | see the rule | keep | n/a: one write per call | none | two-way | see legal-template-suggestion.create |
| slice.legal-template-suggestion-create-edge~linked-thing-gone | other | linked thing gone | see the rule | keep | n/a: a gone template refuses every call (api/_shared.ts need) | none | two-way | see legal-template-suggestion.create |
| slice.legal-template-suggestion-create-edge~part-way | other | part way | see the rule | keep | legal-template-suggestion.create.r.a-removed-editors-suggestions-still-wait | none | two-way | see legal-template-suggestion.create.r.a-removed-editors-suggestions-still-wait |
| slice.legal-template-suggestion-create-edge~history | other | history | see the rule | keep | see section 6 | none | two-way | see see section 6 |
| slice.legal-template-suggestion-create-edge~screen-states | other | screen states | see the rule | keep | legal-template-suggestion.create.r.no-suggestion-while-read-only | none | two-way | see legal-template-suggestion.create.r.no-suggestion-while-read-only |

## 8. Questions
None: no questions; the book settles every row.
