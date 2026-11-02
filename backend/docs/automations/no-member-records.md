---
nebula: 3
slug: "no-member-records"
name: "No automation reads member records"
summary: "Every Legal Brain automation takes people from the app's platform users: the caller is RUN.userId, legal is an app Legal role, and stored member keys were migrated to platform user ids."
entities: [{"kind":"automation","name":"Legal Intake | Get Request"},{"kind":"automation","name":"Legal Intake | Update Draft"},{"kind":"automation","name":"Legal Intake | Change Comment"},{"kind":"automation","name":"Legal Intake | Route Request"},{"kind":"automation","name":"Legal Intake | Refresh Summary"},{"kind":"automation","name":"Legal Document | Word Comments"},{"kind":"automation","name":"LB | intake.route_request"},{"kind":"automation","name":"LB | intake.resolve_actor"},{"kind":"automation","name":"LB | contract.open_from_request"},{"kind":"automation","name":"LB | review.start"},{"kind":"automation","name":"LB | review.decide_clause"},{"kind":"automation","name":"LB | review.complete"}]
planIds: []
updatedAt: "2026-11-02T16:30:00.000Z"
---
## The rule (dec.2026-11-02.no-member-records)
- The caller is the signed-in platform user, `RUN.userId`. Anonymous, missing, 0 or -1 is "not signed in".
- Legal is an app Legal role (`6ae6e7c2bb03e47586493e1f`, `66f6619ee1b7374cd11869e1`, `69d62dc61f85b1915f7de6fd`), read with `standard_entities_fetch_users_roles` (onError CONTINUE; a failed read is not legal). In Groovy `userRoles` is not a List: the ids are matched on its text. Change Comment's old List test made legal always false; fixed.
- Who may read a request: Get Request (gated)'s test (legal; the submitter; the deal team once submitted). "Not yours" answers like "not found".
- `OBJ_lb_member` is kept but nothing reads it.

## What changed (all saved, tested as user 51870, deployed, linked)
| automation | id | version | was | now |
|---|---|---|---|---|
| Legal Intake \| Get Request | 6adca357a9322f77ca4a339d | 7 | member gate | gated read's test |
| Legal Intake \| Update Draft | 6adcfd7f230de622dde3affc | 16 | submitter team and assignee name from members | stored `submitter.team`; `assign_to` is a user id; `route.assignee` added |
| Legal Intake \| Change Comment | 6add009cf14ba609d4f88640 | 12 | unused member read; broken legal test | role ids matched on text |
| Legal Intake \| Route Request | 6ae3110f56c6807dc1e6dbdf | 4 | rule owner and submitter team from members | `assign_to` is the assignee user id, name from a platform users read; team from `submitter.team` or the submitter's platform team ids |
| Legal Intake \| Refresh Summary | 6ae500e33687116aedcd57db | 5 | member gate | gated read's test |
| Legal Document \| Word Comments | 6ae5dd923687116aedc93336 | 23 | legal and Word authors from members | caller's roles; authors matched to app users by email, then unique full name |
| LB \| intake.route_request | 6ae1a3f1dd4a2e2af4583dcf | 3 | owner name from members | platform users read (retired automation) |
| LB \| intake.resolve_actor | 6ae1ad46c683b83e43c3378f | 3 | member match | session; `member_key` always ""; adds `user_id`, `email`, `is_legal`; `role` is legal or requester (retired automation) |
| LB \| contract.open_from_request | 6ae1a1900b29da15b974fb0c | 3 | requester by member email | `requester` = request's `submitter.userId` |
| LB \| review.start / decide_clause / complete | 6ae1a21c… / 6ae1a26a… / 6ae1a2b0… | 6 / 2 / 3 | member by `by_member_key` | Legal role only; `by_member_key` ignored; `decided_by` = caller's user id |

Checked clean: the five gated reads, Add Note v5, Update Field v11, and 47 other Legal/LB automations.

## Stored data migrated (2026-11-02)
305 values in 290 rows: member keys to user ids (Sujal 109625 on 2 playbooks and 2 playbook versions), the rest cleared (no app user). 142 history labels (`who_label`, `by_label`) were filled with the old name so history still reads one. Fields that lost a name with no label beside them: contract requester 13, deal owner 12, playbook owner 46, routing rule assign_to 7, legacy request submitter 27 and assignee 12, review clause decided_by 1.

## Not proven
No run as a caller without a Legal role (test runs run as the session user): the refusals in the review automations and whether a requester may run the users read in Route Request and Word Comments.
