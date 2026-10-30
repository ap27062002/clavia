# Submit with AI: the chat thread nothing opens any more

Not part of the book. One finished action page is held here whole, so that it can be put back into
`prd/` word for word on the day a caller lands.

## Why it is not a book page

`write-prd`'s action-page-writer card is plain about it: if an action has no start, stop, write it in
your notes, and do not write the page. Check `K13` enforces the same thing from the other end — an
action page has to be started by a screen control, a kind, an actor or another action. Nothing starts
this one.

This is the same third state as the two unreached Legal Intake automations in
[uncalled-legal-automations.md](uncalled-legal-automations.md): built code that no person and no
other code can reach. It arrived at that state by a different road. Those two never had a caller;
this one had exactly one and lost it on 2026-10-29.

Verified on 2026-10-30, three ways, and the three agree:

1. The one control that opened it no longer does. `fe:clavia/intake/IntakeListScreen.tsx:251` is now
   `onPick={(k) => (k === 'ai' ? navigate('/assistant') : setForm(true))}`, and the comment above it
   says what changed and why: `fe:clavia/intake/IntakeListScreen.tsx:245` "Submit with AI opens the
   Clavia Intake agent (LB-99, dec.2026-10-29.submit-with-ai-opens-the-agent)", and
   `:246` "It used to open a /chat thread whose request turn was a simulation".
2. `requestThread()` has no caller anywhere in `app/src`. A grep of the whole frontend source for the
   name returns two hits and both are its own definition: `fe:clavia/chat/chatStore.ts:36`, the
   method on the store's interface, and `fe:clavia/chat/chatStore.ts:235`, the body. No screen, no
   hook, no test and no other store calls it.
3. There is no second way to reach the conversation it made. The handle it hands out is `rq-ses-`
   plus a draft id, the draft store hands out no id any other way
   (`fe:clavia/intake/draftStore.ts:27`), and nothing else in the app writes a conversation with that
   prefix: the other five makers write `live-`, `tpl-ses-`, `pb-ses-`, `ses-` and the seeds. An
   address typed by hand reaches a prefix with no draft behind it, which is the empty panel
   (`fe:clavia/intake/RequestArtifact.tsx:44` "This request draft is gone."), not this action.

The code of the simulated turn is left in place on purpose; the decision says so
(`prd/decisions/dec.2026-10-29.submit-with-ai-opens-the-agent.md`, section 3: the simulated request
turn "is no longer reached from Intake; its code is left in place for a separate clean-up, since
other chats share the store"). So `ours: no-code-yet` would be false here, exactly as it was for the
two automations, and `status: removed` would be false too: the action is not a behaviour the product
retired and kept a record of, it is a write that still exists with its door taken away.

**No not-written row is owed for it.** The not-written table on `prd/part-0-front/features.md` is
keyed by inventory id, and the chat part has no inventory rows at all: `prd-work/inventory.json` lists
no action and no screen control under `chat-thread` or `canvas`, because the unifyapps reader reads
objects and automations and this part is a browser-only surface. `INV2` therefore never asked for
this page and does not ask for a row in its place.

## What the page below is worth

It is an accurate reading of the simulated request turn as it stands in `chatStore.ts` today, and
nothing in it was guessed. When a caller lands, the page needs three changes and no more: a
`started_from` naming the new control, the control itself on the part's screens page, and the matching
`create` row back in the Actions table on `prd/part-1-chat/chat-thread/00-about.md`. The rules,
examples, ripple row, part-way row, other cases and screen-text row below stand as written.

Two things it carries that must not be lost on the way back in:

- **The handle is the only one of the six that points at another thing.** That is why
  `chat-thread.l.draft` is a link row on the thing page, and why everything after the `rq-ses-`
  prefix is read back out of the handle in three separate places. With this page out of the book,
  that link has no writer.
- **It is the one maker whose conversation was answered by the intake flow.** With nothing making an
  `rq-ses-` handle, the intake branch of `chat-thread.ask.r.dispatch-is-by-prefix` and the whole of
  `canvas.open-request` are unreachable as well. Both pages stay in the book, because their code and
  their dispatch are untouched; what changed is that nothing opens the door in front of them. That is
  `f.chat-intake-flow-in-the-master-chat-has-no-door` in `findings.md`.

---

# Held page: prd/part-1-chat/chat-thread/request-thread.md

Removed from the book on 2026-10-30. Word for word below, as it stood before LB-99. Two things on it
are no longer true and are left as they were so the page can be read as one piece: its
`started_from` names `screen.intake-list.new-with-ai`, which no longer opens a conversation, and the
fourth source of its first rule quotes `IntakeListScreen.tsx:219 "run: () => navigate(/chat/...)"`,
a line the merge of 2026-10-29 replaced. Both must be rewritten against whatever control lands, not
restored as they are.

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
status: draft
old_ids: []
---

# Start Submit with AI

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
  - fe:clavia/chat/chatStore.ts:236 "const draftId = useDraftStore.getState().create()"
  - fe:clavia/chat/chatStore.ts:237 "const id = `rq-ses-${draftId}`"
  - fe:clavia/intake/draftStore.ts:27 "const id = `request-draft-${Date.now().toString(36)}${++n}`"
  - fe:clavia/intake/IntakeListScreen.tsx:219 "run: () => navigate(`/chat/${requestThread()}`)"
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
  - fe:clavia/chat/chatStore.ts:246 "text: 'Tell me what you need from legal, in your own words. I will look up the counterparty and the deal, ask for anything that is missing, and build the request beside this chat before anything is sent.',"
  - fe:clavia/chat/chatStore.ts:247 "suggest: STARTS,"
  - fe:clavia/intake/requestDraft.ts:21 "export const STARTS = ["
  - fe:clavia/chat/chatStore.ts:240 "title: 'New request',"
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
