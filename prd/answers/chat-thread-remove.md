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
- **Its own rules:** 4 (4 today).
- **Linked things it reaches:** 3 rows. **People part way through:** 1 rows.
- **At a glance:** chat-turn.l.artifact-thread → cascade; obj-lb-playbook.l.chat → clear; chat-turn.l.artifact-thread → cascade; people in chat-turn.s.running → cascade. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

Delete at the foot of the conversation's title menu drops it out of the list, moves to the home
screen and says it is gone. Nothing asks first and nothing offers it back. Every turn in it goes
with it, including a reply still being drawn, whose remaining steps and answer then land nowhere.
What a delete does not do is last: the list is built again from the five written seeds at the next
reload, so deleting a seeded conversation hides it for the rest of the visit and no longer.

(from [part-1-chat/chat-thread/remove.md](../part-1-chat/chat-thread/remove.md))

## 2. Rules it follows

#### chat-thread.remove.r.drops-it-and-leaves · The conversation goes, and the browser goes to the home screen
**When** somebody chooses Delete on a conversation, **the system shall** take it out of the list, move to the home screen, and say that the conversation has been deleted.
- Status: today.
- Example chat-thread.remove.x.drops-it-and-leaves: Given Ana is reading a conversation she started this visit. When Ana opens its title menu and chooses Delete. Then the conversation is gone from History; she is on the home screen; a message says the conversation has been deleted; read back: the rail's History has no row for it, and its old address opens the page that says there is no conversation there.

#### chat-thread.remove.r.nothing-asks-first · Nobody is asked, and nothing is offered back
**The system shall** delete a conversation as soon as the menu item is pressed, without asking anybody to confirm it, and **shall** offer no way of bringing it back — the message that says it is gone has nothing in it to undo with.
- Status: today.
- Example chat-thread.remove.x.nothing-asks-first: Given actor.link-guesser is Mo, who has the app open and no account of any kind. When Mo opens any conversation's title menu and presses Delete. Then it is gone at once, with nothing asked and nothing to press to bring it back; nobody but Mo is affected, because the list he deleted from is the one in his own page; the five written conversations would be back for him at the next reload, and anything he had started would not.

#### chat-thread.remove.r.takes-its-turns · Every turn goes with it, including one still running
**When** a conversation is deleted, **the system shall** take every turn in it away with it, and **shall** leave a reply that was still being drawn with nowhere to be drawn into — its remaining steps and its answer are worked out on their own timers, find no conversation under that handle, and are never shown or recorded anywhere.
- Status: today.
- Example chat-thread.remove.x.takes-its-turns: Given Ana sent a message two seconds ago and its reply is on its first step, still running. When Ana deletes that conversation before the answer lands. Then the conversation and all of its turns are gone at once; the steps and the answer still due are worked out, find no conversation and are never shown; nothing goes wrong on screen, and no record of the lost answer is kept anywhere; read back: the rail's History has no row for it once the answer was due, and no reply turns up anywhere.

#### chat-thread.remove.r.a-seeded-conversation-comes-back · A deleted seed is back at the next reload
**When** one of the five written conversations is deleted, **the system shall** take it out of the list for as long as the tab is open, and **shall** have it there again the next time the page loads, because the list is built from the written seeds every time.
- Status: today; answered: q.chat-is-not-stored.
- Example chat-thread.remove.x.a-seeded-conversation-comes-back: Given History holds the five written conversations and one Ana started this visit. When Ana deletes one written conversation and her own one, and then reloads the page. Then both were gone from History, and both said they had been deleted; after the reload the written one is back, exactly as it was; her own one is not back, and neither is anything else she did this visit; read back: the rail's History after the reload holds the five written conversations and nothing else.

## 3. What happens to linked things

### Links this action changes

- **chat-turn.l.artifact-thread** (chat-turn → chat-thread): **cascade**. A turn whose card points back at this conversation is inside this conversation, so it goes with it: the card and the turn are deleted together and no card is left pointing at a conversation that has gone. The only card of this shape is the one the intake flow puts on its own replies, whose address is its own conversation.
  - Rule [chat-thread.remove.r.takes-its-turns](../part-1-chat/chat-thread/remove.md) · Every turn goes with it, including one still running (its words are above).
- **obj-lb-playbook.l.chat** (obj-lb-playbook → n/a: the platform's own chat case `service_hub_case`, with no page; see the Not written table on part-0-front/features.md): **clear**. When the deleted chat is the one a playbook keeps the id of, the playbook's chat id is cleared, so the next Edit with chat on it starts a new chat. This holds for every Delete of that chat: the one in its title menu and the one in a History row's menu (chat-thread.r.a-row-menu-pins-renames-and-deletes). Not built yet: the playbook keeps no chat id today (obj-lb-playbook.f.chat-id).
  - Rule [obj-lb-playbook.save-chat-id.r.a-deleted-chat-clears-the-id](../part-2-playbooks/obj-lb-playbook/save-chat-id.md) (decided; answered: q.obj-lb-playbook-chat-id-when-copied-or-gone): **When** the chat whose id a playbook keeps is deleted, **the system shall** clear the id on the playbook, so the next Edit with chat starts a new chat.
  - Rule [chat-thread.r.a-row-menu-pins-renames-and-deletes](../part-1-chat/chat-thread/00-about.md) (today): **When** somebody opens the menu of a listed conversation — the ⋯ that shows on hover on a rail row, or the ⋮ on a History page row — **the system shall** offer Pin, or Unpin on a pinned one, on the rail only; then Rename; then, under a rule, Delete. Pin and Unpin **shall** write the conversation's case at once and say `Chat pinned.` or `Chat unpinned.`; Rename **shall** open the Rename Chat dialog; Delete **shall** ask first. While one write from these menus is running, another **shall** do nothing.

### Things that point at this chat-thread, when it is deleted

Each answer lives on the link row of the thing that stores the id. A cascade takes that thing too, so its own links are listed under it. Those lower rows say what happens when that thing is deleted by itself; the cascade rule above them comes first.

- **chat-turn.l.artifact-thread** (chat-turn stores it at `artifact.href`, everything after `/chat/`): **cascade**. Home: [chat-turn.l.artifact-thread](../part-1-chat/chat-turn/00-about.md).
  - Rule [chat-thread.remove.r.takes-its-turns](../part-1-chat/chat-thread/remove.md) · Every turn goes with it, including one still running (its words are above).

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
- **time**: [chat-thread.remove.r.a-seeded-conversation-comes-back](../part-1-chat/chat-thread/remove.md) · A deleted seed is back at the next reload (today; answered: q.chat-is-not-stored).
- **who-may**: [chat-thread.remove.r.nothing-asks-first](../part-1-chat/chat-thread/remove.md) · Nobody is asked, and nothing is offered back (today).

## 8. Where the screen says something else

- screen.title.delete shows: Conversation deleted.. What really happens: true for a conversation somebody started, and not for one of the five written ones, which is back at the next reload under the same name (rule [chat-thread.remove.r.a-seeded-conversation-comes-back](../part-1-chat/chat-thread/remove.md)).

## 9. Rules on other pages that decide part of this

- [obj-lb-playbook.save-chat-id.r.a-deleted-chat-clears-the-id](../part-2-playbooks/obj-lb-playbook/save-chat-id.md) · When the chat is deleted, the id is cleared (decided; answered: q.obj-lb-playbook-chat-id-when-copied-or-gone).
- [chat-thread.r.a-row-menu-pins-renames-and-deletes](../part-1-chat/chat-thread/00-about.md) · A listed conversation's menu pins, renames and deletes it (today).

## 10. Open questions on the way

- [q.chat-is-not-stored](../part-1-chat/chat-thread/00-about.md) (one-way door, answered): The master chat keeps nothing: reload the page and every conversation held in it is gone, and the five written seeds are back. Where should a conversation live, and in what shape? Two things turn on the answer and are worth holding apart while reading the options — whether a conversation survives a reload at all, and whether anybody other than the person who held it can ever reach one. Only the last three options buy the second. If no answer: wait.
- [q.obj-lb-playbook-chat-id-when-copied-or-gone](../part-2-playbooks/obj-lb-playbook/00-about.md) (two-way door, answered): Once a playbook keeps the id of its chat, what does a copy get, and what happens when that chat is deleted? If no answer: a copy starts with no chat id; a deleted chat clears the id, and the next Edit with chat starts a new one (recommended).

See also: [the chat-thread page](../part-1-chat/chat-thread/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
