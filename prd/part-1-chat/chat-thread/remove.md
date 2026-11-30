---
id: chat-thread.remove
kind: action
thing: chat-thread
verb: delete
title: Delete a conversation
feature: feat.chat-threads.scope.delete
who_may: [actor.lawyer, actor.requester]
started_from: [screen.title.delete]
started_by: []
touches: [chat-turn.l.artifact-thread, obj-lb-playbook.l.chat, legal-template.l.conversation, legal-review-chat.l.chat-thread]
writes_fields: []
writes_history: []
edits_kinds: []
status: draft
old_ids: []
---

# Delete a conversation

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/chat-thread-remove.md](../../answers/chat-thread-remove.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Delete at the foot of the conversation's title menu drops it out of the list, moves to the home
screen and says it is gone. Nothing asks first and nothing offers it back. Every turn in it goes
with it, including a reply still being drawn, whose remaining steps and answer then land nowhere.
What a delete does not need to do is last: nothing is kept, and the list starts empty at the next
reload. Until LB-625 the list started with five written sample conversations, and a deleted one was
back at the next reload (chat-thread.remove.r.a-seeded-conversation-comes-back, now removed).

## 2. Rules

#### chat-thread.remove.r.drops-it-and-leaves · The conversation goes, and the browser goes to the home screen
**When** somebody chooses Delete on a conversation, **the system shall** take it out of the list, move to the home screen, and say that the conversation has been deleted.

```rule
id: chat-thread.remove.r.drops-it-and-leaves
ears: event
uses: [chat-thread.f.id]
cases: []
states: []
status: today
decision: none
questions: []
examples: [chat-thread.remove.x.drops-it-and-leaves]
proofs: []
sources:
  - fe:clavia/chat/chatStore.ts "remove: (threadId) => set((s) => ({ threads: s.threads.filter((t) => t.id !== threadId) })),"
  - fe:clavia/chat/ThreadScreen.tsx "remove(thread.id)"
  - fe:clavia/chat/ThreadScreen.tsx "navigate('/')"
```

#### chat-thread.remove.r.nothing-asks-first · Nobody is asked, and nothing is offered back
**The system shall** delete a conversation as soon as the menu item is pressed, without asking anybody to confirm it, and **shall** offer no way of bringing it back — the message that says it is gone has nothing in it to undo with.

```rule
id: chat-thread.remove.r.nothing-asks-first
ears: ubiquitous
uses: [chat-thread.f.id]
cases: [who-may]
states: []
status: today
decision: none
questions: []
examples: [chat-thread.remove.x.nothing-asks-first]
proofs: []
sources:
  - fe:clavia/chat/ThreadScreen.tsx "run: () => {"
  - fe:clavia/chat/ThreadScreen.tsx "toast('Conversation deleted.')"
  - fe:clavia/chat/chatStore.ts "remove: (threadId) => set((s) => ({ threads: s.threads.filter((t) => t.id !== threadId) })),"
```

The item is marked as the dangerous one in its menu and carries a keyboard hint
(`fe:clavia/chat/ThreadScreen.tsx "danger: true,"`), so it is one press, from a menu that opens
on the conversation's own name, with the whole conversation behind it. Whether that should ask was not
asked as a product question here, because what came first was whether a conversation lives at all —
and it now does (chat-thread.r.a-conversation-is-kept). A conversation that did not survive a reload
could not be lost by a misplaced press in a way that mattered; one that does survive needs both a
confirmation and a way back, and this book has neither.

#### chat-thread.remove.r.takes-its-turns · Every turn goes with it, including one still running
**When** a conversation is deleted, **the system shall** take every turn in it away with it, and **shall** leave a reply that was still being drawn with nowhere to be drawn into — its remaining steps and its answer are worked out on their own timers, find no conversation under that handle, and are never shown or recorded anywhere.

```rule
id: chat-thread.remove.r.takes-its-turns
ears: event
uses: [chat-thread.f.messages, chat-turn.f.thinking]
cases: [part-done]
states: [chat-turn.s.running]
status: today
decision: none
questions: []
examples: [chat-thread.remove.x.takes-its-turns]
proofs: []
sources:
  - fe:clavia/chat/chatStore.ts "remove: (threadId) => set((s) => ({ threads: s.threads.filter((t) => t.id !== threadId) })),"
  - fe:clavia/chat/chatStore.ts "threads: s.threads.map((t) =>"
  - fe:clavia/chat/chatStore.ts "{ ...t, messages: t.messages.map((m, i) => (i === index && m.role === 'bot' ? patch(m) : m)) },"
```

No error is thrown and nothing is cancelled: each timer still fires, each one walks the list looking
for its conversation, finds none and writes nothing. So deleting a conversation in the middle of a
reply is safe for everything except the part of the flow that was reaching outside the turn — the
intake flow's request may already have been added and the playbook flow's version may already have
been bumped, and neither is undone (chat-thread.ask.k.part-done).

#### chat-thread.remove.r.a-seeded-conversation-comes-back · A deleted seed used to come back at the next reload
**When** one of the five written conversations was deleted, **the system shall** have taken it out of the list for as long as the tab was open, and **shall** have had it there again the next time the page loaded, because the list was built from the written seeds every time. (This is the superseded behaviour; see below.)

```rule
id: chat-thread.remove.r.a-seeded-conversation-comes-back
ears: event
uses: [chat-thread.f.id]
cases: [time]
states: []
status: removed
decision: none
questions: [q.chat-is-not-stored]
examples: [chat-thread.remove.x.a-seeded-conversation-comes-back]
proofs: []
sources:
  - fe:clavia/chat/chatStore.ts "threads: SEED_THREADS,"
  - fe:clavia/chat/sessions.ts "export const SEED_THREADS: Thread[] = ["
  - fe:clavia/chat/chatStore.ts "remove: (threadId) => set((s) => ({ threads: s.threads.filter((t) => t.id !== threadId) })),"
```

**This is not what the app does now.** LB-625 took the five written sample conversations out: the
list starts empty, so there is no written conversation for a delete to bring back
(chat-thread.r.history-shows-no-sample-conversations).

## 3. Examples

```example
id: chat-thread.remove.x.drops-it-and-leaves
rules: [chat-thread.remove.r.drops-it-and-leaves]
case: n/a: a plain behaviour, not a case
states: []
given:
  - Ana is reading a conversation she started this visit
when: Ana opens its title menu and chooses Delete
then:
  - the conversation is gone from History
  - she is on the home screen
  - a message says the conversation has been deleted
  - read back: the rail's History has no row for it, and its old address opens the page that says there is no conversation there
proof: none
```

```example
id: chat-thread.remove.x.nothing-asks-first
rules: [chat-thread.remove.r.nothing-asks-first]
case: who-may
states: []
given:
  - actor.link-guesser is Mo, who has the app open and no account of any kind
when: Mo opens any conversation's title menu and presses Delete
then:
  - it is gone at once, with nothing asked and nothing to press to bring it back
  - nobody but Mo is affected, because the list he deleted from is the one in his own page
  - read back: the conversation's old address opens the page that says there is no conversation there
proof: none
```

```example
id: chat-thread.remove.x.takes-its-turns
rules: [chat-thread.remove.r.takes-its-turns]
case: part-done
states: [chat-turn.s.running]
given:
  - Ana sent a message two seconds ago and its reply is on its first step, still running
when: Ana deletes that conversation before the answer lands
then:
  - the conversation and all of its turns are gone at once
  - the steps and the answer still due are worked out, find no conversation and are never shown
  - nothing goes wrong on screen, and no record of the lost answer is kept anywhere
  - read back: the rail's History has no row for it once the answer was due, and no reply turns up anywhere
proof: none
```

```example
id: chat-thread.remove.x.a-seeded-conversation-comes-back
rules: [chat-thread.remove.r.a-seeded-conversation-comes-back]
case: time
states: []
given:
  - this is the behaviour before LB-625, kept with its removed rule
  - History holds the five written conversations and one Ana started this visit
when: Ana deletes one written conversation and her own one, and then reloads the page
then:
  - both were gone from History, and both said they had been deleted
  - after the reload the written one is back, exactly as it was
  - her own one is not back, and neither is anything else she did this visit
  - read back: the rail's History after the reload holds the five written conversations and nothing else
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| chat-thread.remove~chat-turn.l.artifact-thread | chat-turn.l.artifact-thread | cascade | a turn whose card points back at this conversation is inside this conversation, so it goes with it: the card and the turn are deleted together and no card is left pointing at a conversation that has gone. The only card of this shape is the one the intake flow puts on its own replies, whose address is its own conversation | chat-thread.remove.r.takes-its-turns | today | see chat-thread.remove.r.takes-its-turns |
| chat-thread.remove~obj-lb-playbook.l.chat | obj-lb-playbook.l.chat | clear | when the deleted chat is the one a playbook keeps the id of, the playbook's chat id is cleared, so the next Edit with chat on it starts a new chat. This holds for every Delete of that chat: the one in its title menu and the one in a History row's menu (chat-thread.r.a-row-menu-pins-renames-and-deletes). Not built yet: the playbook keeps no chat id today (obj-lb-playbook.f.chat-id) | obj-lb-playbook.save-chat-id.r.a-deleted-chat-clears-the-id | decided | pm:answers.md "when the chat is deleted the id is cleared and the next Edit with chat starts a new one" |
| chat-thread.remove~legal-template.l.conversation | legal-template.l.conversation | clear | when the deleted chat is a template's conversation (or the conversation of several templates made in it), each template's link clears, the next Edit with Chat on it starts a new conversation as for a template with none (chat-thread.template-thread.r.a-template-with-no-conversation-gets-one), and its share list is kept on that new conversation. The chat's Delete in its title menu and in a History row's menu are the same delete | legal-template.r.a-deleted-conversation-clears-the-link | decided | pm:answers.md "the link clears; Edit with Chat starts a new conversation, as for a template with none, and the share list is kept on it" |
| chat-thread.remove~legal-review-chat.l.chat-thread | legal-review-chat.l.chat-thread | unknown | when the deleted chat holds one or more review tables, whether each table keeps working and gets a new chat on its next Edit with Chat, goes with the chat, or the delete is refused while the chat holds a table | q.legal-review-table-the-chat-is-deleted | unknown | see q.legal-review-table-the-chat-is-deleted |

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| chat-thread.remove~chat-turn.s.running | chat-turn.s.running | cascade | somebody waiting for a reply loses it with the conversation, and is given no sign that an answer was on its way: the timers fire into nothing and the message only says the conversation was deleted | chat-thread.remove.r.takes-its-turns | today | see chat-thread.remove.r.takes-its-turns |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| chat-thread.remove.k.same-time | same-time | n/a: one person, one menu, and the menu is on the conversation being read. Two deletes of the same conversation cannot happen, because the second press is on a page that has already gone to the home screen |
| chat-thread.remove.k.copy | copy | n/a: a conversation is never copied, so no copy of one survives a delete |
| chat-thread.remove.k.outside | outside | n/a: nothing leaves the browser. Nothing outside the page is told the conversation was deleted, because nothing outside the page knew it existed |
| chat-thread.remove.k.who-may | who-may | chat-thread.remove.r.nothing-asks-first |
| chat-thread.remove.k.time | time | chat-thread.remove.r.a-seeded-conversation-comes-back |
| chat-thread.remove.k.part-done | part-done | chat-thread.remove.r.takes-its-turns |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| chat-thread.remove.t.deleted | screen.title.delete | Conversation deleted. | true: every conversation in the list is one somebody started, and none comes back at the next reload | chat-thread.remove.r.drops-it-and-leaves | yes |

## 8. Open questions
None of its own, and one that should be opened by whoever builds the store. Today a delete is the
removal of a row from a list in one page. Once chat-thread.r.a-conversation-is-kept is built it
destroys something that was being kept, and nothing in this book says whether it should ask first,
whether there should be a way back, or whether a shared conversation may be deleted by the person
who started it while somebody else is reading it.
