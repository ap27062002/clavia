---
id: book.answer-chat-thread-remove
kind: generated
title: What happens when someone does this: Delete a conversation
status: generated
---

# What happens when: Delete a conversation

Action `chat-thread.remove`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/chat-thread/remove.md](../part-1-chat/chat-thread/remove.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Requester (`actor.requester`).
- **Started from:** "Delete, with D as its key hint, drawn as a danger item" on The conversation's name and its menu (the name menu, under a rule).
- **Where the code starts it:** `screen.title.delete`.
- **Its own rules:** 4 (1 removed, 3 today).
- **Linked things it reaches:** 7 rows. **People part way through:** 1 rows.
- **At a glance:** chat-turn.l.artifact-thread → cascade; legal-review-chat.l.chat-thread → unknown; legal-template.l.conversation → clear; obj-lb-playbook.l.chat → clear; chat-turn.l.artifact-thread → cascade; legal-review-chat.l.chat-thread → unknown; legal-template.l.conversation → clear; people in chat-turn.s.running → cascade. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

Delete at the foot of the conversation's title menu drops it out of the list, moves to the home
screen and says it is gone. Nothing asks first and nothing offers it back. Every turn in it goes
with it, including a reply still being drawn, whose remaining steps and answer then land nowhere.
What a delete does not need to do is last: nothing is kept, and the list starts empty at the next
reload. Until LB-625 the list started with five written sample conversations, and a deleted one was
back at the next reload (chat-thread.remove.r.a-seeded-conversation-comes-back, now removed).

(from [part-1-chat/chat-thread/remove.md](../part-1-chat/chat-thread/remove.md))

## 2. Rules it follows

#### chat-thread.remove.r.drops-it-and-leaves · The conversation goes, and the browser goes to the home screen
**When** somebody chooses Delete on a conversation, **the system shall** take it out of the list, move to the home screen, and say that the conversation has been deleted.
- Status: today.
- Example chat-thread.remove.x.drops-it-and-leaves: Given Ana is reading a conversation she started this visit. When Ana opens its title menu and chooses Delete. Then the conversation is gone from History; she is on the home screen; a message says the conversation has been deleted; read back: the rail's History has no row for it, and its old address opens the page that says there is no conversation there.

#### chat-thread.remove.r.nothing-asks-first · Nobody is asked, and nothing is offered back
**The system shall** delete a conversation as soon as the menu item is pressed, without asking anybody to confirm it, and **shall** offer no way of bringing it back — the message that says it is gone has nothing in it to undo with.
- Status: today.
- Example chat-thread.remove.x.nothing-asks-first: Given actor.link-guesser is Mo, who has the app open and no account of any kind. When Mo opens any conversation's title menu and presses Delete. Then it is gone at once, with nothing asked and nothing to press to bring it back; nobody but Mo is affected, because the list he deleted from is the one in his own page; read back: the conversation's old address opens the page that says there is no conversation there.

#### chat-thread.remove.r.takes-its-turns · Every turn goes with it, including one still running
**When** a conversation is deleted, **the system shall** take every turn in it away with it, and **shall** leave a reply that was still being drawn with nowhere to be drawn into — its remaining steps and its answer are worked out on their own timers, find no conversation under that handle, and are never shown or recorded anywhere.
- Status: today.
- Example chat-thread.remove.x.takes-its-turns: Given Ana sent a message two seconds ago and its reply is on its first step, still running. When Ana deletes that conversation before the answer lands. Then the conversation and all of its turns are gone at once; the steps and the answer still due are worked out, find no conversation and are never shown; nothing goes wrong on screen, and no record of the lost answer is kept anywhere; read back: the rail's History has no row for it once the answer was due, and no reply turns up anywhere.

#### chat-thread.remove.r.a-seeded-conversation-comes-back · A deleted seed used to come back at the next reload
**When** one of the five written conversations was deleted, **the system shall** have taken it out of the list for as long as the tab was open, and **shall** have had it there again the next time the page loaded, because the list was built from the written seeds every time. (This is the superseded behaviour; see below.)
- Status: removed; answered: q.chat-is-not-stored.
- Example chat-thread.remove.x.a-seeded-conversation-comes-back: Given this is the behaviour before LB-625, kept with its removed rule; History holds the five written conversations and one Ana started this visit. When Ana deletes one written conversation and her own one, and then reloads the page. Then both were gone from History, and both said they had been deleted; after the reload the written one is back, exactly as it was; her own one is not back, and neither is anything else she did this visit; read back: the rail's History after the reload holds the five written conversations and nothing else.

## 3. What happens to linked things

### Links this action changes

- **chat-turn.l.artifact-thread** (chat-turn → chat-thread): **cascade**. A turn whose card points back at this conversation is inside this conversation, so it goes with it: the card and the turn are deleted together and no card is left pointing at a conversation that has gone. The only card of this shape is the one the intake flow puts on its own replies, whose address is its own conversation.
  - Rule [chat-thread.remove.r.takes-its-turns](../part-1-chat/chat-thread/remove.md) · Every turn goes with it, including one still running (its words are above).
- **legal-review-chat.l.chat-thread** (legal-review-chat → chat-thread): **unknown**. When the deleted chat holds one or more review tables, whether each table keeps working and gets a new chat on its next Edit with Chat, goes with the chat, or the delete is refused while the chat holds a table.
  - Not decided: [q.legal-review-table-the-chat-is-deleted](../part-10-review-tables/legal-review-table/00-about.md). Open question: A review table's chat is deleted from History while the table lives. What happens to the table?
- **legal-template.l.conversation** (legal-template → chat-thread): **clear**. When the deleted chat is a template's conversation (or the conversation of several templates made in it), each template's link clears, the next Edit with Chat on it starts a new conversation as for a template with none (chat-thread.template-thread.r.a-template-with-no-conversation-gets-one), and its share list is kept on that new conversation. The chat's Delete in its title menu and in a History row's menu are the same delete.
  - Rule [legal-template.r.a-deleted-conversation-clears-the-link](../part-3-templates/legal-template/00-about.md) (decided): **When** a template's conversation is deleted from History, **the system shall** clear the template's link to it, so Edit with Chat starts a new conversation as for a template with none, and keep the template's share list on that new conversation.
  - Rule [chat-thread.template-thread.r.a-template-with-no-conversation-gets-one](../part-1-chat/chat-thread/template-thread.md) (decided; answered: q.chat-thread-template-thread-two-first-opens-at-once, q.chat-thread-template-thread-the-new-chat-is-not-kept, q.chat-thread-template-thread-the-new-chat-cannot-start): **If** the template keeps no conversation (it was cloned, made before conversations were kept, or its chat was deleted from History, which clears the link: legal-template.r.a-deleted-conversation-clears-the-link), **then the system shall** do as Playbooks does: show "Opening this chat…" until the new chat is ready, then open an empty chat on the Clavia quill and "Ask Clavia" (chat-thread.playbook-thread.r.a-new-chat-greets) with the template beside it, named after the template and shared with the template's share list as it stands, with no opening line from the person or from Clavia; the first message sent in it stores its id on the template as its conversation. **If** the template keeps a conversation whose read fails, **then the system shall** open that stored chat anyway and never swap it for a new one. When two people send the first message of a new chat for one template at the same moment, the first chat whose id is stored wins: the second person's chat opens that chat instead of keeping its own, and nothing is left behind of the second.
- **obj-lb-playbook.l.chat** (obj-lb-playbook → n/a: the platform's own chat case `service_hub_case`, with no page; see the Not written table on part-0-front/features.md): **clear**. When the deleted chat is the one a playbook keeps the id of, the playbook's chat id is cleared, so the next Edit with chat on it starts a new chat. This holds for every Delete of that chat: the one in its title menu and the one in a History row's menu (chat-thread.r.a-row-menu-pins-renames-and-deletes). Not built yet: the playbook keeps no chat id today (obj-lb-playbook.f.chat-id).
  - Rule [obj-lb-playbook.save-chat-id.r.a-deleted-chat-clears-the-id](../part-2-playbooks/obj-lb-playbook/save-chat-id.md) (decided; answered: q.obj-lb-playbook-chat-id-when-copied-or-gone): **When** the chat whose id a playbook keeps is deleted, **the system shall** clear the id on the playbook, so the next Edit with chat starts a new chat.
  - Rule [chat-thread.r.a-row-menu-pins-renames-and-deletes](../part-1-chat/chat-thread/00-about.md) (today): **When** somebody opens the menu of a listed conversation — the ⋯ that shows on hover on a rail row, or the ⋮ on a History page row — **the system shall** offer Pin, or Unpin on a pinned one, on the rail only; then Rename; then, under a rule, Delete. Pin and Unpin **shall** write the conversation's case at once and say `Chat pinned.` or `Chat unpinned.`; Rename **shall** open the Rename Chat dialog; Delete **shall** ask first. While one write from these menus is running, another **shall** do nothing.

### Things that point at this chat-thread, when it is deleted

Each answer lives on the link row of the thing that stores the id. A cascade takes that thing too, so its own links are listed under it. Those lower rows say what happens when that thing is deleted by itself; the cascade rule above them comes first.

- **chat-turn.l.artifact-thread** (chat-turn stores it at `artifact.href`, everything after `/chat/`): **cascade**. Home: [chat-turn.l.artifact-thread](../part-1-chat/chat-turn/00-about.md).
  - Rule [chat-thread.remove.r.takes-its-turns](../part-1-chat/chat-thread/remove.md) · Every turn goes with it, including one still running (its words are above).
- **legal-review-chat.l.chat-thread** (legal-review-chat stores it at the conversation's own handle): **unknown**. Home: [legal-review-chat.l.chat-thread](../part-10-review-tables/legal-review-chat/00-about.md).
  - Not decided: [q.legal-review-table-the-chat-is-deleted](../part-10-review-tables/legal-review-table/00-about.md). Open question: A review table's chat is deleted from History while the table lives. What happens to the table?
- **legal-template.l.conversation** (legal-template stores it at `chatId`): **clear**. Home: [legal-template.l.conversation](../part-3-templates/legal-template/00-about.md).
  - Rule [legal-template.r.a-deleted-conversation-clears-the-link](../part-3-templates/legal-template/00-about.md) · A deleted conversation clears the template's link to it (its words are above).

## 4. People part way through

- **Still running on chat-turn** (`chat-turn.s.running`): **cascade**. Somebody waiting for a reply loses it with the conversation, and is given no sign that an answer was on its way: the timers fire into nothing and the message only says the conversation was deleted.
  - Rule [chat-thread.remove.r.takes-its-turns](../part-1-chat/chat-thread/remove.md) · Every turn goes with it, including one still running (its words are above).

## 5. Step kinds and triggers it reaches

Step kinds, content kinds and filters that store a link it reaches (section 3 says what happens to each link):

- chat-turn.l.artifact-thread: a request being put together, opened beside the conversation (kind.chat-artifact.request).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: n/a, a conversation is never copied, so no copy of one survives a delete.
- **outside**: n/a, nothing leaves the browser. Nothing outside the page is told the conversation was deleted, because nothing outside the page knew it existed.
- **part-done**: [chat-thread.remove.r.takes-its-turns](../part-1-chat/chat-thread/remove.md) · Every turn goes with it, including one still running (today).
- **same-time**: n/a, one person, one menu, and the menu is on the conversation being read. Two deletes of the same conversation cannot happen, because the second press is on a page that has already gone to the home screen.
- **time**: [chat-thread.remove.r.a-seeded-conversation-comes-back](../part-1-chat/chat-thread/remove.md) · A deleted seed used to come back at the next reload (removed; answered: q.chat-is-not-stored).
- **who-may**: [chat-thread.remove.r.nothing-asks-first](../part-1-chat/chat-thread/remove.md) · Nobody is asked, and nothing is offered back (today).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [legal-template.r.a-deleted-conversation-clears-the-link](../part-3-templates/legal-template/00-about.md) · A deleted conversation clears the template's link to it (decided).
- [chat-thread.template-thread.r.a-template-with-no-conversation-gets-one](../part-1-chat/chat-thread/template-thread.md) · A template with no conversation opens an empty Ask Clavia chat, as a playbook does (decided; answered: q.chat-thread-template-thread-two-first-opens-at-once, q.chat-thread-template-thread-the-new-chat-is-not-kept, q.chat-thread-template-thread-the-new-chat-cannot-start).
- [obj-lb-playbook.save-chat-id.r.a-deleted-chat-clears-the-id](../part-2-playbooks/obj-lb-playbook/save-chat-id.md) · When the chat is deleted, the id is cleared (decided; answered: q.obj-lb-playbook-chat-id-when-copied-or-gone).
- [chat-thread.r.a-row-menu-pins-renames-and-deletes](../part-1-chat/chat-thread/00-about.md) · A listed conversation's menu pins, renames and deletes it (today).

## 10. Open questions on the way

- [q.chat-is-not-stored](../part-1-chat/chat-thread/00-about.md) (one-way door, answered): The master chat keeps nothing: reload the page and every conversation held in it is gone. Where should a conversation live, and in what shape? Two things turn on the answer and are worth holding apart while reading the options — whether a conversation survives a reload at all, and whether anybody other than the person who held it can ever reach one. Only the last three options buy the second. If no answer: wait.
- [q.chat-thread-template-thread-the-new-chat-cannot-start](../part-1-chat/chat-thread/template-thread.md) (two-way door, answered): For a template with no conversation, the PM settled that a chat whose id could not be stored opens anyway and is linked with its first message (q.chat-thread-template-thread-the-new-chat-is-not-kept). What does the person see when the chat cannot be started at all? If no answer: not the recommended option: Same as Playbooks, Hitansh Chandra on 2026-11-27 - pm:answers.md "Same as Playbooks (Opening this chat... until ready, then an empty Ask Clavia chat with the template beside it; the first message links it; a deleted chat's link is cleared; a stored chat whose read fails is opened anyway, never swapped for a new chat; no opening line)".
- [q.chat-thread-template-thread-the-new-chat-is-not-kept](../part-1-chat/chat-thread/template-thread.md) (two-way door, answered): For a template with no conversation, Edit with Chat starts a chat and then stores its id on the template. If the chat is started but storing its id fails, or the chat cannot be started at all, what does the person see, and what is left? If no answer: nothing opens, a message says the conversation could not be opened and to try again, and a chat started without its id stored is not kept, so the next press starts one again.
- [q.chat-thread-template-thread-two-first-opens-at-once](../part-1-chat/chat-thread/template-thread.md) (two-way door, answered): Two people press Edit with Chat at the same moment on a template that keeps no conversation yet. Each would start a new chat. What happens? If no answer: the first chat whose id is stored wins; the second press opens that chat instead of keeping its own, and nothing is left behind of the second.
- [q.legal-review-table-the-chat-is-deleted](../part-10-review-tables/legal-review-table/00-about.md) (two-way door, open): A review table's chat is deleted from History while the table lives. What happens to the table? If no answer: the table keeps working; Edit with Chat starts a new chat for it, which becomes its chat.
- [q.obj-lb-playbook-chat-id-when-copied-or-gone](../part-2-playbooks/obj-lb-playbook/00-about.md) (two-way door, answered): Once a playbook keeps the id of its chat, what does a copy get, and what happens when that chat is deleted? If no answer: a copy starts with no chat id; a deleted chat clears the id, and the next Edit with chat starts a new one (recommended).

See also: [the chat-thread page](../part-1-chat/chat-thread/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
