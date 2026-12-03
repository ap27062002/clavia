---
id: bugs.lb-2019-template-card-in-the-reply
slice: slice.lb-2019-template-card-in-the-reply
skill_version: git:082da3a2b files:d57ff6c2
---

# Bugs found during slice.lb-2019-template-card-in-the-reply

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.template-reply-has-no-card | S1 | A Describe, Upload or Extract chat's reply that made a template carries no template card; the template opens beside the chat by itself once, and after × nothing in the chat opens it again (Atlas LB-2019) | fe:clavia/templates/chat/TemplateServerThread.tsx "if (blanks.length) card = <BlanksCard" | code | book is right: conv.template-drafting.r.one-card-per-template-and-the-first-opens-beside | n/a | n/a |
