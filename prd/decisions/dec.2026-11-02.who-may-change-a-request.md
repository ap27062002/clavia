---
id: dec.2026-11-02.who-may-change-a-request
kind: decision
title: The assignee or a legal admin moves a request's status, completes it and sets its due date; only a legal admin assigns it
status: agreed
---

# The assignee or a legal admin moves a request's status, completes it and sets its due date; only a legal admin assigns it

## 1. Question

Who may change a request's status, assign it, mark it completed and change its due date? The book said three things: the screen rows named lawyers and legal admins from the code alone, the action's who_may added the requester, and dec.2026-10-31.intake-people-are-platform-users let any signed-in user act until roles exist. No PM answer settled it (q.legal-activity-update-field-who-may-change-status-assignee-done).

## 2. Choice

```decision
id: dec.2026-11-02.who-may-change-a-request
question: Who may change a request's status, mark it completed, change its due date, and assign it?
options: [only lawyers and legal admins; lawyers and legal admins, and the requester on their own request; any signed-in user until roles exist; the assignee or a legal admin for status, completion and due date, and a legal admin only for assigning]
chosen: the assignee or a legal admin for status, completion and due date, and a legal admin only for assigning
reason: pm:answers.md:192 "Status and Mark as Completed: legal admin and the assignee. Assigned to: legal admin only", given in chat on 2026-11-02 (prd-work/pm/request-2026-11-02-who-may-change-a-request.md:20 "Status , mark as completed >> Legal admin + assignee")
door: one-way
decided_by: Harshal Kotti
date: 2026-11-02
answers: [q.legal-activity-update-field-who-may-change-status-assignee-done]
changes: []
may_change_if: roles are added on the server, or the PM names another role that may assign
```

## 3. Why

It narrows dec.2026-10-31.intake-people-are-platform-users for status, completion, the due date and the assignee. A lawyer is no longer able to work a request that is not theirs, the requester cannot move their own request, and handing work out is the legal admin's job alone. A legal admin is on the Legal team (`6ae6e719bb03e47586493e1c`) and holds the Teams by Roles Admin role (`6ae6e7c19bb47a32e2e9219a`), both (pm:answers.md:192 "Team should be legal and role should be admin"). That is narrower than Email with Outlook's test, which takes any workspace Admin role.

The screens follow it now. The server does not yet: `Legal Intake | Update Field` still takes any signed-in caller, which is the gap `f.2026-11-02-update-field-takes-any-caller` records.
