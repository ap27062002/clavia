---
id: chg.2026-12-03.lb-2129-chat-header-outputs-only-for-two-or-more
kind: change
title: A chat header shows Outputs and files only when it lists two or more
slice: slice.lb-2129-chat-header-outputs-only-for-two-or-more
status: open
---

# A chat header shows Outputs and files only when it lists two or more

## 1. Why
Atlas LB-2129: a template chat about one template showed Open <the template's name> and Outputs and files, both opening
the same template. Vinay Khatri decided on 3 Dec 2026 that Outputs and files shows only while it lists two or more
(dec.2026-12-03.outputs-and-files-only-when-it-lists-two-or-more). The rule is in the shared chat header, so the
playbook chat and the template chat follow it the same way.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| dec.2026-12-03.outputs-and-files-only-when-it-lists-two-or-more | added | decisions/dec.2026-12-03.outputs-and-files-only-when-it-lists-two-or-more.md | the decision |
| screen.template-chat.outputs | changed | screens/part-3-templates.md | only while the chat is about two or more templates |
| canvas.open-template.r.the-template-chats-header-brings-it-back | changed | part-1-chat/canvas/open-template.md | Outputs and files shown only while it lists two or more; decision is the new one |
| canvas.open-template.t.template-chat-outputs | changed | part-1-chat/canvas/open-template.md | shown only for two or more |
| canvas.open-template.x.the-header-brings-the-template-back | changed | part-1-chat/canvas/open-template.md | one template: no Outputs and files; read back through Open |
| proof.tec-the-template-chats-header-brings-its-template-back | changed | data/proofs.json | expects no Outputs and files for one template, the list for two |

## 3. New and changed rows in full

```change
id: chg.2026-12-03.lb-2129-chat-header-outputs-only-for-two-or-more
why: a chat header shows Outputs and files only when it lists two or more, so a chat about one thing has one control for it
decisions: [dec.2026-12-03.outputs-and-files-only-when-it-lists-two-or-more]
added: [dec.2026-12-03.outputs-and-files-only-when-it-lists-two-or-more]
changed: [screen.template-chat.outputs, canvas.open-template.r.the-template-chats-header-brings-it-back, canvas.open-template.t.template-chat-outputs, canvas.open-template.x.the-header-brings-the-template-back, proof.tec-the-template-chats-header-brings-its-template-back]
removed: []
```
