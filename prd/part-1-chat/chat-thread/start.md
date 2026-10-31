---
id: chat-thread.start
kind: action
thing: chat-thread
verb: create
title: Start a conversation from a message
who_may: [actor.lawyer, actor.requester]
started_from: [screen.home-screen.send, screen.composer.send, screen.vault-page.ask-clavia, screen.vault-file.ask-clavia]
not_started_from:
  - screen.request-page.ask-clavia: it started this action until LB-81. The box now navigates to the real agent's own screen instead, carrying the typed question in the address and starting no conversation here (`fe:clavia/intake/RequestPage.tsx:1215 "/ask?q=${encodeURIComponent(t)}"`), which is chat-thread.start.r.a-request-page-ask-leaves-this-surface
started_by: []
touches: []
writes_fields: [chat-thread.f.id, chat-thread.f.title, chat-thread.f.meta, chat-thread.f.messages]
writes_history: []
edits_kinds: []
status: draft
old_ids: [chat-thread.start.r.a-request-page-ask-carries-the-request-in-front-of-it]
---

# Start a conversation from a message

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/chat-thread-start.md](../../answers/chat-thread-start.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Somebody sends a first message and a conversation comes into being around it: the message becomes
its first turn, the conversation goes to the top of History, the browser moves to it, and the
assistant's turn begins. Four controls do this, on two screens — the home screen's box, the composer
inside a conversation, and Ask Clavia on a vault or on one file in it — and the last two compose the
message themselves rather than taking what somebody typed. A fifth did until LB-81: a request page's
own ask box, which now leaves this surface altogether
(chat-thread.start.r.a-request-page-ask-leaves-this-surface). The handle this action hands out carries
no flow prefix, so every conversation it makes is answered by the written planner
(chat-thread.ask.r.dispatch-is-by-prefix).

## 2. Rules

#### chat-thread.start.r.puts-the-message-first-and-then-runs · The message becomes the first turn, and the turn begins at once
**When** somebody sends a first message from the home screen, a request page or a vault, **the system shall** put a new conversation at the top of History with that message as its only turn, hand its handle back so the screen can open it, and begin the assistant's turn on it without waiting for anything else.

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
  - fe:clavia/chat/chatStore.ts:253 "start: (text) => {"
  - fe:clavia/chat/chatStore.ts:257 "run(id, text)"
  - fe:clavia/home/HomeScreen.tsx:22 "void navigate(`/chat/${start(text)}`)"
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
  - fe:clavia/chat/chatStore.ts:60 "let liveN = 0"
  - fe:clavia/chat/chatStore.ts:254 "const id = `live-${++liveN}`"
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
  - fe:clavia/chat/planner.ts:234 "const t = text.replace(/\s+/g, ' ').trim()"
  - fe:clavia/chat/planner.ts:235 "const cut = t.length > 38 ? `${t.slice(0, 38).replace(/\s\S*$/, '')}…` : t"
  - fe:clavia/chat/planner.ts:236 "return cut.charAt(0).toUpperCase() + cut.slice(1)"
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
  - fe:clavia/intake/RequestPage.tsx:1215 "/ask?q=${encodeURIComponent(t)}"
  - fe:clavia/intake/RequestPage.tsx:1202 "It used to call `start(…)` and route to `/chat`"
  - fe:clavia/intake/RequestPage.tsx:2113 "onKeyDown={(e) => e.key === 'Enter' && askClavia()}"
```

**This rule used to say the opposite, and the behaviour moved rather than the line.** Until LB-81 the
box called `start(…)` with the request's handle and title in front of the typed words and opened
`/chat`, which is what the rule said and what its old id,
`chat-thread.start.r.a-request-page-ask-carries-the-request-in-front-of-it`, named. The code now says
in its own words why that went: `fe:clavia/intake/RequestPage.tsx:1203 "could not see this request at all"`.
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

#### chat-thread.start.r.a-vault-ask-sends-a-sentence-nobody-typed · Ask Clavia on a vault sends a question the app wrote
**When** somebody presses Ask Clavia on a vault or on one of its files, **the system shall** send a question composed from that vault's or that file's name, which is the whole of the first turn, because neither control gives anybody anywhere to type.

```rule
id: chat-thread.start.r.a-vault-ask-sends-a-sentence-nobody-typed
ears: event
uses: [chat-thread.f.messages]
cases: []
states: []
status: today
decision: none
questions: []
examples: [chat-thread.start.x.a-vault-ask-sends-a-sentence-nobody-typed]
proofs: []
sources:
  - fe:clavia/vault/VaultPage.tsx:28 "return (v: Vault, f?: VaultFile) => navigate(`/chat/${start(f ? `What does ${f.name} say, and what should I watch for?` : `Summarise what is in the ${v.name} vault.`)}`)"
  - fe:clavia/vault/VaultPage.tsx:293 "onClick={() => ask(v)}>"
  - fe:clavia/vault/VaultPage.tsx:327 "{ label: 'Ask Clavia', onSelect: (f) => ask(v, f) },"
```

Both sentences then go to the written planner like any other message, so the vault's name decides
nothing: neither of the two matches any plan unless the name happens to carry one of the planner's
words, and the file's own contents are never read.

## 3. Examples

```example
id: chat-thread.start.x.puts-the-message-first-and-then-runs
rules: [chat-thread.start.r.puts-the-message-first-and-then-runs]
case: outside
states: []
given:
  - Ana is on the home screen with the five seeds in History
when: Ana types "Where does Acme's cap land?" and presses send
then:
  - a new conversation is the first row of History
  - its only turn is Ana's own message, with the words she typed
  - the browser is on that conversation and its reply has already started
  - nothing left the browser, and no record anywhere outside the page changed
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
proof: none
```

```example
id: chat-thread.start.x.title-is-cut-at-38
rules: [chat-thread.start.r.title-is-cut-at-38]
case: n/a: a plain behaviour, not a case
states: []
given:
  - Ana is on the home screen
when: Ana sends "what do we give away on termination for convenience in the Acme MSA?"
then:
  - the conversation is named "What do we give away on termination…"
  - the part-word that the cut landed in the middle of is not shown, because there was a space to cut back to
  - the same message sent as "what do we give" with four spaces between the words is named "What do we give", with single spaces and a capital W even though it was never cut
  - a single 50-character word with no space in it is named by its first 38 characters and an ellipsis, part-word and all
proof: none
```

```example
id: chat-thread.start.x.a-request-page-ask-leaves-this-surface
rules: [chat-thread.start.r.a-request-page-ask-leaves-this-surface]
case: n/a: a plain behaviour, not a case
states: []
given:
  - Roger is reading request REQ-149, titled Review Acme's redline of our MSA
  - Roger has two conversations in History from earlier in the visit
when: Roger types "what is still open?" in the page's ask box and presses Enter
then:
  - no conversation is made: History still holds the same two rows, and nothing on this surface has his question
  - the browser is on REQ-149's own ask screen, whose address holds REQ-149 and the words he typed
  - the request's title is in none of it, so the one thing the page knew that the address cannot carry is dropped
  - nothing is written on REQ-149, and its timeline does not record that he asked
proof: none
```

```example
id: chat-thread.start.x.a-vault-ask-sends-a-sentence-nobody-typed
rules: [chat-thread.start.r.a-vault-ask-sends-a-sentence-nobody-typed]
case: n/a: a plain behaviour, not a case
states: []
given:
  - Ana is looking at the Acme Corp vault, which holds a file named `Acme redline – MSA v3.docx`
when: Ana presses Ask Clavia on the vault, and then on that one file
then:
  - the first conversation opens with a message asking for a summary of what is in the Acme Corp vault
  - the second opens with a message asking what that file says and what to watch for
  - neither message is anything Ana typed, and neither reads the file
proof: none
```

## 4. Ripple
None: this action changes no link. A conversation it makes stores no id of any other record, and
nothing else points at it until a reply in it produces a card.

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| chat-thread.start~chat-turn.s.running | chat-turn.s.running | keep | a reply still running in some other conversation is left exactly as it was: its timers go on firing against their own conversation and their own position in it, and the new conversation starts a reply of its own beside them | n/a: nothing in this action reads or writes another conversation's turns; the write it makes puts a conversation in front of the list and touches no turn in any other | today | fe:clavia/chat/chatStore.ts:256 "threads: [{ id, title: titleFor(text), meta: 'now', messages: [{ role: 'user', text }] }, ...s.threads]" |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| chat-thread.start.k.same-time | same-time | chat-thread.start.r.the-handle-counts-up-and-starts-again |
| chat-thread.start.k.copy | copy | n/a: a conversation is never copied, so there is nothing to carry over |
| chat-thread.start.k.outside | outside | chat-thread.start.x.puts-the-message-first-and-then-runs |
| chat-thread.start.k.who-may | who-may | chat-thread.r.who-may |
| chat-thread.start.k.time | time | n/a: the conversation exists the moment the message is sent; what takes time afterwards is the reply, which is chat-thread.ask.r.the-pace-is-a-display-decision |
| chat-thread.start.k.input-while-busy | input-while-busy | n/a: the start writes the new conversation into the browser store and navigates in the same tick, so it has no call of its own to be busy during. The reply that then runs inside the new conversation is chat-thread.ask's, and what a second message meets while it runs is that action's input-while-busy row |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| chat-thread.start.t.home-placeholder | screen.home-screen.send | Ask anything, or hand over a piece of work… | anything may be asked, and eight written plans plus one written fallback are what answers; no work is handed over to anything, because nothing is called | chat-thread.ask.r.the-plan-is-the-first-written-one-that-matches | no |
| chat-thread.start.t.vault-ask-clavia | screen.vault-page.ask-clavia | Ask Clavia | nothing is asked of the person: the question is composed from the vault's name and sent, and the vault's files are not read | chat-thread.start.r.a-vault-ask-sends-a-sentence-nobody-typed | no |

## 8. Open questions
None of its own. One question still reaches this action — q.chat-model-picker-does-nothing, on
chat-thread/ask.md, which decides whether the model chosen in the box before sending ever reaches
the turn. The other thing that reaches it is now settled rather than open:
chat-thread.r.a-conversation-is-kept requires the handle this action hands out to mean something
after the visit, which the counter it uses today cannot do.
