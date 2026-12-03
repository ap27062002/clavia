---
id: dec.2026-12-02.the-template-chats-header-opens-its-template
kind: decision
title: A template chat's header opens its template again, as a playbook chat's header does
status: agreed
---

# A template chat's header opens its template again, as a playbook chat's header does

## 1. Question
A template's chat (Edit with Chat, or a Describe, Upload or Extract chat) has no way back to its template once the
template beside it is closed: only a card under a reply that made a template opens it again, and a chat opened by Edit
with Chat may have no such card. Does the template chat's header get the controls a playbook's chat already has,
Open <the template's name> and Outputs and files (screen.playbook-chat.open-playbook)?

## 2. Choice

```decision
id: dec.2026-12-02.the-template-chats-header-opens-its-template
question: Does a template's chat get a header control back to its template, as a playbook's chat has one?
options: [yes: the header draws Open <the template's name> and Outputs and files lists the template, both opening it beside the chat at its latest version, the same words and control a playbook's chat has | no: only a card under a reply brings the template back]
chosen: yes: the header draws Open <the template's name> and Outputs and files lists the template, both opening it beside the chat at its latest version, the same words and control a playbook's chat has
reason: Vinay Khatri answered the build loop's question on Atlas LB-1993 on 2026-12-02, option 1, pm:request-2026-12-02-template-chat-header-link.md "the template chat's header gets an Open <the template's name> control, and its Outputs and files list holds the template; both open it beside the chat at its latest version". The open is canvas.open-template, which already opens beside the conversation on the latest draft (canvas.open-template.r.it-opens-on-the-latest-draft-or-the-published-version)
door: two-way
decided_by: Vinay Khatri
date: 2026-12-02
answers: []
changes: [canvas.open-template.r.the-template-chats-header-brings-it-back, canvas.open-template.t.template-chat-shortcut, canvas.open-template.t.template-chat-outputs, screen.template-chat, screen.template-chat.open-template, screen.template-chat.outputs]
may_change_if: the PM team wants no header control on a template's chat, so a reply's card alone brings the template back
```

## 3. Why

Built under slice.lb-1993-template-chat-header-link (Atlas LB-1993).

**It adds no behaviour of its own.** Both controls start canvas.open-template, which already says what such an open
does: the template goes beside the conversation, tied to its page (canvas.open-template.r.a-template-opens-beside-the-conversation),
on its latest draft for who may see it, else its published version
(canvas.open-template.r.it-opens-on-the-latest-draft-or-the-published-version). The words are the playbook chat's:
`Open <the name>` on the header's shortcut (canvas.open-playbook.t.playbook-chat-shortcut) and `<the name> · Template`
in Outputs and files, as a playbook's reads `<the name> · Playbook`.

**Which template.** An Edit with Chat chat names the template it edits. A Describe, Upload or Extract chat names the
templates its replies made: the shortcut names the one beside the chat, else the first made, and Outputs and files lists
every one, once each. Until the chat has made or opened a template, both controls stay away.

**Two-way.** It stores nothing, writes no history row, sends nothing, deletes nothing and reaches no person's
permission: the controls show only inside a chat the person may already read, and the template page opened beside it
shows each person only what they may see. Going back is a code change with nothing lost.
