---
slice: slice.lb-1992-template-chat-opens-for-its-people
kind: bugs
skill_version: git:082da3a2b files:d57ff6c2
---

# Bugs of this slice

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.template-chat-sends-its-people-home | S1 | Edit with Chat on a template whose kept chat another person started sends a Legal Admin, an Editor or a Commenter of the template Home with no word why, because the template's server chat gives no grant from the template's rights (Atlas LB-1992) | fe:clavia/templates/chat/TemplateServerThread.tsx "<CaseChatHeader resumeId={chatId}" | code | book is right: chat-thread.r.a-templates-conversation-is-read-by-its-templates-people | n/a | n/a |
| bug.template-chat-commenter-has-no-box-line | S1 | A Commenter in the template's server chat sees no box and no "You can comment on this template but not change it." line (found by the earlier attempt's browser check on LB-1992) | fe:clavia/templates/chat/TemplateServerThread.tsx "<CopilotDock placeholder={CONVERSATION_PLACEHOLDER} hidden=" | code | book is right: legal-template.start-editing-with-chat.r.a-commenter-reads-and-cannot-send | n/a | n/a |
