---
id: book.answer-chat-turn-offer-follow-on-actions
kind: generated
title: What happens when someone does this: Offer what the person might do next, as pills nothing runs on its own
status: generated
---

# What happens when: Offer what the person might do next, as pills nothing runs on its own

Action `chat-turn.offer-follow-on-actions`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/chat-turn/offer-follow-on-actions.md](../part-1-chat/chat-turn/offer-follow-on-actions.md).

## In short

- **Who may:** Clavia (`actor.clavia`).
- **Started from:** the action Send a message in a conversation, and get the turn it runs.
- **Its own rules:** 8 (8 removed).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

**This page is the prototype's record, and none of its rules is this phase's product.** Apoorva Ankit
settled on 2026-12-02 that the pills are only for the prototype, all of them, and
dec.2026-12-02.the-follow-on-pills-are-the-prototypes-and-not-this-phase carries that answer with the
cost she was shown: every rule below keeps its sentence, its id and its sources with
`status: removed`, so what the demonstration offered stays readable and nobody builds it. The page is
kept for exactly that reason. What follows is written in the present tense because it describes what
the prototype did, not what the product will do.

After a result, Clavia offers one row of pills saying what the person might do next: file it on a
request, make something else from the same analysis, write a covering note, keep the ladder or the
template that arrived as a file, publish a template, turn an answer into a page. Each is a
suggestion, each is one tap to accept, and each can be ignored. None of them runs on its own.

They are drawn from what the enterprise brain knows and can do for this matter, so a suggestion
appears only where it can actually be carried out here. Nothing is offered that Clavia could not
do if it were pressed.

**Nothing of this is built.** What each pill then does belongs to the action it starts:
chat-thread.make-something-else-from-this for the eleven outputs,
chat-thread.update-a-request-from-chat for filing it on a request, chat-thread.make-a-template for
publishing a template. This page is the offer.

(from [part-1-chat/chat-turn/offer-follow-on-actions.md](../part-1-chat/chat-turn/offer-follow-on-actions.md))

## 2. Rules it follows

#### chat-turn.offer-follow-on-actions.r.a-pill-is-a-suggestion-and-never-runs-on-its-own · A pill is a suggestion the person presses, and nothing runs on its own
**The system shall** offer every follow-on action as a button the person presses, and **shall not** carry any of them out unasked.
- Status: removed.
- Example chat-turn.offer-follow-on-actions.x.the-pills-sit-and-wait: Given a redline just finished, on a document that came from a request. When the reply is drawn. Then one row of pills sits under the result, offering to file it on the request and to make something else from it; the redline is not filed anywhere, nothing is tagged on the request, and no note is written; the person leaves the conversation without pressing any of them and nothing has happened.

#### chat-turn.offer-follow-on-actions.r.nothing-is-offered-that-cannot-be-carried-out-here · Nothing is offered that the brain cannot carry out here
**If** the brain cannot carry an action out for this matter, **then the system shall** show no pill for it.
- Status: removed; open: q.chat-asks-pills-what-the-brain-is-asked.
- Example chat-turn.offer-follow-on-actions.x.a-pill-the-brain-cannot-do-is-not-offered: Given a redline on a document that belongs to no request, in a workspace whose mail is not connected. When the reply is drawn. Then no pill offers to file it on a request, because there is none to file it on; no pill offers an email, because the brain cannot send or draft one here; the pills that are offered are the ones that can be carried out.
- Example chat-turn.offer-follow-on-actions.x.the-pills-sit-and-wait: Given a redline just finished, on a document that came from a request. When the reply is drawn. Then one row of pills sits under the result, offering to file it on the request and to make something else from it; the redline is not filed anywhere, nothing is tagged on the request, and no note is written; the person leaves the conversation without pressing any of them and nothing has happened.

#### chat-turn.offer-follow-on-actions.r.the-pills-are-one-row-after-the-result · The pills are one row, after the result
**When** a result has been shown, **the system shall** put its follow-on actions in one row of hairline pills under it.
- Status: removed.
- Example chat-turn.offer-follow-on-actions.x.the-pills-sit-and-wait: Given a redline just finished, on a document that came from a request. When the reply is drawn. Then one row of pills sits under the result, offering to file it on the request and to make something else from it; the redline is not filed anywhere, nothing is tagged on the request, and no note is written; the person leaves the conversation without pressing any of them and nothing has happened.

#### chat-turn.offer-follow-on-actions.r.which-pill-follows-which-result · Which pill is offered turns on what the result was
**When** the pills are drawn, **the system shall** offer each one only after the kind of result it belongs to: filing on a request and making something else after a redline or a draft, a covering note after a draft or a summary, keeping a playbook or a template where the ladder or the template arrived as a file, publishing after a template is made, and a page after a status or the day.
- Status: removed.
- Example chat-turn.offer-follow-on-actions.x.the-pills-sit-and-wait: Given a redline just finished, on a document that came from a request. When the reply is drawn. Then one row of pills sits under the result, offering to file it on the request and to make something else from it; the redline is not filed anywhere, nothing is tagged on the request, and no note is written; the person leaves the conversation without pressing any of them and nothing has happened.
- Example chat-turn.offer-follow-on-actions.x.the-keep-it-pill-is-offered-once: Given a redline read against a ladder the person attached as a spreadsheet. When the work is done. Then one pill offers to keep that ladder as a playbook; it is offered after the work and not before it, and only once; nothing is added to the playbooks until it is pressed.

#### chat-turn.offer-follow-on-actions.r.the-keep-it-pill-is-offered-once-after-the-work · Keeping a ladder or a template that arrived as a file is offered once, after the work
**When** the playbook or the template used in a run arrived as a file rather than from the shelf, **the system shall** offer once, after the work is done, to keep it, as a button.
- Status: removed.
- Example chat-turn.offer-follow-on-actions.x.the-keep-it-pill-is-offered-once: Given a redline read against a ladder the person attached as a spreadsheet. When the work is done. Then one pill offers to keep that ladder as a playbook; it is offered after the work and not before it, and only once; nothing is added to the playbooks until it is pressed.

#### chat-turn.offer-follow-on-actions.r.publishing-is-the-persons-own-act · Publishing a template is the person's own act, and is never done for them
**If** the result is a template Clavia made, **then the system shall** offer publishing it as a button and **shall not** publish it, nor make it live for other people, itself.
- Status: removed.
- Example chat-turn.offer-follow-on-actions.x.publishing-waits-for-the-person: Given a template Clavia has just made from three signed agreements. When the reply is drawn. Then a pill offers to publish it for everyone; the template is a draft until that is pressed, and nobody outside the chat can draft from it; pressing nothing leaves it a draft.
- Example chat-turn.offer-follow-on-actions.x.the-pills-sit-and-wait: Given a redline just finished, on a document that came from a request. When the reply is drawn. Then one row of pills sits under the result, offering to file it on the request and to make something else from it; the redline is not filed anywhere, nothing is tagged on the request, and no note is written; the person leaves the conversation without pressing any of them and nothing has happened.

#### chat-turn.offer-follow-on-actions.r.a-note-pill-offers-a-draft-and-never-a-send · A pill that offers a note offers a draft, never a send
**If** a pill offers an email or a note, **then the system shall** draft it with no recipient on it and **shall not** send it.
- Status: removed.
- Example chat-turn.offer-follow-on-actions.x.a-covering-note-is-a-draft-with-no-recipient: Given a draft just made, and a pill offering an email to send it with. When the person presses that pill. Then a covering note is drafted with no recipient on it; nothing is sent, and nobody is told; the note holds none of our playbook.
- Example chat-turn.offer-follow-on-actions.x.the-pills-sit-and-wait: Given a redline just finished, on a document that came from a request. When the reply is drawn. Then one row of pills sits under the result, offering to file it on the request and to make something else from it; the redline is not filed anywhere, nothing is tagged on the request, and no note is written; the person leaves the conversation without pressing any of them and nothing has happened.

#### chat-turn.offer-follow-on-actions.r.the-pills-stay-after-one-is-taken · The pills stay after one is taken
**When** a pill is pressed, **the system shall** leave the result and the rest of the row in place.
- Status: removed.
- Example chat-turn.offer-follow-on-actions.x.the-row-survives-one-press: Given a redline with its row of pills, one of them making something else from the analysis. When the person presses it and the output is made. Then the redline is still there and so is the row of pills; the person can press a second one for a second output.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: n/a, a row of pills is never copied; each reply is offered its own.
- **deleted-link**: [q.chat-asks-pills-when-what-they-act-on-is-gone](../part-1-chat/chat-turn/offer-follow-on-actions.md). Open question: A pill is drawn to file a result on a request, or to keep a ladder as a playbook. That request is closed or deleted, or that file is gone, before the person presses it. What happens on the press?
- **empty-input**: [q.chat-asks-pills-when-there-are-none](../part-1-chat/chat-turn/offer-follow-on-actions.md). Open question: Every pill of a result turns out to be one the brain cannot carry out here. What is shown then? The book already has a conflict about a reply with nothing to offer (chat-turn.conflict.a-reply-with-nothing-to-offer-has-no-suggestions).
- **outside**: [chat-turn.offer-follow-on-actions.r.a-pill-is-a-suggestion-and-never-runs-on-its-own](../part-1-chat/chat-turn/offer-follow-on-actions.md) · A pill is a suggestion the person presses, and nothing runs on its own (removed).
- **outside-must-not-hold**: [chat-turn.offer-follow-on-actions.r.a-note-pill-offers-a-draft-and-never-a-send](../part-1-chat/chat-turn/offer-follow-on-actions.md) · A pill that offers a note offers a draft, never a send (removed).
- **outside-value**: [q.chat-asks-pills-what-the-brain-is-asked](../part-1-chat/chat-turn/offer-follow-on-actions.md). Open question: The pills are drawn from the action list the enterprise brain holds for this matter, and nothing is shown for an action it cannot carry out. What is the brain actually asked, and what does it answer with: the actions, the connectors, the record and the counterparty?
- **same-time**: [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat's box refuses a typed message while the reply runs, and says so (decided).
- **server-check**: [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md). Open question: Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too?
- **time**: [chat-turn.offer-follow-on-actions.r.the-keep-it-pill-is-offered-once-after-the-work](../part-1-chat/chat-turn/offer-follow-on-actions.md) · Keeping a ladder or a template that arrived as a file is offered once, after the work (removed).
- **who-may**: [chat-turn.offer-follow-on-actions.r.nothing-is-offered-that-cannot-be-carried-out-here](../part-1-chat/chat-turn/offer-follow-on-actions.md) · Nothing is offered that the brain cannot carry out here (removed; open: q.chat-asks-pills-what-the-brain-is-asked).
- **who-receives**: [chat-turn.offer-follow-on-actions.r.a-note-pill-offers-a-draft-and-never-a-send](../part-1-chat/chat-turn/offer-follow-on-actions.md) · A pill that offers a note offers a draft, never a send (removed).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat's box refuses a typed message while the reply runs, and says so (decided).

## 10. Open questions on the way

- [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md) (one-way door, open): Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too? If no answer: wait.
- [q.chat-asks-pills-what-the-brain-is-asked](../part-1-chat/chat-turn/offer-follow-on-actions.md) (two-way door, open): The pills are drawn from the action list the enterprise brain holds for this matter, and nothing is shown for an action it cannot carry out. What is the brain actually asked, and what does it answer with: the actions, the connectors, the record and the counterparty? If no answer: one read per reply, asking which of a fixed list of follow-on actions can be carried out for this matter.
- [q.chat-asks-pills-when-there-are-none](../part-1-chat/chat-turn/offer-follow-on-actions.md) (two-way door, open): Every pill of a result turns out to be one the brain cannot carry out here. What is shown then? The book already has a conflict about a reply with nothing to offer (chat-turn.conflict.a-reply-with-nothing-to-offer-has-no-suggestions). If no answer: no row at all, rather than a row of pills that cannot be carried out.
- [q.chat-asks-pills-when-what-they-act-on-is-gone](../part-1-chat/chat-turn/offer-follow-on-actions.md) (two-way door, open): A pill is drawn to file a result on a request, or to keep a ladder as a playbook. That request is closed or deleted, or that file is gone, before the person presses it. What happens on the press? If no answer: the press says the thing is gone and nothing is written, and the pill goes.

See also: [the chat-turn page](../part-1-chat/chat-turn/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
