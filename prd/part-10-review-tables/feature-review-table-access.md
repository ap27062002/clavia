---
id: feat.review-table-access
kind: feature
title: Review table access
part: part-10-review-tables
depth: full
status: draft
actors: [actor.legal-admin, actor.lawyer, actor.requester, actor.link-guesser]
load: [q.feat-review-table-access-load-and-cost]
cost: [q.feat-review-table-access-load-and-cost]
---

# Review table access

## 1. Job
When I share a review table, I want each person to do exactly what their role on it allows, Legal people only, with the server checking every act and everyone seeing changes live, so answers are reviewed by the right people and nobody outside Legal reads them.

## 2. In and out
| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.review-table-access.scope.roles | in | two things decide what a person may do, their side and level and their role on the table; the five roles: Owner (who made it, never changes), Legal Admin (on every table without being shared), Edit, Review (the rows assigned to them only) and View (dec.2026-11-30.review-table-roles) | a table's answers are reviewed by named people | pm:request-2026-11-30-review-tables.md "Two things decide what a person can do:" · pm:request-2026-11-30-review-tables.md "The person who made the table. The owner never changes." |
| feat.review-table-access.scope.what-each-role-can-do | in | the role table, row by row, one condition each (legal-review-table.c.*); every control shown only to who may use it; the server checks every action, whoever or whatever sends it | a control hidden on the screen is not a lock | pm:request-2026-11-30-review-tables.md "Every control is shown only to the people who may use it, and the server checks every action." |
| feat.review-table-access.scope.non-legal | in | Non-legal people never see the Review Tables item, the list or any table and can be given no role; the share list offers Legal people only, and no teams for now (dec.2026-11-30.no-teams-in-review-tables); a Non-legal person cannot be mentioned; in a chat shared with them each table and its card is one line | review tables are for the Legal team only | pm:request-2026-11-30-review-tables.md "Never see the Review tables item, the list, or any table, and can't be given any role." |
| feat.review-table-access.scope.who-sees-which | in | on the list, the owner and the people on a table see the Active tables shared with them and their own; a Legal Admin sees every table; archived tables are seen only by their owner and Legal Admins, read only | the list shows what a person may open | pm:request-2026-11-30-review-tables.md "**Owner, Edit, Review, View:** the Active tables shared with them, and their own." |
| feat.review-table-access.scope.several-people-at-once | in | changes by others show live without reloading; two people editing one answer, the later save wins and the earlier editor is told; a reading's progress shows to everyone; losing access while a table is open closes it with the matching message | several people work one table at once | pm:request-2026-11-30-review-tables.md "Two people editing the same answer: the later save wins" · pm:request-2026-11-30-review-tables.md "A reading started by one person shows its progress to everyone on the table." |
| feat.review-table-access.scope.a-verified-only-role | out | a share box that lets a person see verified answers only | round 7 kept the three shared roles with no verified-only box (dec.2026-11-30.review-table-roles) | pm:request-2026-11-30-review-tables.md "S6 Keep Edit / Review / View; no verified-only box" |

## 3. How a user does it
| id | step | screen control | action |
|---|---|---|---|
| feat.review-table-access.step.give-a-role | give a person Edit, Review or View in the Share box and press Done | screen.review-share-box.done | legal-review-table.share |
| feat.review-table-access.step.open-without-access | open the link of a table you are not on | screen.review-tables-list.row-open | legal-review-chat.open-a-table |

## 4. Work with no screen
None: every check of who may runs inside the actions themselves (legal-review-table.r.the-server-checks-every-action).

## 5. Targets
None: no target is set yet; the load and cost of the checks are asked in q.feat-review-table-access-load-and-cost below.

## 6. Slices
None: no slice exists for review tables yet.

## 7. Questions about scope
Depth: full (dec.2026-11-30.review-tables-depth).

```question
id: q.feat-review-table-access-load-and-cost
blocks: [feat.review-table-access]
ask: How many people work one review table at once, and what may the live updates cost? Every change shows live to everyone on the table, and the server checks the role on every action; neither calls a model. The request gives no number.
options: [10 people on one table at once, 50 tables open at once, a live update under 0.01 cent; 30 people on one table at once, 200 tables open at once, a live update under 0.05 cent]
recommended: 10 people on one table at once, 50 tables open at once, a live update under 0.01 cent
default_if_no_answer: 10 people on one table at once, 50 tables open at once, a live update under 0.01 cent
door: two-way
level: main
who: [engineering]
status: open
```
