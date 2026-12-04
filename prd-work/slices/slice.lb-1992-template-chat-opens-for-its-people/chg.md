---
id: chg.2026-12-02.lb-1992-template-chat-opens-for-its-people
kind: change
title: A template's kept chat opens for the template's people, and a Commenter's box says why it is shut
slice: slice.lb-1992-template-chat-opens-for-its-people
status: open
skill_version: git:082da3a2b files:d57ff6c2
---

# A template's kept chat opens for the template's people, and a Commenter's box says why it is shut

## 1. Why
Atlas LB-1992: Edit with Chat opens /chat/tpl-ses-edit-<key>?case=<the template's kept chat id>. The
template's server chat mounts the chat header with no grant, so only the chat's own sharing decides:
a Legal Admin, an Editor or a Commenter of the template whose chat another person started is sent
Home with no word why (t.01, t.03). The book already decides who reads and who sends
(chat-thread.r.a-templates-conversation-is-read-by-its-templates-people, decided by
dec.2026-11-27.a-templates-people-read-its-conversation) and what a Commenter's box says
(legal-template.start-editing-with-chat.r.a-commenter-reads-and-cannot-send). The book is right; the
code follows it. The fix is app/src only: the template chat reads the template's rights (Read get) and
gives the person a grant in the template's kept chat only, as the playbook chat does for a Legal Admin
(t.09); a person who may not send sees the book's line in the box's place. Someone the template is
not shared with, and who is not a Legal Admin, gets no grant and is still kept out. The panel's 403 on
the wording is the backend's (o.01) and is not changed here.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| chat-thread.r.a-templates-conversation-is-read-by-its-templates-people | changed | part-1-chat/chat-thread/00-about.md | target text kept; the code must follow it: the template's people read its kept chat, whoever started it; why: d.01, d.02, t.01, t.03 |
| chat-thread.template-thread.r.opens-the-templates-conversation-with-it-beside | changed | part-1-chat/chat-thread/template-thread.md | target text kept; the code must follow it: the kept chat opens for every person who may read it; why: d.01, t.01 |
| legal-template.start-editing-with-chat.r.a-commenter-reads-and-cannot-send | changed | part-3-templates/legal-template/start-editing-with-chat.md | target text kept; the code must follow it: a Commenter reads and the box says the line; why: d.03, t.05 |
| legal-template.start-editing-with-chat.t.commenter-box | changed | part-3-templates/legal-template/start-editing-with-chat.md | target text kept; the code must follow it: the words are drawn in the box's place; why: d.03, t.05 |

## 3. New and changed rows in full

```change
id: chg.2026-12-02.lb-1992-template-chat-opens-for-its-people
why: the template's server chat gave no grant from the template's rights, so its people were sent Home, and a Commenter saw no box line; the book is right and the code follows it
decisions: []
added: []
changed: [chat-thread.r.a-templates-conversation-is-read-by-its-templates-people, chat-thread.template-thread.r.opens-the-templates-conversation-with-it-beside, legal-template.start-editing-with-chat.r.a-commenter-reads-and-cannot-send, legal-template.start-editing-with-chat.t.commenter-box]
removed: []
```

### part-1-chat/chat-thread/00-about.md, 9. Always-true rules

#### chat-thread.r.a-templates-conversation-is-read-by-its-templates-people · A template's conversation is read by the template's owner, Legal Admins and its share list
**While** a conversation is a template's conversation (legal-template.f.conversation), or was one when its template was deleted, **the system shall** let the template's owner, every Legal Admin and the people on the template's one share list read it, whether or not they started it, and let the owner, Legal Admins and the Editors send in it, a Commenter reading only; once the template is deleted, those are the people who had it at the delete, who keep it in their History and read and send as before, with no context of the deleted template (dec.2026-11-27.a-deleted-templates-chat-stays-with-its-people); every other conversation keeps chat-thread.r.only-the-starter-may-read-it.

### part-1-chat/chat-thread/template-thread.md, 2. Rules

#### chat-thread.template-thread.r.opens-the-templates-conversation-with-it-beside · Edit with Chat opens the chat the template keeps, with that template beside it
**When** somebody presses Edit with Chat on a template, **the system shall** open the chat whose id the template keeps as its conversation, the same chat for every person and every device, and put that template beside it in the canvas (canvas.open-template); when the chat is the conversation of several templates, it is this one that opens beside it and that the chat's changes go to.

### part-3-templates/legal-template/start-editing-with-chat.md, 2. Rules

#### legal-template.start-editing-with-chat.r.a-commenter-reads-and-cannot-send · A Commenter reads the conversation and cannot send
**While** the person is shared on the template as Commenter, **the system shall** show them the conversation to read, keep its box closed to typing, and show in the box "You can comment on this template but not change it." (legal-template.start-editing-with-chat.t.commenter-box).

### part-3-templates/legal-template/start-editing-with-chat.md, 7. Screen text that must match

| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-template.start-editing-with-chat.t.commenter-box | screen.composer.box | You can comment on this template but not change it. | the box of a Commenter takes no typing; comments are made on the template page (screen.template-page.comment-on-selection) | legal-template.start-editing-with-chat.r.a-commenter-reads-and-cannot-send | yes |
