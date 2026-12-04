---
id: bugs.lb-1994-edit-with-chat-opens-the-pressed-template
slice: slice.lb-1994-edit-with-chat-opens-the-pressed-template
skill_version: git:082da3a2b files:d57ff6c2
---

# Bugs found during slice.lb-1994-edit-with-chat-opens-the-pressed-template

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.edit-with-chat-shows-the-last-template-made | S1 | In a chat kept by two templates, Edit with Chat on the first opens /chat/tpl-ses-edit-<first key> but the panel shows the other template: the cards read back from the chat's history open the newest one beside it (Atlas LB-1994) | fe:clavia/templates/chat/TemplateServerThread.tsx "if (madeKey) onMade(madeKey)" | code | book is right: chat-thread.template-thread.r.opens-the-templates-conversation-with-it-beside | n/a | n/a |
