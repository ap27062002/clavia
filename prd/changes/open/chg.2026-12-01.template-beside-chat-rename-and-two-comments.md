---
id: chg.2026-12-01.template-beside-chat-rename-and-two-comments
kind: change
title: The template beside its chat is renamed where its name is written, and a question on its two Comment buttons
status: open
---

# The template beside its chat is renamed where its name is written, and a question on its two Comment buttons

## 1. Why
Vinay Khatri (product and engineering) asked for both on 2026-12-01.

1. The header of a template beside its conversation showed the name as plain text, with only the
   template's own controls, Full screen and Close after it. The full page renames it through Name ▾ →
   Rename (screen.template-page.rename) or the title in the wording (screen.template-page.title). The
   prototype renames it where it is written (`proto:src/artifacts.js`, "the name, renamed where it is
   written"). The new row is a screen control only: it starts legal-template.update, whose rules are
   already decided (who may, the empty name, read only, Word mode, the Published-name refusal). No
   behaviour rule rests on the prototype. Its two screen-text rows say the words it shows.
2. In a template's conversation with the template beside it, the chat's own Comment (on the
   conversation) sits next to the template's Comment (on its words), with the same mark. Which to show
   is a two-way door on what the screen shows, so it is a question for the PM, not a decision:
   q.chat-thread-template-thread-two-comment-buttons, with hiding the chat's own Comment as the
   recommended option.

Nothing else changes: no stored data, no history row, no message, no permission.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| screen.template-page.beside-name | added | screens/part-3-templates.md | the template's name in the header of the template beside its conversation, typed over to rename it |
| legal-template.update.t.renamed-beside-the-chat | added | part-3-templates/legal-template/update.md | Renamed, said after a rename from that name |
| legal-template.update.t.name-exists-beside-the-chat | added | part-3-templates/legal-template/update.md | the Published-name refusal, said there too |
| legal-template.update | changed | part-3-templates/legal-template/update.md | `started_from` also names screen.template-page.beside-name |
| q.chat-thread-template-thread-two-comment-buttons | added | part-1-chat/chat-thread/template-thread.md | which Comment the chat's header shows while the template is beside it |

## 3. New and changed rows in full

Each row is written in full on its page; this note names them.

```change
id: chg.2026-12-01.template-beside-chat-rename-and-two-comments
why: Vinay Khatri asked on 2026-12-01 to rename the template beside a chat where its name is written, and to ask the PM about the two Comment buttons side by side
decisions: []
added: [screen.template-page.beside-name, legal-template.update.t.renamed-beside-the-chat, legal-template.update.t.name-exists-beside-the-chat, q.chat-thread-template-thread-two-comment-buttons]
changed: [legal-template.update]
removed: []
```
