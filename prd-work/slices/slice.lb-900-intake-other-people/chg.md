---
id: chg.2026-11-16.lb-900-intake-other-people
kind: change
title: The Intake list's Assigned to and Submitted by end with Other people
slice: slice.lb-900-intake-other-people
status: open
---

# The Intake list's Assigned to and Submitted by end with Other people

## 1. Why
LB-900: the people menus offered only the app's users, so a request held or submitted by anyone else
fitted no choice and the counts did not add up to the view. The PM chose Other people, last, in both
(pm:answers.md "the PM answered add Other people to Assigned to and submitted", relayed by Vinay
Khatri in chat). `fe:data/intakeRecords.ts` `otherPeopleWhere` sends, in Assigned to,
`assigneeName REGEX '\S'` and `assignee NOT_IN` the app's users, and in Submitted by,
`submitter.userId NOT_IN` them: operators the gated read already accepts. No automation change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| feat.intake-list.scope.filters | changed | part-4-requests/feature-intake-list.md | names Other people, last, in both people filters, standing alone, and that their counts add up to the view; why: dec.2026-11-16.intake-people-filters-end-with-other-people |
| screen.intake-list.filter-assigned-to | changed | screens/part-4-requests.md | Other people last; why: dec.2026-11-16.intake-people-filters-end-with-other-people |
| screen.intake-list.filter-submitted-by | changed | screens/part-4-requests.md | Other people last; why: dec.2026-11-16.intake-people-filters-end-with-other-people |
| q.feat-intake-list-other-people | added | part-4-requests/feature-intake-list.md | the question, answered through Vinay Khatri in chat; why: request |
| proof.intake-other-people-counts-add-up | added | proofs.md | the order, the lists, standing alone, the address and the counts adding up; why: t.01, t.02, t.03 |

## 3. New and changed rows in full

```change
id: chg.2026-11-16.lb-900-intake-other-people
why: The people filters offered only the app's users, so requests held or submitted by anyone else fitted no choice and the counts did not add up to the view
decisions: [dec.2026-11-16.intake-people-filters-end-with-other-people]
added: [q.feat-intake-list-other-people, proof.intake-other-people-counts-add-up]
changed: [feat.intake-list.scope.filters, screen.intake-list.filter-assigned-to, screen.intake-list.filter-submitted-by]
removed: []
```

The rows read as they are now written on their pages.
