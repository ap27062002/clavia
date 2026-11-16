---
id: chg.2026-11-17.app-role-ids-are-the-apps-own
kind: change
title: Admin checks read the app's own Admin roles, never tenant-wide ones
slice: slice.app-role-ids-are-the-apps-own
status: open
---

# Admin checks read the app's own Admin roles, never tenant-wide ones

## 1. Why
The screens told a legal admin (and legal, for Open in Word and playbooks) by two tenant-wide UAT
"Admin" roles. They do not move by changeset, so on QA nobody holds them. Harshal Kotti (PM,
2026-11-17): the ids "should have been taken from the app roles and teams itself". They are
swapped 1:1 for the app's own Admin role and Teams by Roles Admin role.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-email.create.r.who-may | changed (text) | part-4-requests/legal-email/create.md | a legal admin holds one of the app's own two Admin roles |
| legal-activity.legal-intake-update-field | changed (text) | part-4-requests/legal-activity/legal-intake-update-field.md | the legal admin note names the app's other Admin role, not a workspace one |
| screen.playbooks-list-screen.new-playbook | changed | screens/part-2-playbooks.md | "one of the app's two Admin roles" |
| screen.playbooks-list-screen.empty-new-playbook | changed | screens/part-2-playbooks.md | the same |
| dec.2026-11-02.no-member-records | changed (ids) | decisions | the Admin ids are the app's own, with the reason |

## 3. New and changed rows in full

```change
id: chg.2026-11-17.app-role-ids-are-the-apps-own
why: the Admin ids in the screens' role checks were tenant-wide UAT roles that do not move by changeset; they are now the app's own Admin and Teams by Roles Admin roles
decisions: [dec.2026-11-02.no-member-records]
added: []
changed: [legal-email.create.r.who-may, screen.playbooks-list-screen.new-playbook, screen.playbooks-list-screen.empty-new-playbook]
removed: []
```
