---
id: dec.2026-11-30.no-teams-in-review-tables
kind: decision
title: Review tables have no teams for now; a table is shared with Legal people only
status: agreed
---

# Review tables have no teams for now; a table is shared with Legal people only

## 1. Question
The request lets a review table be shared with "Legal teams" as well as Legal people, and the book asked which teams those are (q.legal-review-table-legal-teams). Do review tables share with teams?

## 2. Choice

```decision
id: dec.2026-11-30.no-teams-in-review-tables
question: The request lets a review table be shared with Legal teams as well as Legal people. Which teams are they, or are there teams at all?
options: [the platform teams whose members are all on the Legal side | any team with at least one Legal person, adding only its Legal people | only teams a Legal Admin marks as Legal | no teams for now: the share list offers Legal people only]
chosen: no teams for now: the share list offers Legal people only
reason: Hitansh Chandra, for the PM team, in chat, 2026-11-30, answering q.legal-review-table-legal-teams: pm:request-2026-11-30-review-tables.md "No teams concept for now". The request's own Round 7 line already reads pm:request-2026-11-30-review-tables.md "Share list offers Legal people only".
door: one-way
decided_by: Hitansh Chandra
date: 2026-11-30
replaces: [dec.2026-11-30.a-team-added-tells-each-new-member]
answers: [q.legal-review-table-legal-teams]
changes: [legal-review-table.r.only-legal-people-can-be-added, legal-review-table.share.r.only-legal-people-can-be-shared-with, legal-review-table.share.r.add-people-role-new-people, legal-review-table.share.r.while-typing-legal-people-whose, legal-review-table.tell-new-people.r.a-team-added-tells-each-member, legal-review-table.f.people, legal-review-table.l.people, legal-review-table.c.may-see, legal-review-table.share.t.shared-with-n-more, legal-review-table.share.t.role-notes, feat.review-table-share-and-export.scope.share-tab, feat.review-table-share-and-export.scope.legal-teams]
may_change_if: a later version brings teams to review tables, when the three team options of q.legal-review-table-legal-teams are asked again
```

## 3. Why
One-way: it is scope (teams leave Review tables for this version) and permissions (who a table can be shared with).
It replaces dec.2026-11-30.a-team-added-tells-each-new-member, which said who is told when a team is added: with no
teams, nobody is added as a team, and its rule is removed. The request's lines on Legal teams (3.4, 25.1) no longer
hold for this version.
