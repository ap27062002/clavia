---
id: chat-thread.request-thread
kind: action
thing: chat-thread
verb: create
title: Start Submit with AI
who_may: [actor.requester, actor.lawyer]
started_from: [screen.intake-list.new-with-ai]
started_by: []
touches: [chat-thread.l.draft]
writes_fields: [chat-thread.f.id, chat-thread.f.title, chat-thread.f.meta, chat-thread.f.messages]
writes_history: []
edits_kinds: []
status: removed
old_ids: []
---

# Start Submit with AI

**This is not what Submit with AI does now.** Since LB-99, the Submit with AI control opens the
real Clavia Intake agent at `/assistant`
(`fe:clavia/intake/IntakeListScreen.tsx:272 "k === 'ai' ? navigate('/assistant')"`), under
[dec.2026-10-29.submit-with-ai-opens-the-agent](../../decisions/dec.2026-10-29.submit-with-ai-opens-the-agent.md).
The maker this page describes is still in the code, whole and uncalled
(`fe:clavia/chat/chatStore.ts:264 "requestThread: () => {"`) — no screen, hook or store reaches it
anywhere in the frontend source, and the comment above the old control says why it was left
(`fe:clavia/intake/IntakeListScreen.tsx:267 "It used to open a /chat thread whose request turn was a simulation"`).
This page is kept at `status: removed` as the record of what the simulated flow did, because a page
that leaves the book outright marks its change note half-applied for ever; the fuller working notes
are in `prd-work/notes/unreached-submit-with-ai-thread.md`, to be picked up the day a caller lands.

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/chat-thread-request-thread.md](../../answers/chat-thread-request-thread.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Somebody chooses Submit with AI on the Intake list and this is what happens first: an empty request
draft is made, a conversation is made whose handle is that draft's id behind the prefix that makes
the intake flow answer it, and the conversation opens with one written greeting and three written
ways to begin. Nothing runs yet. The request that is taking shape then sits in the canvas beside the
conversation from the moment it opens, and from then on every message in it is answered by the
intake flow (chat-thread.ask.r.dispatch-is-by-prefix).

What the flow goes on to do with the draft, and the request it finally adds, is part-4-requests'
work: the request record is obj-lb-request and the action that creates one is
obj-lb-request.lb-intake-create-request. This page writes only the conversation, which is this
part's.

## 2. Rules

#### chat-thread.request-thread.r.the-draft-comes-first-and-names-the-conversation · A draft is made, and its id becomes the conversation's handle
**When** somebody chooses Submit with AI, **the system shall** make an empty request draft, make a conversation whose handle is the prefix `rq-ses-` followed by that draft's id, put it in front of the list, and hand the handle back so the Intake list can open it.

```rule
id: chat-thread.request-thread.r.the-draft-comes-first-and-names-the-conversation
ears: event
uses: [chat-thread.f.id]
cases: []
states: []
status: today
decision: none
questions: []
examples: [chat-thread.request-thread.x.the-draft-comes-first-and-names-the-conversation]
proofs: []
sources:
  - fe:clavia/chat/chatStore.ts:265 "const draftId = useDraftStore.getState().create()"
  - fe:clavia/chat/chatStore.ts:266 "const id = `rq-ses-${draftId}`"
  - fe:clavia/intake/draftStore.ts:27 "const id = `request-draft-${Date.now().toString(36)}${++n}`"
```

The draft's id is the clock in base thirty-six and a counter, so two drafts made in the same
millisecond are still told apart, and the conversation inherits that. It is the only one of the six
handle shapes in this part that carries a pointer to something the conversation is about, which is
why chat-thread.l.draft is a link row and why everything after the prefix is read back out of the
handle in three separate places.

#### chat-thread.request-thread.r.it-opens-with-a-written-greeting-and-runs-nothing · The first reply is written, and no turn runs until somebody writes
**When** that conversation is made, **the system shall** put one reply in it that was written into the code, with three written ways to begin beside it, and **shall** start nothing — no step is drawn, no timer is set, and the draft is not read.

```rule
id: chat-thread.request-thread.r.it-opens-with-a-written-greeting-and-runs-nothing
ears: event
uses: [chat-thread.f.messages, chat-thread.f.title]
cases: []
states: []
status: today
decision: none
questions: []
examples: [chat-thread.request-thread.x.it-opens-with-a-written-greeting-and-runs-nothing]
proofs: []
sources:
  - fe:clavia/chat/chatStore.ts:275 "text: 'Tell me what you need from legal, in your own words. I will look up the counterparty and the deal, ask for anything that is missing, and build the request beside this chat before anything is sent.',"
  - fe:clavia/chat/chatStore.ts:276 "suggest: STARTS,"
  - fe:clavia/intake/requestDraft.ts:21 "export const STARTS = ["
  - fe:clavia/chat/chatStore.ts:269 "title: 'New request',"
```

The conversation is called New request until the intake flow works out a title for the draft and
writes it over the top (chat-thread.ask.r.the-intake-flow-renames-the-conversation), so a person
who starts two of these has two rows in History reading New request until they have said enough in
each for a title to be worked out.

## 3. Examples

```example
id: chat-thread.request-thread.x.the-draft-comes-first-and-names-the-conversation
rules: [chat-thread.request-thread.r.the-draft-comes-first-and-names-the-conversation]
case: n/a: a plain behaviour, not a case
states: []
given:
  - Roger is on the Intake list and opens the New Request menu
when: Roger chooses Submit with AI
then:
  - an empty draft exists, and the conversation that opens is named after it in its handle
  - the conversation is the first row of History
  - the request taking shape is in the column beside the conversation already, with nothing filled in
proof: none
```

```example
id: chat-thread.request-thread.x.it-opens-with-a-written-greeting-and-runs-nothing
rules: [chat-thread.request-thread.r.it-opens-with-a-written-greeting-and-runs-nothing]
case: n/a: a plain behaviour, not a case
states: []
given:
  - Roger has just chosen Submit with AI
when: Roger reads the conversation without typing anything
then:
  - one reply is there, offering to look up the counterparty and the deal and to ask for what is missing
  - three ways to begin are offered under it
  - no trace is shown and nothing is running, and the conversation is called New request
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| chat-thread.request-thread~chat-thread.l.draft | chat-thread.l.draft | new-for-all | the draft is made first and its id is written into the conversation's handle, so the two are joined from the start and the join never changes afterwards: no later action rewrites a handle, and nothing points an existing conversation at a different draft | chat-thread.request-thread.r.the-draft-comes-first-and-names-the-conversation | today | see chat-thread.request-thread.r.the-draft-comes-first-and-names-the-conversation |

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| chat-thread.request-thread~chat-turn.s.running | chat-turn.s.running | keep | a reply running in any other conversation goes on as it was, and the new conversation has nothing running in it: its one reply arrives finished and no timer is set | n/a: this action puts a finished reply in a new conversation and reads no turn of any other | today | fe:clavia/chat/chatStore.ts:242 "messages: [" |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| chat-thread.request-thread.k.same-time | same-time | n/a: two of these cannot collide. The draft's id carries the clock and a counter, so each gets its own, and each conversation goes in front of the list one at a time |
| chat-thread.request-thread.k.copy | copy | n/a: a conversation is never copied, and a draft is never copied either: the draft store has a create and a patch and nothing else |
| chat-thread.request-thread.k.outside | outside | n/a: nothing leaves the browser. The draft and the conversation are both written to stores in the page, and the Intake list is told nothing |
| chat-thread.request-thread.k.who-may | who-may | chat-thread.r.who-may |
| chat-thread.request-thread.k.time | time | n/a: both the draft and the conversation exist the moment the menu item is pressed; the waiting begins with the first message, under chat-thread.ask.r.the-pace-is-a-display-decision |
| chat-thread.request-thread.k.part-done | part-done | n/a: the draft and the conversation are made one line apart with nothing between them that can fail, so there is no half of this to be left behind. What a half-finished run of the flow afterwards leaves is chat-thread.ask.k.part-done |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| chat-thread.request-thread.t.submit-with-ai | screen.intake-list.new-with-ai | Say what you need in your own words, and Clavia fills in the request. | the words are read into the draft by the intake flow, which fills the request in the column beside the conversation. Nothing of it is written down, so neither the draft nor the request it becomes is there after a reload | chat-thread.r.nothing-is-stored | no |

## 8. Open questions
None of its own. What reaches it is chat-thread.r.a-conversation-is-kept: this action makes the one
conversation in the part that carries a pointer to something else, and today neither the
conversation nor the draft it points at outlives the visit. Keeping the conversation without keeping
the draft would leave a handle pointing at nothing, which is a thing the choice of store has to
answer for.
