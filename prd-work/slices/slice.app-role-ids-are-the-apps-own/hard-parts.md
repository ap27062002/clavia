---
id: hard-parts.slice.app-role-ids-are-the-apps-own
kind: hard-parts
slice: slice.app-role-ids-are-the-apps-own
change: chg.2026-11-17.app-role-ids-are-the-apps-own
status: done
---

# Hard parts: slice.app-role-ids-are-the-apps-own

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| code | app/src role and team ids, backend/docs | finders/code.md | 3 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.server-still-old | the server checks the old ids | screen and server disagree until the backend changes | code.1 | backend/docs/automations/lb-document-sharepoint.md | q.app-role-ids-server-follows | open |
| hp.chat-admin-overlap | the app's Admin role is also the chat-sharing Admin | a chat share might make someone legal | code.2 | fe:data/chatShare.ts "label: 'Admin'" | q.app-role-ids-chat-admin-overlap | open |
| hp.teams-admin-is-legal | the Teams by Roles Admin alone now counts as legal | New Playbook drawn for a role it was not before | code.3 | fe:data/playbookAccess.ts "isLegalUser(me.roleIds)" | the PM's 1:1 swap; noted in questions.md | kept |
