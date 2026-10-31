---
id: chat-thread.rename
kind: action
thing: chat-thread
verb: update
title: Rename a conversation
who_may: [actor.lawyer, actor.requester]
started_from: [screen.thread-rename.commit]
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

## 2. Rules

#### chat-thread.rename.r.the-menu-item-only-opens-the-box · The Rename menu item changes nothing but what is on screen
**When** somebody chooses Rename in a conversation's title menu, **the system shall** put the current name into a box and give the box the focus, and **shall** write nothing: the conversation's name is unchanged until the box itself is committed.

```rule
id: chat-thread.rename.r.the-menu-item-only-opens-the-box
ears: event
uses: [chat-thread.f.title]
cases: []
states: []
status: today
decision: none
questions: []
examples: [chat-thread.rename.x.the-menu-item-only-opens-the-box]
proofs: []
sources:
  - fe:clavia/chat/ThreadScreen.tsx:324 "setDraft(title)"
  - fe:clavia/chat/ThreadScreen.tsx:326 "setEditing(true)"
  - fe:clavia/chat/ThreadScreen.tsx:284 "else rename(thread.id, name)"
```

Both of the menu item's statements are pieces of state in the screen, and the one writer of a
conversation's name is reached from exactly one place, inside the box's own commit. That is why this
action's only start is screen.thread-rename.commit and why the menu item is not among its starts:
abandoning the box leaves the name as it was, so choosing Rename and walking away renames nothing.

#### chat-thread.rename.r.sets-the-name · The name becomes what was typed
**When** somebody saves a new name for a conversation, **the system shall** replace its name with the words in the box, with the blank space at each end dropped, and **shall** show the new name in the conversation's header and in the rail at once.

```rule
id: chat-thread.rename.r.sets-the-name
ears: event
uses: [chat-thread.f.title]
cases: []
states: []
status: today
decision: none
questions: []
examples: [chat-thread.rename.x.sets-the-name]
proofs: []
sources:
  - fe:clavia/chat/ThreadScreen.tsx:281 "const name = draft.trim()"
  - fe:clavia/chat/ThreadScreen.tsx:284 "else rename(thread.id, name)"
  - fe:clavia/chat/chatStore.ts:308 "rename: (threadId, title) => set((s) => ({ threads: s.threads.map((t) => (t.id === threadId ? { ...t, title } : t)) })),"
  - fe:clavia/Shell.tsx:189 "{t.title}</span>"
```

#### chat-thread.rename.r.a-blank-name-is-not-saved · An empty box leaves the name alone
**If** the box holds nothing, or nothing but blank space, or the very name the conversation already has, when it is saved, **then the system shall** write nothing, leave the conversation's name as it was and close the box, so no conversation can be left without a name.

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
  - fe:clavia/chat/ThreadScreen.tsx:278 "const commit = (save: boolean) => {"
  - fe:clavia/chat/ThreadScreen.tsx:282 "if (save && name && name !== title) {"
  - fe:clavia/chat/ThreadScreen.tsx:286 "setEditing(false)"
```

Nothing is said when this happens: the box closes and the old name is back, which reads as though
the rename had been saved. It is the same shape as the silent refusal on
chat-thread.playbook-thread.r.a-playbook-the-store-does-not-hold-gets-nothing.

#### chat-thread.rename.r.enter-or-clicking-away-saves · Enter and clicking away both save
**When** somebody presses Enter in the name box or moves the focus out of it, **the system shall** save what is in the box, so a rename does not have to be confirmed and cannot be left half done by clicking elsewhere.

```rule
id: chat-thread.rename.r.enter-or-clicking-away-saves
ears: event
uses: [chat-thread.f.title]
cases: []
states: []
status: today
decision: none
questions: []
examples: [chat-thread.rename.x.enter-or-clicking-away-saves]
proofs: []
sources:
  - fe:clavia/chat/ThreadScreen.tsx:298 "if (e.key === 'Enter') commit(true)"
  - fe:clavia/chat/ThreadScreen.tsx:301 "onBlur={() => commit(true)}"
  - fe:clavia/chat/ThreadScreen.tsx:279 "if (closed.current) return"
```

#### chat-thread.rename.r.escape-leaves-the-name-alone · Escape throws the typing away
**When** somebody presses Escape in the name box, **the system shall** close it and leave the conversation's name exactly as it was, whatever has been typed.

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
  - fe:clavia/chat/ThreadScreen.tsx:299 "if (e.key === 'Escape') commit(false)"
  - fe:clavia/chat/ThreadScreen.tsx:278 "const commit = (save: boolean) => {"
```

#### chat-thread.rename.r.a-typed-name-is-not-cut · A name somebody types is kept whole
**When** a name is saved from the box, **the system shall** keep every word of it, however long it is, and **shall** not shorten it the way a name worked out from a first message is shortened.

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
  - fe:clavia/chat/chatStore.ts:308 "rename: (threadId, title) => set((s) => ({ threads: s.threads.map((t) => (t.id === threadId ? { ...t, title } : t)) })),"
  - fe:clavia/chat/planner.ts:233 "export function titleFor(text: string) {"
```

So two conversations side by side in the rail can be named by two different rules, and the rail gives
each row one line of space for the name whichever rule made it. A name shortened to 38 characters
fits; one typed at length does not, and nothing on the way in says so.

## 3. Examples

```example
id: chat-thread.rename.x.the-menu-item-only-opens-the-box
rules: [chat-thread.rename.r.the-menu-item-only-opens-the-box]
case: n/a: a plain behaviour, not a case
states: []
given:
  - Ana's conversation is called Acme cap
when: Ana opens the title menu, chooses Rename, and then presses the browser's back button without touching the box
then:
  - the conversation is still called Acme cap
  - nothing was written at any point, because the only thing the menu item did was fill a box and focus it
  - read back: the conversation's row in the rail's History still reads Acme cap
proof: none
```

```example
id: chat-thread.rename.x.sets-the-name
rules: [chat-thread.rename.r.sets-the-name]
case: n/a: a plain behaviour, not a case
states: []
given:
  - Ana's conversation is called "Where does Acme's v3 liability cap…"
when: Ana chooses Rename, types "  Acme cap  " and presses Enter
then:
  - the header reads Acme cap, without the spaces at either end
  - the row in History reads Acme cap too
  - nothing else about the conversation changed
  - read back: Ana opens another screen and comes back to the conversation from its History row, and its header still reads Acme cap; after a reload it does not, because nothing is kept (chat-thread.r.nothing-is-stored)
proof: none
```

```example
id: chat-thread.rename.x.a-blank-name-is-not-saved
rules: [chat-thread.rename.r.a-blank-name-is-not-saved]
case: n/a: a plain behaviour, not a case
states: []
given:
  - Ana's conversation is called Acme cap
when: Ana chooses Rename, clears the box and presses Enter
then:
  - the conversation is still called Acme cap
  - the box closes and nothing is said, so it looks as though the empty name was taken
proof: none
```

```example
id: chat-thread.rename.x.enter-or-clicking-away-saves
rules: [chat-thread.rename.r.enter-or-clicking-away-saves]
case: n/a: a plain behaviour, not a case
states: []
given:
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
when: Ana chooses Rename, types a whole new name and presses Escape
then:
  - the conversation is still called Acme cap
  - what she typed is gone
  - read back: the conversation's row in the rail's History still reads Acme cap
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
  - a conversation beside it in the rail, named from its own first message, is still 38 characters
  - read back: Ana reopens the conversation from History, and its header holds the whole name she typed
proof: none
```

## 4. Ripple
None: this action changes no link. It writes one piece of text on the conversation and reads nothing
else; the handle, which is the only thing in a conversation that carries another record's id, is
never rewritten.

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| chat-thread.rename~chat-turn.s.running | chat-turn.s.running | keep | a reply still running is untouched: it goes on drawing into its own position while the name changes above it, and nothing about the rename reaches a turn. Renaming a conversation in the middle of a reply is safe, and the only oddity is that the intake flow may write its own title over the new name a moment later | n/a: the write replaces one piece of text on the conversation and leaves the turn list as the same list | today | fe:clavia/chat/chatStore.ts:308 "rename: (threadId, title) => set((s) => ({ threads: s.threads.map((t) => (t.id === threadId ? { ...t, title } : t)) })),"  |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| chat-thread.rename.k.same-time | same-time | n/a: one person, one box. The box is the only way in, and only one conversation's title can be a box at a time, because the header is built again whenever a different conversation is opened |
| chat-thread.rename.k.copy | copy | n/a: a conversation is never copied, so no name is ever carried over |
| chat-thread.rename.k.outside | outside | n/a: nothing leaves the browser, and nothing outside the page is told the name changed |
| chat-thread.rename.k.who-may | who-may | chat-thread.r.who-may |
| chat-thread.rename.k.time | time | n/a: the name changes at once, in the header and in the rail together |
| chat-thread.rename.k.changed-while-open | changed-while-open | n/a: the save maps the one row by its handle (`fe:clavia/chat/chatStore.ts:308 "threads: s.threads.map((t) => (t.id === threadId ? { ...t, title } : t))"`), so a rename of a conversation deleted while the box was open writes nothing and breaks nothing; and a reply running in the same conversation writes the turns, not the title, so the two writes never meet |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| chat-thread.rename.t.name-box | screen.thread-rename.commit | Conversation name | the box is what it says it is, and it saves on Enter and on being left; what it does not say is that an empty box saves nothing | chat-thread.rename.r.a-blank-name-is-not-saved | no |
| chat-thread.rename.t.menu-item | screen.title.rename | Rename, with R offered as its key | it opens a box and writes nothing. A reader who takes the word as the action will think choosing it has renamed the conversation, and the rename happens only once the box is committed | chat-thread.rename.r.the-menu-item-only-opens-the-box | no |

## 8. Open questions
None of its own. What reaches it is chat-thread.r.a-conversation-is-kept: today a name typed here is
gone at the next reload along with the conversation it was typed on, and that is what the
requirement now forbids.
