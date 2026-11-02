---
id: chg.2026-11-02.who-may-change-a-request
kind: change
title: The assignee or a legal admin works a request; only a legal admin assigns it
status: done
---

# The assignee or a legal admin works a request; only a legal admin assigns it

## 1. Why
Harshal Kotti answered q.legal-activity-update-field-who-may-change-status-assignee-done on 2026-11-02 (`prd-work/pm/answers.md:192`): status and Mark as Completed are the legal admin's and the assignee's, assigning is the legal admin's only, and the other editable field, the due date, goes with the status. A legal admin is on the Legal team and holds the Admin role, both ("Team should be legal and role should be admin"). It is a permissions one-way door, decided in dec.2026-11-02.who-may-change-a-request. The screens follow it in PR #202, and so does the server from `Legal Intake | Update Field` version 11 (6adca4097922217b4163b717), which closes `f.2026-11-02-update-field-takes-any-caller`.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-activity.legal-intake-update-field.r.status-done-and-due-are-the-assignees-and-assigning-is-an-admins | added | part-4-requests/legal-activity/legal-intake-update-field.md | the rule, decided |
| q.legal-activity-update-field-who-may-change-status-assignee-done | changed | part-4-requests/legal-activity/legal-intake-update-field.md | answered |
| dec.2026-11-02.who-may-change-a-request | added | decisions/ | the one-way door |
| screen.intake-list.due-button | added | screens/part-4-requests.md | the Due date cell, a control the index had missed; the assignee or a legal admin |
| screen.intake-list.status-button, status-option, row-mark-completed, assignee-button, assignee-option; screen.request-page.status-button, more-mark-completed, status-option-cancelled, assignee-button, assignee-option | changed | screens/part-4-requests.md | who sees it: the assignee or a legal admin; the assignee controls a legal admin only |
| screen.request-page.more-reroute, screen.request-page.more-message | changed | screens/part-4-requests.md | re-route is a legal admin's only, since it re-assigns; a question moves the status only for the assignee or a legal admin |
| actor.lawyer, actor.legal-admin | changed | part-0-front/actors.md | what each may do now; what a legal admin is |
| legal-activity.legal-intake-update-field.r.any-signed-in-user-may-change | changed | part-4-requests/legal-activity/legal-intake-update-field.md | any signed-in user now only for the fields other than status, stage, due and assignee; sources on v11 |

## 3. New and changed rows in full

```change
id: chg.2026-11-02.who-may-change-a-request
why: the question on who may change a request was answered
decisions: [dec.2026-11-02.who-may-change-a-request]
added: [legal-activity.legal-intake-update-field.r.status-done-and-due-are-the-assignees-and-assigning-is-an-admins, dec.2026-11-02.who-may-change-a-request, screen.intake-list.due-button]
changed: [q.legal-activity-update-field-who-may-change-status-assignee-done, legal-activity.legal-intake-update-field.r.any-signed-in-user-may-change, actor.lawyer, actor.legal-admin, screen.intake-list.status-button, screen.intake-list.status-option, screen.intake-list.row-mark-completed, screen.intake-list.assignee-button, screen.intake-list.assignee-option, screen.request-page.status-button, screen.request-page.more-mark-completed, screen.request-page.status-option-cancelled, screen.request-page.assignee-button, screen.request-page.assignee-option, screen.request-page.more-reroute, screen.request-page.more-message]
removed: []
```

The rows are on their pages.
