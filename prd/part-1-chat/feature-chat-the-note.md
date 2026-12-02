---
id: feat.chat-the-note
kind: feature
title: A note to the counterparty, in your own tone
part: part-1-chat
depth: full
status: draft
actors: [actor.lawyer, actor.clavia]
load: q.chat-the-note-load-in-numbers
cost: q.chat-the-note-cost-in-numbers
---

# A note to the counterparty, in your own tone

## 1. Job
When the markup is done and the letter that carries it has to go out over my name, I want it drafted the way I write and the way I order an argument, shaped by what we know of how that firm negotiates without a word of it on the page — so I am editing a letter that already sounds like mine instead of rewriting one that sounds like nobody.

## 2. In and out
| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.chat-the-note.scope.write-a-note | in | the note itself: which request it is about and the five cases that settle it, the sequence shown before a word is drafted, no recipient, and nothing of where our fallback sits anywhere in it. The home of chat-thread.write-a-note. It carries kind.chat-flow.flow-43-redraft-a-note-in-my-tone, kind.chat-flow.flow-44-a-note-when-the-request-is-not-named, kind.chat-flow.flow-46-a-note-written-for-how-that-firm-negotiates and kind.chat-flow.flow-47-a-firm-we-have-one-round-with | the order of an argument is a negotiating choice rather than a layout, so it is agreed before the words exist | pm:request-2026-12-02-chat-flows.md "Structure is a negotiating choice." |
| feat.chat-the-note.scope.my-habits | in | the person's own habits, read from the last five notes they sent rather than from what those notes said, each with how often it holds and where it was seen, each able to be turned off, and all of them said rather than asked. The home of chat-thread.read-my-habits. It carries kind.chat-flow.flow-43-redraft-a-note-in-my-tone | a tone claimed and not shown is flattery, so each habit carries its own evidence and can be refused one at a time | pm:request-2026-12-02-chat-flows.md "Tone is observable or it is flattery." |
| feat.chat-the-note.scope.a-correction-kept | in | a correction made in passing: taken without a question, said back in the person's own terms, and held for the notes after this one. The home of chat-thread.take-a-correction. It carries kind.chat-flow.flow-45-correcting-the-agent-s-memory-of-you | a correction a person has to repeat is a correction they stop making, and saying it back is what proves it landed | pm:request-2026-12-02-chat-flows.md "A correction said in passing is kept:" |
| feat.chat-the-note.scope.how-they-negotiate | in | what we hold of how the other firm negotiates: every trait naming where it was seen, used to shape the letter and never said in it, and one round named as one round rather than dressed as a pattern. The home of chat-thread.read-how-they-negotiate. It carries kind.chat-flow.flow-46-a-note-written-for-how-that-firm-negotiates and kind.chat-flow.flow-47-a-firm-we-have-one-round-with | telling somebody what we have noticed about them costs more than it buys, and a pattern claimed from one thread is not a pattern | pm:request-2026-12-02-chat-flows.md "How the other firm negotiates is used in the letter and never said in it" |
| feat.chat-the-note.scope.sending-it | out | sending the note, addressing it, or putting a recipient on it | out: every journey of this group stops at a draft, and the draft has nobody on it, so there is nothing in this feature that could reach the other side by itself | pm:request-2026-12-02-chat-flows.md "It drafts, it never sends." |
| feat.chat-the-note.scope.telling-them-what-we-noticed | out | saying in the letter what we have observed about how that firm behaves | out: the traits shape the letter and stay out of it, which is a refusal rather than a thing to build, so it is written as the refusal on chat-thread.read-how-they-negotiate | pm:request-2026-12-02-chat-flows.md "Never say to the other side what we have observed about how they negotiate." |
| feat.chat-the-note.scope.a-kept-profile-of-how-somebody-writes | in | holding the habits read about a person, or a correction they made, beyond the conversation they were made in, with the person able to see them and clear them on a screen the product already has (screen.settings.general-instructions) | Apoorva Ankit settled it on 2026-12-02 under dec.2026-12-02.a-remembered-habit-is-kept-and-cleared-on-a-screen-that-exists: it is kept, the person clearing it is what takes it away, and the screen for that exists already. What shape the kept thing takes on that screen — inside the person's own instructions box or beside it — is still a one-way door, q.chat-thread-a-remembered-habit-into-the-instructions-box-or-beside-it | pm:answers.md "kept we have a screen for that already" |

## 3. How a user does it
| id | step | screen control | action |
|---|---|---|---|
| feat.chat-the-note.step.ask-for-a-note | say which note to draft, in whose tone, and to whom it goes | screen.composer.send | chat-thread.write-a-note |
| feat.chat-the-note.step.pick-the-request | press the option naming which request the note is about, from the ones offered (this step exists for kind.chat-flow.flow-44-a-note-when-the-request-is-not-named, the one journey of this group that asks anything) | screen.chat-question-card.option | chat-thread.ask |
| feat.chat-the-note.step.turn-a-habit-off | press the switch on a habit line to redraft the note without that habit | screen.chat-habits.turn-off | chat-thread.read-my-habits |
| feat.chat-the-note.step.correct-it-in-passing | say the correction in the next message, with no card to answer (kind.chat-flow.flow-45-correcting-the-agent-s-memory-of-you) | screen.composer.send | chat-thread.take-a-correction |

## 4. Work with no screen
| id | what | actor | action |
|---|---|---|---|
| feat.chat-the-note.work.read-how-they-negotiate | Clavia reads what we hold of how the other side has behaved, each trait with where it was seen, while the note is being drafted and without being asked for it | actor.clavia | chat-thread.read-how-they-negotiate |

## 5. Targets
None: no row of [goals-duties-cost.md](../part-0-front/goals-duties-cost.md) measures a drafted note, and this feature opens no target of its own. The two counts her PRD does give here are rules rather than targets — the last five sent notes a habit is read from, and the four requests at most offered when neither a request nor a counterparty is named — so each lives as a rule on its action page, and what happens past four is a question there. Nothing else is measurable: the five habits and three traits in her recordings are sample data about made-up people, which she says herself may never become rules.

## 6. Slices
None: the slices come from scan-gaps, one per action, and this feature has four action pages: chat-thread.write-a-note, chat-thread.read-my-habits, chat-thread.take-a-correction and chat-thread.read-how-they-negotiate. Only the first is started by a person asking for a note; the other three run inside it, so their slices are proved through the note that uses them and each writes no field of its own.

## 7. Questions about scope
The one open door of this group is where anything read about a person is kept, which is asked on chat-thread.read-my-habits and answered by nobody yet.

```question
id: q.chat-the-note-load-in-numbers
blocks: [feat.chat-the-note]
ask: How many notes are drafted in a working day, and how much mail does one habit read cover? The habit read goes through the person's last five sent notes on every run, and the trait read goes through every round we have had with that counterparty, so both grow with the mailbox rather than with the matter. Her PRD names the five and names no other figure.
options: [engineering gives the numbers; the PM names a ceiling first and engineering builds to it]
recommended: engineering gives the numbers
default_if_no_answer: wait
door: one-way
level: main
who: engineering
status: open
```

```question
id: q.chat-the-note-cost-in-numbers
blocks: [feat.chat-the-note]
ask: What may one drafted note cost, counting the habit read, the trait read and the drafting itself? If the answer to where a habit is kept is that nothing is kept, the habit read runs again on every note rather than once per person, which multiplies the cost by how often somebody drafts. Is there a ceiling per note, per person a day, or per workspace?
options: [engineering gives the numbers; the PM names a ceiling first and engineering builds to it]
recommended: engineering gives the numbers
default_if_no_answer: wait
door: one-way
level: main
who: engineering
status: open
```
