---
id: book.answer-chat-thread-playbook-thread
kind: generated
title: What happens when someone does this: Open the conversation a playbook is changed in
status: generated
---

# What happens when: Open the conversation a playbook is changed in

Action `chat-thread.playbook-thread`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/chat-thread/playbook-thread.md](../part-1-chat/chat-thread/playbook-thread.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`).
- **Started from:** "Edit with chat" on The canvas (a playbook canvas's header, and only while it is full screen from a list. Only the owner sees it; for anyone else it is not drawn at all); "Edit with Chat" on Playbooks list (a row's menu; only for an editor of the playbook, and not on an archived one).
- **Where the code starts it:** `screen.canvas.edit-with-chat`, `screen.playbooks-list-screen.edit-with-chat`.
- **Its own rules:** 9 (3 decided, 2 removed, 4 today).
- **Linked things it reaches:** 2 rows. **People part way through:** 1 rows.
- **At a glance:** chat-thread.l.playbook → new-for-all; obj-lb-playbook.l.chat → keep; people in chat-turn.s.running → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

Edit with chat, on a playbook's canvas or on a row of the Playbooks list, goes to the address
`/chat/pb-ses-<playbook key>`. That address draws the Clavia agent's chat, with the playbook docked
beside it. The address names the playbook. It does not name the chat.

**Which chat opens.** Today each browser finds it for itself: the chat named in the address, else
the one this browser last used for the playbook, else the newest recent chat that is about the
playbook, else a new one. So another device, or another editor, can open another chat. The PM
decided against that: the playbook itself will hold its chat's id (obj-lb-playbook.save-chat-id),
so every editor lands in one shared chat. Four kinds of playbook hold none and get a fresh chat: a
new one, a copy, one just handed over, and one whose chat was deleted.

**What the canvas also writes.** Edit with chat on the canvas also puts a conversation named after
the playbook into this browser's chat store, with two written turns. Nothing draws those turns,
because the address draws the agent's chat.

The agent's edits to the playbook belong to part-2-playbooks.

(from [part-1-chat/chat-thread/playbook-thread.md](../part-1-chat/chat-thread/playbook-thread.md))

## 2. Rules it follows

#### chat-thread.playbook-thread.r.the-address-names-the-playbook · Edit with chat goes to the playbook's address and draws the agent's chat
**When** somebody presses Edit with chat on a playbook, **the system shall** go to `/chat/pb-ses-` followed by the playbook's key, and **shall** draw there the Clavia agent's chat, with that playbook docked beside it.
- Status: today.
- Example chat-thread.playbook-thread.x.the-address-names-the-playbook: Given Ana owns the DPA playbook, whose key is "dpa". When Ana presses Edit with Chat on the DPA row of the Playbooks list. Then the address is /chat/pb-ses-dpa; the Clavia agent's chat is drawn, with the DPA playbook docked beside it; read back: reloading /chat/pb-ses-dpa draws the same screen.

#### chat-thread.playbook-thread.r.today-each-browser-finds-the-chat · Today each browser finds the playbook's chat for itself
**When** the playbook's address is opened, **the system shall** open the chat the address names with `?case=`; else the chat this browser last used for the playbook, if it still has messages; else the newest of the person's recent chats whose messages name the playbook, or whose agent reply carries the agent playbook this playbook was imported from (the Build with AI chat that made it, Atlas LB-527); and else start a new chat. A remembered chat whose read fails is opened, not passed over.
- Status: today.
- Example chat-thread.playbook-thread.x.today-another-device-opens-another-chat: Given Ana worked on the DPA playbook in a chat on her desktop; Ana then had more than twenty newer chats about other things. When Ana presses Edit with chat on the DPA playbook on her laptop. Then the laptop remembers no chat for the DPA playbook and finds none in her recent chats; a new, empty chat opens; read back: History holds two chats about the DPA playbook.

#### chat-thread.playbook-thread.r.the-playbooks-chat-id-picks-the-chat · The chat id the playbook keeps decides which chat opens
**When** somebody presses Edit with chat on a playbook, **the system shall** open the chat named by the chat id the playbook keeps; whoever presses it, and on whichever device, gets that same chat. **If** the playbook keeps no chat id, **then the system shall** start a new chat; obj-lb-playbook.save-chat-id keeps that chat's id once it exists. A playbook keeps no chat id when it is new, when it is a copy, when it was just handed over, and when its chat was deleted.
- Status: decided; answered: q.obj-lb-playbook-chat-id-stored.
- Example chat-thread.playbook-thread.x.the-kept-chat-opens-on-every-device: Given the DPA playbook keeps the id of Ana's chat; Ben may edit the DPA playbook. When Ben presses Edit with chat on the DPA playbook on his own laptop. Then Ana's chat opens, with her messages in it; read back: History does not gain a second chat about the DPA playbook.
- Example chat-thread.playbook-thread.x.after-a-hand-over-a-new-chat: Given the DPA playbook keeps the id of Ana's chat; an Admin hands the DPA playbook to Ben. When Ben presses Edit with chat on the DPA playbook. Then a new, empty chat opens; Ben's first message stores the new chat's id on the DPA playbook; read back: Ana's old chat is still in her History, and it no longer edits the DPA playbook.

#### chat-thread.playbook-thread.r.an-archived-playbooks-chat-takes-no-message · An archived playbook's chat shuts its box
**While** a playbook is archived, **the system shall** draw its conversation read only, with no box that takes a message and nothing to send, and **shall** say in the box's place "This playbook is archived. Restore it to a draft to change it."; the conversation is still read, and a reply still running is untouched.
- Status: decided.
- Example chat-thread.playbook-thread.x.an-archived-playbooks-chat-takes-no-message: Given Ana owns the DPA playbook, whose chat she has worked in, and a Legal Admin has archived it. When Ana opens the DPA playbook's chat, and the agent's reply in it starts obj-lb-playbook.lb-playbook-import-from-eb. Then the conversation is read, with no box that takes a message and nothing to send; the box's place says This playbook is archived. Restore it to a draft to change it.; the import is skipped with the reason that it must be restored to a draft first; read back: the playbook's clauses, read again, are unchanged.

#### chat-thread.playbook-thread.r.a-commenter-reads-and-cannot-send · A Commenter reads the conversation and cannot send
**While** the person is shared on the playbook's chat as Commenter (and the playbook is not archived), **the system shall** show them the conversation to read and **shall** say in the box's place "You can comment on this playbook but not change it." (chat-thread.playbook-thread.t.commenter-chat-box); comments are made on the playbook beside the chat.
- Status: decided.
- Uses the test [obj-lb-playbook.c.may-edit](../part-2-playbooks/obj-lb-playbook/00-about.md) (may edit this playbook): the person owns it, or holds the Admin or the Contributor role on the chat kept on the playbook (`chat_id`), read from their own role row on that chat, else the link's row (decided: dec.2026-11-13.a-chat-commenter-reads-the-playbook-only). Those are share roles on that one chat: the chat's Admin is not the Admin level role and never makes a person a Legal Admin (dec.2026-11-19.side-and-level-roles-given-by-six-teams). A Legal Admin may edit every playbook, their own and anybody else's, without being an editor of it (obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook, decided 2026-11-17). A Commenter on that chat may not edit; they see it (obj-lb-playbook.c.may-see) and comment. A chat named in an address never counts. The screens check it; the server checks it in the edit, import and restore automations on QA only, and UAT's copies still let the owner alone (Atlas LB-637)
- Example chat-thread.playbook-thread.x.a-commenter-reads-and-cannot-send: Given Ana owns the draft DPA playbook and shares the chat kept on it with Ben as a Commenter. When Ben opens the DPA playbook's chat, and his browser sends a message to it by hand. Then the conversation is read, with no box that takes a message and nothing to send; the box's place says You can comment on this playbook but not change it.; the hand-sent message is refused; read back: the playbook's clauses, read again, are unchanged.

#### chat-thread.playbook-thread.r.a-new-chat-greets · A playbook's new chat opens on the quill and Ask Clavia
**When** Edit with chat opens a chat that has no message, and the look for an earlier chat has found none, **the system shall** draw the Clavia quill, playing its greeting once and then swaying, over the words "Ask Clavia", in the middle of the chat above the docked composer. **If** the playbook has an earlier chat, **then the system shall** open on its messages and draw no greeting, also while it is still being looked for. The greeting goes when the first message is sent. Build with AI's chat opens on its brief and draws none (Atlas LB-576 asks for the quill and Ask Clavia).
- Status: today.
- Example chat-thread.playbook-thread.x.a-new-chat-greets: Given Ana owns the DPA playbook, and no chat has ever been about it. When Ana presses Edit with chat on the DPA playbook. Then the quill plays its greeting over the words Ask Clavia, above the docked composer; Ana sends a first message, and the greeting goes; read back: reopening the chat shows her message and no greeting.
- Example chat-thread.playbook-thread.x.an-earlier-chat-does-not-greet: Given Ana has already asked for two changes in the DPA playbook's chat. When Ana presses Edit with chat on the DPA playbook on a browser that remembers no chat for it. Then her two changes and their replies open; no greeting is drawn, not even while her chat is being looked for.

#### chat-thread.playbook-thread.r.one-conversation-for-each-playbook · A playbook had one conversation, and asking again returned it
**When** a playbook is asked to be changed in conversation, **the system shall** use the prefix `pb-ses-` followed by that playbook's id as the handle, and **shall** return the conversation already in the list under that handle, unchanged, rather than build a second one. (This is the superseded behaviour; see below.)
- Status: removed.
- Example chat-thread.playbook-thread.x.one-conversation-for-each-playbook: Given Ana has already opened the DPA playbook in conversation once and asked for two changes in it. When Ana opens the DPA playbook from the list again and presses the control that changes it in conversation. Then the same conversation opens, with her two changes and their replies still in it; History holds one conversation for the DPA playbook, not two.

#### chat-thread.playbook-thread.r.a-playbook-the-store-does-not-hold-gets-nothing · A playbook the store did not hold used to open nothing
**If** no playbook in the store has the id asked for, **then the system shall** make no conversation and return nothing, and the screen that asked **shall** stay where it is without saying anything. (This is the superseded behaviour; see below.)
- Status: removed.
- Example chat-thread.playbook-thread.x.a-playbook-the-store-does-not-hold-gets-nothing: Given the canvas is showing a playbook that was read from the live records and is not in the seeded store. When Ana presses the control that offers to change it in conversation. Then nothing opens and nothing is added to History; no message is shown, so the press looks as though it did not register.

#### chat-thread.playbook-thread.r.the-canvas-writes-turns-nothing-draws · The canvas writes a conversation whose turns nothing draws
**When** Edit with chat is pressed on a playbook's canvas, **the system shall** also put into this browser's chat store, once, a conversation named after the playbook, with two written turns: one in the person's bubble asking to work on the playbook, and a reply counting its clauses. No screen **shall** draw those two turns, because the playbook's address draws the agent's chat.
- Status: today.
- Example chat-thread.playbook-thread.x.the-canvas-writes-turns-nothing-draws: Given the DPA playbook has 25 clauses, and Ana owns it. When Ana presses Edit with chat on the DPA playbook's canvas. Then this browser's chat store gains one conversation named after the DPA playbook, with the two written turns; the screen draws the Clavia agent's chat, not those two turns; read back: opening the store conversation's row in the rail goes to /chat/pb-ses-dpa and draws the agent's chat again.

## 3. What happens to linked things

### Links this action changes

- **chat-thread.l.playbook** (chat-thread → obj-lb-playbook): **new-for-all**. The playbook's key is put in the address when Edit with chat is pressed. The address names the playbook only; which chat opens is chosen apart from it.
  - Rule [chat-thread.playbook-thread.r.the-address-names-the-playbook](../part-1-chat/chat-thread/playbook-thread.md) · Edit with chat goes to the playbook's address and draws the agent's chat (its words are above).
- **obj-lb-playbook.l.chat** (obj-lb-playbook → n/a: the platform's own chat case `service_hub_case`, with no page; see the Not written table on part-0-front/features.md): **keep**. The chat id the playbook keeps is read and left as it is; a playbook with none gets one from the first message of the new chat (obj-lb-playbook.save-chat-id).
  - Rule [chat-thread.playbook-thread.r.the-playbooks-chat-id-picks-the-chat](../part-1-chat/chat-thread/playbook-thread.md) · The chat id the playbook keeps decides which chat opens (its words are above).

## 4. People part way through

- **Still running on chat-turn** (`chat-turn.s.running`): **keep**. Nothing is stopped: a reply still running in the playbook's chat goes on, and opening the chat again shows it as it stands.

## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: [obj-lb-playbook.lb-playbook-duplicate.r.a-copy-starts-with-no-chat](../part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md) · A copy starts with no chat of its own (today; answered: q.obj-lb-playbook-chat-id-when-copied-or-gone).
- **deleted-link**: [obj-lb-playbook.save-chat-id.r.a-deleted-chat-clears-the-id](../part-2-playbooks/obj-lb-playbook/save-chat-id.md) · When the chat is deleted, the id is cleared (decided; answered: q.obj-lb-playbook-chat-id-when-copied-or-gone).
- **empty-input**: n/a, Edit with chat takes no typed input; the first message is typed in the chat's own composer, which is chat-thread.ask.
- **outside**: n/a, nothing leaves the app. The chat is the platform's own record in the same tenant.
- **same-time**: [obj-lb-playbook.save-chat-id.r.two-first-chats-at-once](../part-2-playbooks/obj-lb-playbook/save-chat-id.md) · When two editors start a chat at once, the first one stored stays (decided; answered: q.obj-lb-playbook-two-first-chats).
- **time**: n/a, the chat opens the moment the control is pressed, and nothing waits for a time.
- **who-may**: [chat-thread.r.only-the-starter-may-read-it](../part-1-chat/chat-thread/00-about.md) · Only the person who started a conversation may read it, and only they can let anybody else in, outside a template's conversation (decided).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [obj-lb-playbook.lb-playbook-duplicate.r.a-copy-starts-with-no-chat](../part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md) · A copy starts with no chat of its own (today; answered: q.obj-lb-playbook-chat-id-when-copied-or-gone).
- [obj-lb-playbook.save-chat-id.r.a-deleted-chat-clears-the-id](../part-2-playbooks/obj-lb-playbook/save-chat-id.md) · When the chat is deleted, the id is cleared (decided; answered: q.obj-lb-playbook-chat-id-when-copied-or-gone).
- [obj-lb-playbook.save-chat-id.r.two-first-chats-at-once](../part-2-playbooks/obj-lb-playbook/save-chat-id.md) · When two editors start a chat at once, the first one stored stays (decided; answered: q.obj-lb-playbook-two-first-chats).
- [chat-thread.r.only-the-starter-may-read-it](../part-1-chat/chat-thread/00-about.md) · Only the person who started a conversation may read it, and only they can let anybody else in, outside a template's conversation (decided).

## 10. Open questions on the way

- [q.obj-lb-playbook-chat-id-stored](../part-2-playbooks/obj-lb-playbook/save-chat-id.md) (one-way door, answered): Today each browser keeps which chat a playbook was worked in, so another device or another editor opens another chat. Should the playbook keep its chat's id? If no answer: wait.
- [q.obj-lb-playbook-chat-id-when-copied-or-gone](../part-2-playbooks/obj-lb-playbook/00-about.md) (two-way door, answered): Once a playbook keeps the id of its chat, what does a copy get, and what happens when that chat is deleted? If no answer: a copy starts with no chat id; a deleted chat clears the id, and the next Edit with chat starts a new one (recommended).
- [q.obj-lb-playbook-two-first-chats](../part-2-playbooks/obj-lb-playbook/save-chat-id.md) (two-way door, answered): Two editors each start a chat on a playbook that keeps no chat id yet, at the same moment. Which chat does the playbook keep? If no answer: the first one stored stays; the other device moves onto it on its next open, and its own chat stays in its history (recommended).

See also: [the chat-thread page](../part-1-chat/chat-thread/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
