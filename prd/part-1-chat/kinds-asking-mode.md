---
id: kind.asking-mode
kind: kinds
title: The six modes a chat flow asks in, and the surface each one uses
of: nothing is stored yet: the mode a question is asked in, named by the question rules of feat.chat-how-it-asks
closed: yes
status: draft
---

# The six modes a chat flow asks in, and the surface each one uses

## 1. What the list is
Every question any of the chat flows asks is asked in one of six modes, and which mode it is turns
on the shape of the answer rather than on taste: the PM's PRD of 2026-12-02 says so in her own
words
(pm:request-2026-12-02-chat-flows.md "Every question falls into one of six modes, and the mode is decided by the shape of the answer, not by taste.").
So the mode is not a style a flow may pick. A question asked in the wrong mode is a defect of that
flow, in the same way as a flow that breaks one of her sixteen principles.

Four of the six modes are the question card
([chat-turn/ask-one-question.md](chat-turn/ask-one-question.md)) and differ only in how often the
question is asked: once, once for a batch, once per document, or once per collision or ripple. One
is the list card ([chat-turn/ask-a-list.md](chat-turn/ask-a-list.md)). The sixth asks nothing at
all: the record or the sentence already answers it, so it is said instead
([chat-turn/say-what-it-read-and-assumed.md](chat-turn/say-what-it-read-and-assumed.md)).

**Nothing is built and nothing is stored.** No field of this book holds this value: the list is
here so that every question rule, on every page of these seven features, can name the mode it is
in and be checked against her section 2. Every row reads planned, and the counts of questions in
her PRD (262 single questions and 7 list cards over the main path of 58 flows) are the prototype's
own, not a rule.

**A seventh shape exists and is used by nothing.** Several choices on one card is built as a
component and no flow uses it, and the setup questions that were once one pre-answered card are now
one question per card with a pager
(pm:request-2026-12-02-chat-flows.md "Several choices in one card exists as a component and no flow uses it.").
It is not a mode, so it has no row: a row would say some flow may ask that way, and none may.

## 2. Kinds
| id | value stored | label | status | calls actions | stores links | outside effect | listens to | source |
|---|---|---|---|---|---|---|---|---|
| kind.asking-mode.one-at-a-time | `one-at-a-time` | one at a time, on the question card docked above the composer, used wherever the answer changes what happens next — all but ten of her flows | planned | chat-turn.ask-one-question | n/a: nothing is stored, so no link is stored either | no | n/a: a question is asked by the turn that needs the answer and listens to nothing | pm:request-2026-12-02-chat-flows.md "One at a time (question card, docked above the composer)" · pm:request-2026-12-02-chat-flows.md "The answer changes what happens next" |
| kind.asking-mode.all-at-once-as-a-list | `list` | all at once, as a list on the mapping card, used where the answer is a set of pairings that only makes sense read as a whole | planned | chat-turn.ask-a-list | n/a: nothing is stored, so no link is stored either | no | n/a: a question is asked by the turn that needs the answer and listens to nothing | pm:request-2026-12-02-chat-flows.md "All at once, as a list (mapping card)" · pm:request-2026-12-02-chat-flows.md "The answer is a set of pairings that only makes sense read as a whole" |
| kind.asking-mode.once-for-the-batch | `once-for-the-batch` | once for the whole batch, on the question card, used where the question is about the negotiation rather than about one document, and applied to every document in it | planned | chat-turn.ask-one-question | n/a: nothing is stored, so no link is stored either | no | n/a: a question is asked by the turn that needs the answer and listens to nothing | pm:request-2026-12-02-chat-flows.md "Once for the batch" · pm:request-2026-12-02-chat-flows.md "The question is about the negotiation, not about one document" · pm:request-2026-12-02-chat-flows.md "Asked a single time and applied to every document in the batch." |
| kind.asking-mode.once-per-document | `once-per-document` | once for each document, on the question card, used where the question is about that document's own reading, and never skipped because it is a batch | planned | chat-turn.ask-one-question | n/a: nothing is stored, so no link is stored either | no | n/a: a question is asked by the turn that needs the answer and listens to nothing | pm:request-2026-12-02-chat-flows.md "Once per document" · pm:request-2026-12-02-chat-flows.md "The question is about one document's reading" · pm:request-2026-12-02-chat-flows.md "Asked for each document and never skipped for a batch." |
| kind.asking-mode.once-per-collision-or-ripple | `once-per-collision` | once for each collision or ripple, on the question card, used where two playbooks want the same clause or one change moves another, asked before anything is drafted | planned | chat-turn.ask-one-question | n/a: nothing is stored, so no link is stored either | no | n/a: a question is asked by the turn that needs the answer and listens to nothing | pm:request-2026-12-02-chat-flows.md "Once per collision / ripple" · pm:request-2026-12-02-chat-flows.md "Two playbooks want the same clause, or one change moves another" · pm:request-2026-12-02-chat-flows.md "One card per collision or ripple, before anything is drafted, and the answer is applied." |
| kind.asking-mode.said-not-asked | `said` | said and not asked, in the thread with where it came from, used where the record or the sentence already answers it, and never asked again | planned | chat-turn.say-what-it-read-and-assumed | n/a: nothing is stored, so no link is stored either | no | n/a: nothing is asked at all in this mode, so there is nothing to listen to | pm:request-2026-12-02-chat-flows.md "Said, not asked" · pm:request-2026-12-02-chat-flows.md "The record or the sentence already answers it" · pm:request-2026-12-02-chat-flows.md "Stated in the thread with where it came from, so a wrong inference can be caught. Never asked again." |

### Where each mode is used, as her PRD records it
The flows themselves are the pages of the other six features; this table is only which mode each
kind of question is asked in, so no page has to guess.

| question | mode | where it is written |
|---|---|---|
| which playbook, whose paper, which side, which position | kind.asking-mode.one-at-a-time | chat-thread.redline-against-a-playbook |
| a clause reading in doubt, and each doubt after it | kind.asking-mode.once-per-document | chat-thread.settle-a-clause-reading |
| a clause that moves with one that changed | kind.asking-mode.once-per-collision-or-ripple | chat-thread.settle-a-ripple |
| which position to draft to, and how to work through a batch | kind.asking-mode.once-for-the-batch | chat-thread.redline-a-batch |
| which playbook for which document | kind.asking-mode.all-at-once-as-a-list | chat-thread.redline-a-batch |
| two playbooks that would rewrite one clause | kind.asking-mode.once-per-collision-or-ripple | chat-thread.redline-against-several-playbooks |
| what in the file answers what | kind.asking-mode.all-at-once-as-a-list | chat-thread.draft-from-a-file-of-values |
| one field about this deal | kind.asking-mode.one-at-a-time | chat-thread.draft-from-a-template |
| what becomes a field | kind.asking-mode.all-at-once-as-a-list | chat-thread.make-a-template |
| the counterparty, the request named in the sentence, what the record filled, the person's habits, what a translation leaves alone | kind.asking-mode.said-not-asked | chat-turn.say-what-it-read-and-assumed |

## 3. Open questions
None of its own: the six modes are her own list and it is closed. What is open is asked where it
belongs — whether a run's pager shows (q.chat-asks-pager-rule), where a question may be walked away
from (q.chat-asks-where-the-stop-is-offered), and whether a long run of one-at-a-time field cards
should become a list card instead (q.chat-thread-draft-from-a-template-long-field-runs), which is
her open decision 10 and the one question that would move questions from one mode to the other.
