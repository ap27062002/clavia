---
id: bugs.playbook-chat-composer-placeholder
slice: slice.playbook-chat-composer-placeholder
---

# Bugs found during slice.playbook-chat-composer-placeholder

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.playbook-chat-composer-placeholder | S1 | Edit with chat's box asked "Ask Clavia to change this playbook…" instead of Write a message… | fe:clavia/playbooks/PlaybookAgentThread.tsx "placeholder={isNew ? 'Describe the playbook you need…' : CONVERSATION_PLACEHOLDER}" | book | write-prd copied the screen words from the code, with no prototype screen to check them against; and dev-loop pick could not read the ticket's images, so the first fix (#464) changed another box | screen.playbook-chat.composer says Write a message… | skills-todo: pick reads a ticket's images or asks on the ticket |
