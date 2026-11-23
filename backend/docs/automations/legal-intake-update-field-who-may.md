---
nebula: 3
slug: "legal-intake-update-field-who-may"
name: "Who may change a request (Legal Intake | Update Field)"
summary: "Status, stage, Mark as Completed and the due date: the assignee or a legal admin. Assigning: a legal admin only. A legal admin is on the Legal team and holds the Teams by Roles Admin role."
entities: [{"kind":"automation","name":"Legal Intake | Update Field"}]
planIds: []
updatedAt: "2026-11-21T14:10:00.000Z"
---
## Who may be given a request (LB-995, QA v34, deployed 2026-11-21)
Only somebody on the Legal side may be given a request (obj-lb-request.assign.r.only-the-legal-side-may-be-picked).
A second `standard_entities_fetch_users_roles` step ("Read the roles of the person the request is being
given to") reads the new assignee's app roles (their own and their teams'), with `user` set to the value
when the field is `assignee` and to the caller otherwise, onError CONTINUE. The caller check then refuses
an assignee holding no `legalAccess.legalSideRoleIds` role: "Only somebody on the legal side can be given
a request, so nothing was changed." A failed read refuses. Unassigning, and naming somebody the tenant has
no user for (no value), are not checked. Proven by workflow_test runs on RQ-1784 (ledger entry in
`docs/access-rollout/ledger.json`). The sections below are from 2026-11-02, before the side-and-level
roles (dec.2026-11-19.side-and-level-roles-given-by-six-teams); today a legal admin is the Legal access
side role and the Admin level role from `legalAccess`, and no team id is read.

## What it does
`Legal Intake | Update Field` (6adca4097922217b4163b717, version 11) refuses a change from someone the
book does not allow (dec.2026-11-02.who-may-change-a-request, pm:answers.md:192). Before v11 it took
any signed-in caller; the screens hid the controls, but a call sent by hand went through.

| field | who may change it |
|---|---|
| status, stage (Mark as Completed is status `done`) | the assignee, or a legal admin |
| due | the assignee, or a legal admin |
| assignee | a legal admin only |
| every other field | any signed-in user, as before (dec.2026-10-31.intake-people-are-platform-users) |

## The check
- A legal admin is on the Legal team (`6ae6e719bb03e47586493e1c`, app-7d0745e1e831) AND holds the
  Teams by Roles Admin role (`6ae6e7c19bb47a32e2e9219a`). Both. The Legal role alone, a workspace
  Admin role, or the chat-sharing Admin (`6ae5d9479bb47a32e2e92165`) is not enough.
- Roles: `standard_entities_fetch_users_roles` (applicationId app-7d0745e1e831, user RUN.userId),
  onError CONTINUE. A failed read counts as not a legal admin.
- Teams: `USER.userGroups`, the caller's own user record. Not `standard_entities_check_user_in_user_group`:
  it needs a teams VIEW permission app users do not hold, so it failed for everyone.
- A team gives its roles to its members: on the Legal team today a member holds Admin, Senior, Junior
  and Legal, so every Legal team member is a legal admin.
- The assignee is `properties.assignee` == String(RUN.userId).
- A refusal writes nothing and answers `{ok:false, errors:[...]}`:
  "Only a legal admin can assign a request, so nothing was changed." /
  "Only the assignee or a legal admin can change the status, so nothing was changed." /
  "Only the assignee or a legal admin can change the due date, so nothing was changed."

## Proven (2026-11-02, hk2 = 116396, calls sent straight to the server from hk2's session)
| hk2 on orbit | status / stage / done / due on a request not theirs | assign | due on their own |
|---|---|---|---|
| no team (Legal role only) | refused | refused | saved |
| Non-Legal team (has Admin) | refused | refused | saved |
| Legal team (Admin) | saved, and put back | saved, and put back | saved |

hk2's teams were put back to none afterwards. RQ-1710 and RQ-1422 were left as they were.
