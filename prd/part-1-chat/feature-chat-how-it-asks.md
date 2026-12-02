---
id: feat.chat-how-it-asks
kind: feature
title: How Clavia asks, and what it shows while it works
part: part-1-chat
depth: full
old_ids: [feat.chat-how-it-asks.work.offer-follow-on-actions -> feat.chat-how-it-asks.scope.drawing-the-pill-row]
status: draft
actors: [actor.lawyer, actor.legal-admin, actor.requester, actor.clavia]
load: q.chat-how-it-asks-load-in-numbers
cost: q.chat-how-it-asks-cost-in-numbers
---

# How Clavia asks, and what it shows while it works

## 1. Job
When Clavia needs something from me that it cannot read for itself, I want it to ask one thing at a time in the shape the answer has, show me what it read before it asks, and leave the answer standing where I gave it — so I can tell a question that matters from one that does not, and so a wrong reading is caught before any work is built on it.

## 2. In and out
| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.chat-how-it-asks.scope.one-question-per-card | in | the question card: one question per card, a title and an optional body saying why the answer matters, option rows each carrying its consequence, the first row the best guess and saying so, keys 1 to 9, the pager only where the whole run is known in advance, the stop, where focus lands and returns, and reduced motion. The home of chat-turn.ask-one-question | it is the surface all but ten of the 59 journeys ask through, so an unanswered state here is unanswered in every one of them | pm:request-2026-12-02-chat-flows.md "Docked above the composer, in front of the conversation, so a question scrolled past is never lost." |
| feat.chat-how-it-asks.scope.a-list-at-once | in | the list card: one component for three jobs, the two counts in its body line, select-all with no half-ticked state, the Mapping required group, and the counting primary that is off at zero; never the redline's clause reading. The home of chat-turn.ask-a-list | a set of pairings only means anything read whole, and the same card read as a queue of questions would hide the pairing it is there to settle | pm:request-2026-12-02-chat-flows.md "It is not used for the redline's clause reading, which is asked one position at a time." |
| feat.chat-how-it-asks.scope.the-work-log | in | the work log: the hairline box of steps, what each step names and how many it found, the aside that folds open, and what reduced motion does. The home of chat-turn.show-the-work-log | a step that says only that it finished tells the person nothing they can check, and reading the file before asking is only visible here | pm:request-2026-12-02-chat-flows.md "never a bare tick" |
| feat.chat-how-it-asks.scope.the-receipt | in | the receipt: an answered card becomes one line, a tick then the question then the answer, and stays where it was taken. The home of chat-turn.leave-a-receipt | the work after a question rests on its answer, so the answer has to stay readable beside the work | pm:request-2026-12-02-chat-flows.md "It stays in the conversation as the record of what was decided." |
| feat.chat-how-it-asks.scope.the-connector-gate | in | the gate before a source that cannot be reached: the live check before every read, one gate per provider per request, connected-but-not-shared, expired, and the Connected receipt shown once. The home of chat-turn.gate-a-source | a gate shown to somebody already connected is the one failure that makes the person distrust every later read | pm:request-2026-12-02-chat-flows.md "the gate appears only when the check says not connected" |
| feat.chat-how-it-asks.scope.the-draft-and-its-fields | in | the draft beside its fields: the page, the field panel, the ink of each source, the both-way binding, what emptying a field puts back, and the two muted redline inks. The home of chat-turn.show-a-draft-and-its-fields | where a value came from is what tells a thin draft from a strong one, and that is carried by the ink rather than by the words | pm:request-2026-12-02-chat-flows.md "Each filled value is underlined in the ink of where it came from" |
| feat.chat-how-it-asks.scope.citations | in | the citation chip: the record's own short name, the source glyph, what the pointer shows, and that it never reads as a hyperlink. The home of chat-turn.cite-a-source | every value and every claim owes its source, and a chip that reads like a link gets pressed instead of read | pm:request-2026-12-02-chat-flows.md "Never a hyperlink look." |
| feat.chat-how-it-asks.scope.follow-on-actions | out | the follow-on pills: suggestions only, drawn from what the brain can carry out here, nothing offered for an action it cannot do, and each one ignorable. The home of chat-turn.offer-follow-on-actions, whose rules are all kept as removed | later: a phase that takes the pills up. dec.2026-12-02.the-follow-on-pills-are-the-prototypes-and-not-this-phase carries Apoorva Ankit's answer that the pills are only for the prototype, all of them, so this surface is a record of what the demonstration offered rather than one of the ten this feature builds | pm:request-2026-12-02-chat-flows.md "Suggestions only, drawn from what the UnifyApps native enterprise brain knows and can do here" |
| feat.chat-how-it-asks.scope.what-it-read-and-assumed | in | the one sentence before any question: the job restated, with what was read and what was taken for granted. The home of chat-turn.say-what-it-read-and-assumed | a wrong pairing caught in that sentence costs nothing; caught after the drafting it costs the whole run | pm:request-2026-12-02-chat-flows.md "One sentence in the thread, before any question: the job, restated." |
| feat.chat-how-it-asks.scope.what-it-cannot-do | in | everything blocked said once, together: locked, scanned, an archive, cannot tell what this is, never one question per file. The home of chat-turn.say-what-it-cannot-do | the blocked parts are the only ones that wait, and one message per file turns a batch into an interrogation | pm:request-2026-12-02-chat-flows.md "Say what you cannot do once, together, and get on with the rest." |
| feat.chat-how-it-asks.scope.drawing-the-pill-row | out | the work that drew the row: Clavia offering what the brain can carry out here and nothing else, through chat-turn.offer-follow-on-actions | later: with the pills themselves, under dec.2026-12-02.the-follow-on-pills-are-the-prototypes-and-not-this-phase. It is kept in this table instead of section 4, because section 4 lists work this feature does now and no row of pills is drawn | pm:request-2026-12-02-chat-flows.md "Suggestions only, drawn from what the UnifyApps native enterprise brain knows and can do here" |
| feat.chat-how-it-asks.scope.something-else-row | out | the free-text Something else row at the foot of a question card, with Skip becoming Next once something is typed | later: after feat.chat-how-it-asks.scope.one-question-per-card is built, because the row is in the reference design only and no flow of her PRD answers through it | pm:request-2026-12-02-chat-flows.md "The prototype has no such row yet." |
| feat.chat-how-it-asks.scope.several-questions-in-one-card | out | one card carrying several choices at once, pre-answered with what Clavia inferred | out: it exists as a component and nothing asks through it, and the asking modes of this feature replace it with one question per card and a pager | pm:request-2026-12-02-chat-flows.md "Several choices in one card exists as a component and no flow uses it." |
| feat.chat-how-it-asks.scope.the-contrast-floor | out | the faint text and the hover grey of the reference artifact, which fail the repo's own contrast floor | out: she says they stay prototype-only and calls it a designer's decision, so no rule of this feature quotes a colour that fails the floor | pm:request-2026-12-02-chat-flows.md "They stay prototype-only." |
| feat.chat-how-it-asks.scope.the-shell-and-its-second-colourway | out | the rail width, the typefaces and the midnight navy colourway | out: it is the design system's, held in design/tokens.json for every surface at once, and nothing about how Clavia asks turns on it | pm:request-2026-12-02-chat-flows.md "Midnight navy is a variant of the same system" |

## 3. How a user does it
| id | step | screen control | action |
|---|---|---|---|
| feat.chat-how-it-asks.step.answer-an-option | press the option row that answers the question on the card | screen.chat-question-card.option | chat-thread.ask |
| feat.chat-how-it-asks.step.answer-by-key | press the number key of that row instead, 1 to 9 | screen.chat-question-card.key | chat-thread.ask |
| feat.chat-how-it-asks.step.apply-a-whole-list | tick the rows that are right, open a row's picker to change what it answers or to take it out, tick a row that was left out so it joins the work, then press the counting primary, which applies the ticked rows and nothing else (the putting back exists for kind.chat-flow.flow-11-6d-one-of-them-is-not-ours-to-mark-up, where the invoice, the third-party agreement and the one already signed are each yours to put back) | screen.list-card.apply | chat-thread.ask |
| feat.chat-how-it-asks.step.correct-whose-paper | tap the whose-paper line in the work log to correct what was read rather than asked | screen.work-log.correct-whose-paper | chat-thread.ask |

## 4. Work with no screen
| id | what | actor | action |
|---|---|---|---|
| feat.chat-how-it-asks.work.ask-one-question | Clavia puts up one question card for the one decision it cannot make for itself | actor.clavia | chat-turn.ask-one-question |
| feat.chat-how-it-asks.work.ask-a-list | Clavia puts up the list card where the answer is a set of pairings | actor.clavia | chat-turn.ask-a-list |
| feat.chat-how-it-asks.work.show-the-work-log | Clavia writes the steps as it runs them, with what each one read and how many | actor.clavia | chat-turn.show-the-work-log |
| feat.chat-how-it-asks.work.leave-a-receipt | Clavia collapses an answered card to its one-line record | actor.clavia | chat-turn.leave-a-receipt |
| feat.chat-how-it-asks.work.gate-a-source | Clavia checks the live connection before a read and raises one gate per provider when it is not there | actor.clavia | chat-turn.gate-a-source |
| feat.chat-how-it-asks.work.show-a-draft-and-its-fields | Clavia opens the draft with its field panel and inks each value by where it came from | actor.clavia | chat-turn.show-a-draft-and-its-fields |
| feat.chat-how-it-asks.work.cite-a-source | Clavia puts a chip on every value and claim it states | actor.clavia | chat-turn.cite-a-source |
| feat.chat-how-it-asks.work.say-what-it-read-and-assumed | Clavia states the job back in one sentence before it asks anything | actor.clavia | chat-turn.say-what-it-read-and-assumed |
| feat.chat-how-it-asks.work.say-what-it-cannot-do | Clavia says everything it cannot read in one message, together | actor.clavia | chat-turn.say-what-it-cannot-do |

## 5. Targets
None: no row of [goals-duties-cost.md](../part-0-front/goals-duties-cost.md) measures a chat surface, and this feature opens none of its own, because every number her PRD gives for these ten surfaces is a measurement of the reference artifact (a type size, a panel width, a row height) rather than a thing one load has to meet, and nothing can be read off the prototype either: it runs on made-up data, so its cards cost nothing to draw and its steps count rows that were never read. What one run of this asking costs and how many people ask at once are the two numbers the design needs, and they are the two questions in section 7.

## 6. Slices
None: the slices come from scan-gaps, one per action, and this feature has ten action pages, one per surface: chat-turn.ask-one-question, chat-turn.ask-a-list, chat-turn.show-the-work-log, chat-turn.leave-a-receipt, chat-turn.gate-a-source, chat-turn.show-a-draft-and-its-fields, chat-turn.cite-a-source, chat-turn.offer-follow-on-actions, chat-turn.say-what-it-read-and-assumed and chat-turn.say-what-it-cannot-do. None of them is started by a person, so each slice is a surface drawn inside a run of one of the other six features, and the six asking modes it draws by are kind.asking-mode.

## 7. Questions about scope
Depth is full, for this feature and the six beside it, at Apoorva Ankit's own word in chat on 2026-12-02 and against a recommendation to keep the flow groups at medium.

```question
id: q.chat-how-it-asks-load-in-numbers
blocks: [feat.chat-how-it-asks]
ask: How many people have a question card, a list card or a work log open at once, and how many cards and work-log steps does one working day draw? Nothing can be read off the prototype: it runs on made-up data, and the recorded run of all 58 flows (262 single questions and 7 list cards) is one person walking one main path, not a load. The numbers decide whether a card's state and a run's place in it can be held in the open page or have to be stored, which is a design choice nobody can make without them.
options: [engineering gives the numbers; the PM names a ceiling first and engineering builds to it]
recommended: engineering gives the numbers
default_if_no_answer: wait
door: one-way
level: main
who: engineering
status: open
```

```question
id: q.chat-how-it-asks-cost-in-numbers
blocks: [feat.chat-how-it-asks]
ask: What may one run of this asking cost: the work log's reads, the one sentence that restates the job, and the model call that works out which mode a question is in and what each option's consequence says? Her PRD gives no figure for any of it, and the prototype's cards are drawn from fixtures, so there is nothing to carry. A ceiling per person a day, or per workspace, is the other half of the answer.
options: [engineering gives the numbers; the PM names a ceiling first and engineering builds to it]
recommended: engineering gives the numbers
default_if_no_answer: wait
door: one-way
level: main
who: engineering
status: open
```
