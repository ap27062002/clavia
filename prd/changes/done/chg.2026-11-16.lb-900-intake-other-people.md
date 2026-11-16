---
id: chg.2026-11-16.lb-900-intake-other-people
kind: change
title: The Intake list's Assigned to and Submitted by end with Other people (LB-900)
status: done
---

# The Intake list's Assigned to and Submitted by end with Other people (LB-900)

## 1. Why
LB-900, a QA follow-up: the Assigned to and Submitted by menus offer only the app's users, so a
request held or submitted by anyone else (a builder account saved with an email for a name, a
sample person, a name with no user id) fitted no choice, and the counts fell short of the view.
The book was silent on people who are not app users (a book miss). The PM chose Other people, last,
in both filters; Vinay Khatri relayed it in chat (pm:answers.md "the PM answered add Other people
to Assigned to and submitted"). The build is slice.lb-900-intake-other-people.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| feat.intake-list.scope.filters | changed | part-4-requests/feature-intake-list.md | Assigned to and Submitted by each end with Other people, which stands alone in its filter; every request fits exactly one choice of each, so the counts add up; why: dec.2026-11-16.intake-people-filters-end-with-other-people |
| screen.intake-list.filter-assigned-to | changed | screens/part-4-requests.md | Other people last, after the app's users, once they have loaded; stands alone like Unassigned; why: dec.2026-11-16.intake-people-filters-end-with-other-people |
| screen.intake-list.filter-submitted-by | changed | screens/part-4-requests.md | every user of the app, then Other people last; stands alone; why: dec.2026-11-16.intake-people-filters-end-with-other-people |
| q.feat-intake-list-other-people | added | part-4-requests/feature-intake-list.md | the question, answered by the PM through Vinay Khatri in chat; why: request |
| proof.intake-other-people-counts-add-up | added | proofs.md | the order, the Other people lists, standing alone, the address and the counts adding up; why: the rule |

## 3. New and changed rows in full

```change
id: chg.2026-11-16.lb-900-intake-other-people
why: LB-900, the people filters offered only the app's users, so requests held or submitted by anyone else fitted no choice and the counts did not add up
decisions: [dec.2026-11-16.intake-people-filters-end-with-other-people]
added: [q.feat-intake-list-other-people, proof.intake-other-people-counts-add-up]
changed: [feat.intake-list.scope.filters, screen.intake-list.filter-assigned-to, screen.intake-list.filter-submitted-by]
removed: []
```

The rows read as they are now written on their pages: the scope row and the question in
part-4-requests/feature-intake-list.md, the two filter rows in screens/part-4-requests.md, and the
proof in proofs.md.
