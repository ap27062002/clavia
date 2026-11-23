---
id: chg.2026-11-21.legal-request-assign-picker
kind: change
title: The assignee picker offers only the Legal side, and the Deal Team Remove on the assignee is a legal admin's
slice: slice.legal-request-assign-picker
status: open
skill_version: git:746d10f0 files:882d9a07
---

# The assignee picker offers only the Legal side, and the Deal Team Remove on the assignee is a legal admin's

## 1. Why
Atlas LB-995, from the Intake role test sheet on QA (21 Nov, rows R-28 and R-16). The book is right
on both: obj-lb-request.assign.r.only-the-legal-side-may-be-picked (decided,
dec.2026-11-19.side-and-level-roles-given-by-six-teams) says a request is given only to somebody on
the Legal side and the picker offers nobody else, and
legal-activity.legal-intake-update-field.r.status-done-and-due-are-the-assignees-and-assigning-is-an-admins
says only a legal admin changes the assignee and anyone else sees no control. The code offers
every app user and stores any user id (today.md d.01), and leaves the Deal Team Remove on the
assignee's row live for a lawyer (d.02). The code follows the book; these rows only change where
their words describe today's code. The code was built in this worktree (app/) and on QA
(`Legal Intake | Update Field` v34, deployed #26, be:docs/access-rollout/ledger.json), so on the
coordinator's ask the rows below were written into the book in the same change (build.py, then
check.py --changed-since origin/main: 0 blocking). One source quote of
legal-activity.legal-intake-update-field.r.assign-by-user-or-by-name pointed at the line the fix
replaced and was repointed.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| obj-lb-request.assign.r.only-the-legal-side-may-be-picked | changed | part-4-requests/obj-lb-request/assign.md | target kept; the code must follow it; the sentence drops "no code refuses this today" and says how the side is read (the Legal access role from `legalAccess.legalSideRoleIds`, held directly or through a team), that the picker offers nobody else, and that an empty or unreadable setting refuses everybody (dec.2026-11-19.side-and-level-roles-given-by-six-teams point 3); why: d.01, t.01, t.04, request |
| screen.intake-list.assignee-option | changed | screens/part-4-requests.md | "one item per user of the app" becomes one item per user on the Legal side; the menu's empty line says when the side cannot be read; why: d.01, t.01, t.02, request |
| screen.request-page.remove-stakeholder | changed | screens/part-4-requests.md | on the assignee's row, Remove is shown and cannot be picked by anyone but a legal admin, with the tooltip Only a legal admin can assign a request; why: d.02, t.09, t.10, request |
| legal-activity.legal-intake-change-deal-team.t.remove | changed | part-4-requests/legal-activity/legal-intake-change-deal-team.md | the same: the assignee's row item unassigns for a legal admin only, and is greyed with its reason for anyone else; why: d.02, t.09, t.12, request |
| legal-activity.legal-intake-update-field.r.assign-by-user-or-by-name | changed | part-4-requests/legal-activity/legal-intake-update-field.md | rule text kept; its RequestPage source quote pointed at the line the fix replaced and now quotes the legal-admin branch; why: t.09, request |
| legal-activity.legal-intake-update-field~legal-request.l.assignee | changed | part-4-requests/legal-activity/legal-intake-update-field.md | "reads no record to check either" becomes: it reads the picked user's app roles (their own and their teams') and refuses one not on the Legal side; a name alone and nobody are not tested; why: t.04, t.05, t.06, t.07, request |

## 3. New and changed rows in full

```change
id: chg.2026-11-21.legal-request-assign-picker
why: LB-995 (QA R-28, R-16) - the assignee picker and Update Field must keep a request to the Legal side, and the Deal Team Remove on the assignee's row must be a legal admin's only, as the decided rules already say
decisions: [dec.2026-10-29.only-the-legal-side-may-be-given-a-request]
added: []
changed: [obj-lb-request.assign.r.only-the-legal-side-may-be-picked, screen.intake-list.assignee-option, screen.request-page.remove-stakeholder, legal-activity.legal-intake-change-deal-team.t.remove, legal-activity.legal-intake-update-field.r.assign-by-user-or-by-name, legal-activity.legal-intake-update-field~legal-request.l.assignee]
removed: []
```

### part-4-requests/obj-lb-request/assign.md, 2. Rules

#### obj-lb-request.assign.r.only-the-legal-side-may-be-picked · Only somebody on the legal side may be given a request
**If** the member picked is not on the Legal side (holds none of the Legal access roles named in the settings row's `legalAccess.legalSideRoleIds`, at any level, whether the role comes through their team or is given to them directly, dec.2026-11-19.side-and-level-roles-given-by-six-teams), **then the system shall** refuse, say that only somebody on the legal side can be given a request, and leave the request where it was, so a request never sits with somebody who cannot work it; the picker offers nobody else. **Where** the setting names no Legal access role, or it or the person's roles cannot be read, nobody counts as on the Legal side: the picker offers nobody and every pick is refused. Choosing nobody (obj-lb-request.assign.r.unassign-is-the-same-control) is not tested.

### screens/part-4-requests.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.intake-list.assignee-option | one Legal-side user's name | the assignee menu, titled Assign an attorney, with a search box: one item per user of the app on the Legal side (obj-lb-request.assign.r.only-the-legal-side-may-be-picked: a Legal access role from the settings row's `legalAccess`, any level, through a team or given directly), the signed-in person first and marked You when on the Legal side, the owner of the routing rule that matched it marked Suggested while nobody has it, the one who has it already marked, and a Remove assignee item under them which is this same control choosing nobody (obj-lb-request.assign.r.unassign-is-the-same-control). **This has code now and is no longer a target**: LB-72 put the person picker in and LB-126 gave it the search, the You mark and the suggestion, so the row no longer rests on dec.2026-10-28.prototype-is-the-target. A routing rule's owner is a platform user id since dec.2026-11-02.no-member-records, the same id the picker offers, so its suggestion is that user, and a cleared owner, or one who is not a user of this app, suggests nobody (fe:clavia/intake/common.tsx "A routing rule's `assign_to` is a platform user id, the same id the picker offers; a"). While the side is read the menu says Loading people…; when it cannot be read it lists nobody and says Could not read who is on the legal side. Try again later.; with nobody on the Legal side it says Nobody on the legal side to choose from yet. | legal-activity.legal-intake-update-field | a legal admin only (Legal access and Admin level roles); anyone else, the assignee included, sees who has it with no control (dec.2026-11-02.who-may-change-a-request) · actor.legal-admin | fe:clavia/intake/common.tsx "people.users.filter((u) => legalSide.has(u.id))" · fe:clavia/intake/common.tsx "Assign to…" · fe:clavia/intake/common.tsx "Nobody on the legal side to choose from yet." |
| screen.request-page.remove-stakeholder | Remove, inside a ⋯ menu (More for <name>) | a ⋯ on every Deal Team row. Remove on a deal-team row the store kept a platform user id for calls `Legal Intake \| Change Deal Team` with that id and a remove. On the row of the person who has the request it unassigns them, through the same write as screen.request-page.assignee-option, for a legal admin only; for anyone else it is shown but cannot be picked, and its tooltip says Only a legal admin can assign a request. (legal-activity.legal-intake-update-field.r.status-done-and-due-are-the-assignees-and-assigning-is-an-admins). On the row of the person who asked, and on a deal-team row kept with no id, Remove is shown but cannot be picked, and its tooltip says why | legal-activity.legal-intake-change-deal-team or legal-activity.legal-intake-update-field | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx "aria-label={`More for ${p.name}`}" · fe:clavia/intake/RequestPage.tsx "const { userId } = row.remove" · fe:clavia/intake/RequestPage.tsx "? { ...base, run: () => void assign(r, null) }" · fe:clavia/intake/RequestPage.tsx "why: 'Only a legal admin can assign a request.'" · fe:clavia/intake/RequestPage.tsx "They asked for this request, so they stay on it." |

### part-4-requests/legal-activity/legal-intake-update-field.md, 2. Rules

#### legal-activity.legal-intake-update-field.r.assign-by-user-or-by-name · A request is given to a user, to a name, or to nobody
**When** the assignee is changed, **the system shall** store the user's handle and their name, or a name alone for a legal-team member the tenant has no user for yet, or clear both when nobody is given, and **shall** stop Clavia working the request alone once a person has it.

### part-4-requests/legal-activity/legal-intake-change-deal-team.md, 7. Screen text that must match

| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-activity.legal-intake-change-deal-team.t.remove | screen.request-page.remove-stakeholder | Remove, inside the ⋯ (More for <name>) | on a deal-team row the person's entry is taken off, and if they had the request it is unassigned too, which the item does not say. On the row of the person who has the request the same item unassigns them through legal-activity.legal-intake-update-field instead, for a legal admin only; anyone else sees it greyed with the tooltip Only a legal admin can assign a request. On the row of the person who asked it is shown and cannot be picked | legal-activity.legal-intake-change-deal-team.r.removing-the-assignee-unassigns | no |

### part-4-requests/legal-activity/legal-intake-update-field.md, 4. Ripple

| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-activity.legal-intake-update-field~legal-request.l.assignee | legal-request.l.assignee | keep | nothing of the person is written: the run stores the handle it was handed and the display name it was handed beside it; before it does, it reads that user's app roles (their own and their teams') and refuses one who holds no Legal access role named in the settings row's `legalAccess`, writing nothing (obj-lb-request.assign.r.only-the-legal-side-may-be-picked, dec.2026-11-19.side-and-level-roles-given-by-six-teams); where it is given a name and no handle it stores the name alone, untested, and a cleared owner is not tested either | n/a: the target of this key is outside this app and nothing of it is touched; q.legal-request-platform-user-target asks what stands behind the key | today | be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_12.json "set('assignee', uid); set('assigneeName', aname)" |
