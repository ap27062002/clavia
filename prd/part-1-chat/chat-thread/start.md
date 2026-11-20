---
id: chat-thread.start
kind: action
thing: chat-thread
verb: create
title: Start a conversation from a message
feature: feat.chat-flows.scope.one-surface
who_may: [actor.lawyer, actor.requester]
started_from: []
not_started_from:
  - screen.vault-page.ask-clavia: it started this action until the Vault was taken out. The Repository replaces the Vault (dec.2026-11-12.repository-replaces-vault) and has no Ask Clavia: pm:request-2026-11-12-repository.md "It goes with the Vault" (q.legal-repository-no-ask-clavia). An old vault address now opens the Repository list (`fe:App.tsx "an old /vault or /vault/:id link opens its list"`)
  - screen.vault-file.ask-clavia: it started this action until the Vault was taken out. The Repository replaces the Vault (dec.2026-11-12.repository-replaces-vault) and has no Ask Clavia: pm:request-2026-11-12-repository.md "It goes with the Vault" (q.legal-repository-no-ask-clavia). An old vault address now opens the Repository list (`fe:App.tsx "an old /vault or /vault/:id link opens its list"`)
  - screen.home-screen.send: it started this action until 2026-10-31. New Chat is now the Clavia agent through the platform's own copilot, which draws its own ask box and hands what is typed to the agent, so the greeting starts no conversation of the chat store (`fe:clavia/home/HomeScreen.tsx "<ClaviaCopilot"`)
  - screen.composer.send: the ask box is no longer drawn on the greeting, so the one place it is drawn in this part, under a conversation, sends to chat-thread.ask
  - screen.request-page.ask-clavia: it started this action until LB-81. The box now navigates to the real agent's own screen instead, carrying the typed question in the address and starting no conversation here (`fe:clavia/intake/RequestPage.tsx "/ask?q=${encodeURIComponent(t)}"`), which is chat-thread.start.r.a-request-page-ask-leaves-this-surface
started_by: []
touches: []
writes_fields: [chat-thread.f.id, chat-thread.f.title, chat-thread.f.meta, chat-thread.f.messages]
writes_history: []
edits_kinds: []
status: removed
old_ids: [chat-thread.start.r.a-request-page-ask-carries-the-request-in-front-of-it]
---

# Start a conversation from a message

**Nothing starts this action now.** Its last two controls, Ask Clavia on a vault and on one of its
files, went with the Vault: the Repository replaces it
([dec.2026-11-12.repository-replaces-vault](../../decisions/dec.2026-11-12.repository-replaces-vault.md)),
and the PM's answer to q.legal-repository-no-ask-clavia is pm:request-2026-11-12-repository.md "It goes with the Vault".
The store's maker is still in the code, whole and uncalled
(`fe:clavia/chat/chatStore.ts "start: (text) => {"`): no screen, hook or store in the frontend source
calls it (`f.chat-store-start-is-uncalled`). This page is kept at `status: removed` as the record of
what it did, as chat-thread.request-thread is. The one rule on it that was not about starting,
chat-thread.r.a-hidden-section-address-opens-new-chat, moved to [00-about.md](00-about.md) on
2026-11-14 (chg.2026-11-14.vault-ask-goes-with-the-vault).

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/chat-thread-start.md](../../answers/chat-thread-start.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
A first message is sent and a conversation comes into being around it: the message becomes its first
turn, the conversation goes to the front of the store's list, the browser moves to it, and the
assistant's turn begins. Since 2026-10-31 the rail's History does not list it
(chat-thread.r.history-lists-only-the-agents-conversations). **Since the Vault was taken out, no
control does this.** The last two were Ask Clavia on a vault and Ask Clavia on one file in it, and
they went with the Vault (dec.2026-11-12.repository-replaces-vault; the PM's answer to
q.legal-repository-no-ask-clavia is pm:request-2026-11-12-repository.md "It goes with the Vault").
The store's maker is still in the code, uncalled (`fe:clavia/chat/chatStore.ts "start: (text) => {"`).
The home screen's box did it until 2026-10-31; New Chat is now the Clavia agent through the
platform's own copilot (`fe:clavia/home/HomeScreen.tsx "New Chat: the Clavia agent, through the platform's own copilot."`),
so nothing a person types on the greeting reaches this action. A request page's own ask box did it
until LB-81, and now leaves this surface altogether
(chat-thread.start.r.a-request-page-ask-leaves-this-surface). The handle this action hands out carries
no flow prefix, so every conversation it makes is answered by the written planner
(chat-thread.ask.r.dispatch-is-by-prefix).

## 2. Rules

#### chat-thread.start.r.puts-the-message-first-and-then-runs · The message becomes the first turn, and the turn begins at once
**When** a conversation is started from a first message, **the system shall** put a new conversation at the front of the store's list with that message as its only turn, hand its handle back so the screen can open it, and begin the assistant's turn on it without waiting for anything else.

```rule
id: chat-thread.start.r.puts-the-message-first-and-then-runs
ears: event
uses: [chat-thread.f.messages, chat-thread.f.id]
cases: [outside]
states: []
status: today
decision: none
questions: []
examples: [chat-thread.start.x.puts-the-message-first-and-then-runs]
proofs: []
sources:
  - fe:clavia/chat/chatStore.ts "start: (text) => {"
  - fe:clavia/chat/chatStore.ts "run(id, text)"
```

#### chat-thread.start.r.the-handle-counts-up-and-starts-again · The handle is a number that starts again every time the app loads
**When** a conversation is started this way, **the system shall** name it `live-` and the next number from a counter that begins at zero each time the app is loaded, so the first conversation of every visit is `live-1` and the address of a conversation from an earlier visit names a different one.

```rule
id: chat-thread.start.r.the-handle-counts-up-and-starts-again
ears: event
uses: [chat-thread.f.id]
cases: [same-time]
states: []
status: today
decision: none
questions: [q.chat-is-not-stored]
examples: [chat-thread.start.x.the-handle-counts-up-and-starts-again]
proofs: []
sources:
  - fe:clavia/chat/chatStore.ts "let liveN = 0"
  - fe:clavia/chat/chatStore.ts "const id = `live-${++liveN}`"
```

Nothing collides inside one visit, because the counter only ever goes up. What the handle cannot do
is survive the visit: an address copied out of the bar and opened later names a conversation that
either is not there, which gives the empty page, or is a different one that happens to have taken
the same number. Both follow from chat-thread.r.nothing-is-stored, and both are things
chat-thread.r.a-conversation-is-kept now requires to stop happening — a counter that restarts cannot
name a conversation that outlives the visit, so whichever store is chosen has to hand out a handle
that does.

#### chat-thread.start.r.title-is-cut-at-38 · The name is the message, shortened on a word
**When** a conversation is started from a message, **the system shall** name it from that message with runs of blank space collapsed to one and its first letter put into upper case whatever its length, and **shall**, when the message runs past 38 characters, keep the first 38, cut back to the last space in them if there is one, and add an ellipsis.

```rule
id: chat-thread.start.r.title-is-cut-at-38
ears: event
uses: [chat-thread.f.title]
cases: []
states: []
status: today
decision: none
questions: []
examples: [chat-thread.start.x.title-is-cut-at-38]
proofs: []
sources:
  - fe:clavia/chat/planner.ts "const t = text.replace(/\s+/g, ' ').trim()"
  - fe:clavia/chat/planner.ts "const cut = t.length > 38 ? `${t.slice(0, 38).replace(/\s\S*$/, '')}…` : t"
  - fe:clavia/chat/planner.ts "return cut.charAt(0).toUpperCase() + cut.slice(1)"
```

Two parts of that are easy to get the wrong way round, and both are decided by where the work sits
rather than by any test. The upper-casing is on the line that returns the name, outside the test for
length, so a three-word message is capitalised too. And the part-word is dropped by cutting back to
blank space, so when the first 38 characters hold no space at all nothing is dropped and the name
ends in the middle of a word with an ellipsis after it.

The cut belongs to this action alone. A name typed by a person is not shortened
(chat-thread.rename.r.a-typed-name-is-not-cut), and a conversation made by another screen arrives
with a name that screen wrote.

#### chat-thread.start.r.a-request-page-ask-leaves-this-surface · An ask from a request page starts nothing here: it leaves for the agent's own screen
**When** somebody types a question in a request page's own box and presses Enter, **the system shall** start no conversation on this surface and **shall** move the browser to the request's own ask screen, putting the request's handle in the address and the words they typed in the address as well, so nothing of the question reaches this part — and **shall not** send the request's title anywhere, because the title is in no part of what it hands on.

```rule
id: chat-thread.start.r.a-request-page-ask-leaves-this-surface
ears: event
uses: [chat-thread.f.title, chat-thread.f.messages]
cases: []
states: []
status: today
decision: none
questions: []
examples: [chat-thread.start.x.a-request-page-ask-leaves-this-surface]
proofs: []
sources:
  - fe:clavia/intake/RequestPage.tsx "/ask?q=${encodeURIComponent(t)}"
  - fe:clavia/intake/RequestPage.tsx "It used to call `start(…)` and route to `/chat`"
  - fe:clavia/intake/RequestPage.tsx "onKeyDown={(e) => e.key === 'Enter' && askClavia()}"
```

**This rule used to say the opposite, and the behaviour moved rather than the line.** Until LB-81 the
box called `start(…)` with the request's handle and title in front of the typed words and opened
`/chat`, which is what the rule said and what its old id,
`chat-thread.start.r.a-request-page-ask-carries-the-request-in-front-of-it`, named. The code now says
in its own words why that went: `fe:clavia/intake/RequestPage.tsx "could not see this request at all"`.
The Enter key in the third source is the one half that did not move: the same keypress still sends
the box, it simply sends it somewhere else. That is what makes this a behaviour change and not a
line that slid down the file, and it is why the citation was not re-pointed at a lookalike call.

**Nothing of the request rides in front of the question any more.** The handle is a segment of the
address and the title is nowhere at all, so the two values the old rule carried into the first turn
have become one value in a URL path and one value dropped. What stayed true is that nothing is
written on the request: the request's own timeline still never learns that anybody asked, and that is
now because the question leaves this part entirely rather than because it became words in a turn.

Where it goes is part-4-requests': the screen behind `/intake/<request key>/ask` is the real Clavia
agent's, under dec.2026-10-29.submit-with-ai-opens-the-agent, and this part defines no control on it.

## 3. Examples

```example
id: chat-thread.start.x.puts-the-message-first-and-then-runs
rules: [chat-thread.start.r.puts-the-message-first-and-then-runs]
case: outside
states: []
given:
  - Ana has started no conversation this visit
when: a conversation is started with her message "Summarise the Acme Corp NDA."
then:
  - a new conversation is made, and the rail's History does not list it
  - its only turn is in Ana's own bubble, with that message
  - the browser is on that conversation and its reply has already started
  - nothing left the browser, and no record anywhere outside the page changed
  - read back: opening the conversation's address again, in the same visit, shows her turn and its reply
proof: none
```

```example
id: chat-thread.start.x.the-handle-counts-up-and-starts-again
rules: [chat-thread.start.r.the-handle-counts-up-and-starts-again]
case: same-time
states: []
given:
  - Ana has started two conversations this visit, so they are live-1 and live-2
  - she copies the address of live-2 and sends it to Roger
when: Ana reloads the page, starts one conversation, and Roger opens the address she sent
then:
  - Ana's new conversation is live-1 again, and it is not the one she had before
  - Roger's page says there is no conversation there
  - if Roger had started one conversation of his own first, the address would have opened his, under the same name
  - read back: the address bar of Ana's new conversation reads /chat/live-1
proof: none
```

```example
id: chat-thread.start.x.title-is-cut-at-38
rules: [chat-thread.start.r.title-is-cut-at-38]
case: n/a: a plain behaviour, not a case
states: []
given:
  - Ana has started no conversation this visit
when: one conversation is started with "Summarise what is in the Acme Corp vault." and then one with "Summarise what is in the HR vault."
then:
  - the first conversation is named "Summarise what is in the Acme Corp…", because its message runs past 38 characters
  - the part-word that the cut landed in the middle of is not shown, because there was a space to cut back to
  - the second is named "Summarise what is in the HR vault.", whole, because its message is 34 characters
  - read back: each conversation's header shows its name, when it is opened again by its address
proof: none
```

```example
id: chat-thread.start.x.a-request-page-ask-leaves-this-surface
rules: [chat-thread.start.r.a-request-page-ask-leaves-this-surface]
case: n/a: a plain behaviour, not a case
states: []
given:
  - Roger is reading request REQ-149, titled Review Acme's redline of our MSA
  - Roger started two conversations earlier in the visit, so the store holds two
when: Roger types "what is still open?" in the page's ask box and presses Enter
then:
  - no conversation is made: the store still holds the same two, and nothing on this surface has his question
  - the browser is on REQ-149's own ask screen, whose address holds REQ-149 and the words he typed
  - the request's title is in none of it, so the one thing the page knew that the address cannot carry is dropped
  - nothing is written on REQ-149, and its timeline does not record that he asked
proof: none
```

## 4. Ripple
None: this action changes no link. A conversation it makes stores no id of any other record, and
nothing else points at it until a reply in it produces a card.

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| chat-thread.start~chat-turn.s.running | chat-turn.s.running | keep | a reply still running in some other conversation is left exactly as it was: its timers go on firing against their own conversation and their own position in it, and the new conversation starts a reply of its own beside them | n/a: nothing in this action reads or writes another conversation's turns; the write it makes puts a conversation in front of the list and touches no turn in any other | today | fe:clavia/chat/chatStore.ts "threads: [{ id, title: titleFor(text), meta: 'now', messages: [{ role: 'user', text }] }, ...s.threads]" |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| chat-thread.start.k.same-time | same-time | chat-thread.start.r.the-handle-counts-up-and-starts-again |
| chat-thread.start.k.copy | copy | n/a: a conversation is never copied, so there is nothing to carry over |
| chat-thread.start.k.outside | outside | chat-thread.start.x.puts-the-message-first-and-then-runs |
| chat-thread.start.k.who-may | who-may | chat-thread.r.only-the-starter-may-read-it |
| chat-thread.start.k.time | time | n/a: the conversation exists the moment the message is sent; what takes time afterwards is the reply, which is chat-thread.ask.r.the-pace-is-a-display-decision |
| chat-thread.start.k.input-while-busy | input-while-busy | n/a: the start writes the new conversation into the browser store and navigates in the same tick, so it has no call of its own to be busy during. The reply that then runs inside the new conversation is chat-thread.ask's, and what a second message meets while it runs is that action's input-while-busy row |

## 7. Screen text that must match
None: no control starts this action since the Vault's two Ask Clavia controls went with the Vault
(dec.2026-11-12.repository-replaces-vault), so it shows no words of its own.

## 8. Open questions
None of its own. q.chat-model-picker-does-nothing, on chat-thread/ask.md, used to reach this action
through the home screen's box; no control starts this action now, so it reaches it no longer. The one thing
that still reaches it is settled rather than open:
chat-thread.r.a-conversation-is-kept requires the handle this action hands out to mean something
after the visit, which the counter it uses today cannot do.

