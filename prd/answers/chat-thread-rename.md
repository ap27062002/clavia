---
id: book.answer-chat-thread-rename
kind: generated
title: What happens when someone does this: Rename a conversation
status: generated
---

# What happens when: Rename a conversation

Action `chat-thread.rename`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/chat-thread/rename.md](../part-1-chat/chat-thread/rename.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Requester (`actor.requester`).
- **Started from:** "Conversation name (the aria-label); the name is in it, selected, when it opens" on The name box (in place of screen.title.menu, after Rename).
- **Where the code starts it:** `screen.thread-rename.commit`.
- **Its own rules:** 6 (6 today).
- **Linked things it reaches:** 0 rows. **People part way through:** 1 rows.
- **At a glance:** people in chat-turn.s.running → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

Rename in the conversation's title menu does **not** rename anything: it turns the title into a box
with the current name selected, and that is the whole of it
(chat-thread.rename.r.the-menu-item-only-opens-the-box). The rename is committed by the box —
Enter or clicking away saves what is in it, Escape leaves the name as it was, and a box left empty
saves nothing. So the one control a reader would credit with this action is not the one that starts
it. It is one of only two writes in the whole part that change a conversation — the
other is chat-thread.remove — and it is the only one anybody can undo, by typing the old name back.
The same box sits on a conversation the agent answers, and there it renames the platform case behind
the conversation instead (`fe:clavia/chat/ThreadScreen.tsx:283 "if (chatCase) chatCase.rename(name)"`),
which is not this record and not this action.

(from [part-1-chat/chat-thread/rename.md](../part-1-chat/chat-thread/rename.md))

## 2. Rules it follows

#### chat-thread.rename.r.the-menu-item-only-opens-the-box · The Rename menu item changes nothing but what is on screen
**When** somebody chooses Rename in a conversation's title menu, **the system shall** put the current name into a box and give the box the focus, and **shall** write nothing: the conversation's name is unchanged until the box itself is committed.
- Status: today.
- Example chat-thread.rename.x.the-menu-item-only-opens-the-box: Given Ana's conversation is called Acme cap. When Ana opens the title menu, chooses Rename, and then presses the browser's back button without touching the box. Then the conversation is still called Acme cap; nothing was written at any point, because the only thing the menu item did was fill a box and focus it; read back: the conversation's row in the rail's History still reads Acme cap.

#### chat-thread.rename.r.sets-the-name · The name becomes what was typed
**When** somebody saves a new name for a conversation, **the system shall** replace its name with the words in the box, with the blank space at each end dropped, and **shall** show the new name in the conversation's header and in the rail at once.
- Status: today.
- Example chat-thread.rename.x.sets-the-name: Given Ana's conversation is called "Where does Acme's v3 liability cap…". When Ana chooses Rename, types "  Acme cap  " and presses Enter. Then the header reads Acme cap, without the spaces at either end; the row in History reads Acme cap too; nothing else about the conversation changed; read back: Ana opens another screen and comes back to the conversation from its History row, and its header still reads Acme cap; after a reload it does not, because nothing is kept (chat-thread.r.nothing-is-stored).

#### chat-thread.rename.r.a-blank-name-is-not-saved · An empty box leaves the name alone
**If** the box holds nothing, or nothing but blank space, or the very name the conversation already has, when it is saved, **then the system shall** write nothing, leave the conversation's name as it was and close the box, so no conversation can be left without a name.
- Status: today.
- Example chat-thread.rename.x.a-blank-name-is-not-saved: Given Ana's conversation is called Acme cap. When Ana chooses Rename, clears the box and presses Enter. Then the conversation is still called Acme cap; the box closes and nothing is said, so it looks as though the empty name was taken.

#### chat-thread.rename.r.enter-or-clicking-away-saves · Enter and clicking away both save
**When** somebody presses Enter in the name box or moves the focus out of it, **the system shall** save what is in the box, so a rename does not have to be confirmed and cannot be left half done by clicking elsewhere.
- Status: today.
- Example chat-thread.rename.x.enter-or-clicking-away-saves: Given Ana's conversation is called Acme cap. When Ana chooses Rename, types Kestrel cap and then clicks on the conversation behind the box. Then the conversation is called Kestrel cap; she was not asked to confirm, and no control had to be pressed.

#### chat-thread.rename.r.escape-leaves-the-name-alone · Escape throws the typing away
**When** somebody presses Escape in the name box, **the system shall** close it and leave the conversation's name exactly as it was, whatever has been typed.
- Status: today.
- Example chat-thread.rename.x.escape-leaves-the-name-alone: Given Ana's conversation is called Acme cap. When Ana chooses Rename, types a whole new name and presses Escape. Then the conversation is still called Acme cap; what she typed is gone; read back: the conversation's row in the rail's History still reads Acme cap.

#### chat-thread.rename.r.a-typed-name-is-not-cut · A name somebody types is kept whole
**When** a name is saved from the box, **the system shall** keep every word of it, however long it is, and **shall** not shorten it the way a name worked out from a first message is shortened.
- Status: today.
- Example chat-thread.rename.x.a-typed-name-is-not-cut: Given Ana's conversation was named from her first message, so it is 38 characters and ends in an ellipsis. When Ana renames it to "Acme MSA v3 liability and termination, for the Thursday call with Dana". Then the whole of that name is kept; the header shows as much of it as it has room for; a conversation beside it in the rail, named from its own first message, is still 38 characters; read back: Ana reopens the conversation from History, and its header holds the whole name she typed.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

- **Still running on chat-turn** (`chat-turn.s.running`): **keep**. A reply still running is untouched: it goes on drawing into its own position while the name changes above it, and nothing about the rename reaches a turn. Renaming a conversation in the middle of a reply is safe, and the only oddity is that the intake flow may write its own title over the new name a moment later.

## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **changed-while-open**: n/a, the save maps the one row by its handle (`fe:clavia/chat/chatStore.ts:308 "threads: s.threads.map((t) => (t.id === threadId ? { ...t, title } : t))"`), so a rename of a conversation deleted while the box was open writes nothing and breaks nothing; and a reply running in the same conversation writes the turns, not the title, so the two writes never meet.
- **copy**: n/a, a conversation is never copied, so no name is ever carried over.
- **outside**: n/a, nothing leaves the browser, and nothing outside the page is told the name changed.
- **same-time**: n/a, one person, one box. The box is the only way in, and only one conversation's title can be a box at a time, because the header is built again whenever a different conversation is opened.
- **time**: n/a, the name changes at once, in the header and in the rail together.
- **who-may**: [chat-thread.r.who-may](../part-1-chat/chat-thread/00-about.md) · Anyone with the app open may read, rename and delete any conversation (today; open: q.chat-conversation-ownership).

## 8. Where the screen says something else

- screen.thread-rename.commit shows: Conversation name. What really happens: the box is what it says it is, and it saves on Enter and on being left; what it does not say is that an empty box saves nothing (rule [chat-thread.rename.r.a-blank-name-is-not-saved](../part-1-chat/chat-thread/rename.md)).
- screen.title.rename shows: Rename, with R offered as its key. What really happens: it opens a box and writes nothing. A reader who takes the word as the action will think choosing it has renamed the conversation, and the rename happens only once the box is committed (rule [chat-thread.rename.r.the-menu-item-only-opens-the-box](../part-1-chat/chat-thread/rename.md)).

## 9. Rules on other pages that decide part of this

- [chat-thread.r.who-may](../part-1-chat/chat-thread/00-about.md) · Anyone with the app open may read, rename and delete any conversation (today; open: q.chat-conversation-ownership).

## 10. Open questions on the way

- [q.chat-conversation-ownership](../part-1-chat/chat-thread/00-about.md) (one-way door, answered): Once a conversation is kept at all, who does it belong to, and who may read, rename and delete one? Nothing records whose a conversation is today — the record has a handle, a name, a line of text and the turns, and no field for a person — and nothing is checked, because the list is in the reader's own page. A conversation in this surface can hold a counterparty's redline, what a lawyer thinks of it, and a request before anybody outside legal has seen it. If no answer: wait.

See also: [the chat-thread page](../part-1-chat/chat-thread/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
