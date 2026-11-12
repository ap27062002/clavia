---
id: chat-thread.start
kind: action
thing: chat-thread
verb: create
title: Start a conversation from a message
feature: feat.chat-flows.scope.one-surface
who_may: [actor.lawyer, actor.requester]
started_from: [screen.vault-page.ask-clavia, screen.vault-file.ask-clavia]
not_started_from:
  - screen.home-screen.send: it started this action until 2026-10-31. New Chat is now the Clavia agent through the platform's own copilot, which draws its own ask box and hands what is typed to the agent, so the greeting starts no conversation of the chat store (`fe:clavia/home/HomeScreen.tsx "<ClaviaCopilot"`)
  - screen.composer.send: the ask box is no longer drawn on the greeting, so the one place it is drawn in this part, under a conversation, sends to chat-thread.ask
  - screen.request-page.ask-clavia: it started this action until LB-81. The box now navigates to the real agent's own screen instead, carrying the typed question in the address and starting no conversation here (`fe:clavia/intake/RequestPage.tsx "/ask?q=${encodeURIComponent(t)}"`), which is chat-thread.start.r.a-request-page-ask-leaves-this-surface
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
A first message is sent and a conversation comes into being around it: the message becomes its first
turn, the conversation goes to the front of the store's list, the browser moves to it, and the
assistant's turn begins. Since 2026-10-31 the rail's History does not list it
(chat-thread.r.history-lists-only-the-agents-conversations), and asking a vault the same thing again
goes back to it instead of starting another
(chat-thread.start.r.the-same-vault-question-reopens-its-conversation). **Since 2026-10-31 only two controls do this, both on a vault**: Ask Clavia on the vault and
Ask Clavia on one file in it, and both compose the message themselves rather than taking what somebody
typed. The home screen's box did it until then; New Chat is now the Clavia agent through the
platform's own copilot (`fe:clavia/home/HomeScreen.tsx "New Chat: the Clavia agent, through the platform's own copilot."`),
so nothing a person types on the greeting reaches this action. A request page's own ask box did it
until LB-81, and now leaves this surface altogether
(chat-thread.start.r.a-request-page-ask-leaves-this-surface). The handle this action hands out carries
no flow prefix, so every conversation it makes is answered by the written planner
(chat-thread.ask.r.dispatch-is-by-prefix).

## 2. Rules

#### chat-thread.start.r.a-hidden-section-address-opens-new-chat · An address in a section hidden this phase opens New Chat
**When** the browser opens an address in a section hidden this phase (Templates, Agents, Vault, Contracts or Projects: the section's own page or any page under it), typed, bookmarked or returned to after sign-in, **the system shall** open New Chat at `/` in its place, so nobody lands on a page the menu hides; the sections not hidden (New Chat, a conversation, History, Playbooks, Intake and a request, Review, Settings) **shall** open as addressed, including after sign-in. Sign-in's return to the address someone started from is unchanged. A section that comes back into scope opens as addressed again.

```rule
id: chat-thread.start.r.a-hidden-section-address-opens-new-chat
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.chat-thread-start-hidden-section-address]
examples: [chat-thread.start.x.nishtha-signs-in-on-a-contracts-address]
proofs: []
sources:
  - pm:answers.md "an address in a section hidden this phase opens New Chat"
```

#### chat-thread.start.r.puts-the-message-first-and-then-runs · The message becomes the first turn, and the turn begins at once
**When** somebody presses Ask Clavia on a vault or on one of its files, **the system shall** put a new conversation at the front of the store's list with the message that control composes as its only turn, hand its handle back so the screen can open it, and begin the assistant's turn on it without waiting for anything else.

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
  - fe:clavia/vault/VaultPage.tsx "navigate(`/chat/${asked ? asked.id : start(question)}`)"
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
  - fe:clavia/vault/VaultPage.tsx "const question = f ? `What does ${f.name} say, and what should I watch for?` : `Summarise what is in the ${v.name} vault.`"
  - fe:clavia/vault/VaultPage.tsx "onClick={() => ask(v)}>"
  - fe:clavia/vault/VaultPage.tsx "{ label: 'Ask Clavia', onSelect: (f) => ask(v, f) },"
```

Both sentences then go to the written planner like any other message, so the vault's name decides
nothing: neither of the two matches any plan unless the name happens to carry one of the planner's
words, and the file's own contents are never read.

#### chat-thread.start.r.the-same-vault-question-reopens-its-conversation · Asking a vault the same thing again goes back to the first conversation
**When** somebody presses Ask Clavia on a vault or a file whose composed question already opens a conversation of this visit, **the system shall** open that conversation and start no new one.

```rule
id: chat-thread.start.r.the-same-vault-question-reopens-its-conversation
ears: event
uses: [chat-thread.f.id, chat-thread.f.messages]
cases: []
states: []
status: today
decision: none
questions: []
examples: [chat-thread.start.x.the-same-vault-question-reopens-its-conversation]
proofs: []
sources:
  - fe:clavia/vault/VaultPage.tsx "const asked = useChatStore.getState().threads.find((t) => t.id.startsWith('live-') && t.messages[0]?.role === 'user' && t.messages[0].text === question)"
  - fe:clavia/vault/VaultPage.tsx "navigate(`/chat/${asked ? asked.id : start(question)}`)"
```

Added on 2026-10-31 with the History parity pass, because the rail stopped listing this store's
conversations and this ask was left with no other way back into one it made. The match is on the
first message's exact words, so a conversation counts as the same only while the vault's or the
file's name is unchanged, and a conversation renamed since still matches. Nothing outlives a reload:
after one, the store is empty again and the ask starts a new one. The PM
did not ask for this; it is the code's call (`f.vault-ask-reopens-by-question`).

## 3. Examples

```example
id: chat-thread.start.x.puts-the-message-first-and-then-runs
rules: [chat-thread.start.r.puts-the-message-first-and-then-runs]
case: outside
states: []
given:
  - Ana is on the Acme Corp vault, and has not asked it anything this visit
when: Ana presses Ask Clavia in the vault's header
then:
  - a new conversation is made, and the rail's History does not list it
  - its only turn is in Ana's own bubble, asking for a summary of what is in the Acme Corp vault
  - the browser is on that conversation and its reply has already started
  - nothing left the browser, and no record anywhere outside the page changed
  - read back: Ana goes back to the vault and presses Ask Clavia again, and the same conversation opens with her turn and its reply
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
  - Ana can see two vaults, Acme Corp and HR
when: Ana presses Ask Clavia on the Acme Corp vault, and then on the HR vault
then:
  - the first conversation is named "Summarise what is in the Acme Corp…", because its message runs past 38 characters
  - the part-word that the cut landed in the middle of is not shown, because there was a space to cut back to
  - the second is named "Summarise what is in the HR vault.", whole, because its message is 34 characters
  - read back: each conversation's header shows its name, when it is opened again by pressing the same Ask Clavia
proof: none
```

```example
id: chat-thread.start.x.a-request-page-ask-leaves-this-surface
rules: [chat-thread.start.r.a-request-page-ask-leaves-this-surface]
case: n/a: a plain behaviour, not a case
states: []
given:
  - Roger is reading request REQ-149, titled Review Acme's redline of our MSA
  - Roger asked a vault two things earlier in the visit, so the store holds two conversations
when: Roger types "what is still open?" in the page's ask box and presses Enter
then:
  - no conversation is made: the store still holds the same two, and nothing on this surface has his question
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
  - read back: pressing each Ask Clavia again opens its conversation, with its composed message as its first turn
proof: none
```

```example
id: chat-thread.start.x.the-same-vault-question-reopens-its-conversation
rules: [chat-thread.start.r.the-same-vault-question-reopens-its-conversation]
case: n/a: a plain behaviour, not a case
states: []
given:
  - Ana pressed Ask Clavia on the Acme Corp vault an hour ago, renamed that conversation Acme summary, and went on to other work
when: she comes back to the vault and presses Ask Clavia again
then:
  - the browser opens the Acme summary conversation, with its turns as she left them
  - no new conversation is made, and no new reply starts
  - read back: the address bar holds the same handle as the first time
proof: none
```

```example
id: chat-thread.start.x.nishtha-signs-in-on-a-contracts-address
rules: [chat-thread.start.r.a-hidden-section-address-opens-new-chat]
case: n/a: a plain behaviour, not a case
states: []
given:
  - Nishtha's session has ended, and the last address she had open was Contracts' New Request page, `/requests/new`
when: she opens the app at that address and signs in
then:
  - New Chat opens, at `/`, and not the Contracts page
  - read back: the address bar reads `/`; opening `/intake/RQ-1` or `/playbooks` the same way opens that page as addressed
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
| chat-thread.start.k.who-may | who-may | chat-thread.r.who-may |
| chat-thread.start.k.time | time | n/a: the conversation exists the moment the message is sent; what takes time afterwards is the reply, which is chat-thread.ask.r.the-pace-is-a-display-decision |
| chat-thread.start.k.input-while-busy | input-while-busy | n/a: the start writes the new conversation into the browser store and navigates in the same tick, so it has no call of its own to be busy during. The reply that then runs inside the new conversation is chat-thread.ask's, and what a second message meets while it runs is that action's input-while-busy row |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| chat-thread.start.t.vault-ask-clavia | screen.vault-page.ask-clavia | Ask Clavia | nothing is asked of the person: the question is composed from the vault's name and sent, and the vault's files are not read | chat-thread.start.r.a-vault-ask-sends-a-sentence-nobody-typed | no |

## 8. Open questions
None of its own. q.chat-model-picker-does-nothing, on chat-thread/ask.md, used to reach this action
through the home screen's box; neither Ask Clavia has a box, so it reaches it no longer. The one thing
that still reaches it is settled rather than open:
chat-thread.r.a-conversation-is-kept requires the handle this action hands out to mean something
after the visit, which the counter it uses today cannot do.

```question
id: q.chat-thread-start-hidden-section-address
blocks: [chat-thread.start.r.a-hidden-section-address-opens-new-chat]
ask: Signing in returns a person to the address they started from, and the sections hidden this phase (Templates, Agents, Vault, Contracts, Projects) still open by address, so a person can land on a page the menu hides. What should such an address open?
options: [an address in a section hidden this phase opens New Chat; the sections not hidden open as addressed, including after sign-in (recommended); always open New Chat after sign-in, whatever the address; keep opening the hidden page]
recommended: an address in a section hidden this phase opens New Chat; the sections not hidden open as addressed, including after sign-in
default_if_no_answer: an address in a section hidden this phase opens New Chat; the sections not hidden open as addressed, including after sign-in
door: two-way
level: edge
who: [product]
status: answered
answer: the recommended option — pm:answers.md "an address in a section hidden this phase opens New Chat". Sujal Aggarwal, in chat, 2026-11-12, chose "Hidden sections go to New Chat" for Atlas LB-623, whose words are "First Page should open new chat … Expected : New chat opened".
```
