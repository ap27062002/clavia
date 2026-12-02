---
id: cases.legal-template-share
kind: cases
slice: slice.legal-template-share
change: chg.2026-11-30.legal-template-share
status: draft
---

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

# Cases: slice.legal-template-share

## 1. What changes
A template is shared with anyone in the company to edit or comment. No book row changes: the slice builds rows the book already has, today in the browser with an in-memory backend.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-template.share | legal-template | update | the gap rows name it | yes |

## 3. Ripple rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template.share~legal-template.l.shared-with | ripple | legal-template.l.shared-with | keep | keep | the list is the only thing a share writes | none | two-way | see legal-template.share.r.a-share-changes-only-the-list |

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
| slice.legal-template-share~happy-path | other | happy path | see the rule | keep | legal-template.share.r.anyone-in-the-company-with-a-role, legal-template.share.r.a-removal-takes-access-at-once, legal-template.share.r.a-share-changes-only-the-list, legal-template.share.r.a-chat-admin-shares-the-templates-chat, legal-template.share.r.a-chat-contributor-shares-from-the-chat | none | two-way | see legal-template.share.r.anyone-in-the-company-with-a-role |
| slice.legal-template-share~not-allowed | other | not allowed | see the rule | keep | legal-template.share.r.who-may, legal-template.share.r.a-share-changes-only-the-list | none | two-way | see legal-template.share.r.who-may |
| slice.legal-template-share~not-found | other | not found | see the rule | keep | legal-template.share.r.the-owner-is-first-and-stays | none | two-way | see legal-template.share.r.the-owner-is-first-and-stays |
| slice.legal-template-share~bad-or-empty-input | other | bad or empty input | see the rule | keep | n/a: no free input beyond the words, covered by legal-template-comment.add.r.an-empty-comment-is-not-sent | none | two-way | see legal-template.share |
| slice.legal-template-share~too-many | other | too many | see the rule | keep | n/a: one thread, reply, suggestion or person per call; long content is covered by the layout proofs | none | two-way | see legal-template.share |
| slice.legal-template-share~two-at-once | other | two at once | see the rule | keep | n/a: in memory there is one browser; the backend task owes it | none | two-way | see legal-template.share |
| slice.legal-template-share~half-done-step | other | half-done step | see the rule | keep | n/a: one write per call | none | two-way | see legal-template.share |
| slice.legal-template-share~linked-thing-gone | other | linked thing gone | see the rule | keep | n/a: a gone template refuses every call (api/_shared.ts need) | none | two-way | see legal-template.share |
| slice.legal-template-share~part-way | other | part way | see the rule | keep | n/a: no one is part way through | none | two-way | see legal-template.share |
| slice.legal-template-share~history | other | history | see the rule | keep | see section 6 | none | two-way | see see section 6 |
| slice.legal-template-share~screen-states | other | screen states | see the rule | keep | normal and error states as the main slice draws them | none | two-way | see normal and error states as the main slice draws them |

## 8. Questions
None: no questions; the book settles every row.
