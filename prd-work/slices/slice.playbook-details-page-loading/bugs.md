---
id: bugs.playbook-details-page-loading
slice: slice.playbook-details-page-loading
---

# Bugs found during slice.playbook-details-page-loading

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.a-wait-draws-nothing | S1 | while a page is read it draws nothing: the link page, the chats, the ask screen | request | book | write-prd K72: a before-first-answer row was accepted when it said the screen draws nothing | chg.2026-11-11.lb-571-page-loading | todo.174838 |
| bug.gone-before-the-draft | S1 | a playbook says it no longer exists for the render before its draft is seeded | t.02 | code | book is right: obj-lb-playbook.r.a-link-opens-one-playbook | n/a | n/a |
