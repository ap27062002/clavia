---
id: book.answer-obj-lb-playbook-save-chat-id
kind: generated
title: What happens when someone does this: Keep the id of a playbook's chat on the playbook
status: generated
---

# What happens when: Keep the id of a playbook's chat on the playbook

Action `obj-lb-playbook.save-chat-id`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-2-playbooks/obj-lb-playbook/save-chat-id.md](../part-2-playbooks/obj-lb-playbook/save-chat-id.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Autosave: the first turn" on Playbook chat (**not built**: `event: auto`, when the first turn of a playbook's chat is sent).
- **Where the code starts it:** `screen.playbook-chat.first-turn`.
- **Its own rules:** 4 (4 decided).
- **Linked things it reaches:** 1 rows. **People part way through:** 0 rows.
- **At a glance:** obj-lb-playbook.l.chat → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

When the first message in a playbook's chat makes the chat, its id is stored on the playbook. Then
any editor, on any device, opens the same chat with Edit with chat. When that chat is deleted, the
id is cleared, and the next Edit with chat starts a new one.

**Today the id is kept only in one browser's local storage**
(fe:clavia/playbooks/PlaybookAgentThread.tsx "function rememberCase(playbookKey: string, caseId: string) {"),
so another device, or another editor, finds the chat again only by reading the newest conversations.
The server half is built (LB-311): the field `chat_id` exists (obj-lb-playbook.f.chat-id), and
`LB | playbook.save_chat_id` stores a sent id on a playbook that keeps none
(be:entities/WORKFLOW_DEFINITION/6ae914b59be7ac5b0797cd3c_2.json "Store the chat id only while the playbook still keeps none"). It refuses a caller who is not
signed in, a blank key or id, and a playbook that does not exist. The start
`screen.playbook-chat.first-turn` is not built, so nothing calls it yet, and the rules below stay
decided until it is.

**Who may store it differs from the book.** The automation lets only the owner store the id
(be:entities/WORKFLOW_DEFINITION/6ae914b59be7ac5b0797cd3c_2.json "Only the owner of this playbook can save its chat. Nothing was written."). The book lets anyone
who may edit the playbook store it (obj-lb-playbook.c.may-edit), and that includes a person who may
open its chat. So an editor who is not the owner, and who sends the first message, would have the
id refused. That is the gap f.playbook-save-chat-id-owner-only.

(from [part-2-playbooks/obj-lb-playbook/save-chat-id.md](../part-2-playbooks/obj-lb-playbook/save-chat-id.md))

## 2. Rules it follows

#### obj-lb-playbook.save-chat-id.r.the-first-turn-stores-the-chat-id · The first message of a playbook's chat stores the chat's id on the playbook
**When** the first message in a playbook's chat makes the chat, **the system shall** store the chat's id on the playbook, and Edit with chat shall open that chat for any editor on any device.
- Status: decided; answered: q.obj-lb-playbook-chat-id-stored.
- Uses the test [obj-lb-playbook.c.may-edit](../part-2-playbooks/obj-lb-playbook/00-about.md) (may edit this playbook): the person owns it, or holds the Admin or the Contributor role on the chat kept on the playbook (`chat_id`), read from their own role row on that chat, else the link's row (decided: dec.2026-11-13.a-chat-commenter-reads-the-playbook-only). A Commenter on that chat may not edit; they see it (obj-lb-playbook.c.may-see) and comment. A chat named in an address never counts. The screens check it; the server checks it in the edit, import and restore automations on QA only, and UAT's copies still let the owner alone (Atlas LB-637)
- Example obj-lb-playbook.save-chat-id.x.ana-opens-it-on-her-laptop: Given Ana's draft "Vendor MSA" keeps no chat id. When Ana presses Edit with chat on her desktop and sends her first message, then opens "Vendor MSA" on her laptop and presses Edit with chat. Then the chat's id is stored on "Vendor MSA"; read back: the laptop opens the same chat, with Ana's first message in it.

#### obj-lb-playbook.save-chat-id.r.a-playbook-made-by-a-create-chat-keeps-that-chat · A playbook made by Build with AI keeps the chat that made it
**When** the import makes a new playbook from a Build with AI chat, **the system shall** store that chat's id on the new playbook.
- Status: decided; answered: q.obj-lb-playbook-chat-id-stored.
- Example obj-lb-playbook.save-chat-id.x.build-with-ai-keeps-its-chat: Given Ana starts Build with AI. When the agent's reply makes the playbook "SaaS Reseller". Then "SaaS Reseller" keeps the id of that chat; read back: Edit with chat on "SaaS Reseller", opened next day, opens the same chat.

#### obj-lb-playbook.save-chat-id.r.a-deleted-chat-clears-the-id · When the chat is deleted, the id is cleared
**When** the chat whose id a playbook keeps is deleted, **the system shall** clear the id on the playbook, so the next Edit with chat starts a new chat.
- Status: decided; answered: q.obj-lb-playbook-chat-id-when-copied-or-gone.
- Example obj-lb-playbook.save-chat-id.x.the-chat-is-deleted: Given "Vendor MSA" keeps the id of Ana's chat. When Ana deletes that chat from her history. Then "Vendor MSA" keeps no chat id; read back: Edit with chat on "Vendor MSA" opens a new, empty chat.

#### obj-lb-playbook.save-chat-id.r.two-first-chats-at-once · When two editors start a chat at once, the first one stored stays
**If** two editors each start a chat on a playbook that keeps no chat id yet, at the same time, **then the system shall** keep the chat whose id was stored first; the other device moves onto it on its next open, and its own chat stays in its history.
- Status: decided; answered: q.obj-lb-playbook-two-first-chats.
- Example obj-lb-playbook.save-chat-id.x.two-at-once: Given "Vendor MSA" keeps no chat id, and Ana and Ben may both edit it. When both send a first message in the same second, on two devices. Then the playbook keeps the id of the chat stored first, Ana's; read back: Ben's next Edit with chat opens Ana's chat; Ben's own chat stays in his history.

## 3. What happens to linked things

### Links this action changes

- **obj-lb-playbook.l.chat** (obj-lb-playbook → n/a: the platform's own chat case `service_hub_case`, with no page; see the Not written table on part-0-front/features.md): **keep**. The chat id is set once and kept until that chat is deleted.
  - Rule [obj-lb-playbook.save-chat-id.r.the-first-turn-stores-the-chat-id](../part-2-playbooks/obj-lb-playbook/save-chat-id.md) · The first message of a playbook's chat stores the chat's id on the playbook (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **changed-while-open**: [obj-lb-playbook.save-chat-id.r.two-first-chats-at-once](../part-2-playbooks/obj-lb-playbook/save-chat-id.md) · When two editors start a chat at once, the first one stored stays (decided; answered: q.obj-lb-playbook-two-first-chats).
- **copy**: [obj-lb-playbook.lb-playbook-duplicate.r.a-copy-starts-with-no-chat](../part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md) · A copy starts with no chat of its own (today; answered: q.obj-lb-playbook-chat-id-when-copied-or-gone).
- **deleted-link**: [obj-lb-playbook.save-chat-id.r.a-deleted-chat-clears-the-id](../part-2-playbooks/obj-lb-playbook/save-chat-id.md) · When the chat is deleted, the id is cleared (decided; answered: q.obj-lb-playbook-chat-id-when-copied-or-gone).
- **empty-input**: n/a, the id comes from the chat the first message makes; with no message there is no chat and nothing to store.
- **outside**: n/a, the chat is the platform's own record in the same tenant; nothing is sent anywhere.
- **same-time**: [obj-lb-playbook.save-chat-id.r.two-first-chats-at-once](../part-2-playbooks/obj-lb-playbook/save-chat-id.md) · When two editors start a chat at once, the first one stored stays (decided; answered: q.obj-lb-playbook-two-first-chats).
- **time**: n/a, the id is stored when the first message makes the chat.
- **who-may**: [obj-lb-playbook.r.every-write-checks-the-editor](../part-2-playbooks/obj-lb-playbook/00-about.md) · Every playbook write goes through an automation that checks the person may edit (decided; answered: q.obj-lb-playbook-server-refuses-non-editor-writes).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [obj-lb-playbook.lb-playbook-duplicate.r.a-copy-starts-with-no-chat](../part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md) · A copy starts with no chat of its own (today; answered: q.obj-lb-playbook-chat-id-when-copied-or-gone).
- [obj-lb-playbook.r.every-write-checks-the-editor](../part-2-playbooks/obj-lb-playbook/00-about.md) · Every playbook write goes through an automation that checks the person may edit (decided; answered: q.obj-lb-playbook-server-refuses-non-editor-writes).

## 10. Open questions on the way

- [q.obj-lb-playbook-chat-id-stored](../part-2-playbooks/obj-lb-playbook/save-chat-id.md) (one-way door, answered): Today each browser keeps which chat a playbook was worked in, so another device or another editor opens another chat. Should the playbook keep its chat's id? If no answer: wait.
- [q.obj-lb-playbook-server-refuses-non-editor-writes](../part-2-playbooks/obj-lb-playbook/00-about.md) (one-way door, answered): Should the server refuse a change to a playbook's clauses, name, audience or link from someone who may not edit it, or is it enough that the screens hide the controls? If no answer: wait.
- [q.obj-lb-playbook-chat-id-when-copied-or-gone](../part-2-playbooks/obj-lb-playbook/00-about.md) (two-way door, answered): Once a playbook keeps the id of its chat, what does a copy get, and what happens when that chat is deleted? If no answer: a copy starts with no chat id; a deleted chat clears the id, and the next Edit with chat starts a new one (recommended).
- [q.obj-lb-playbook-two-first-chats](../part-2-playbooks/obj-lb-playbook/save-chat-id.md) (two-way door, answered): Two editors each start a chat on a playbook that keeps no chat id yet, at the same moment. Which chat does the playbook keep? If no answer: the first one stored stays; the other device moves onto it on its next open, and its own chat stays in its history (recommended).

See also: [the obj-lb-playbook page](../part-2-playbooks/obj-lb-playbook/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
