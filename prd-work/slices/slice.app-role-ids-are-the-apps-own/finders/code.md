---
finder: code
slice: slice.app-role-ids-are-the-apps-own
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence | status |
|---|---|---|---|---|
| code.1 | Seven automations check the old Admin ids on the server. | Until they change, an app Admin on QA is drawn Email with Outlook but may be refused. | backend/docs/automations/gated-request-reads.md "an Admin role (66f6619ee1b7374cd11869e1" | open: backend work, q.app-role-ids-server-follows |
| code.2 | `6ae5d9479bb47a32e2e92165` is the Admin role the chat Share dialog grants. | If a chat grant shows in /api/user-context roleIds, a chat Admin becomes legal. | fe:data/chatShare.ts "{ id: '6ae5d9479bb47a32e2e92165', label: 'Admin' }" | open: q.app-role-ids-chat-admin-overlap |
| code.3 | No other tenant-wide id in app/src: the Legal role, Legal team and chat roles are the app's. | Brother hunt. | git grep of 24-hex ids in app/src | answered |
