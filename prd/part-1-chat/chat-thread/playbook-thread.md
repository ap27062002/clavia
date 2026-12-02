---
id: chat-thread.playbook-thread
kind: action
thing: chat-thread
verb: create
title: Open the conversation a playbook is changed in
feature: feat.chat-flows.scope.three-flows
who_may: [actor.lawyer]
started_from: [screen.canvas.edit-with-chat, screen.playbooks-list-screen.edit-with-chat]
started_by: []
touches: [chat-thread.l.playbook, obj-lb-playbook.l.chat]
writes_fields: [chat-thread.f.id, chat-thread.f.title, chat-thread.f.meta, chat-thread.f.messages]
writes_history: []
edits_kinds: []
status: draft
old_ids: [chat-thread.playbook-thread.r.both-halves-of-the-first-exchange-are-written -> chat-thread.playbook-thread.r.the-canvas-writes-turns-nothing-draws, chat-thread.playbook-thread.x.both-halves-of-the-first-exchange-are-written -> chat-thread.playbook-thread.x.the-canvas-writes-turns-nothing-draws]
---

# Open the conversation a playbook is changed in

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/chat-thread-playbook-thread.md](../../answers/chat-thread-playbook-thread.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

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

## 2. Rules

#### chat-thread.playbook-thread.r.the-address-names-the-playbook · Edit with chat goes to the playbook's address and draws the agent's chat
**When** somebody presses Edit with chat on a playbook, **the system shall** go to `/chat/pb-ses-` followed by the playbook's key, and **shall** draw there the Clavia agent's chat, with that playbook docked beside it.

```rule
id: chat-thread.playbook-thread.r.the-address-names-the-playbook
ears: event
uses: [chat-thread.f.id]
cases: []
states: []
status: today
decision: none
questions: []
examples: [chat-thread.playbook-thread.x.the-address-names-the-playbook]
proofs: []
sources:
  - fe:clavia/playbooks/playbookChat.ts "export const pbThreadId = (pbId: string) => `pb-ses-${pbId}`"
  - fe:clavia/playbooks/PlaybooksListScreen.tsx "const editWithChat = (row: Row) => navigate(`/chat/${pbThreadId(row.playbook_key)}`)"
  - fe:clavia/chat/ThreadScreen.tsx "<PlaybookAgentThread key={pbId} playbookKey={pbId} />"
  - fe:clavia/chat/ThreadScreen.tsx "if (pbId && pbId !== NEW_PLAYBOOK) openArtifact(playbookArtifact(pbId), { route: pathname })"
```

#### chat-thread.playbook-thread.r.today-each-browser-finds-the-chat · Today each browser finds the playbook's chat for itself
**When** the playbook's address is opened, **the system shall** open the chat the address names with `?case=`; else the chat this browser last used for the playbook, if it still has messages; else the newest of the person's recent chats whose messages name the playbook, or whose agent reply carries the agent playbook this playbook was imported from (the Build with AI chat that made it, Atlas LB-527); and else start a new chat. A remembered chat whose read fails is opened, not passed over.

```rule
id: chat-thread.playbook-thread.r.today-each-browser-finds-the-chat
ears: event
uses: [chat-thread.f.id]
cases: []
states: []
status: today
decision: none
questions: []
examples: [chat-thread.playbook-thread.x.today-another-device-opens-another-chat]
proofs: []
sources:
  - fe:clavia/playbooks/PlaybookAgentThread.tsx "const asked = params.get('case') ?? undefined"
  - fe:clavia/playbooks/PlaybookAgentThread.tsx "The conversation a playbook was last worked in, kept per browser and per person so a reopen reads none."
  - fe:clavia/playbooks/PlaybookAgentThread.tsx "const { cases, isLoading } = useRecentCases(20, { newChat: false })"
  - fe:clavia/playbooks/playbookChat.ts "if (got.runtimeContext?.playbookId === playbookKey) return ids[i]!"
  - fe:clavia/playbooks/playbookChat.ts "if (sourceId && agentPlaybookOf(got.messages)?.entityId === sourceId) return ids[i]!"
```

This is the code today, and the PM decided against it (see the next rule). It is why
`f.playbook-chat-keyed-by-playbook-id` is open: after a hand-over, the old owner's browser still
finds the old chat.

#### chat-thread.playbook-thread.r.the-playbooks-chat-id-picks-the-chat · The chat id the playbook keeps decides which chat opens
**When** somebody presses Edit with chat on a playbook, **the system shall** open the chat named by the chat id the playbook keeps; whoever presses it, and on whichever device, gets that same chat. **If** the playbook keeps no chat id, **then the system shall** start a new chat; obj-lb-playbook.save-chat-id keeps that chat's id once it exists. A playbook keeps no chat id when it is new, when it is a copy, when it was just handed over, and when its chat was deleted.

```rule
id: chat-thread.playbook-thread.r.the-playbooks-chat-id-picks-the-chat
ears: event
uses: [chat-thread.f.id, obj-lb-playbook.f.chat-id]
cases: [link]
states: []
status: decided
decision: dec.2026-11-02.playbook-stored-shape
questions: [q.obj-lb-playbook-chat-id-stored]
examples: [chat-thread.playbook-thread.x.the-kept-chat-opens-on-every-device, chat-thread.playbook-thread.x.after-a-hand-over-a-new-chat]
proofs: []
sources:
  - pm:answers.md "store it: the playbook keeps the id of its chat, so any editor on any device opens the same chat"
  - pm:answers.md "a copy starts fresh with no chat id and starts a new chat; when the chat is deleted the id is cleared and the next Edit with chat starts a new one"
  - pm:answers.md "a hand-over clears the playbook's chat id, the old chat no longer edits the playbook, and the new owner's first Edit with chat starts a new one"
```

Not built yet: the playbook has its `chat_id` field and an automation that stores it
(obj-lb-playbook.f.chat-id, obj-lb-playbook.save-chat-id), but no screen sends or reads it. Until one
does, chat-thread.playbook-thread.r.today-each-browser-finds-the-chat is what runs.

#### chat-thread.playbook-thread.r.an-archived-playbooks-chat-takes-no-message · An archived playbook's chat shuts its box
**While** a playbook is archived, **the system shall** draw its conversation read only, with no box that takes a message and nothing to send, and **shall** say in the box's place "This playbook is archived. Restore it to a draft to change it."; the conversation is still read, and a reply still running is untouched.

```rule
id: chat-thread.playbook-thread.r.an-archived-playbooks-chat-takes-no-message
ears: state
uses: [obj-lb-playbook.f.status]
cases: [locked]
states: [obj-lb-playbook.s.archived]
status: decided
decision: dec.2026-11-30.an-archived-playbooks-chat-takes-no-message
questions: []
examples: [chat-thread.playbook-thread.x.an-archived-playbooks-chat-takes-no-message]
proofs: []
sources:
  - fe:clavia/templates/chat/TemplateChatThread.tsx "This template is archived. Restore it to a draft to change it."
  - fe:clavia/playbooks/PlaybookAgentThread.tsx "const ARCHIVED_CHAT = 'This playbook is archived. Restore it to a draft to change it.'"
  - fe:clavia/playbooks/PlaybookAgentThread.tsx "const archived = !isNew && playbook?.status === 'archived'"
  - fe:clavia/playbooks/PlaybookAgentThread.tsx "the brief goes only where there is a box to take it"
  - fe:clavia/artifact/viewers/PlaybookArtifact.tsx "if (!canOpenChat || archived) return"
```

An archived playbook takes no change
(obj-lb-playbook-clause.r.an-archived-playbooks-clauses-are-read-only, decided by
dec.2026-11-02.playbook-delete-and-archive), and its chat is how a change is asked for. Until this
rule the box stayed open, so a message was offered on a playbook that could take none. The import's
own refusal keeps saying why it wrote nothing
(obj-lb-playbook.lb-playbook-import-from-eb.r.an-archived-playbook-takes-no-import), and the
templates' chat already shuts its box this way
(legal-template.edit-with-chat-land-the-change.r.an-archived-template-takes-no-change).

#### chat-thread.playbook-thread.r.a-commenter-reads-and-cannot-send · A Commenter reads the conversation and cannot send
**While** the person is shared on the playbook's chat as Commenter (and the playbook is not archived), **the system shall** show them the conversation to read and **shall** say in the box's place "You can comment on this playbook but not change it." (chat-thread.playbook-thread.t.commenter-chat-box); comments are made on the playbook beside the chat.

```rule
id: chat-thread.playbook-thread.r.a-commenter-reads-and-cannot-send
ears: state
uses: [obj-lb-playbook.c.may-edit, obj-lb-playbook.f.chat-id]
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-30.a-playbook-chat-commenter-reads-and-cannot-send
questions: []
examples: [chat-thread.playbook-thread.x.a-commenter-reads-and-cannot-send]
proofs: []
sources:
  - fe:clavia/playbooks/PlaybookAgentThread.tsx "const COMMENTER_CHAT = 'You can comment on this playbook but not change it.'"
  - fe:clavia/playbooks/PlaybookAgentThread.tsx "const shut = archived ? ARCHIVED_CHAT : !canSend ? COMMENTER_CHAT : undefined"
  - fe:clavia/playbooks/PlaybookAgentThread.tsx "the brief goes only where there is a box to take it"
  - pm:answers.md "commentor should not be able to edit the playbook, but they should be able to view the playbook"
```

A Commenter holds no write on the playbook
(obj-lb-playbook.r.editors-are-the-owner-and-chat-openers,
dec.2026-11-13.a-chat-commenter-reads-the-playbook-only): they read it and the chat, and comment on
it. Until this rule the chat drew nothing in the box's place, so a screen with no box and no word
read as broken. The words are the templates' sibling's, from
legal-template.start-editing-with-chat.t.commenter-box, with this thing's own name in place of the
template's.

#### chat-thread.playbook-thread.r.a-new-chat-greets · A playbook's new chat opens on the quill and Ask Clavia
**When** Edit with chat opens a chat that has no message, and the look for an earlier chat has found none, **the system shall** draw the Clavia quill, playing its greeting once and then swaying, over the words "Ask Clavia", in the middle of the chat above the docked composer. **If** the playbook has an earlier chat, **then the system shall** open on its messages and draw no greeting, also while it is still being looked for. The greeting goes when the first message is sent. Build with AI's chat opens on its brief and draws none (Atlas LB-576 asks for the quill and Ask Clavia).

```rule
id: chat-thread.playbook-thread.r.a-new-chat-greets
ears: event
uses: [chat-thread.f.messages]
cases: [empty-input]
states: []
status: today
decision: none
questions: []
examples: [chat-thread.playbook-thread.x.a-new-chat-greets, chat-thread.playbook-thread.x.an-earlier-chat-does-not-greet]
proofs: []
sources:
  - pm:request-2026-11-11-lb-576-edit-with-chat-opening.md "the animation of leaf didnt appear"
  - fe:clavia/playbooks/PlaybookChatGreeting.tsx "Ask Clavia</h2>"
  - fe:clavia/playbooks/PlaybookAgentThread.tsx "slots={isNew ? undefined : GREETING_SLOTS}"
  - fe:clavia/playbooks/playbookChat.ts "return !s.isNew && !s.chatId && !s.brief && s.latest === null"
```

The composer stays docked under the greeting, as it has since Atlas LB-292; only the empty space above
it changes. The words are the ticket's alone: no line under them, because nobody has said what one
would say for a playbook.

#### chat-thread.playbook-thread.r.one-conversation-for-each-playbook · A playbook had one conversation, and asking again returned it
**When** a playbook is asked to be changed in conversation, **the system shall** use the prefix `pb-ses-` followed by that playbook's id as the handle, and **shall** return the conversation already in the list under that handle, unchanged, rather than build a second one. (This is the superseded behaviour; see below.)

```rule
id: chat-thread.playbook-thread.r.one-conversation-for-each-playbook
ears: event
uses: [chat-thread.f.id]
cases: []
states: []
status: removed
decision: none
questions: []
examples: [chat-thread.playbook-thread.x.one-conversation-for-each-playbook]
proofs: []
sources:
  - fe:clavia/playbooks/playbookChat.ts "export const pbThreadId = (pbId: string) => `pb-ses-${pbId}`"
  - fe:clavia/chat/chatStore.ts "const id = pbThreadId(pb.id)"
  - fe:clavia/chat/chatStore.ts "if (get().threads.some((t) => t.id === id)) return id"
```

**This no longer says what a person gets.** The address `pb-ses-<key>` now draws the agent's chat,
and the agent's chat is found as chat-thread.playbook-thread.r.today-each-browser-finds-the-chat
says. The PM then decided that the playbook keeps its chat's id, and that a copy, a hand-over and a
deleted chat each start a new chat (chat-thread.playbook-thread.r.the-playbooks-chat-id-picks-the-chat).
One handle per playbook cannot do that, so this rule is removed.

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
takes the playbook itself rather than an id to search for, so a playbook the store does not hold
cannot reach it. The silent nothing is gone with it.

#### chat-thread.playbook-thread.r.the-canvas-writes-turns-nothing-draws · The canvas writes a conversation whose turns nothing draws
**When** Edit with chat is pressed on a playbook's canvas, **the system shall** also put into this browser's chat store, once, a conversation named after the playbook, with two written turns: one in the person's bubble asking to work on the playbook, and a reply counting its clauses. No screen **shall** draw those two turns, because the playbook's address draws the agent's chat.

```rule
id: chat-thread.playbook-thread.r.the-canvas-writes-turns-nothing-draws
ears: event
uses: [chat-thread.f.messages, chat-thread.f.title]
cases: []
states: []
status: today
decision: none
questions: []
examples: [chat-thread.playbook-thread.x.the-canvas-writes-turns-nothing-draws]
proofs: []
sources:
  - fe:clavia/artifact/viewers/PlaybookArtifact.tsx "const id = playbookThread(pb)"
  - fe:clavia/chat/chatStore.ts "{ role: 'user', text: `Let's work on the ${pb.name || 'untitled'} playbook.` },"
  - fe:clavia/chat/ThreadScreen.tsx "<PlaybookAgentThread key={pbId} playbookKey={pbId} />"
```

These turns are written code with no reader, so they are a candidate to remove from the code. The
rail lists the store's conversations again (`fe:clavia/Shell.tsx "{threads.map((t) => ("`), so the
playbook's name can show there twice: once for the agent's chat and once for this one. Both open
the same address.

## 3. Examples

```example
id: chat-thread.playbook-thread.x.the-address-names-the-playbook
rules: [chat-thread.playbook-thread.r.the-address-names-the-playbook]
case: n/a: a plain behaviour, not a case
states: []
given:
  - Ana owns the DPA playbook, whose key is "dpa"
when: Ana presses Edit with Chat on the DPA row of the Playbooks list
then:
  - the address is /chat/pb-ses-dpa
  - the Clavia agent's chat is drawn, with the DPA playbook docked beside it
  - read back: reloading /chat/pb-ses-dpa draws the same screen
proof: none
```

```example
id: chat-thread.playbook-thread.x.today-another-device-opens-another-chat
rules: [chat-thread.playbook-thread.r.today-each-browser-finds-the-chat]
case: n/a: a plain behaviour, not a case
states: []
given:
  - Ana worked on the DPA playbook in a chat on her desktop
  - Ana then had more than twenty newer chats about other things
when: Ana presses Edit with chat on the DPA playbook on her laptop
then:
  - the laptop remembers no chat for the DPA playbook and finds none in her recent chats
  - a new, empty chat opens
  - read back: History holds two chats about the DPA playbook
proof: none
```

```example
id: chat-thread.playbook-thread.x.the-kept-chat-opens-on-every-device
rules: [chat-thread.playbook-thread.r.the-playbooks-chat-id-picks-the-chat]
case: link
states: []
given:
  - the DPA playbook keeps the id of Ana's chat
  - Ben may edit the DPA playbook
when: Ben presses Edit with chat on the DPA playbook on his own laptop
then:
  - Ana's chat opens, with her messages in it
  - read back: History does not gain a second chat about the DPA playbook
proof: none
```

```example
id: chat-thread.playbook-thread.x.after-a-hand-over-a-new-chat
rules: [chat-thread.playbook-thread.r.the-playbooks-chat-id-picks-the-chat]
case: link
states: []
given:
  - the DPA playbook keeps the id of Ana's chat
  - an Admin hands the DPA playbook to Ben
when: Ben presses Edit with chat on the DPA playbook
then:
  - a new, empty chat opens
  - Ben's first message stores the new chat's id on the DPA playbook
  - read back: Ana's old chat is still in her History, and it no longer edits the DPA playbook
proof: none
```

```example
id: chat-thread.playbook-thread.x.a-new-chat-greets
rules: [chat-thread.playbook-thread.r.a-new-chat-greets]
case: empty-input
states: []
given:
  - Ana owns the DPA playbook, and no chat has ever been about it
when: Ana presses Edit with chat on the DPA playbook
then:
  - the quill plays its greeting over the words Ask Clavia, above the docked composer
  - Ana sends a first message, and the greeting goes
  - read back: reopening the chat shows her message and no greeting
proof: none
```

```example
id: chat-thread.playbook-thread.x.an-earlier-chat-does-not-greet
rules: [chat-thread.playbook-thread.r.a-new-chat-greets]
case: n/a: a plain behaviour, not a case
states: []
given:
  - Ana has already asked for two changes in the DPA playbook's chat
when: Ana presses Edit with chat on the DPA playbook on a browser that remembers no chat for it
then:
  - her two changes and their replies open
  - no greeting is drawn, not even while her chat is being looked for
proof: none
```

```example
id: chat-thread.playbook-thread.x.one-conversation-for-each-playbook
rules: [chat-thread.playbook-thread.r.one-conversation-for-each-playbook]
case: n/a: a plain behaviour, not a case
states: []
given:
  - Ana has already opened the DPA playbook in conversation once and asked for two changes in it
when: Ana opens the DPA playbook from the list again and presses the control that changes it in conversation
then:
  - the same conversation opens, with her two changes and their replies still in it
  - History holds one conversation for the DPA playbook, not two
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
id: chat-thread.playbook-thread.x.an-archived-playbooks-chat-takes-no-message
rules: [chat-thread.playbook-thread.r.an-archived-playbooks-chat-takes-no-message]
case: locked
states: [obj-lb-playbook.s.archived]
given:
  - Ana owns the DPA playbook, whose chat she has worked in, and a Legal Admin has archived it
when: Ana opens the DPA playbook's chat, and the agent's reply in it starts obj-lb-playbook.lb-playbook-import-from-eb
then:
  - the conversation is read, with no box that takes a message and nothing to send
  - the box's place says This playbook is archived. Restore it to a draft to change it.
  - the import is skipped with the reason that it must be restored to a draft first
  - read back: the playbook's clauses, read again, are unchanged
proof: none
```

```example
id: chat-thread.playbook-thread.x.a-commenter-reads-and-cannot-send
rules: [chat-thread.playbook-thread.r.a-commenter-reads-and-cannot-send]
case: who-may
states: [obj-lb-playbook.s.live, obj-lb-playbook.s.draft]
given:
  - Ana owns the draft DPA playbook and shares the chat kept on it with Ben as a Commenter
when: Ben opens the DPA playbook's chat, and his browser sends a message to it by hand
then:
  - the conversation is read, with no box that takes a message and nothing to send
  - the box's place says You can comment on this playbook but not change it.
  - the hand-sent message is refused
  - read back: the playbook's clauses, read again, are unchanged
proof: none
```

```example
id: chat-thread.playbook-thread.x.the-canvas-writes-turns-nothing-draws
rules: [chat-thread.playbook-thread.r.the-canvas-writes-turns-nothing-draws]
case: n/a: a plain behaviour, not a case
states: []
given:
  - the DPA playbook has 25 clauses, and Ana owns it
when: Ana presses Edit with chat on the DPA playbook's canvas
then:
  - this browser's chat store gains one conversation named after the DPA playbook, with the two written turns
  - the screen draws the Clavia agent's chat, not those two turns
  - read back: opening the store conversation's row in the rail goes to /chat/pb-ses-dpa and draws the agent's chat again
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| chat-thread.playbook-thread~chat-thread.l.playbook | chat-thread.l.playbook | new-for-all | the playbook's key is put in the address when Edit with chat is pressed. The address names the playbook only; which chat opens is chosen apart from it | chat-thread.playbook-thread.r.the-address-names-the-playbook | today | see chat-thread.playbook-thread.r.the-address-names-the-playbook |
| chat-thread.playbook-thread~obj-lb-playbook.l.chat | obj-lb-playbook.l.chat | keep | the chat id the playbook keeps is read and left as it is; a playbook with none gets one from the first message of the new chat (obj-lb-playbook.save-chat-id) | chat-thread.playbook-thread.r.the-playbooks-chat-id-picks-the-chat | decided | see chat-thread.playbook-thread.r.the-playbooks-chat-id-picks-the-chat |

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| chat-thread.playbook-thread~chat-turn.s.running | chat-turn.s.running | keep | nothing is stopped: a reply still running in the playbook's chat goes on, and opening the chat again shows it as it stands | n/a: opening the chat writes nothing to it, and the agent's chat draws its own turns | today | fe:clavia/playbooks/PlaybookAgentThread.tsx "Nothing of the conversation is drawn here" |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| chat-thread.playbook-thread.k.same-time | same-time | obj-lb-playbook.save-chat-id.r.two-first-chats-at-once |
| chat-thread.playbook-thread.k.copy | copy | obj-lb-playbook.lb-playbook-duplicate.r.a-copy-starts-with-no-chat |
| chat-thread.playbook-thread.k.outside | outside | n/a: nothing leaves the app. The chat is the platform's own record in the same tenant |
| chat-thread.playbook-thread.k.who-may | who-may | chat-thread.r.only-the-starter-may-read-it |
| chat-thread.playbook-thread.k.time | time | n/a: the chat opens the moment the control is pressed, and nothing waits for a time |
| chat-thread.playbook-thread.k.deleted-link | deleted-link | obj-lb-playbook.save-chat-id.r.a-deleted-chat-clears-the-id |
| chat-thread.playbook-thread.k.empty-input | empty-input | n/a: Edit with chat takes no typed input; the first message is typed in the chat's own composer, which is chat-thread.ask |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| chat-thread.playbook-thread.t.edit-with-chat | screen.canvas.edit-with-chat | Open the conversation and change this | the agent's chat opens with the playbook beside it, and the agent edits that playbook | chat-thread.playbook-thread.r.the-address-names-the-playbook | yes |
| chat-thread.playbook-thread.t.archived-chat-box | screen.playbook-chat.composer | This playbook is archived. Restore it to a draft to change it. | drawn in the composer's place on an archived playbook's chat, which takes no message; the conversation above it is still read | chat-thread.playbook-thread.r.an-archived-playbooks-chat-takes-no-message | yes |
| chat-thread.playbook-thread.t.commenter-chat-box | screen.playbook-chat.composer | You can comment on this playbook but not change it. | drawn in the composer's place for a Commenter on a playbook that is not archived; comments are made on the playbook beside the chat | chat-thread.playbook-thread.r.a-commenter-reads-and-cannot-send | yes |

## 8. Open questions
None. The PM answered which chat a playbook opens (q.obj-lb-playbook-chat-id-stored,
q.obj-lb-playbook-chat-id-when-copied-or-gone, q.obj-lb-playbook-hand-over-and-the-chat). What is
left is code: no screen sends or reads the `chat_id` field yet, so
chat-thread.playbook-thread.r.today-each-browser-finds-the-chat still runs.
