---
id: chat-thread.playbook-thread
kind: action
thing: chat-thread
verb: create
title: Open the conversation a playbook is changed in
feature: feat.chat-flows.scope.three-flows
who_may: [actor.lawyer]
started_from: [screen.canvas.edit-with-chat]
started_by: []
touches: [chat-thread.l.playbook]
writes_fields: [chat-thread.f.id, chat-thread.f.title, chat-thread.f.meta, chat-thread.f.messages]
writes_history: []
edits_kinds: []
status: draft
old_ids: []
---

# Open the conversation a playbook is changed in

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/chat-thread-playbook-thread.md](../../answers/chat-thread-playbook-thread.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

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

## 2. Rules

#### chat-thread.playbook-thread.r.one-conversation-for-each-playbook · A playbook has one conversation, and asking again returns it
**When** a playbook is asked to be changed in conversation, **the system shall** use the prefix `pb-ses-` followed by that playbook's id as the handle, and **shall** return the conversation already in the list under that handle, unchanged, rather than build a second one.

```rule
id: chat-thread.playbook-thread.r.one-conversation-for-each-playbook
ears: event
uses: [chat-thread.f.id]
cases: [same-time]
states: []
status: today
decision: none
questions: []
examples: [chat-thread.playbook-thread.x.one-conversation-for-each-playbook]
proofs: []
sources:
  - fe:clavia/playbooks/playbookChat.ts "export const pbThreadId = (pbId: string) => `pb-ses-${pbId}`"
  - fe:clavia/chat/chatStore.ts "const id = pbThreadId(pb.id)"
  - fe:clavia/chat/chatStore.ts "if (get().threads.some((t) => t.id === id)) return id"
```

#### chat-thread.playbook-thread.r.a-playbook-the-store-does-not-hold-gets-nothing · A playbook the store did not hold used to open nothing
**If** no playbook in the store has the id asked for, **then the system shall** make no conversation and return nothing, and the screen that asked **shall** stay where it is without saying anything. (This is the superseded behaviour; see below.)

```rule
id: chat-thread.playbook-thread.r.a-playbook-the-store-does-not-hold-gets-nothing
ears: unwanted
uses: [chat-thread.f.id]
cases: []
states: []
status: removed
decision: none
questions: []
examples: [chat-thread.playbook-thread.x.a-playbook-the-store-does-not-hold-gets-nothing]
proofs: []
sources:
  - fe:clavia/chat/chatStore.ts "playbookThread: (pb: Playbook) => string"
  - fe:clavia/chat/chatStore.ts "playbookThread: (pb) => {"
```

**This is not what the maker does now.** LB-169 removed the lookup this rule described: the maker
takes the playbook itself rather than an id to search for, so a conversation can only be asked for
by a screen already holding the record, and a playbook the store does not hold cannot reach it. The
silent nothing — the one refusal in the part a person could not tell from a control that did not
register their press — is gone with it, and the refusal that remains is spoken: a turn whose
playbook editor is closed says so, on chat-thread.ask's page. The two-stores conflict this rule's
prose pointed at was resolved by the same change; the canvas page records that.

#### chat-thread.playbook-thread.r.both-halves-of-the-first-exchange-are-written · The opening exchange puts words in the person's own bubble
**When** the conversation is made, **the system shall** write both halves of its first exchange itself: a message in the person's own bubble asking to work on that playbook, which the person did not send, and a reply counting the playbook's clauses and sections and offering to make a new version.

```rule
id: chat-thread.playbook-thread.r.both-halves-of-the-first-exchange-are-written
ears: event
uses: [chat-thread.f.messages, chat-thread.f.title]
cases: []
states: []
status: today
decision: none
questions: []
examples: [chat-thread.playbook-thread.x.both-halves-of-the-first-exchange-are-written]
proofs: []
sources:
  - fe:clavia/chat/chatStore.ts "{ role: 'user', text: `Let's work on the ${pb.name || 'untitled'} playbook.` },"
  - fe:clavia/chat/chatStore.ts "steps: [{ source: 'playbook', query: `Read ${pb.name || 'the playbook'}`"
  - fe:clavia/playbooks/playbookChat.ts "export function pbSummary(pb: Playbook) {"
```

Three of this part's six conversation shapes do this, and it is the same cost each time: a turn
marked as the person's is read as something they said, and anybody reading the conversation
afterwards — including the person themselves on another day — has no way to tell the written half
from the typed half, because a turn records nothing but who it is attributed to
(chat-turn.f.role). The reply's one trace step says it read the playbook, and the count of clauses
in it is read from the record, so that step is the one place in the part where a trace step's count
is true.

## 3. Examples

```example
id: chat-thread.playbook-thread.x.one-conversation-for-each-playbook
rules: [chat-thread.playbook-thread.r.one-conversation-for-each-playbook]
case: same-time
states: []
given:
  - Ana has already opened the DPA playbook in conversation once and asked for two changes in it
when: Ana opens the DPA playbook from the list again and presses the control that changes it in conversation
then:
  - the same conversation opens, with her two changes and their replies still in it
  - the opening exchange has not been written a second time
  - History holds one conversation for the DPA playbook, not two
  - read back: the rail's History shows a single row for the DPA playbook's conversation
proof: none
```

```example
id: chat-thread.playbook-thread.x.a-playbook-the-store-does-not-hold-gets-nothing
rules: [chat-thread.playbook-thread.r.a-playbook-the-store-does-not-hold-gets-nothing]
case: n/a: a plain behaviour, not a case
states: []
given:
  - the canvas is showing a playbook that was read from the live records and is not in the seeded store
when: Ana presses the control that offers to change it in conversation
then:
  - nothing opens and nothing is added to History
  - no message is shown, so the press looks as though it did not register
proof: none
```

```example
id: chat-thread.playbook-thread.x.both-halves-of-the-first-exchange-are-written
rules: [chat-thread.playbook-thread.r.both-halves-of-the-first-exchange-are-written]
case: n/a: a plain behaviour, not a case
states: []
given:
  - the DPA playbook has 25 clauses across 4 sections and nothing published
when: Ana opens it in conversation for the first time
then:
  - the first turn is in her own bubble and says to work on the DPA playbook, which she did not say
  - the reply counts its clauses and its sections and says nothing is published yet
  - the reply's one trace step says it read the playbook and gives the real number of clauses
  - nothing in the conversation marks either turn as written rather than said
  - read back: the rail's History holds a row named for the DPA playbook; opening it draws the Clavia agent's conversation for the playbook, not these two turns, because since the playbook's chat became the agent's the address of a pb-ses- conversation is drawn by the agent (`fe:clavia/chat/ThreadScreen.tsx "if (pbId)"`)
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| chat-thread.playbook-thread~chat-thread.l.playbook | chat-thread.l.playbook | new-for-all | the playbook's id is written into the conversation's handle when the conversation is made, and never again: because the handle is worked out from the id, one playbook can only ever have one conversation, and a conversation can never be pointed at a different playbook | chat-thread.playbook-thread.r.one-conversation-for-each-playbook | today | see chat-thread.playbook-thread.r.one-conversation-for-each-playbook |

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| chat-thread.playbook-thread~chat-turn.s.running | chat-turn.s.running | keep | nothing is interrupted and nothing is started: a reply running elsewhere goes on, and if this playbook's conversation already exists with a reply running in it, that reply is left exactly as it was and the conversation is handed back as it stands | n/a: the existing conversation is returned before anything is written, and no turn of any conversation is read | today | fe:clavia/chat/chatStore.ts "if (get().threads.some((t) => t.id === id)) return id" |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| chat-thread.playbook-thread.k.same-time | same-time | chat-thread.playbook-thread.r.one-conversation-for-each-playbook |
| chat-thread.playbook-thread.k.copy | copy | n/a: a conversation is never copied. Copying a playbook is a Playbooks action and is not written; nothing in this part would carry a conversation across to a copy |
| chat-thread.playbook-thread.k.outside | outside | n/a: nothing leaves the browser. The playbook it reads is the prototype's seeded store, in the page |
| chat-thread.playbook-thread.k.who-may | who-may | chat-thread.r.who-may |
| chat-thread.playbook-thread.k.time | time | n/a: the conversation exists the moment the control is pressed, and its opening exchange is written with it rather than played out |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| chat-thread.playbook-thread.t.edit-with-chat | screen.canvas.edit-with-chat | Open the conversation and change this | the conversation opens with the playbook beside it, and what the conversation then changes is the prototype's seeded playbook and not the record the panel beside it is showing | chat-thread.playbook-thread.r.a-playbook-the-store-does-not-hold-gets-nothing | no |

## 8. Open questions
None of its own. One question reaches it from elsewhere: the canvas page's own question about the
playbook panel and the conversation beside it reading two different stores, which is what makes
chat-thread.playbook-thread.r.a-playbook-the-store-does-not-hold-gets-nothing reachable. Settled
rather than open is chat-thread.r.a-conversation-is-kept, which this conversation needs more than
most — it is the one place a playbook's change is discussed, and none of that discussion is kept
today.
