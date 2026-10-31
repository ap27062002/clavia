---
id: chat-turn
kind: thing
title: Turn
part: part-1-chat
features: [feat.chat-ask]
stored_as: nothing: a turn is an item in the conversation's own turn list
parent: chat-thread
held_by: []
runs: no
status: draft
old_ids: []
---

# Turn

## 1. What it is
One exchange in a conversation: either a person's bubble, which holds the words they sent, or the
assistant's reply, which holds four things beside its answer — the trace of what it says it did, the
citations the answer points into, at most one card for something in the product, and a short list of
follow-up questions. Five controls act on one turn by itself, which is why it has a page of its own,
and it has no action pages, because nothing writes a turn without writing the conversation that
holds it.

**A turn is not addressable.** It carries no id, and every piece of code that reaches one reaches it
by its position in the list — which is the single most important fact on this page, because it is
the reason Retry and Edit can only show a message, the reason a turn cannot be put in a project, and
the reason a price shown against a turn cannot be tied to anything later. See
chat-turn.r.a-turn-has-no-id.

What a turn's card leads to, and the twenty-two systems a trace step can name, are the two closed
lists of this part: [kind.chat-artifact](../kinds-chat-artifact.md) and
[kind.trace-source](../kinds-trace-source.md). Nothing behind either of them is ever called.

## 2. Fields
| id | name | stored as | type | required | personal | holds ids of | meaning | source |
|---|---|---|---|---|---|---|---|---|
| chat-turn.f.role | whose turn | `role` | choice | yes | no | n/a: not an id | `user` for a person's bubble, `bot` for the assistant's reply. The list is closed by the declared type and has no third value; which fields a turn has depends on it, and the two shapes share only this field and the words | fe:clavia/chat/types.ts:62 "role: 'user'" · fe:clavia/chat/types.ts:72 "role: 'bot'" |
| chat-turn.f.text | the words | `text` | text | yes | yes | n/a: not an id | on a person's turn, exactly what they sent, with any pills they had set joined onto the front of it (chat-thread.ask.r.pills-are-flattened-into-the-text). On the assistant's turn, the answer, in which blank lines make paragraphs, leading dashes make a list, doubled stars make bold and a bracketed number makes a citation. Marked personal because a person's own words sit in it as typed | fe:clavia/chat/types.ts:63 "text: string" · fe:clavia/chat/types.ts:74 "/** The answer. Blank lines make paragraphs, leading dashes a list, **bold**, [n] a cite. */" |
| chat-turn.f.files | files sent with it | `files` | json | no | yes | n/a: keys are name, and a file name is not an id | the files a person attached to their message. Nothing writes it: the composer's Upload file shows a message and attaches nothing, and the View files item on the conversation says there are none. A file name is a value a person chose, so it is marked personal | fe:clavia/chat/types.ts:64 "files?: { name: string }[]" · fe:clavia/chat/Composer.tsx:464 "toast('File upload comes with the Vault, in a later phase.')" |
| chat-turn.f.steps | the trace | `steps` | json | yes | no | n/a: keys are source, query, rows, count and running, and not one of them is an id | what the reply says it did before it answered, in order: each step names the system it went to from kind.trace-source, the words it looked for, the rows it says came back, and either a count of its own or the number of rows (chat-turn.r.a-step-counts-its-own-results). On the written planner's turns every one of those values is a sentence typed into the code | fe:clavia/chat/types.ts:73 "steps: TraceStep[]" · fe:clavia/chat/types.ts:37 "export interface TraceStep {" · fe:clavia/chat/planner.ts:26 "count: 'fallback' }," |
| chat-turn.f.cites | citations | `cites` | json | no | no | n/a: keys are source, title and label, and not one of them is an id | the sources the answer's bracketed numbers point at, in order. A citation is a title and a system, not a pointer to any record, and it is matched to the answer by counting — see chat-turn.r.a-citation-is-counted-off-the-list | fe:clavia/chat/types.ts:76 "cites?: Cite[]" · fe:clavia/chat/types.ts:46 "export interface Cite {" |
| chat-turn.f.artifact | the card | `artifact` | json | no | no | chat-turn.l.artifact-thread, chat-turn.l.artifact-playbook | at most one card under the answer, offering to open the thing the turn produced or pointed at: a kind from kind.chat-artifact, a name, a subtitle and an address. Two of the five kinds open beside the conversation and three leave it (chat-turn.r.three-card-kinds-leave-the-chat). Its address is the only place in a turn where an id of another record is kept, and it is kept inside a path | fe:clavia/chat/types.ts:77 "artifact?: ChatArtifact" · fe:clavia/chat/types.ts:54 "export interface ChatArtifact {" |
| chat-turn.f.suggest | suggestions | `suggest` | list | no | no | n/a: not an id | the follow-up questions offered under the reply, each one a sentence written into the code. Pressing one sends it as the next message, and the whole set then goes for good, even if the answer is never read | fe:clavia/chat/types.ts:78 "suggest?: string[]" · fe:clavia/chat/ThreadScreen.tsx:162 "setSuggestUsed(true)" |
| chat-turn.f.thinking | still running | `thinking` | bool | no | no | n/a: not an id | true from the moment the reply is put in the list until the last of its timers writes the answer. It is what the screen reads to open the trace, to grey the price out and to refuse a second message; it is written as the part-way state chat-turn.s.running below | fe:clavia/chat/types.ts:80 "thinking?: boolean" · fe:clavia/chat/chatStore.ts:214 "const thinking: BotMessage = { role: 'bot', steps: [], text: '', thinking: true }" |
| chat-turn.f.cost | what the turn cost | nothing: worked out on read from the turn itself | number | no | no | n/a: not an id | the figure in dollars on the chip under the answer. It is not stored and not billed: it is arithmetic over how many rows the trace claims, how many steps were not reasoning and how many words the answer runs to, kept in a weak cache against the turn so the same turn gives the same figure. See chat-turn.r.the-cost-is-worked-out-from-the-length-of-the-answer | fe:clavia/chat/cost.ts:13 "export function costOf(m: BotMessage) {" · fe:clavia/chat/cost.ts:11 "const cache = new WeakMap<BotMessage, number>()" |

## 3. States
None: a turn holds no state of its own that it stays in. The one value that marks where it has got
to is `thinking`, and a person sits waiting inside it, so it is written below as a part-way state
rather than here (`fe:clavia/chat/types.ts:79 "/** True while the turn is still running. */"`).
Nothing else about a turn ever changes after its last timer lands: the reply is patched in place
while it runs and is never touched again
(`fe:clavia/chat/chatStore.ts:63 "const patchBot = (threadId: string, index: number, patch: (m: BotMessage) => BotMessage) =>"`).

## 4. Part-way states
| id | state | place stored as | how a person enters | how a person leaves | source |
|---|---|---|---|---|---|
| chat-turn.s.running | Still running | `thinking = true` on the reply | chat-thread.start and chat-thread.ask both put an empty reply in the list with this flag set before any step is drawn, so a person is inside it from the moment they press send | chat-thread.ask leaves it when the last of the turn's timers writes the answer and clears the flag; chat-thread.remove leaves it by taking the conversation away, and the timers still to come then land nowhere | fe:clavia/chat/chatStore.ts:214 "const thinking: BotMessage = { role: 'bot', steps: [], text: '', thinking: true }" · fe:clavia/chat/chatStore.ts:238 "thinking: false," |

## 5. Part-way things that reach it
None: a turn's actions are its conversation's, so the reach row that brings chat-turn.s.running to
them lives on the conversation, as chat-thread.reach.running-turn.

## 6. Links it stores
| id | to | stored at | how many | enforced by | depends on | if target deleted | if target archived | if target merged | if holder copied | source |
|---|---|---|---|---|---|---|---|---|---|---|
| chat-turn.l.artifact-thread | chat-thread | `artifact.href`, everything after `/chat/` | one | nothing | id only | cascade chat-thread.remove.r.takes-its-turns | n/a: a conversation has no archive and no archived state; Archive on a conversation of the chat store is drawn off with a reason and cannot be picked | n/a: conversations are never merged; no action folds two into one | n/a: a turn is never copied; nothing reads one turn to write another | fe:clavia/chat/chatStore.ts:124 "href: `/chat/${threadId}`" · fe:clavia/artifact/getArtifactState.ts:21 "const draftId = /^\/chat\/rq-ses-(.+)$/.exec(artifact.href)?.[1]" |
| chat-turn.l.artifact-playbook | n/a: the playbook record `OBJ_lb_playbook`, which belongs to part-2-playbooks and has no page; its reason is in the Not written table on part-0-front/features.md | `artifact.href`, everything after `/playbooks/` | one | nothing | id only | n/a: no action in this book deletes a playbook. The code has one, in the Playbooks part, and that part is not written, so this book has nothing to answer with yet | n/a: archiving a playbook is a Playbooks action, and that part is not written, so this book has nothing to answer with yet | n/a: playbooks are never merged; no action folds two into one | n/a: a turn is never copied; nothing reads one turn to write another | fe:clavia/chat/chatStore.ts:300 "href: `/playbooks/${pb.id}` }," · fe:clavia/artifact/getArtifactState.ts:17 "const key = /^\/playbooks\/(.+)$/.exec(artifact.href)?.[1]" |

## 7. Points at me
Made by the script into [generated/points-at-me.md](../../generated/points-at-me.md). Not written here.

<!-- made by build.py: start. Do not edit by hand. -->
**Everything that reaches me.** Every action on another thing that changes this thing. The answer and its rule live on the page in the last column.

| when someone does | through | answer | what happens | decided by | full answer |
|---|---|---|---|---|---|
| chat-thread.remove (Delete a conversation) | chat-turn.l.artifact-thread | cascade | Every turn goes with it, including one still running | chat-thread.remove.r.takes-its-turns | [open](../../answers/chat-thread-remove.md) |
| chat-thread.remove (Delete a conversation) | chat-turn.l.artifact-thread | cascade | a turn whose card points back at this conversation is inside this conversation, so it goes with it: the card and the turn are deleted together and no card is left pointing at a conversation that has gone. The only card of this shape is the one the intake flow puts on its own replies, whose address is its own conversation | chat-thread.remove.r.takes-its-turns | [open](../../answers/chat-thread-remove.md) |
| chat-thread.ask (Send a message in a conversation, and get the turn it runs) | chat-turn.s.running | block | somebody who sends a typed message while the reply is still running is refused, keeps their words and is told to wait; the same words pressed as a suggestion under an older reply are taken instead, and two replies then run together | chat-thread.ask.r.one-typed-message-at-a-time | [open](../../answers/chat-thread-ask.md) |
| chat-thread.playbook-thread (Open the conversation a playbook is changed in) | chat-turn.s.running | keep | nothing is interrupted and nothing is started: a reply running elsewhere goes on, and if this playbook's conversation already exists with a reply running in it, that reply is left exactly as it was and the conversation is handed back as it stands | n/a: the existing conversation is returned before anything is written, and no turn of any conversation is read | [open](../../answers/chat-thread-playbook-thread.md) |
| chat-thread.remove (Delete a conversation) | chat-turn.s.running | cascade | somebody waiting for a reply loses it with the conversation, and is given no sign that an answer was on its way: the timers fire into nothing and the message only says the conversation was deleted | chat-thread.remove.r.takes-its-turns | [open](../../answers/chat-thread-remove.md) |
| chat-thread.rename (Rename a conversation) | chat-turn.s.running | keep | a reply still running is untouched: it goes on drawing into its own position while the name changes above it, and nothing about the rename reaches a turn. Renaming a conversation in the middle of a reply is safe, and the only oddity is that the intake flow may write its own title over the new name a moment later | n/a: the write replaces one piece of text on the conversation and leaves the turn list as the same list | [open](../../answers/chat-thread-rename.md) |
| chat-thread.request-thread (Start Submit with AI) | chat-turn.s.running | keep | a reply running in any other conversation goes on as it was, and the new conversation has nothing running in it: its one reply arrives finished and no timer is set | n/a: this action puts a finished reply in a new conversation and reads no turn of any other | [open](../../answers/chat-thread-request-thread.md) |
| chat-thread.seed (Take in a conversation another screen wrote) | chat-turn.s.running | keep | a reply running in any other conversation is untouched, and the conversation taken in has no reply running in it: every turn it arrives with is already finished, and this action starts none | n/a: the write puts a whole conversation in front of the list and reads no turn of any other; the conversation it adds carries no running flag on any turn | [open](../../answers/chat-thread-seed.md) |
| chat-thread.start (Start a conversation from a message) | chat-turn.s.running | keep | a reply still running in some other conversation is left exactly as it was: its timers go on firing against their own conversation and their own position in it, and the new conversation starts a reply of its own beside them | n/a: nothing in this action reads or writes another conversation's turns; the write it makes puts a conversation in front of the list and touches no turn in any other | [open](../../answers/chat-thread-start.md) |

<!-- made by build.py: end -->

## 8. Conditions
| id | name | test, in plain words | source |
|---|---|---|---|
| chat-turn.c.card-opens-beside-the-chat | the card opens in the canvas instead of leaving | the card's kind is playbook and its address is a playbook page, or its kind is request and its address is an `rq-ses-` conversation in this app. Both the kind and the shape of the address have to agree; a card of either kind with any other address navigates away like the rest | fe:clavia/artifact/getArtifactState.ts:17 "const key = /^\/playbooks\/(.+)$/.exec(artifact.href)?.[1]" · fe:clavia/artifact/getArtifactState.ts:21 "const draftId = /^\/chat\/rq-ses-(.+)$/.exec(artifact.href)?.[1]" · fe:clavia/chat/ThreadScreen.tsx:59 "if (state) openArtifact(state, { route: pathname })" |

## 9. Always-true rules

#### chat-turn.r.a-turn-has-no-id · A turn is found by counting, not by name
**The system shall** reach a turn only by where it sits in its conversation's list, and **shall** give it no id of any kind — so no turn can be named, pointed at, asked for again or changed, and the two controls that offer to do so can do nothing but show a message.

```rule
id: chat-turn.r.a-turn-has-no-id
ears: ubiquitous
uses: [chat-turn.f.role, chat-turn.f.text]
cases: []
states: []
status: today
decision: none
questions: [q.chat-move-to-project-says-two-things]
examples: [chat-turn.x.a-turn-has-no-id]
proofs: []
sources:
  - fe:clavia/chat/types.ts:89 "export type Message = UserMessage"
  - fe:clavia/chat/chatStore.ts:63 "const patchBot = (threadId: string, index: number, patch: (m: BotMessage) => BotMessage) =>"
  - fe:clavia/chat/chatStore.ts:213 "const index = t.messages.length"
  - fe:clavia/chat/ThreadScreen.tsx:572 "{thread.messages.map((m, i) => ("
```

**Three dead controls follow from this one absence, and they are not three separate gaps.** Retry on
a reply offers to run that turn again; Edit on a bubble offers to change a sent message; Move to
project on a reply offers to put that one turn somewhere. All three show a message and change
nothing today (`fe:clavia/chat/ThreadScreen.tsx:139 "onClick={() => toast('Retry comes with a live model.')}"`,
`fe:clavia/chat/ThreadScreen.tsx:243 "onClick={() => toast('Editing a sent message comes with a live model.')}"`,
`fe:clavia/chat/ThreadScreen.tsx:148 "{ label: 'Move to project', icon: 'project', run: () => toast('Moving chats into projects comes with the project page.') },"`).
Two of them are explained on screen by the absence of a model, and that explanation is only half
true: a model would give the first two something to send, but there would still be nothing to send
it about, because the turn being retried or edited cannot be named. The third has no model in it at
all and was simply impossible as written — and it is now gone rather than waiting, because the PM
dropped putting a chat or a reply into a project everywhere until the Projects part is written
(q.chat-move-to-project-says-two-things).

This is also why the figure on the price chip cannot be checked. It is worked out from the turn in
front of the reader (chat-turn.r.the-cost-is-worked-out-from-the-length-of-the-answer), and there is
no handle by which a later reader could ask what any particular turn was charged.

#### chat-turn.r.the-cost-is-worked-out-from-the-length-of-the-answer · The price on a turn is arithmetic over the turn, not a bill
**The system shall** show a figure in dollars under every finished reply, worked out from how many result rows the trace claims, how many of its steps were not reasoning, how many words the answer runs to and whether it produced a card, priced against a table of two tiers written into the code and picked by the shape of that reply rather than by anything a person chose, and **shall** work it out once and keep it against that reply — recomputing it only while the reply is still running.

```rule
id: chat-turn.r.the-cost-is-worked-out-from-the-length-of-the-answer
ears: ubiquitous
uses: [chat-turn.f.cost, chat-turn.f.steps, chat-turn.f.text, chat-turn.f.artifact]
cases: []
states: []
status: today
decision: none
questions: [q.chat-cost-is-invented]
examples: [chat-turn.x.the-cost-is-worked-out-from-the-length-of-the-answer]
proofs: []
sources:
  - fe:clavia/chat/cost.ts:6 "const TIER = {"
  - fe:clavia/chat/cost.ts:22 "const R = art || rows > 4 ? TIER.opus : TIER.sonnet"
  - fe:clavia/chat/cost.ts:23 "const tin = 8000 + rows * 4200 + searches.length * 1500"
  - fe:clavia/chat/cost.ts:24 "const tout = Math.round(words * 1.35) + art * 900"
  - fe:clavia/chat/cost.ts:26 "usd += searches.length * 0.018 + rows * 0.011"
  - fe:clavia/chat/cost.ts:27 "if (art) usd += 0.09"
  - fe:clavia/chat/cost.ts:28 "if (!m.thinking) cache.set(m, usd)"
```

The arithmetic is worth setting out, because it is what makes the figure hard to defend. Tokens in
are a flat eight thousand plus four thousand two hundred per claimed result row plus fifteen hundred
per step; tokens out are the words of the answer multiplied by one and thirty-five hundredths, plus
nine hundred if a card came with it. Both are priced at one of two tiers, chosen by whether there
was a card or more than four rows. Then a surcharge of 0.018 is added per step and 0.011 per claimed
row, and 0.09 more if there was a card. Every input to that is a property of a sentence that was
typed into the code by hand, so a longer written answer costs more than a shorter one and nothing
was ever bought. Once the reply has finished the figure is kept against it and is not worked out
again, so it does not drift between one reading and the next — while the reply is still running there
is nothing to keep, and it is recomputed on each draw.

What the two tiers are called, which of those two names a person also meets in the model picker, and
what that leads a reader to believe, is conv.money.r.nothing-meters-a-money-figure-in-the-chat. It is
written there rather than here because both of the screens that show money rest on it, and this page
holds only how the figure for one turn is arrived at.

#### chat-turn.r.three-card-kinds-leave-the-chat · A template, a contract or a document card takes the reader out of the conversation
**When** a card whose kind is template, contract or doc is opened, **the system shall** navigate to the address written on it, which leaves the conversation and closes whatever the canvas was showing beside it.

```rule
id: chat-turn.r.three-card-kinds-leave-the-chat
ears: event
uses: [chat-turn.f.artifact]
cases: []
states: []
status: today
decision: none
questions: [q.chat-three-card-kinds-leave-the-chat]
examples: [chat-turn.x.three-card-kinds-leave-the-chat]
proofs: []
sources:
  - fe:clavia/chat/ThreadScreen.tsx:60 "else navigate(a.href)"
  - fe:clavia/artifact/ArtifactPanel.tsx:19 "if (o && pathname !== o.route) close()"
  - fe:clavia/chat/types.ts:55 "kind: 'playbook'"
```

The PM's sentence for this part is that the canvas follows whichever flow is running
(`pm:request-2026-10-29-chat.md:15 "rest tthe flows the canvas evrything remains according to the flow"`),
and leaving the conversation to read a template is the one thing that rules out. Two of the two
contract cards the planner can produce make it worse: both carry an address that does not exist, so
the reader is taken out of the conversation and landed on nothing — see
chat-turn.conflict.the-contract-card-points-at-a-handle-nothing-answers.

#### chat-turn.r.a-citation-is-counted-off-the-list · A bracketed number is counted off the turn's own citations
**When** an answer holds a bracketed number, **the system shall** take that many places along the same turn's list of citations and draw a chip for what it finds, and **shall** draw nothing at all — not the brackets, not a gap, not a warning — when the list is shorter than the number.

```rule
id: chat-turn.r.a-citation-is-counted-off-the-list
ears: event
uses: [chat-turn.f.cites, chat-turn.f.text]
cases: []
states: []
status: today
decision: none
questions: []
examples: [chat-turn.x.a-citation-is-counted-off-the-list]
proofs: []
sources:
  - fe:clavia/chat/Markdown.tsx:34 "const c = cites?.[Number(m[7]) - 1]"
  - fe:clavia/chat/Markdown.tsx:35 "if (c)"
  - fe:clavia/chat/Markdown.tsx:16 "while ((m = re.exec(text)))"
```

#### chat-turn.r.a-step-counts-its-own-results · A finished step shows its own count, or the number of rows when there is more than one
**When** a step has finished and carries no count written on it, **the system shall** show the number of rows it brought back if that number is above one, and **shall** show no count at all when it brought back one row or none.

```rule
id: chat-turn.r.a-step-counts-its-own-results
ears: event
uses: [chat-turn.f.steps]
cases: []
states: []
status: today
decision: none
questions: []
examples: [chat-turn.x.a-step-counts-its-own-results]
proofs: []
sources:
  - fe:clavia/chat/Trace.tsx:24 "const count = step.running ? null : step.count ?? (rows.length > 1 ? `${rows.length} results` : null)"
  - fe:clavia/chat/Trace.tsx:36 "{rows.length === 1 ? ("
```

```example
id: chat-turn.x.a-turn-has-no-id
rules: [chat-turn.r.a-turn-has-no-id]
case: n/a: an always-true rule, not a case
states: []
given:
  - a conversation has six turns, the fourth of them a reply about Acme's liability cap
when: Ana presses Retry on that reply, then Edit on the bubble above it, then Move to project on its own menu
then:
  - each of the three shows a message and nothing in the conversation changes
  - nothing anywhere in the app names that reply, so Ana cannot refer to it except by scrolling to it
  - the only thing that identifies it is that it is the fourth item of the list
proof: none
```

```example
id: chat-turn.x.the-cost-is-worked-out-from-the-length-of-the-answer
rules: [chat-turn.r.the-cost-is-worked-out-from-the-length-of-the-answer]
case: n/a: an always-true rule, not a case
states: []
given:
  - Ana asks about Acme's redline and gets a reply with three claimed result rows, three steps and a contract card
  - Roger asks about signatures and gets a reply with one claimed result row, two steps and no card
when: both read the chip under their own reply
then:
  - Ana's chip shows the higher of the two tiers, because her reply came with a card
  - Roger's chip shows the lower tier and a smaller figure, because his answer is shorter and claimed less
  - neither figure was charged by anybody, and no call left the browser for either turn
  - rewriting Ana's answer in half as many words, with nothing else changed, would lower her figure
proof: none
```

```example
id: chat-turn.x.three-card-kinds-leave-the-chat
rules: [chat-turn.r.three-card-kinds-leave-the-chat]
case: n/a: an always-true rule, not a case
states: []
given:
  - Ana is in a conversation about renewals with a playbook open beside it
  - the latest reply carries a card of kind template, for the Notice of Non-renewal
when: Ana presses Open on that card
then:
  - the conversation is left for the template's own page
  - the playbook that was open beside the conversation is closed
  - nothing told Ana before she pressed it that she was leaving
proof: none
```

```example
id: chat-turn.x.a-citation-is-counted-off-the-list
rules: [chat-turn.r.a-citation-is-counted-off-the-list]
case: n/a: an always-true rule, not a case
states: []
given:
  - a reply's answer carries a first and a second bracketed number
  - that reply's citation list holds one citation, the Acme counter email
when: Ana reads the answer
then:
  - the first number shows as a chip reading Acme counter
  - the second number shows as nothing, so the sentence it belonged to reads as if it cited nobody
  - no warning appears anywhere, and the trace above is unaffected
proof: none
```

```example
id: chat-turn.x.a-step-counts-its-own-results
rules: [chat-turn.r.a-step-counts-its-own-results]
case: n/a: an always-true rule, not a case
states: []
given:
  - a finished reply's trace has a step that brought back three rows and carries no count of its own
  - a second step brought back one row and carries no count of its own
  - a third step carries the count fallback and brought back nothing
when: Ana opens the trace
then:
  - the first step reads 3 results
  - the second step shows no count, and its one row is shown on its own line rather than as a list
  - the third step reads fallback
proof: none
```

## 10. Actions
| verb | action | source |
|---|---|---|
| create | n/a: a turn is never created on its own. Every write in this part writes a conversation's turn list, so what creates turns are the four conversation makers and chat-thread.ask, each on chat-thread | fe:clavia/chat/chatStore.ts:248 "const append = (threadId: string, m: Message) =>" |
| update | n/a: a turn is never updated on its own either. While a reply runs it is patched in place, found by its position, and that patching is part of chat-thread.ask; once the answer lands nothing writes it again | fe:clavia/chat/chatStore.ts:63 "const patchBot = (threadId: string, index: number, patch: (m: BotMessage) => BotMessage) =>" |
| delete | n/a: nothing deletes one turn. A turn goes only when its whole conversation goes, which is the cascade on chat-turn.l.artifact-thread | fe:clavia/chat/chatStore.ts:309 "remove: (threadId) => set((s) => ({ threads: s.threads.filter((t) => t.id !== threadId) })),"  |
| archive | n/a: no archive. An absence, so no running line can carry it: the declared shape of a turn has no field an archive could be written to, and every write to the list either adds a turn or patches a running one | fe:clavia/chat/types.ts:71 "export interface BotMessage {" · fe:clavia/chat/chatStore.ts:248 "const append = (threadId: string, m: Message) =>" |
| restore | n/a: nothing to restore, for the same absence as the archive row: no code path takes one turn away, so there is none to put back | fe:clavia/chat/types.ts:71 "export interface BotMessage {" · fe:clavia/chat/chatStore.ts:248 "const append = (threadId: string, m: Message) =>" |
| move | n/a: a turn cannot be moved, and is not to be. Move to project is offered on a reply's own menu today and shows a message, and that offer is withdrawn: the PM dropped it everywhere until the Projects part is written (q.chat-move-to-project-says-two-things). Even then a turn could not have been pointed at, under chat-turn.r.a-turn-has-no-id | fe:clavia/chat/ThreadScreen.tsx:148 "{ label: 'Move to project', icon: 'project', run: () => toast('Moving chats into projects comes with the project page.') }," |
| copy | n/a: never copied as a record. Copy on a turn writes its words to the clipboard and makes nothing; no code reads one turn to write another | fe:clavia/chat/ThreadScreen.tsx:95 "const copy = (text: string) =>" |
| merge | n/a: never merged. Nothing anywhere folds two turns into one; a reply is patched until it is finished and then left alone | fe:clavia/chat/chatStore.ts:63 "const patchBot = (threadId: string, index: number, patch: (m: BotMessage) => BotMessage) =>" |

## 11. History rule
| id | action | record written | copies fields | name readable after target delete | kept for | source |
|---|---|---|---|---|---|---|
| chat-turn.history.none | n/a: no action writes a history row, because this thing has no actions | n/a: no history, audit, activity or log row is written. A turn is a record of what was said and not a record of what was done to anything, and nothing outside the page is told that a turn happened | n/a: nothing is copied, because there is no row to copy into | n/a: no history row exists, so there is no name in one to read back | n/a: no history row is kept, because none is written | fe:clavia/chat/chatStore.ts:248 "const append = (threadId: string, m: Message) =>" |

## 12. Keep and erase rule
| id | rule | duty | source |
|---|---|---|---|
| chat-turn.keep.with-its-conversation | A turn lasts exactly as long as the list that holds it, which is the open tab: it is erased with its conversation the moment the page reloads, and the only turns that come back are the ones typed into the seed file. Everything a person sent is in it as they sent it, so a reload erasing it is the whole of what happens to their words: nothing is hidden, nothing is swept on a date, and no request from a person is answered, because nothing was written down. What the PM has settled is that a conversation is kept (chat-thread.r.a-conversation-is-kept), which takes that accidental erasure away and puts nothing in its place — this book says nothing about how long a kept turn is kept, and nothing anywhere takes one away. Whether a kept turn gets an id of its own is part of the choice of store, which is the developers'. | n/a: no duty on part-0-front/goals-duties-cost.md names a turn | fe:clavia/chat/chatStore.ts:252 "threads: SEED_THREADS," · fe:clavia/chat/sessions.ts:7 "export const SEED_THREADS: Thread[] = [" |

## 13. Conflicts
| id | source a says | source b says | question | source |
|---|---|---|---|---|
| chat-turn.conflict.the-contract-card-points-at-a-handle-nothing-answers | both contract cards the written planner can produce carry an address under `/requests/`, so pressing Open takes the reader there | each of the same two cards names its contract in its own subtitle under a different handle, and that is the handle the Contracts part uses, so the address leads to a page for a record that is not there | q.chat-three-card-kinds-leave-the-chat | fe:clavia/chat/planner.ts:67 "href: '/requests/RQ-149' }," · fe:clavia/chat/planner.ts:187 "href: '/requests/RQ-150' }," |

## 14. Open questions

```question
id: q.chat-cost-is-invented
blocks: [chat-turn.r.the-cost-is-worked-out-from-the-length-of-the-answer, chat-turn.f.cost, chat-thread.f.cost, conv.money.r.a-sum-under-a-cent-is-never-rounded-to-nothing]
ask: Every reply carries a figure in dollars to two decimal places, and the conversation carries a running total against a budget of five dollars. The figure is arithmetic over the length of a written answer and the rows a written trace claims, priced at whichever of two written tiers the shape of that reply falls into, and nothing was ever bought. Should a surface where every AI flow begins show a money figure at all?
options: [show nothing until a model really bills a turn, and keep the dial on its own as a measure of use; show a measure of use rather than money — the dial and a word, with no figure; keep the figure and label it an estimate wherever it appears; keep it exactly as it is]
recommended: show nothing until a model really bills a turn, and keep the dial on its own as a measure of use
default_if_no_answer: show nothing until a model really bills a turn, and keep the dial on its own as a measure of use
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: none of the four options was taken. The choice is delegated to whoever builds it (pm:answers.md:59 "the developers' call: whether a money figure, a measure of use or nothing at all is shown for a reply is theirs to settle"), so this book fixes nothing about what is shown for a reply, and chat-turn.r.the-cost-is-worked-out-from-the-length-of-the-answer stands as the record of what runs
```

**The answer is a delegation, not a choice between the four.** Whether a reply carries a money
figure, a measure of use or nothing is open; who settles it is not. So nothing on this page is now a
requirement about what a reply shows, and the rule above is the record of what runs rather than the
target. The PM was shown that a figure in dollars is something a person reads and quotes, unlike the
shape of a store, and delegated it anyway — that is recorded so the delegation is not later read as
the question having been missed.

**One rule on another page was left stranded by this, and its owner has since moved it.**
conv.money.r.a-sum-under-a-cent-is-never-rounded-to-nothing was carried at `conflict` naming this
question as the thing that would settle it. A delegation settles who chooses and not what is shown,
so the rule was left naming an answered question without having been answered. Its owner retired it
to `status: today`, narrowed to the two places that do keep the floor, on the ground that a
`conflict` names a question whose answer will settle the rule and a delegation leaves no such
question. The breach it described did not go away; it is now written as a plain defect for a
developer to close rather than as something this book is still deciding.

The argument that was put, and that whoever builds it still has to answer: a figure given to the
cent reads as a bill, and people quote what they read. Today it can be moved
by rewording a sentence in the code, and it cannot be checked against any turn afterwards because a
turn has no id (chat-turn.r.a-turn-has-no-id). The dial is worth keeping whichever way this goes: it
answers a question people really have, which is whether this conversation has gone on long enough
to start another.

**Answering this also decided the fate of a rule on another page, which is why that rule is in the
list above.** conv.money.r.a-sum-under-a-cent-is-never-rounded-to-nothing is what the product owes
a person who spent a third of a cent, and it was carried at `conflict` because one of the two
controls that shows money does not pay it. Taking the figure off the screen would have retired that
rule along with the breach; keeping it leaves the rule standing and makes the breach a plain defect.
The delegation did neither, so the rule now records the two places that keep the floor and the
breach is written as a defect. So this question cannot be
answered without saying which of those two worlds the book is in.

q.chat-three-card-kinds-leave-the-chat is the question that settles which of the five card kinds
open beside the conversation. It is written where the column it would open in is described, on
[canvas/00-about.md](../canvas/00-about.md), and the rule and the conflict row above both name it.

```question
id: q.chat-move-to-project-says-two-things
blocks: [feat.chat-threads.scope.into-a-project, screen.thread-screen.more-move-to-project, screen.title.add-to-project, screen.bot-turn.more-move-to-project]
ask: Putting a chat into a project is offered from three menus in two different wordings — twice as moving a chat and once as adding one — and one of the three is on a single reply rather than on the conversation. All three show a message and change nothing. Is it one behaviour, and what is it on?
options: [one behaviour on the conversation, in one wording, and the item on a single reply goes; two behaviours, a conversation into a project and one reply into a project, each with its own wording; drop it everywhere until the Projects part is written]
recommended: one behaviour on the conversation, in one wording, and the item on a single reply goes
default_if_no_answer: one behaviour on the conversation, in one wording, and the item on a single reply goes
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: dropped everywhere until the Projects part is written, so no menu offers it in any wording (pm:answers.md:62 "drop it everywhere until the Projects part is written, so no menu offers it in any wording"). Neither of the first two options was taken: the behaviour goes rather than being made one or two
```

**The answer goes further than the recommendation did.** The recommendation kept one behaviour on
the conversation and dropped only the item on a single reply; the PM dropped all three, in every
wording, until the Projects part is written. So the question is not which wording wins — there is no
behaviour here to word. What a reader should take from this page is only why the item on a single
reply could never have worked: a reply cannot be pointed at while chat-turn.r.a-turn-has-no-id
holds, so there would have been nothing for a project to keep a pointer to.

Four rows follow from this answer and **none of them is on this page**: the three control rows for
the two Move-to-project items and the Add-to-project item, on
[screens/part-1-chat.md](../../screens/part-1-chat.md), and the scope row on
[feature-chat-threads.md](../feature-chat-threads.md). Their owners carry the answer in; what this
page does is withdraw the claim that the item on a reply is merely unbuilt, because it is now
withdrawn by decision.
