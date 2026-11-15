---
id: chg.2026-11-15.new-chat-skill-library
kind: change
title: A "/" in New Chat's message box opens the skill library, the same as the Word add-in's Ask Clavia
slice: slice.chat-thread-ask-skill-library
status: open
skill_version: git:629e0ae1 files:a44bee62
---

# A "/" in New Chat's message box opens the skill library, the same as the Word add-in's Ask Clavia

## 1. Why
Apoorva Ankit asked, in a Slack direct message to Sujal Aggarwal on 2026-11-15, to put the skill
library LB-840 added to the Word add-in's Ask Clavia tab into New Chat too, Clavia's main chat. The
book already carries this feature's rows in full (`chg.2026-11-15.new-chat-skill-library`, decided
under `dec.2026-10-27.pm-is-the-reference`); none of it is built yet. Every row below keeps that
book's own words unchanged — the code must follow it — and today.md's claims and disagreements say
exactly how today's code differs.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| chat-thread.ask.r.slash-opens-the-skill-library | changed | part-1-chat/chat-thread/ask.md | target text kept; the code must follow it; why: request, d.01, d.02, d.06, d.07, d.08, d.09 |
| chat-thread.ask.r.a-picked-skill-is-loaded | changed | part-1-chat/chat-thread/ask.md | target text kept; the code must follow it; why: request, d.03, d.09 |
| chat-thread.ask.x.ana-opens-the-skill-library-in-new-chat | changed | part-1-chat/chat-thread/ask.md | target text kept; the code must follow it; why: request, t.01, t.02 |
| chat-thread.ask.x.the-new-chat-skill-library-cannot-be-read | changed | part-1-chat/chat-thread/ask.md | target text kept; the code must follow it; why: request, t.07 |
| chat-thread.ask.x.ana-asks-new-chat-with-the-nda-skill | changed | part-1-chat/chat-thread/ask.md | target text kept; the code must follow it; why: request, t.03, t.09 |
| chat-thread.ask.k.empty-input | changed | part-1-chat/chat-thread/ask.md | target text kept; the code must follow it; why: request, t.07 |
| chat-thread.ask.k.call-fails | changed | part-1-chat/chat-thread/ask.md | target text kept; the code must follow it; why: request, t.07 |
| chat-thread.ask.r.pills-are-flattened-into-the-text | changed | part-1-chat/chat-thread/ask.md | target text kept; the code must follow it; why: request, d.03 |
| chat-thread.ask.x.pills-are-flattened-into-the-text | changed | part-1-chat/chat-thread/ask.md | target text kept; the code must follow it; why: request, t.03 |
| feat.chat-ask.scope.pills-are-only-words | changed | part-1-chat/feature-chat-ask.md | target text kept; the code must follow it; why: request, t.03 |
| screen.composer.skills | changed | screens/part-1-chat.md | says the Skills row is the Projects ask box's only (it is drawn only there today); New Chat's "+" menu has none, so "/" is its only door in; why: request, hp.only-new-chat |
| screen.composer.cascade-search | changed | screens/part-1-chat.md | target text kept; the code must follow it; why: request, t.04 |
| screen.composer.cascade-pick | changed | screens/part-1-chat.md | target text kept; the code must follow it; why: request, t.04 |
| screen.composer.token-menu | changed | screens/part-1-chat.md | target text kept; the code must follow it; why: request, d.10 |
| screen.composer.token-pick | changed | screens/part-1-chat.md | target text kept; the code must follow it; why: request, t.01, t.03 |

## 3. New and changed rows in full

```change
id: chg.2026-11-15.new-chat-skill-library
why: the PM asked for the skill library already built for the Word add-in's Ask Clavia tab to be put in New Chat too, the same skills, the same picked-skill behaviour, opened by "/" only; the book already carries every row below, decided; this slice's job is to build the code to match
decisions: []
added: []
changed: [chat-thread.ask.r.slash-opens-the-skill-library, chat-thread.ask.r.a-picked-skill-is-loaded, chat-thread.ask.x.ana-opens-the-skill-library-in-new-chat, chat-thread.ask.x.the-new-chat-skill-library-cannot-be-read, chat-thread.ask.x.ana-asks-new-chat-with-the-nda-skill, chat-thread.ask.k.empty-input, chat-thread.ask.k.call-fails, chat-thread.ask.r.pills-are-flattened-into-the-text, chat-thread.ask.x.pills-are-flattened-into-the-text, feat.chat-ask.scope.pills-are-only-words, screen.composer.skills, screen.composer.cascade-search, screen.composer.cascade-pick, screen.composer.token-menu, screen.composer.token-pick]
removed: []
```

### part-1-chat/chat-thread/ask.md, 2. Rules

#### chat-thread.ask.r.slash-opens-the-skill-library · A "/" in the New Chat message box opens the skill library
**When** a lawyer or legal admin starts a word with "/" in the box — docked under a conversation, or the one on the home screen — **the system shall** draw the skill library below it, the same 14 legal skills offered on Clavia's agent that the Word add-in's Ask Clavia tab lists, Clavia's own 5 working skills left out, each by name and narrowing as more letters go in. Hovering a row, or stepping onto it with the up and down arrows, **shall** show a small card beside that row with the start of its description, drawn over the rest of the menu rather than beneath it. Choosing a row **shall** pull the "/" and whatever was typed after it back out, leaving a single "/name" chip in their place — its own description still on hover — and that chip never joins the other pills when the line is put together (chat-thread.ask.r.pills-are-flattened-into-the-text). The "/" is now the only door in, since the "+" menu's Skills row is gone. An agent offering no skills draws an empty list with that said plainly, a list the server cannot fetch draws its own line about that, and either way the box still lets the message go.

#### chat-thread.ask.r.a-picked-skill-is-loaded · A skill picked in the New Chat message box is the one Clavia works with on that turn
**When** a message goes out of New Chat's box with a skill chip sitting in it, **the system shall** hand that skill's id along with the words, so Clavia reads it in before answering, and the turn that lands **shall** still show the chip itself, "/name"; whatever is typed after carries no skill of its own until another chip is set.

#### chat-thread.ask.r.pills-are-flattened-into-the-text · The pills above the box become words in front of the message, except a skill
**When** a message is sent with pills set above the box, **the system shall** join the labels of every pill except a skill, in a fixed order, into one line, put that line in front of the typed words, send the two as a single message, and keep no record of what any of those pills was; a skill does not join this line: it rides as its own "/name" chip, whose id is sent with the message instead (chat-thread.ask.r.a-picked-skill-is-loaded).

### part-1-chat/chat-thread/ask.md, 3. Examples

```example
id: chat-thread.ask.x.ana-opens-the-skill-library-in-new-chat
rules: [chat-thread.ask.r.slash-opens-the-skill-library]
given: Ana, a lawyer, is in a New Chat conversation with the box docked under it; Clavia's agent has legal-nda-triage, legal-contract-summary and legal-dpa-review offered to people
when: Ana types "/" in the empty box, then "nda"
then:
  - on "/", a menu opens under the box listing the offered skills by name
  - on "nda", the menu narrows to legal-nda-triage, marked as the one highlighted row, with the start of its description in a card beside it
  - Ana presses Enter; the box holds one "/legal-nda-triage" chip, and the "/nda" she typed is gone
  - read back: Ana hovers the chip; its description shows, and the menu is shut
proof: none
```

```example
id: chat-thread.ask.x.the-new-chat-skill-library-cannot-be-read
rules: [chat-thread.ask.r.slash-opens-the-skill-library]
case: call-fails
given: Ana is in a New Chat conversation, and the list of skills attached to Clavia's agent cannot be read
when: Ana types "/"
then:
  - the menu under the box says the skills could not be loaded, and lists none
  - read back: Ana deletes the "/", types "what is Northwind's cap?" and sends it; the written planner answers as usual
proof: none
```

```example
id: chat-thread.ask.x.ana-asks-new-chat-with-the-nda-skill
rules: [chat-thread.ask.r.a-picked-skill-is-loaded]
given: Ana has a "/legal-nda-triage" chip in the New Chat box, with no other pill set
when: Ana types "can we sign this?" after the chip and sends it
then:
  - her turn shows "/legal-nda-triage can we sign this?", with the skill drawn as a chip, not joined into the line the way an agent or source pill would be
  - the skill's id rides with the message, so Clavia loads legal-nda-triage before it answers
  - read back: Ana sends "and the term?" with no chip; that turn carries no skill of her picking
proof: none
```

```example
id: chat-thread.ask.x.pills-are-flattened-into-the-text
rules: [chat-thread.ask.r.pills-are-flattened-into-the-text]
case: n/a: a plain behaviour, not a case
states: []
given:
  - Ana has set an agent pill reading NDA Reviewer and ticked Web search
when: Ana types "the Kestrel cap" and presses send
then:
  - her turn reads as the two pill names, then a dash, then the words she typed
  - nothing anywhere records that one of them was an agent and the other a source tick
  - the box is emptied of both pills, and the next message carries neither
  - read back: the conversation opened again from History shows her turn as that one line of text, with no pill on it
proof: none
```

### part-1-chat/chat-thread/ask.md, 6. Other cases

| id | case | rule, example or reason |
|---|---|---|
| chat-thread.ask.k.empty-input | empty-input | chat-thread.ask.r.slash-opens-the-skill-library |
| chat-thread.ask.k.call-fails | call-fails | chat-thread.ask.r.slash-opens-the-skill-library |

### part-1-chat/feature-chat-ask.md, 2. In and out

| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.chat-ask.scope.pills-are-only-words | in | that a pill is flattened into the message's own text and then thrown away, so nothing downstream knows an agent was picked. A skill is the one exception: it now rides as its own chip whose id is sent with the message, so Clavia loads it (chat-thread.ask.r.a-picked-skill-is-loaded) | the menus read as routing and are decoration, except the skill library, which the agent actually reads; chat-thread.ask.r.pills-are-flattened-into-the-text and chat-thread.ask.r.a-picked-skill-is-loaded carry it | fe:clavia/chat/Composer.tsx "const [pills, setPills] = useState<Pill[]>([])" |

### screens/part-1-chat.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.composer.skills | Skills | the Use group of the add menu, in the Projects ask box only; the box where Clavia's agent answers (New Chat and its conversations) has no Skills row, so its "/" skill library is the only door in (chat-thread.ask.r.slash-opens-the-skill-library) | no action: opens the Skills cascade of the Projects ask box's own written list | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/Composer.tsx "cascadeWrap('skills', 'skills', 'Skills'" |
| screen.composer.cascade-search | Search skills, Search agents or Search projects (the placeholder, which takes the cascade's own name) | the top of any of the three cascades (the Skills cascade in the Projects ask box only); the Apps cascade has no search box | no action: narrows that cascade's list in the browser | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/Composer.tsx "placeholder={`Search ${kind}…`}" |
| screen.composer.cascade-pick | the skill's, agent's or project's own name | any row of the three cascades; one row covers all three | no action: adds one chip and shuts the menu | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/Composer.tsx "pick(kind, it.n)" |
| screen.composer.token-menu | @ for an agent, / for a skill, each at the start of a word | typed into the box | no action: opens the agent picker under the box for @, and the skill library for / (chat-thread.ask.r.slash-opens-the-skill-library, the 14 legal skills offered to people, narrowed as the person types). Neither is pressed: typing opens it | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/Composer.tsx "([@/])([^@/" |
| screen.composer.token-pick | the agent's or skill's own name, with Assistant first on the @ list | the picker under the box | no action: takes the trigger and what was typed after it back out of the words; for @ this adds one chip that joins the message's words later (chat-thread.ask.r.pills-are-flattened-into-the-text), except Assistant, which only clears the trigger; for / this adds one "/name" chip whose skill id rides with the message instead of joining those words (chat-thread.ask.r.a-picked-skill-is-loaded) | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/Composer.tsx "tokChoose(x)" |

The rows are written in full on their pages; this note names them.
