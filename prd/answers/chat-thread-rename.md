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
- **Started from:** "Enter" on The Rename Chat dialog (the field; the same save as screen.rename-chat.update, and nothing while the field is empty); "Update, drawn off while the field is empty or a save is running" on The Rename Chat dialog (the foot of the dialog, on the right. Opened from a conversation the agent answers, or from a listed conversation's menu, it renames the platform case behind it instead, which no action page of this book describes).
- **Where the code starts it:** `screen.rename-chat.update`, `screen.rename-chat.enter`.
- **Its own rules:** 7 (1 decided, 1 removed, 5 today).
- **Linked things it reaches:** 0 rows. **People part way through:** 1 rows.
- **At a glance:** people in chat-turn.s.running → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

Rename, in the conversation's title menu, opens the Rename Chat dialog in the middle of the screen,
with the conversation's name in its field and the caret after it, and writes nothing
(chat-thread.rename.r.the-menu-item-only-opens-the-box). The rename is saved by the dialog: Update, or
Enter in the field, saves what is in it, and Cancel, the ×, Escape or a click outside the dialog
close it and save nothing. An empty field cannot be saved. Since 2026-10-31 the dialog replaced the
box that used to stand in for the title, which saved on Enter and on being clicked away from; the PM
asked for complete parity with the enterprise chat, whose rename is this dialog. It is one of only
two writes in the whole part that change a conversation — the other is chat-thread.remove — and the
only one anybody can undo, by typing the old name back.

The same dialog opens from a conversation the agent answers, and from the ⋯ or ⋮ of a row in the
rail's History and Pinned and on the History page; there it renames the platform case behind the
conversation instead (`fe:clavia/chat/ThreadScreen.tsx:326 "onSave={(name) => (chatCase ? chatCase.rename(name) : rename(thread.id, name))}"`,
`fe:clavia/history/chatRowActions.tsx:63 "onSave={(name) => act(() => actions.rename(renaming.caseId, name), 'Chat renamed.', 'This chat could not be renamed.')}"`),
which is not this record and not this action. Only the header of a conversation of the chat store
reaches this action now: the rail no longer lists those conversations.

(from [part-1-chat/chat-thread/rename.md](../part-1-chat/chat-thread/rename.md))

## 2. Rules it follows

#### chat-thread.rename.r.the-menu-item-only-opens-the-box · Rename opens the Rename Chat dialog and changes nothing yet
**When** somebody chooses Rename — in a conversation's title menu, or in the menu of a row in the rail or on the History page — **the system shall** open the one Rename Chat dialog in the middle of the screen, with the conversation's name in its field, the field focused and the caret after the name, and **shall** write nothing: the name is unchanged until the dialog is saved.
- Status: decided.
- Example chat-thread.rename.x.the-menu-item-only-opens-the-box: Given Ana's conversation is called Acme cap. When Ana opens the title menu, chooses Rename, and then presses the browser's back button without touching the dialog. Then the Rename Chat dialog opened in the middle of the screen with Acme cap in its field and the caret after it; the conversation is still called Acme cap; nothing was written at any point; read back: Ana goes forward to the conversation again, and its header still reads Acme cap.

#### chat-thread.rename.r.sets-the-name · The name becomes what was typed
**When** somebody presses Update, or Enter in the field, with a name in it, **the system shall** replace the conversation's name with the words in the field, with the blank space at each end dropped, close the dialog, and **shall** show the new name in the conversation's header at once.
- Status: today.
- Example chat-thread.rename.x.sets-the-name: Given Ana's conversation is called "Where does Acme's v3 liability cap…". When Ana chooses Rename, replaces the name with "  Acme cap  " and presses Enter. Then the dialog closes and the header reads Acme cap, without the spaces at either end; nothing else about the conversation changed; read back: Ana opens another screen and comes back with the browser's back button, and the header still reads Acme cap; after a reload it does not, because nothing is kept (chat-thread.r.nothing-is-stored).

#### chat-thread.rename.r.a-blank-name-is-not-saved · An empty field cannot be saved
**If** the field holds nothing, or nothing but blank space, **then the system shall** keep Update off and make Enter do nothing, so the dialog stays open and the conversation keeps its name; no conversation can be left without one.
- Status: today.
- Example chat-thread.rename.x.a-blank-name-is-not-saved: Given Ana's conversation is called Acme cap. When Ana chooses Rename, clears the field and presses Enter. Then nothing happens: the dialog stays open with an empty field, and Update is drawn off; the conversation is still called Acme cap.

#### chat-thread.rename.r.enter-or-clicking-away-saves · Enter and clicking away used to save
**When** somebody pressed Enter in the name box or moved the focus out of it, **the system shall** have saved what was in the box. (This is the superseded behaviour; see below.)
- Status: removed.
- Example chat-thread.rename.x.enter-or-clicking-away-saves: Given this is the behaviour before 2026-10-31, kept with its removed rule; Ana's conversation is called Acme cap. When Ana chooses Rename, types Kestrel cap and then clicks on the conversation behind the box. Then the conversation is called Kestrel cap; she was not asked to confirm, and no control had to be pressed.

#### chat-thread.rename.r.escape-leaves-the-name-alone · Escape, Cancel, the × and a click outside throw the typing away
**When** somebody presses Escape, Cancel or the × in the dialog, or clicks outside it, **the system shall** close the dialog and leave the conversation's name exactly as it was, whatever has been typed.
- Status: today.
- Example chat-thread.rename.x.escape-leaves-the-name-alone: Given Ana's conversation is called Acme cap. When Ana chooses Rename, types a whole new name and clicks the dimmed page outside the dialog. Then the dialog closes, and the conversation is still called Acme cap; what she typed is gone, and Escape, Cancel or the × would have done the same; read back: Ana chooses Rename again, and the field holds Acme cap.

#### chat-thread.rename.r.update-waits-for-the-save · While a name is being saved, the dialog waits
**While** a name is being saved, **the system shall** keep Update and Cancel off and let neither Escape nor a click outside close the dialog, and once the save has finished or failed it **shall** close the dialog; a failure is said in a message of its own (`This chat could not be renamed.`), and a success on an agent's conversation says `Chat renamed.`.
- Status: today.
- Example chat-thread.rename.x.update-waits-for-the-save: Given Ana is in a conversation the agent answers, called Kestrel, and the platform is slow to answer. When she renames it to Kestrel MSA, presses Update, and presses Escape while the save is still running. Then Update and Cancel are off while it runs, and Escape does not close the dialog; once the platform has answered, the dialog closes and Chat renamed. is said; read back: the header reads Kestrel MSA, and so does its row in the rail's History and on the History page.

#### chat-thread.rename.r.a-typed-name-is-not-cut · A name somebody types is kept whole
**When** a name is saved from the dialog, **the system shall** keep every word of it, however long it is, and **shall** not shorten it the way a name worked out from a first message is shortened.
- Status: today.
- Example chat-thread.rename.x.a-typed-name-is-not-cut: Given Ana's conversation was named from her first message, so it is 38 characters and ends in an ellipsis. When Ana renames it to "Acme MSA v3 liability and termination, for the Thursday call with Dana". Then the whole of that name is kept; the header shows as much of it as it has room for; read back: Ana chooses Rename again, and the field holds the whole name she typed.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

- **Still running on chat-turn** (`chat-turn.s.running`): **keep**. A reply still running is untouched: it goes on drawing into its own position while the name changes above it, and nothing about the rename reaches a turn. Renaming a conversation in the middle of a reply is safe, and the only oddity is that the intake flow may write its own title over the new name a moment later.

## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **changed-while-open**: n/a, the save maps the one row by its handle (`fe:clavia/chat/chatStore.ts:308 "threads: s.threads.map((t) => (t.id === threadId ? { ...t, title } : t))"`), so a rename of a conversation deleted while the dialog was open writes nothing and breaks nothing; and a reply running in the same conversation writes the turns, not the title, so the two writes never meet.
- **copy**: n/a, a conversation is never copied, so no name is ever carried over.
- **input-while-busy**: [chat-thread.rename.r.update-waits-for-the-save](../part-1-chat/chat-thread/rename.md) · While a name is being saved, the dialog waits (today).
- **outside**: n/a, for a conversation of the chat store nothing leaves the browser, and nothing outside the page is told the name changed.
- **same-time**: n/a, one person, one dialog. The dialog is the only way in, and only one can be open at a time, because it dims the page behind it.
- **time**: n/a, the name changes at once, in the header.
- **who-may**: [chat-thread.r.who-may](../part-1-chat/chat-thread/00-about.md) · Anyone with the app open may read, rename and delete any conversation (today; open: q.chat-conversation-ownership).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [chat-thread.r.who-may](../part-1-chat/chat-thread/00-about.md) · Anyone with the app open may read, rename and delete any conversation (today; open: q.chat-conversation-ownership).

## 10. Open questions on the way

- [q.chat-conversation-ownership](../part-1-chat/chat-thread/00-about.md) (one-way door, answered): Once a conversation is kept at all, who does it belong to, and who may read, rename and delete one? Nothing records whose a conversation is today — the record has a handle, a name, a line of text and the turns, and no field for a person — and nothing is checked, because the list is in the reader's own page. A conversation in this surface can hold a counterparty's redline, what a lawyer thinks of it, and a request before anybody outside legal has seen it. If no answer: wait.

See also: [the chat-thread page](../part-1-chat/chat-thread/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
