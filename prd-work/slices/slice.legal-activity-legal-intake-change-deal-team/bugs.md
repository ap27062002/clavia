---
id: bugs.legal-activity-legal-intake-change-deal-team
slice: slice.legal-activity-legal-intake-change-deal-team
skill_version: git:746d10f0 files:882d9a07
---

# Bugs of this slice

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.change-deal-team-one-test-for-add-and-remove | S1 | Change Deal Team ran one legal-or-assignee test for add and remove, and never refused removing the requester | rule-differs:legal-activity.legal-intake-change-deal-team.r.the-deal-team-adds-and-the-assignee-or-a-legal-requester-removes | code | book is right: legal-activity.legal-intake-change-deal-team.r.the-deal-team-adds-and-the-assignee-or-a-legal-requester-removes | n/a | n/a |
| bug.remove-item-gated-to-a-legal-admin | S1 | Remove on the assignee's row unassigned through Update Field for a legal admin only, greyed for others with a tooltip naming assigning | rule-differs:legal-activity.legal-intake-change-deal-team.t.remove | code | book is right: legal-activity.legal-intake-change-deal-team.t.remove | n/a | n/a |
| bug.deal-team-entry-has-no-title | S1 | an added deal-team entry has an empty title, because no screen sends one | seed:legal-activity-a-deal-team-entry-dec-2026-10 | code | book is right: legal-activity.legal-intake-change-deal-team.r.records-the-person-their-title-and-side | n/a | n/a |
| bug.add-stakeholder-needs-user-view | S1 | the add read the person through Fetch User, refused for a caller without VIEW on users | seed:legal-activity-add-a-stakeholder-fails | code | book is right: legal-activity.legal-intake-change-deal-team.r.add-a-known-user-once | n/a | n/a |
