---
id: chg.2026-11-13.lb-637-playbook-chat-editors
kind: change
title: An Admin or a Contributor on a playbook's chat edits the playbook, and a Commenter reads it and comments (Atlas LB-637)
slice: slice.lb-637-playbook-chat-editors
status: done
skill_version: git:a264ba28 files:829bc25f
---

# An Admin or a Contributor on a playbook's chat edits the playbook, and a Commenter reads it and comments (Atlas LB-637)

## 1. Why
QA reported on Atlas LB-637 that sharing a playbook's chat did not let the person it was shared with edit the playbook, though the book had decided that anyone who may open the chat behind a playbook edits it. Nishtha Sharma answered on 2026-11-13 that a Commenter on the chat only views the playbook, so the rule names the chat's Admin and Contributor roles.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| obj-lb-playbook.r.editors-are-the-owner-and-chat-openers | changed | part-2-playbooks/obj-lb-playbook/00-about.md | the owner, and an Admin or a Contributor on the playbook's own chat, edit it; a Commenter sees it and comments; only the chat kept on the playbook counts; quotes the code on this branch; why: request, t.01, t.03, t.05, t.07; decided: dec.2026-11-13.a-chat-commenter-reads-the-playbook-only: no: a Commenter sees the playbook and the chat, read only, and can comment; the owner, and an Admin or a Contributor on the playbook's own chat, edit it |
| obj-lb-playbook.c.may-edit | changed | part-2-playbooks/obj-lb-playbook/00-about.md | the owner, or an Admin or a Contributor on the playbook's chat; a Commenter may not; the server checks it on QA only; why: request, t.01, t.02, t.03, t.08, t.09; decided: dec.2026-11-13.a-chat-commenter-reads-the-playbook-only: no: a Commenter sees the playbook and the chat, read only, and can comment; the owner, and an Admin or a Contributor on the playbook's own chat, edit it |
| obj-lb-playbook.c.may-see | changed | part-2-playbooks/obj-lb-playbook/00-about.md | anyone the playbook's chat is shared with, any role, sees it in every state; why: request, t.04; decided: dec.2026-11-13.a-chat-commenter-reads-the-playbook-only: no: a Commenter sees the playbook and the chat, read only, and can comment; the owner, and an Admin or a Contributor on the playbook's own chat, edit it |
| obj-lb-playbook.r.every-write-checks-the-editor | changed | part-2-playbooks/obj-lb-playbook/00-about.md | its note: the saved edit automation is owner-only, QA's edit, import and restore now check the chat role, UAT's do not; rule text kept; why: t.09 |
| obj-lb-playbook.r.the-screens-hide-and-the-server-returns-everything | changed | part-2-playbooks/obj-lb-playbook/00-about.md | its quote of the playbook viewer now passes the chat rights; rule text kept; why: t.06, t.10 |
| canvas.r.who-may | changed | part-1-chat/canvas/00-about.md | reads only for anyone who may not edit, not anyone but the owner; quotes the viewer as it is now; why: t.01, t.06 |
| q.obj-lb-playbook-chat-commenter-edits | changed | part-2-playbooks/obj-lb-playbook/00-about.md | the question asked on LB-637, answered; why: request, t.03 |
| obj-lb-playbook.x.a-chat-commenter-reads-only | changed | part-2-playbooks/obj-lb-playbook/00-about.md | a Commenter reads only and a Contributor edits; why: request, t.03 |

## 3. New and changed rows in full

```change
id: chg.2026-11-13.lb-637-playbook-chat-editors
why: QA found a shared playbook chat gave no edit rights; the PM narrowed who edits to the chat's Admins and Contributors
decisions: [dec.2026-11-13.a-chat-commenter-reads-the-playbook-only]
added: []
changed: [obj-lb-playbook.r.editors-are-the-owner-and-chat-openers, obj-lb-playbook.c.may-edit, obj-lb-playbook.c.may-see, obj-lb-playbook.r.every-write-checks-the-editor, obj-lb-playbook.r.the-screens-hide-and-the-server-returns-everything, canvas.r.who-may, q.obj-lb-playbook-chat-commenter-edits, obj-lb-playbook.x.a-chat-commenter-reads-only]
removed: []
```

### part-2-playbooks/obj-lb-playbook/00-about.md, 9. Always-true rules

#### obj-lb-playbook.r.editors-are-the-owner-and-chat-openers · The owner, and an Admin or a Contributor on the playbook's chat, may edit it
**The system shall** let a playbook's owner, and anyone who holds the Admin or the Contributor role on the chat kept on the playbook (`chat_id`), edit the playbook: its clauses, sections, name and description, and work on it in that chat; shall let a Commenter on that chat see the playbook and the chat, read only, and comment, with no composer and no edits; and shall let anyone else who may see it only read it, and clone it only when they hold a Legal role (obj-lb-playbook.lb-playbook-duplicate.r.only-legal-may-copy). Only the chat kept on the playbook counts, never a chat named in an address.

#### obj-lb-playbook.r.every-write-checks-the-editor · Every playbook write goes through an automation that checks the person may edit
**The system shall** make every write to a playbook and its clauses go through an automation that refuses a person who may not edit it (obj-lb-playbook.c.may-edit), as publish already does: the name, the description, the clauses and sections, who can view it and the link name; and who can view it and the link name, which ride on Publish, are the owner's alone. Today's browser checks move into those automations, and the browser no longer writes these rows itself.

#### obj-lb-playbook.r.the-screens-hide-and-the-server-returns-everything · Today the screens hide what a person may not see, and the server returns every playbook
**The system shall**, today, return every playbook row to anyone signed in, because the app's role grants every user every record, and shall leave it to the list, the playbook page, the link page and the Word add-in to hide a row that fails the screens' own test; an Admin gets no more than anyone else.

The example obj-lb-playbook.x.a-chat-commenter-reads-only: Ana shares her draft's chat with Ben as a Commenter and with Cara as a Contributor; Cara's clause change survives a reload, Ben sees the playbook and the chat with no composer and no field he can type in, and may comment; neither sees Publish.

### part-2-playbooks/obj-lb-playbook/00-about.md, 8. Conditions

| id | name | test, in plain words | source |
|---|---|---|---|
| obj-lb-playbook.c.may-see | may see this playbook | the person is signed in, and one of these holds: they own it; they may edit it (obj-lb-playbook.c.may-edit), in every state; the chat kept on the playbook (`chat_id`) is shared with them in any role, a Commenter included, in every state (dec.2026-11-13.a-chat-commenter-reads-the-playbook-only); they are an Admin on the Legal team; or the playbook is published and its audience takes them in (`workspace` takes in everyone signed in, `restricted` takes in the people in `shared_with`). A draft and an archived playbook are seen by the owner, by anyone who may edit it, by anyone the playbook's chat is shared with, and by an Admin. The audience only adds viewers and never takes an editor away. An Admin who is not an editor reads only (obj-lb-playbook.r.an-admin-reads-drafts-too). The server checks it (decided). Today the screens check it without the Admin case, and the server checks nothing | fe:data/playbookAccess.ts "export function canSee(row: Access, me: string" · fe:data/playbookAccess.ts "if (chat) return true" · pm:answers.md "they should be able to view the playbook" · pm:answers.md "so an admin sees every playbook whoever it is shared with" · pm:answers.md "an admin sees every playbook, draft or live, read only unless they are also an editor" · pm:answers.md "anyone who may edit a playbook also sees it while it is a draft and while it is archived" · pm:answers.md "anyone who may edit a playbook sees it in every state, draft, published and archived" · pm:answers.md "the server enforces who may see a playbook" |
| obj-lb-playbook.c.may-edit | may edit this playbook | the person owns it, or holds the Admin or the Contributor role on the chat kept on the playbook (`chat_id`), read from their own role row on that chat, else the link's row (decided: dec.2026-11-13.a-chat-commenter-reads-the-playbook-only). A Commenter on that chat may not edit; they see it (obj-lb-playbook.c.may-see) and comment. A chat named in an address never counts. The screens check it; the server checks it in the edit, import and restore automations on QA only, and UAT's copies still let the owner alone (Atlas LB-637) | fe:data/playbookAccess.ts "export type PlaybookChatRights = { canSend: boolean; canComment: boolean }" · fe:data/chatShare.ts "return { canSend: works, canComment: works" · pm:answers.md "besides its owner, anyone who can open the chat behind a playbook may edit it" · pm:answers.md "commentor should not be able to edit the playbook" |

### part-1-chat/canvas/00-about.md, 9. Always-true rules

#### canvas.r.who-may · The frame opens for anyone, and the playbook viewer checks who is looking
**The system shall** open the canvas frame for whoever asks, without checking who they are, because no handler on any way in resolves a person and the store takes no actor at all; **and when** a playbook is drawn in it, **the system shall** show the blocked page "You need access to this artifact" to a person the playbook is not shared with, and, to anyone who may see it and may not edit it (obj-lb-playbook.c.may-edit), the published version first and any other version they pick, every one read-only. A request draft is drawn for whoever has its id.

### part-2-playbooks/obj-lb-playbook/00-about.md, 14. Open questions

q.obj-lb-playbook-chat-commenter-edits is added, answered (pm:answers.md "commentor should not be able to edit the playbook, but they should be able to view the playbook").
