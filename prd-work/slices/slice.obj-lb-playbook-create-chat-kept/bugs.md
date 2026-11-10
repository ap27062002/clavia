---
id: bugs.obj-lb-playbook-create-chat-kept
slice: slice.obj-lb-playbook-create-chat-kept
---

# Bugs found during slice.obj-lb-playbook-create-chat-kept

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.create-chat-left-early-not-kept | S1 | Edit with chat opened a new empty chat for a playbook whose Build with AI chat was left before the reply ended, because that chat was never linked | fe:clavia/playbooks/playbookChat.ts "if (sourceId && agentPlaybookOf(got.messages)?.entityId === sourceId) return ids[i]!" | code | book is right: obj-lb-playbook.save-chat-id.r.a-playbook-made-by-a-create-chat-keeps-that-chat | n/a | n/a |
