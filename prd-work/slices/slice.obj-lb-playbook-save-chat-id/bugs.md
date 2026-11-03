---
id: bugs.obj-lb-playbook-save-chat-id
slice: slice.obj-lb-playbook-save-chat-id
skill_version: git:none files:e3b0c442
---

# Bugs found during slice.obj-lb-playbook-save-chat-id

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.playbook-chat-id-only-in-one-browser | S1 | the playbook chat is found again only in the browser that made it, or among the person's 20 newest chats | fe:clavia/playbooks/PlaybookAgentThread.tsx "function rememberCase(playbookKey: string, caseId: string) {" | code | book is right: obj-lb-playbook.save-chat-id.r.the-first-turn-stores-the-chat-id | n/a | n/a |
