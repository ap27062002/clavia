---
slice: slice.app-role-ids-are-the-apps-own
kind: questions
made_by: make-decisions
date: 2026-11-17
---

# Questions for the person: slice.app-role-ids-are-the-apps-own

| id | door | question | recommended |
|---|---|---|---|
| q.app-role-ids-server-follows | one-way, permissions | The server automations still check the two tenant-wide ids. Change them to the same app ids (Legal Email \| Create, Legal Document \| SharePoint, Playbook \| Create, Get Request (gated), Word Comments, Refresh Summary, Delete Permanent)? | yes, the same 1:1 swap, then move them to QA by changeset |
| q.app-role-ids-chat-admin-overlap | one-way, permissions | The app's Admin role `6ae5d9479bb47a32e2e92165` is also what Share Chat grants on one chat. Should a chat Admin count as legal and as a legal admin for Email? | no: check that a chat grant does not show in a person's app roles; if it does, use a separate app Admin role |
| q.app-role-ids-teams-admin-alone | one-way, permissions | The Teams by Roles Admin alone, off the Legal team, now may create playbooks and email from any request. Is that right? | yes, as the 1:1 swap says |
