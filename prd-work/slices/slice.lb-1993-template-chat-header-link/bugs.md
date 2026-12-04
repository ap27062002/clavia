---
id: bugs.lb-1993-template-chat-header-link
slice: slice.lb-1993-template-chat-header-link
---

# Bugs found during slice.lb-1993-template-chat-header-link

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.template-chat-has-no-way-back-to-its-template | S1 | Once the template beside its chat is closed, the template chat has no control that opens it again; only a card under a reply that made a template does, and an Edit with Chat chat may have none (Atlas LB-1993) | fe:clavia/templates/chat/TemplateServerThread.tsx "onGone={() => navigate('/templates')}" | book | write-prd action-page-writer: the template chat was never booked as a screen, so its header controls were never asked for, while the playbook chat's were added only after QA found them missing (LB-1152) | chg.2026-12-02.lb-1993-template-chat-header-link | proof.tec-the-template-chats-header-brings-its-template-back |
