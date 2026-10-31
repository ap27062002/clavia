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
- **Started from:** "Edit with chat" on The canvas (a playbook canvas's header, and only while it is full screen from a list. Only the owner sees it; for anyone else it is not drawn at all).
- **Where the code starts it:** `screen.canvas.edit-with-chat`.
- **Its own rules:** 3 (1 removed, 2 today).
- **Linked things it reaches:** 1 rows. **People part way through:** 1 rows.
- **At a glance:** chat-thread.l.playbook → new-for-all; people in chat-turn.s.running → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

A playbook open in the canvas offers to be changed in conversation. Pressing that gives the playbook
one conversation of its own, named after it and handled by the playbook's id behind the prefix that
makes the playbook flow answer it, with the playbook docked beside it. Asking for the same playbook
again returns the conversation that is already there rather than starting a second one, and a
playbook the store does not know gives nothing at all.

The conversation opens with both halves of an exchange already written — a message in the person's
own bubble that they did not send, and a reply counting the playbook's clauses and sections. What a
clause, a section and a version mean, and what the flow then does to them, is part-2-playbooks and
not written.

(from [part-1-chat/chat-thread/playbook-thread.md](../part-1-chat/chat-thread/playbook-thread.md))

## 2. Rules it follows

#### chat-thread.playbook-thread.r.one-conversation-for-each-playbook · A playbook has one conversation, and asking again returns it
**When** a playbook is asked to be changed in conversation, **the system shall** use the prefix `pb-ses-` followed by that playbook's id as the handle, and **shall** return the conversation already in the list under that handle, unchanged, rather than build a second one.
- Status: today.
- Example chat-thread.playbook-thread.x.one-conversation-for-each-playbook: Given Ana has already opened the DPA playbook in conversation once and asked for two changes in it. When Ana opens the DPA playbook from the list again and presses the control that changes it in conversation. Then the same conversation opens, with her two changes and their replies still in it; the opening exchange has not been written a second time; History holds one conversation for the DPA playbook, not two; read back: the rail's History shows a single row for the DPA playbook's conversation.

#### chat-thread.playbook-thread.r.a-playbook-the-store-does-not-hold-gets-nothing · A playbook the store did not hold used to open nothing
**If** no playbook in the store has the id asked for, **then the system shall** make no conversation and return nothing, and the screen that asked **shall** stay where it is without saying anything. (This is the superseded behaviour; see below.)
- Status: removed.
- Example chat-thread.playbook-thread.x.a-playbook-the-store-does-not-hold-gets-nothing: Given the canvas is showing a playbook that was read from the live records and is not in the seeded store. When Ana presses the control that offers to change it in conversation. Then nothing opens and nothing is added to History; no message is shown, so the press looks as though it did not register.

#### chat-thread.playbook-thread.r.both-halves-of-the-first-exchange-are-written · The opening exchange puts words in the person's own bubble
**When** the conversation is made, **the system shall** write both halves of its first exchange itself: a message in the person's own bubble asking to work on that playbook, which the person did not send, and a reply counting the playbook's clauses and sections and offering to make a new version.
- Status: today.
- Example chat-thread.playbook-thread.x.both-halves-of-the-first-exchange-are-written: Given the DPA playbook has 25 clauses across 4 sections and nothing published. When Ana opens it in conversation for the first time. Then the first turn is in her own bubble and says to work on the DPA playbook, which she did not say; the reply counts its clauses and its sections and says nothing is published yet; the reply's one trace step says it read the playbook and gives the real number of clauses; nothing in the conversation marks either turn as written rather than said; read back: the rail's History holds a row named for the DPA playbook; opening it draws the Clavia agent's conversation for the playbook, not these two turns, because since the playbook's chat became the agent's the address of a pb-ses- conversation is drawn by the agent (`fe:clavia/chat/ThreadScreen.tsx:369 "if (pbId)"`).

## 3. What happens to linked things

### Links this action changes

- **chat-thread.l.playbook** (chat-thread → n/a: the playbook record `OBJ_lb_playbook`, which belongs to part-2-playbooks and has no page; its reason is in the Not written table on part-0-front/features.md): **new-for-all**. The playbook's id is written into the conversation's handle when the conversation is made, and never again: because the handle is worked out from the id, one playbook can only ever have one conversation, and a conversation can never be pointed at a different playbook.
  - Rule [chat-thread.playbook-thread.r.one-conversation-for-each-playbook](../part-1-chat/chat-thread/playbook-thread.md) · A playbook has one conversation, and asking again returns it (its words are above).

## 4. People part way through

- **Still running on chat-turn** (`chat-turn.s.running`): **keep**. Nothing is interrupted and nothing is started: a reply running elsewhere goes on, and if this playbook's conversation already exists with a reply running in it, that reply is left exactly as it was and the conversation is handed back as it stands.

## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: n/a, a conversation is never copied. Copying a playbook is a Playbooks action and is not written; nothing in this part would carry a conversation across to a copy.
- **outside**: n/a, nothing leaves the browser. The playbook it reads is the prototype's seeded store, in the page.
- **same-time**: [chat-thread.playbook-thread.r.one-conversation-for-each-playbook](../part-1-chat/chat-thread/playbook-thread.md) · A playbook has one conversation, and asking again returns it (today).
- **time**: n/a, the conversation exists the moment the control is pressed, and its opening exchange is written with it rather than played out.
- **who-may**: [chat-thread.r.who-may](../part-1-chat/chat-thread/00-about.md) · Anyone with the app open may read, rename and delete any conversation (today; open: q.chat-conversation-ownership).

## 8. Where the screen says something else

- screen.canvas.edit-with-chat shows: Open the conversation and change this. What really happens: the conversation opens with the playbook beside it, and what the conversation then changes is the prototype's seeded playbook and not the record the panel beside it is showing (rule [chat-thread.playbook-thread.r.a-playbook-the-store-does-not-hold-gets-nothing](../part-1-chat/chat-thread/playbook-thread.md)).

## 9. Rules on other pages that decide part of this

- [chat-thread.r.who-may](../part-1-chat/chat-thread/00-about.md) · Anyone with the app open may read, rename and delete any conversation (today; open: q.chat-conversation-ownership).

## 10. Open questions on the way

- [q.chat-conversation-ownership](../part-1-chat/chat-thread/00-about.md) (one-way door, answered): Once a conversation is kept at all, who does it belong to, and who may read, rename and delete one? Nothing records whose a conversation is today — the record has a handle, a name, a line of text and the turns, and no field for a person — and nothing is checked, because the list is in the reader's own page. A conversation in this surface can hold a counterparty's redline, what a lawyer thinks of it, and a request before anybody outside legal has seen it. If no answer: wait.

See also: [the chat-thread page](../part-1-chat/chat-thread/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
