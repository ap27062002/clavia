---
id: chat-thread.rename
kind: action
thing: chat-thread
verb: update
title: Rename a conversation
feature: feat.chat-threads.scope.rename
who_may: [actor.lawyer, actor.requester]
started_from: [screen.rename-chat.update, screen.rename-chat.enter]
started_by: []
touches: []
writes_fields: [chat-thread.f.title]
writes_history: []
edits_kinds: []
status: draft
old_ids: []
---

# Rename a conversation

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/chat-thread-rename.md](../../answers/chat-thread-rename.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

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
conversation instead (`fe:clavia/chat/ThreadScreen.tsx "onSave={(name) => (chatCase ? chatCase.rename(name) : rename(thread.id, name))}"`,
`fe:clavia/history/chatRowActions.tsx "onSave={(name) => act(() => actions.rename(renaming.caseId, name), 'Chat renamed.', 'This chat could not be renamed.')}"`),
which is not this record and not this action. Only the header of a conversation of the chat store
reaches this action now: the rail no longer lists those conversations.

## 2. Rules

#### chat-thread.rename.r.the-menu-item-only-opens-the-box · Rename opens the Rename Chat dialog and changes nothing yet
**When** somebody chooses Rename — in a conversation's title menu, or in the menu of a row in the rail or on the History page — **the system shall** open the one Rename Chat dialog in the middle of the screen, with the conversation's name in its field, the field focused and the caret after the name, and **shall** write nothing: the name is unchanged until the dialog is saved.

```rule
id: chat-thread.rename.r.the-menu-item-only-opens-the-box
ears: event
uses: [chat-thread.f.title]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.rename.x.the-menu-item-only-opens-the-box]
proofs: []
sources:
  - pm:request-2026-10-31-chat-history-chargepoint-parity.md "I want complete parity"
  - pm:request-2026-10-31-chat-history-chargepoint-parity.md "check beehaviour here if not done and then match completely"
  - fe:clavia/chat/ThreadScreen.tsx "run: () => setRenaming(true)"
  - fe:clavia/history/chatRowActions.tsx "[{ label: 'Rename', icon: 'rename' as const, run: () => setRenaming(row) }]"
  - fe:clavia/chat/RenameChatDialog.tsx "export const RENAME_CHAT_TITLE = 'Rename Chat'"
  - fe:clavia/chat/RenameChatDialog.tsx "onFocus={(e) => e.currentTarget.setSelectionRange(e.currentTarget.value.length, e.currentTarget.value.length)}"
```

Rewritten on 2026-10-31. Before, the menu item turned the title into a box with the name selected;
the PM's request for complete parity with the enterprise chat, whose Rename opens this dialog, is
why the rule is now `decided`. Both of the menu item's statements are still pieces of state on the
screen, and the one writer of a conversation's name is reached only from the dialog's save. That is
why this action's starts are screen.rename-chat.update and screen.rename-chat.enter, and why the menu
item is not among them: closing the dialog without saving leaves the name as it was.

#### chat-thread.rename.r.sets-the-name · The name becomes what was typed
**When** somebody presses Update, or Enter in the field, with a name in it, **the system shall** replace the conversation's name with the words in the field, with the blank space at each end dropped, close the dialog, and **shall** show the new name in the conversation's header at once; **when** the words in the field, with the blank space at each end dropped, are the name the conversation already has, it **shall** close the dialog, write nothing and show no message (dec.2026-11-30.saving-an-unchanged-name-writes-nothing).

```rule
id: chat-thread.rename.r.sets-the-name
ears: event
uses: [chat-thread.f.title]
cases: []
states: []
status: decided
decision: dec.2026-11-30.saving-an-unchanged-name-writes-nothing
questions: []
examples: [chat-thread.rename.x.sets-the-name]
proofs: [proof.chat-rename-an-unchanged-name-writes-nothing-and-says-nothing]
sources:
  - pm:engineering-2026-11-30-lb-1192.md "Saving a chat's same name writes nothing and says nothing."
  - fe:clavia/chat/RenameChatDialog.tsx "const next = value.trim()"
  - fe:clavia/chat/RenameChatDialog.tsx "if (next === name.trim()) return onClose()"
  - fe:clavia/chat/RenameChatDialog.tsx "the same name is no change: nothing is written"
  - fe:clavia/chat/RenameChatDialog.tsx "await onSave(next)"
  - fe:clavia/chat/RenameChatDialog.tsx "if (e.key === 'Enter') void save()"
  - fe:clavia/chat/ThreadScreen.tsx "onSave={(name) => (chatCase ? chatCase.rename(name) : rename(thread.id, name))}"
  - fe:clavia/chat/chatStore.ts "rename: (threadId, title) => set((s) => ({ threads: s.threads.map((t) => (t.id === threadId ? { ...t, title } : t)) })),"
```

The dialog holds the typed name against the one its field opened with, and leaves the moment the two
match: a save that changes nothing is not a write, so nothing is stored again and nobody is told a
rename happened. Typing a different name is what reaches the one writer of a conversation's name.

#### chat-thread.rename.r.a-blank-name-is-not-saved · An empty field cannot be saved
**If** the field holds nothing, or nothing but blank space, **then the system shall** keep Update off and make Enter do nothing, so the dialog stays open and the conversation keeps its name; no conversation can be left without one.

```rule
id: chat-thread.rename.r.a-blank-name-is-not-saved
ears: unwanted
uses: [chat-thread.f.title]
cases: []
states: []
status: today
decision: none
questions: []
examples: [chat-thread.rename.x.a-blank-name-is-not-saved]
proofs: []
sources:
  - fe:clavia/chat/RenameChatDialog.tsx "const canSave = !!next && !saving"
  - fe:clavia/chat/RenameChatDialog.tsx "if (!canSave) return"
  - fe:clavia/chat/RenameChatDialog.tsx "disabled={!canSave} onClick={() => void save()}"
```

Before 2026-10-31 an empty box closed and said nothing, which read as though the empty name had been
taken. Now the refusal is on screen: Update is drawn off while the field is empty.

#### chat-thread.rename.r.enter-or-clicking-away-saves · Enter and clicking away used to save
**When** somebody pressed Enter in the name box or moved the focus out of it, **the system shall** have saved what was in the box. (This is the superseded behaviour; see below.)

```rule
id: chat-thread.rename.r.enter-or-clicking-away-saves
ears: event
uses: [chat-thread.f.title]
cases: []
states: []
status: removed
decision: none
questions: []
examples: [chat-thread.rename.x.enter-or-clicking-away-saves]
proofs: []
sources:
  - fe:clavia/chat/RenameChatDialog.tsx "if (e.key === 'Enter') void save()"
```

**This is not what the rename does now.** On 2026-10-31 the box gave way to the Rename Chat dialog,
and a click away from the dialog closes it and saves nothing, the way the enterprise chat's does. The
name is saved only by Update or Enter (chat-thread.rename.r.sets-the-name) and every other way out leaves it
alone (chat-thread.rename.r.escape-leaves-the-name-alone).

#### chat-thread.rename.r.escape-leaves-the-name-alone · Escape, Cancel, the × and a click outside throw the typing away
**When** somebody presses Escape, Cancel or the × in the dialog, or clicks outside it, **the system shall** close the dialog and leave the conversation's name exactly as it was, whatever has been typed.

```rule
id: chat-thread.rename.r.escape-leaves-the-name-alone
ears: event
uses: [chat-thread.f.title]
cases: []
states: []
status: today
decision: none
questions: []
examples: [chat-thread.rename.x.escape-leaves-the-name-alone]
proofs: []
sources:
  - fe:clavia/shared/ClaviaDialog.tsx "else close()"
  - fe:clavia/shared/ClaviaDialog.tsx "onClick={(e) => backdrop && e.target === e.currentTarget && close()}"
  - fe:clavia/chat/RenameChatDialog.tsx "<CloseX onClick={close} />"
  - fe:clavia/chat/RenameChatDialog.tsx "disabled={saving} onClick={close}"
```

#### chat-thread.rename.r.update-waits-for-the-save · While a name is being saved, the dialog waits
**While** a name is being saved, **the system shall** keep Update and Cancel off and let neither Escape nor a click outside close the dialog, and once the save has finished or failed it **shall** close the dialog; a failure is said in a message of its own (`This chat could not be renamed.`), and a success on an agent's conversation says `Chat renamed.`.

```rule
id: chat-thread.rename.r.update-waits-for-the-save
ears: state
uses: [chat-thread.f.title]
cases: [input-while-busy]
states: []
status: today
decision: none
questions: []
examples: [chat-thread.rename.x.update-waits-for-the-save]
proofs: []
sources:
  - fe:clavia/chat/RenameChatDialog.tsx "setSaving(true)"
  - fe:clavia/chat/RenameChatDialog.tsx "onClose()"
  - fe:clavia/shared/ClaviaDialog.tsx "if (busy) return"
  - fe:clavia/chat/caseControls.tsx "act(() => actions.rename(caseId, name), 'Chat renamed.', 'This chat could not be renamed.').then(() => void refetch())"
```

For a conversation of the chat store the save is a write in the page and is over at once, so the
wait is not seen and nothing is said. For an agent's conversation it is a call to the platform.

#### chat-thread.rename.r.a-typed-name-is-not-cut · A name somebody types is kept whole
**When** a name is saved from the dialog, **the system shall** keep every word of it, however long it is, and **shall** not shorten it the way a name worked out from a first message is shortened.

```rule
id: chat-thread.rename.r.a-typed-name-is-not-cut
ears: event
uses: [chat-thread.f.title]
cases: []
states: []
status: today
decision: none
questions: []
examples: [chat-thread.rename.x.a-typed-name-is-not-cut]
proofs: []
sources:
  - fe:clavia/chat/chatStore.ts "rename: (threadId, title) => set((s) => ({ threads: s.threads.map((t) => (t.id === threadId ? { ...t, title } : t)) })),"
  - fe:clavia/chat/planner.ts "export function titleFor(text: string) {"
```

So two conversations can be named by two different rules: one cut at 38 characters, one typed at
length. The header gives the name one line and shows as much of it as fits; nothing on the way in
says a long name will not be seen whole.

## 3. Examples

```example
id: chat-thread.rename.x.the-menu-item-only-opens-the-box
rules: [chat-thread.rename.r.the-menu-item-only-opens-the-box]
case: n/a: a plain behaviour, not a case
states: []
given:
  - Ana's conversation is called Acme cap
when: Ana opens the title menu, chooses Rename, and then presses the browser's back button without touching the dialog
then:
  - the Rename Chat dialog opened in the middle of the screen with Acme cap in its field and the caret after it
  - the conversation is still called Acme cap
  - nothing was written at any point
  - read back: Ana goes forward to the conversation again, and its header still reads Acme cap
proof: none
```

```example
id: chat-thread.rename.x.sets-the-name
rules: [chat-thread.rename.r.sets-the-name]
case: n/a: a plain behaviour, not a case
states: []
given:
  - Ana's conversation is called "Where does Acme's v3 liability cap…"
when: Ana chooses Rename, replaces the name with "  Acme cap  " and presses Enter; then she chooses Rename again and presses Update without changing anything in the field
then:
  - the dialog closes and the header reads Acme cap, without the spaces at either end
  - nothing else about the conversation changed
  - the second time the dialog closes as well, and no message shows: nothing was written, because the field held the name the conversation already had
  - read back: Ana opens another screen and comes back with the browser's back button, and the header still reads Acme cap. What a reload keeps is chat-thread.r.a-conversation-is-kept, not this rule
proof: none
```

```example
id: chat-thread.rename.x.a-blank-name-is-not-saved
rules: [chat-thread.rename.r.a-blank-name-is-not-saved]
case: n/a: a plain behaviour, not a case
states: []
given:
  - Ana's conversation is called Acme cap
when: Ana chooses Rename, clears the field and presses Enter
then:
  - nothing happens: the dialog stays open with an empty field, and Update is drawn off
  - the conversation is still called Acme cap
proof: none
```

```example
id: chat-thread.rename.x.enter-or-clicking-away-saves
rules: [chat-thread.rename.r.enter-or-clicking-away-saves]
case: n/a: a plain behaviour, not a case
states: []
given:
  - this is the behaviour before 2026-10-31, kept with its removed rule
  - Ana's conversation is called Acme cap
when: Ana chooses Rename, types Kestrel cap and then clicks on the conversation behind the box
then:
  - the conversation is called Kestrel cap
  - she was not asked to confirm, and no control had to be pressed
proof: none
```

```example
id: chat-thread.rename.x.escape-leaves-the-name-alone
rules: [chat-thread.rename.r.escape-leaves-the-name-alone]
case: n/a: a plain behaviour, not a case
states: []
given:
  - Ana's conversation is called Acme cap
when: Ana chooses Rename, types a whole new name and clicks the dimmed page outside the dialog
then:
  - the dialog closes, and the conversation is still called Acme cap
  - what she typed is gone, and Escape, Cancel or the × would have done the same
  - read back: Ana chooses Rename again, and the field holds Acme cap
proof: none
```

```example
id: chat-thread.rename.x.update-waits-for-the-save
rules: [chat-thread.rename.r.update-waits-for-the-save]
case: input-while-busy
states: []
given:
  - Ana is in a conversation the agent answers, called Kestrel, and the platform is slow to answer
when: she renames it to Kestrel MSA, presses Update, and presses Escape while the save is still running
then:
  - Update and Cancel are off while it runs, and Escape does not close the dialog
  - once the platform has answered, the dialog closes and Chat renamed. is said
  - read back: the header reads Kestrel MSA, and so does its row in the rail's History and on the History page
proof: none
```

```example
id: chat-thread.rename.x.a-typed-name-is-not-cut
rules: [chat-thread.rename.r.a-typed-name-is-not-cut]
case: n/a: a plain behaviour, not a case
states: []
given:
  - Ana's conversation was named from her first message, so it is 38 characters and ends in an ellipsis
when: Ana renames it to "Acme MSA v3 liability and termination, for the Thursday call with Dana"
then:
  - the whole of that name is kept
  - the header shows as much of it as it has room for
  - read back: Ana chooses Rename again, and the field holds the whole name she typed
proof: none
```

## 4. Ripple
None: this action changes no link. It writes one piece of text on the conversation and reads nothing
else; the handle, which is the only thing in a conversation that carries another record's id, is
never rewritten.

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| chat-thread.rename~chat-turn.s.running | chat-turn.s.running | keep | a reply still running is untouched: it goes on drawing into its own position while the name changes above it, and nothing about the rename reaches a turn. Renaming a conversation in the middle of a reply is safe, and the only oddity is that the intake flow may write its own title over the new name a moment later | n/a: the write replaces one piece of text on the conversation and leaves the turn list as the same list | today | fe:clavia/chat/chatStore.ts "rename: (threadId, title) => set((s) => ({ threads: s.threads.map((t) => (t.id === threadId ? { ...t, title } : t)) })),"  |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| chat-thread.rename.k.same-time | same-time | n/a: one person, one dialog. The dialog is the only way in, and only one can be open at a time, because it dims the page behind it |
| chat-thread.rename.k.copy | copy | n/a: a conversation is never copied, so no name is ever carried over |
| chat-thread.rename.k.outside | outside | n/a: for a conversation of the chat store nothing leaves the browser, and nothing outside the page is told the name changed |
| chat-thread.rename.k.who-may | who-may | chat-thread.r.only-the-starter-may-read-it |
| chat-thread.rename.k.time | time | n/a: the name changes at once, in the header |
| chat-thread.rename.k.changed-while-open | changed-while-open | n/a: the save maps the one row by its handle (`fe:clavia/chat/chatStore.ts "threads: s.threads.map((t) => (t.id === threadId ? { ...t, title } : t))"`), so a rename of a conversation deleted while the dialog was open writes nothing and breaks nothing; and a reply running in the same conversation writes the turns, not the title, so the two writes never meet |
| chat-thread.rename.k.input-while-busy | input-while-busy | chat-thread.rename.r.update-waits-for-the-save |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| chat-thread.rename.t.name-box | screen.rename-chat.field | Rename Chat, over one field labelled Chat name, with Cancel and Update under it | the field holds the name, Update and Enter save it, and every other way out saves nothing; an empty field cannot be saved, and Update says so by being drawn off | chat-thread.rename.r.a-blank-name-is-not-saved | yes |
| chat-thread.rename.t.menu-item | screen.title.rename | Rename, with R offered as its key | it opens the Rename Chat dialog and writes nothing, which is what a reader expects of a menu item that opens a dialog | chat-thread.rename.r.the-menu-item-only-opens-the-box | yes |

## 8. Open questions
None of its own. What reaches it is chat-thread.r.a-conversation-is-kept: today a name typed here is
gone at the next reload along with the conversation it was typed on, and that is what the
requirement now forbids.
