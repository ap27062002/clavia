---
id: dec.2026-12-03.outputs-and-files-only-when-it-lists-two-or-more
kind: decision
title: A chat header shows Outputs and files only when it lists two or more
status: agreed
---

# A chat header shows Outputs and files only when it lists two or more

## 1. Question
A template chat about one template showed two header controls that open the same template: Open <the template's name>
and Outputs and files, whose only row was that template. A playbook chat now shows only its Open control
(slice.lb-2021-playbook-chat-one-open-button). Does a chat header keep Outputs and files when it would list one item?

## 2. Choice

```decision
id: dec.2026-12-03.outputs-and-files-only-when-it-lists-two-or-more
question: Does a chat header show Outputs and files when it would list only the one thing Open already opens?
options: [no: Outputs and files shows only while it lists two or more, Open <the name> alone brings back the one | yes: it shows while the chat has one, as dec.2026-12-02.the-template-chats-header-opens-its-template chose]
chosen: no: Outputs and files shows only while it lists two or more, Open <the name> alone brings back the one
reason: Vinay Khatri asked on 2026-12-03 for one header control per chat about one thing, the same in the playbook chat and the template chat (Atlas LB-2129), after the playbook chat's duplicate was removed (LB-2021). An Upload or Extract chat that made two or more templates keeps the list, which is the only case where it adds a way in.
door: two-way
decided_by: Vinay Khatri
date: 2026-12-03
answers: []
changes: [canvas.open-template.r.the-template-chats-header-brings-it-back, canvas.open-template.t.template-chat-shortcut, canvas.open-template.t.template-chat-outputs, screen.template-chat.outputs]
may_change_if: the PM team wants Outputs and files in every chat header, even with one item
```

## 3. Why

It narrows dec.2026-12-02.the-template-chats-header-opens-its-template: Open <the template's name> stays in every
template chat, and Outputs and files stays where it lists two or more templates (a Describe, Upload or Extract chat that
made several). With one template both controls opened the same thing, so the second adds nothing. The rule sits in the
shared chat header, so every chat follows it.

**Two-way.** It stores nothing, writes no history row, sends nothing and reaches no permission. Going back is a code
change with nothing lost.
