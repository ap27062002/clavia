---
id: bugs.obj-lb-playbook-admin-edit-with-chat
slice: slice.obj-lb-playbook-admin-edit-with-chat
skill_version: git:746d10f0 files:882d9a07
---

# Bugs found during slice.obj-lb-playbook-admin-edit-with-chat

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.admin-not-let-into-the-kept-chat | S1 | A Legal Admin who is not the owner and holds no share on the playbook's chat was not let into the chat kept on it (`chat_id`) as the rule says: before 274b9388 never offered Edit with Chat, then given a chat of their own; c10321ab now lets them into the kept chat with a send and comment grant | fe:clavia/playbooks/PlaybookAgentThread.tsx "const adminGrant = !isNew && !!row && !isOwner(row, viewer.userId) && isLegalAdmin(viewer) ? ADMIN_IN_PLAYBOOK_CHAT : undefined" | code | book is right: obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook | n/a | n/a |
