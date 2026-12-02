---
id: cases.legal-template-share-edge
kind: cases
slice: slice.legal-template-share-edge
change: chg.2026-11-30.legal-template-share-edge
status: draft
---

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

# Cases: slice.legal-template-share-edge

## 1. What changes
An Editor taken off a template changes nothing more from Word; two changes at once and no message. No book row changes: the slice builds rows the book already has, today in the browser with an in-memory backend.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-template.share | legal-template | update | the gap rows name it | yes |

## 3. Ripple rows
None: this action touches no link whose other end changes.

## 4. Part-way rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template.share~legal-template-suggestion.l.author | part-way | legal-template-suggestion.l.author | keep | keep | a removed Editor's waiting suggestions keep waiting, named as theirs | none | two-way | see legal-template-suggestion.create.r.a-removed-editors-suggestions-still-wait |

## 5. Step kind rows
None: these actions have no steps or runs.

## 6. History rows
None: this slice writes no Activity line of its own (the main slice of the action does).

## 7. Other rows
The case grid, each answered by the book rule that settles it, or n/a with the reason.

| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| slice.legal-template-share-edge~happy-path | other | happy path | see the rule | keep | legal-template.share.r.a-removed-editors-work-in-progress | none | two-way | see legal-template.share.r.a-removed-editors-work-in-progress |
| slice.legal-template-share-edge~not-allowed | other | not allowed | see the rule | keep | n/a: who may is the main slice's (legal-template.share who_may) | none | two-way | see legal-template.share |
| slice.legal-template-share-edge~not-found | other | not found | see the rule | keep | n/a: the API throws not-found when the template or thread is gone (api/_shared.ts need) | none | two-way | see legal-template.share |
| slice.legal-template-share-edge~bad-or-empty-input | other | bad or empty input | see the rule | keep | n/a: no free input beyond the words, covered by legal-template-comment.add.r.an-empty-comment-is-not-sent | none | two-way | see legal-template.share |
| slice.legal-template-share-edge~too-many | other | too many | see the rule | keep | n/a: one thread, reply, suggestion or person per call; long content is covered by the layout proofs | none | two-way | see legal-template.share |
| slice.legal-template-share-edge~two-at-once | other | two at once | see the rule | keep | legal-template.share.r.two-changes-at-once-and-no-message | none | two-way | see legal-template.share.r.two-changes-at-once-and-no-message |
| slice.legal-template-share-edge~half-done-step | other | half-done step | see the rule | keep | n/a: one write per call | none | two-way | see legal-template.share |
| slice.legal-template-share-edge~linked-thing-gone | other | linked thing gone | see the rule | keep | n/a: a gone template refuses every call (api/_shared.ts need) | none | two-way | see legal-template.share |
| slice.legal-template-share-edge~part-way | other | part way | see the rule | keep | legal-template.share.r.a-removed-editors-work-in-progress | none | two-way | see legal-template.share.r.a-removed-editors-work-in-progress |
| slice.legal-template-share-edge~history | other | history | see the rule | keep | see section 6 | none | two-way | see see section 6 |
| slice.legal-template-share-edge~screen-states | other | screen states | see the rule | keep | normal and error states as the main slice draws them | none | two-way | see normal and error states as the main slice draws them |

## 8. Questions
None: no questions; the book settles every row.
