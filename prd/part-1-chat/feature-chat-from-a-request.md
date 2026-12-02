---
id: feat.chat-from-a-request
kind: feature
title: Start from a piece of work rather than a document
part: part-1-chat
depth: full
old_ids: [feat.chat-from-a-request.step.take-a-follow-on -> feat.chat-from-a-request.scope.the-three-pills-under-an-answer]
status: draft
actors: [actor.lawyer, actor.legal-admin, actor.clavia]
load: q.chat-from-a-request-load-in-numbers
cost: q.chat-from-a-request-cost-in-numbers
---

# Start from a piece of work rather than a document

## 1. Job
When what I have in front of me is a piece of work rather than a file — a ticket with a counterparty, a history, documents and somebody waiting on me — I want everything it touches read at once and told back to me, with who said what and what nobody read, and nothing changed on it until I press — so I can pick up a matter I have not looked at for a week without opening six places to do it.

## 2. In and out
| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.chat-from-a-request.scope.status | in | where a request stands: the record and everything it touches read, state sorted from activity, which source said what, and the ending that names what it did not read. The home of chat-thread.say-where-a-request-stands. It carries kind.chat-flow.flow-38-where-a-request-stands | the state of a matter is spread over documents, mail, a channel and somebody's memory, and reading all of it at once is the whole of what this adds | pm:request-2026-12-02-chat-flows.md "reads the request and everything it touches, sorts state from activity" |
| feat.chat-from-a-request.scope.update | in | changing a request from the chat: one card that says what will change, shown before anything is written, with the change written now and said in the activity of the request, or nothing written at all. The home of chat-thread.update-a-request-from-chat. It carries kind.chat-flow.flow-39-update-a-request | it is the one journey of the 59 that writes to a record other people see without being told, so the card comes before the write rather than after it | pm:request-2026-12-02-chat-flows.md "shown before it is written, because others see it" |
| feat.chat-from-a-request.scope.the-day | in | the day: open requests, the channels and chats for anything being asked of the person, and what they sent that nobody answered, ordered by what goes wrong if nobody touches it today. The home of chat-thread.plan-my-day. It carries kind.chat-flow.flow-40-what-i-should-be-doing-today | a list by date is a list of dates; what a person needs is the one thing that breaks if it waits, which is a different ordering | pm:request-2026-12-02-chat-flows.md "orders them by what goes wrong if nobody touches it today, not by date" |
| feat.chat-from-a-request.scope.negotiation-help | in | help with a negotiation: points, each with what it rests on, the three kinds of backing kept unequal, and the refusals — never our red line as a threat, never an invented precedent, never what their deal is worth. The home of chat-thread.help-me-negotiate. It carries kind.chat-flow.flow-41-help-me-negotiate-this | a point with nothing under it is an opinion, and the three backings predict different things, so saying which is which is the advice | pm:request-2026-12-02-chat-flows.md "Three kinds of backing, not equal" |
| feat.chat-from-a-request.scope.open-requests-summary | in | every open request in one summary, grouped by what somebody senior would act on, written to be read by somebody who will not open any of them. The home of chat-thread.summarise-every-open-request. It carries kind.chat-flow.flow-42-a-summary-of-every-open-request | the reader of this one never opens the records, so the grouping is the document rather than a view of it | pm:request-2026-12-02-chat-flows.md "Reads every open request and groups them by what somebody senior would act on." |
| feat.chat-from-a-request.scope.redline-from-a-ticket | in | redlining the newest document on a ticket, taken by its last version rather than by the order things were attached, and then the playbook asked and the setup run as any other redline. It has no action of its own here: the work is written on chat-thread.redline-against-a-playbook, where this is a start, and it carries kind.chat-flow.flow-37-redline-the-latest-document-on-a-ticket | her own section 5.3 counts six journeys in this group, so the row belongs here while the work stays in one home under feat.chat-redline-journeys.scope.one-document-one-playbook | pm:request-2026-12-02-chat-flows.md "These start from a ticket, not a document." |
| feat.chat-from-a-request.scope.the-three-pills-under-an-answer | out | the step that took a pill under an answer of this group: As a document, As a dashboard, or An email to send it with, on screen.bot-turn.follow-up | later: whenever a pill is drawn again. dec.2026-12-02.the-follow-on-pills-are-the-prototypes-and-not-this-phase took all six of her pills out together, so a status or a day cannot be turned into a page and no covering note is offered here; asking for any of it in words is a different matter and is untouched | pm:request-2026-12-02-chat-flows.md "Turns the answer into a page." |
| feat.chat-from-a-request.scope.filing-a-result-on-a-request | out | filing a redline, a draft or a summary onto a request as its next version | out: it is the follow-on pill Add this to a request, and the write itself is part-4-requests' work on the request's own versions, reached only by a press | pm:request-2026-12-02-chat-flows.md "Files it on a request, as the next version. Offered, never automatic." |
| feat.chat-from-a-request.scope.sending-any-of-it | out | sending what this group writes: the status as mail, the note a summary offers | out: nothing in these journeys sends anything and no note they write carries a recipient; her section W and her section 6 disagree about the summary's offered note, which is written as a conflict on chat-thread.summarise-every-open-request rather than settled here | pm:request-2026-12-02-chat-flows.md "Never send a note. Never put a recipient on one." |
| feat.chat-from-a-request.scope.the-wider-reading-of-admin | out | reading channels and chats the person does not already have access to, wherever they are an admin | ruled out, not waiting: she answered q.chat-thread-plan-my-day-wherever-the-user-is-an-admin on 2026-12-02 with "admin of the channel", which settled that a channel the person administers is searched and left chat-thread.gather-my-actionables.r.the-asks-gathered-are-only-the-ones-the-person-could-already-read standing. An admin may already read the channel they administer, so the wider reading — surfacing what the person could not have read there — is out for good rather than later (dec.2026-12-02.any-signed-in-person-may-run-a-chat-job names the bound; chat-thread.plan-my-day.r.which-places-it-may-read carries it) | pm:request-2026-12-02-chat-flows.md "Reads open requests, the channels and chats for anything being asked of you" |

## 3. How a user does it
| id | step | screen control | action |
|---|---|---|---|
| feat.chat-from-a-request.step.ask-where-it-stands | name the request and ask what the latest on it is | screen.composer.send | chat-thread.say-where-a-request-stands |
| feat.chat-from-a-request.step.say-what-to-change | name the request and say what to change on it | screen.composer.send | chat-thread.update-a-request-from-chat |
| feat.chat-from-a-request.step.agree-the-change | press the option that writes the change, or the one that leaves it (this step exists for kind.chat-flow.flow-39-update-a-request, the one journey here that writes) | screen.chat-question-card.option | chat-thread.update-a-request-from-chat |
| feat.chat-from-a-request.step.ask-for-the-day | ask what to be doing today | screen.composer.send | chat-thread.plan-my-day |
| feat.chat-from-a-request.step.ask-for-help-negotiating | say who is refusing to move and on what | screen.composer.send | chat-thread.help-me-negotiate |
| feat.chat-from-a-request.step.ask-for-the-summary | ask for a summary of every open request | screen.composer.send | chat-thread.summarise-every-open-request |

## 4. Work with no screen
| id | what | actor | action |
|---|---|---|---|
| feat.chat-from-a-request.work.none | n/a: no timer and no program starts any of these five. The day is read when the person asks for it rather than pushed at them, which is what keeps it a conversation and not a digest, and part-4-requests' own daily digest timer is a different thing on a different surface | n/a: no actor | n/a: no action |

## 5. Targets
None: no row of [goals-duties-cost.md](../part-0-front/goals-duties-cost.md) measures a read of a request from the chat, and this feature opens none of its own, because her PRD gives no figure anywhere in section 5.3: every journey here is recorded as asking nothing and returning a page of prose, and the one count the group needs, how many rows a status or a summary may read before it caps, is asked as the read-cap case on each of the five action pages rather than as a target. The load and cost numbers are the two questions in section 7.

## 6. Slices
None: the slices come from scan-gaps, one per action, and this feature has five action pages: chat-thread.say-where-a-request-stands, chat-thread.update-a-request-from-chat, chat-thread.plan-my-day, chat-thread.help-me-negotiate and chat-thread.summarise-every-open-request. The sixth row of section 2, redlining from a ticket, has no slice here: its slice is the redline's own, with the ticket as the start.

## 7. Questions about scope
Seven places where this group and part-4-requests disagree are recorded in prd-work/notes/cf-request.md and asked on the five action pages; none of them is settled on this page.

```question
id: q.chat-from-a-request-load-in-numbers
blocks: [feat.chat-from-a-request]
ask: How many open requests may one person have, how many does a summary of every open request read, and how many people ask for their day at the same hour? The day and the summary are the two journeys that read every open record at once rather than one, so their cost rises with the firm's whole pipeline rather than with one matter. Her PRD gives no figure, and the prototype's requests are fixtures.
options: [engineering gives the numbers; the PM names a ceiling first and engineering builds to it]
recommended: engineering gives the numbers
default_if_no_answer: wait
door: one-way
level: main
who: engineering
status: open
```

```question
id: q.chat-from-a-request-cost-in-numbers
blocks: [feat.chat-from-a-request]
ask: What may one of these answers cost? A status reads the request, its documents, its mail, its channel and its activity; the day reads every open request plus the channels and chats for anything being asked of the person; negotiation help reads what we have signed with that counterparty and every round we have had with them. Is there a ceiling per answer, per person a day, or per workspace, and does the day's read of channels and chats carry a cost per connector?
options: [engineering gives the numbers; the PM names a ceiling first and engineering builds to it]
recommended: engineering gives the numbers
default_if_no_answer: wait
door: one-way
level: main
who: engineering
status: open
```
