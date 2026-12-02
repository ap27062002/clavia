---
id: book.answer-chat-turn-show-the-work-log
kind: generated
title: What happens when someone does this: Show the work log of what the agent is doing, step by step
status: generated
---

# What happens when: Show the work log of what the agent is doing, step by step

Action `chat-turn.show-the-work-log`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/chat-turn/show-the-work-log.md](../part-1-chat/chat-turn/show-the-work-log.md).

## In short

- **Who may:** Clavia (`actor.clavia`).
- **Started from:** the action Send a message in a conversation, and get the turn it runs.
- **Its own rules:** 10 (9 decided, 1 unknown).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Clavia shows what it is doing while it does it, in a hairline box of steps above its answer, so the
person is never watching nothing. Each step says what it read and how much of it: a ring while it
runs, a tick that draws itself when it lands, and its own count on the right. A step may fold open
an aside under itself. Once the work is finished the box folds to one line. Every flow shows it
before its first card or message.

**Nothing of this is built**, and the step labels and counts in her PRD are sample data. What steps
a particular flow runs — reading the agreement definitions first, looking up what we hold on the
counterparty, reading a template and its fields — belongs to that flow's page. This page is the box
they are shown in.

What the work log says is also where some answers are stated rather than asked: whose paper a
document is is read from the ticket, the sender or the document and said here, with one tap to
correct (chat-thread.redline-against-a-playbook), which is kind.asking-mode.said-not-asked
([kinds-asking-mode.md](../part-1-chat/kinds-asking-mode.md)).

(from [part-1-chat/chat-turn/show-the-work-log.md](../part-1-chat/chat-turn/show-the-work-log.md))

## 2. Rules it follows

#### chat-turn.show-the-work-log.r.a-hairline-box-of-steps-that-folds · The work log is a hairline box of steps that folds out and back to one line
**When** a turn begins its work, **the system shall** show a hairline-bordered box above the answer with a heading line and one row per step, and **shall** fold it back to that one line once the work is finished.
- Status: decided.
- Example chat-turn.show-the-work-log.x.the-box-runs-then-folds: Given a flow with three steps to run before its first question. When the person presses send. Then the hairline box appears before any card or message, with its heading line and the three steps; the step that is running carries a ring, and the ones that have landed carry a drawn tick and their own result on the right; once the third step lands the box folds to its one line; only then does the first question card open.

#### chat-turn.show-the-work-log.r.every-flow-shows-it-before-its-first-card · Every flow shows the work log before it asks or says anything
**When** a flow starts, **the system shall** show the work log before its first card and before its first message, whether or not that flow asks anything at all.
- Status: decided.
- Example chat-turn.show-the-work-log.x.the-box-runs-then-folds: Given a flow with three steps to run before its first question. When the person presses send. Then the hairline box appears before any card or message, with its heading line and the three steps; the step that is running carries a ring, and the ones that have landed carry a drawn tick and their own result on the right; once the third step lands the box folds to its one line; only then does the first question card open.
- Example chat-turn.show-the-work-log.x.a-flow-that-asks-nothing-still-shows-its-work: Given a flow that asks nothing at all, such as one that reads a request and says where it stands. When the person presses send. Then the work log is still shown, with what it read as its steps; the answer follows it.

#### chat-turn.show-the-work-log.r.a-step-shows-a-ring-then-a-tick-and-its-count · A step rings while it runs, ticks when it lands, and carries its own count
**While** a step is running, **the system shall** show a ring on it, and **when** it lands, **shall** draw its tick and put that step's own result on the right.
- Status: decided.
- Example chat-turn.show-the-work-log.x.the-box-runs-then-folds: Given a flow with three steps to run before its first question. When the person presses send. Then the hairline box appears before any card or message, with its heading line and the three steps; the step that is running carries a ring, and the ones that have landed carry a drawn tick and their own result on the right; once the third step lands the box folds to its one line; only then does the first question card open.

#### chat-turn.show-the-work-log.r.a-step-that-reads-a-file-names-it-and-counts-what-it-found · A step that reads something names it and says how much it found
**When** a step reads a file, **the system shall** name that file in the step and say how many values or clauses it found in it.
- Status: decided.
- Example chat-turn.show-the-work-log.x.a-reading-step-names-the-file-and-the-count: Given a template with seven fields, a record that answers five of them, and a second file the step cannot open. When the work log runs. Then the step that read the template names the template and says it holds seven fields; the step that filled from the record says five of seven; the step that could not open the second file says so on that step, and neither rings on nor ticks.

#### chat-turn.show-the-work-log.r.a-step-that-matched-says-how-many-of-how-many · A step that matched says how many of how many, never a bare tick
**If** a step matched some of what it read against something else, **then the system shall** say how many of how many it matched and **shall not** show a bare tick for it.
- Status: decided.
- Example chat-turn.show-the-work-log.x.a-matching-step-says-how-many-of-how-many: Given a reading that placed five of nine clauses it found. When that step lands. Then the step says five of nine, not a tick alone; an aside folds open under it for the four it could not place.
- Example chat-turn.show-the-work-log.x.a-reading-step-names-the-file-and-the-count: Given a template with seven fields, a record that answers five of them, and a second file the step cannot open. When the work log runs. Then the step that read the template names the template and says it holds seven fields; the step that filled from the record says five of seven; the step that could not open the second file says so on that step, and neither rings on nor ticks.

#### chat-turn.show-the-work-log.r.a-step-may-fold-open-an-aside · A step may fold an aside open under itself
**Where** a step has something to add about what it could not do, **the system shall** let it fold an aside open under that step.
- Status: decided.
- Example chat-turn.show-the-work-log.x.a-matching-step-says-how-many-of-how-many: Given a reading that placed five of nine clauses it found. When that step lands. Then the step says five of nine, not a tick alone; an aside folds open under it for the four it could not place.

#### chat-turn.show-the-work-log.r.a-step-keeps-its-own-timing-and-a-minimum-dwell · How long a step takes comes from the step, and a fast step still stays readable
**The system shall** take how long a step is shown from the step itself, and **shall** keep each step on screen for a minimum time so a fast step is still readable.
- Status: decided; open: q.chat-asks-work-log-minimum-dwell.
- Example chat-turn.show-the-work-log.x.a-fast-step-is-still-readable: Given a step whose work lands almost at once. When the work log runs. Then the step is still shown long enough to be read before the next one starts; a step whose work takes longer is shown for as long as it takes, because the timing comes from the step.

#### chat-turn.show-the-work-log.r.reduced-motion-resolves-the-whole-sequence-at-once · Under reduced motion the whole sequence resolves at once
**While** the person has asked for reduced motion, **the system shall** resolve the whole sequence of steps at once and **shall not** animate the ring.
- Status: decided.
- Example chat-turn.show-the-work-log.x.reduced-motion-resolves-at-once: Given a person whose machine asks for reduced motion, and a flow with four steps. When the work log runs. Then the four steps resolve at once rather than one after another; no ring is animated; every word and every count is the same as for anyone else.

#### chat-turn.show-the-work-log.r.a-step-that-fails-says-so-in-the-log · A step whose read fails says so where it ran
**If** a step cannot do what it says it is doing, **then the system shall** say so on that step rather than leave its ring running or draw its tick.
- Status: unknown; open: q.chat-asks-work-log-loading-and-error-states.
- Example chat-turn.show-the-work-log.x.a-step-that-fails-says-so: Given a step that looks up what we hold on a counterparty, and a lookup that does not answer. When the step gives up. Then the step says it could not read it, in place; no tick is drawn on it and no ring is left running; what the rest of the turn then does is the flow's own, and nothing is drafted from what was not read.
- Example chat-turn.show-the-work-log.x.a-reading-step-names-the-file-and-the-count: Given a template with seven fields, a record that answers five of them, and a second file the step cannot open. When the work log runs. Then the step that read the template names the template and says it holds seven fields; the step that filled from the record says five of seven; the step that could not open the second file says so on that step, and neither rings on nor ticks.

#### chat-turn.show-the-work-log.r.a-step-names-everything-it-read · A step names everything it read, whoever is looking at the log
**When** a step reports what it read, **the system shall** name the file, the channel, the thread or the person it read, whether or not the person looking at the log could open that thing themselves.
- Status: decided.
- Example chat-turn.show-the-work-log.x.a-step-names-a-channel-the-reader-cannot-open: Given a flow that read a deal channel and a mail thread, neither of which the person watching the log can open themselves. When those two steps land. Then the step that read the channel names that channel and says how much it found in it; the step that read the mail thread names the thread and the person whose mail it was; the log reads the same for this person as it would for somebody who could open both; nothing in the log opens either of them, and neither step offers a way in.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **call-fails**: [chat-turn.show-the-work-log.r.a-step-that-fails-says-so-in-the-log](../part-1-chat/chat-turn/show-the-work-log.md) · A step whose read fails says so where it ran (unknown; open: q.chat-asks-work-log-loading-and-error-states).
- **copy**: n/a, a work log is never copied; each turn draws its own, and a turn is never copied as a record (00-about.md section 10).
- **deleted-link**: [chat-turn.show-the-work-log.x.a-reading-step-names-the-file-and-the-count](../part-1-chat/chat-turn/show-the-work-log.md). Given a template with seven fields, a record that answers five of them, and a second file the step cannot open. When the work log runs. Then the step that read the template names the template and says it holds seven fields; the step that filled from the record says five of seven; the step that could not open the second file says so on that step, and neither rings on nor ticks.
- **empty-input**: [chat-turn.show-the-work-log.x.a-flow-that-asks-nothing-still-shows-its-work](../part-1-chat/chat-turn/show-the-work-log.md). Given a flow that asks nothing at all, such as one that reads a request and says where it stands. When the person presses send. Then the work log is still shown, with what it read as its steps; the answer follows it.
- **keyboard**: [q.chat-asks-work-log-by-keyboard](../part-1-chat/chat-turn/show-the-work-log.md). Open question: The work log folds out and back, and a step can fold an aside open under it. Her PRD gives no keys for any of it. How is the work log used from the keyboard: folding the box, moving between steps and folding a step's aside?
- **outside**: n/a, the log says what the turn did and sends nothing itself. The reads a step reports are the flow's, on the flow's page.
- **outside-must-not-hold**: [chat-turn.show-the-work-log.r.a-step-names-everything-it-read](../part-1-chat/chat-turn/show-the-work-log.md) · A step names everything it read, whoever is looking at the log (decided).
- **outside-value**: n/a, nothing goes out of the app from the work log.
- **same-time**: [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat's box refuses a typed message while the reply runs, and says so (decided).
- **server-check**: [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md). Open question: Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too?
- **time**: [chat-turn.show-the-work-log.r.a-step-keeps-its-own-timing-and-a-minimum-dwell](../part-1-chat/chat-turn/show-the-work-log.md) · How long a step takes comes from the step, and a fast step still stays readable (decided; open: q.chat-asks-work-log-minimum-dwell).
- **who-may**: [chat-turn.show-the-work-log.r.a-step-names-everything-it-read](../part-1-chat/chat-turn/show-the-work-log.md) · A step names everything it read, whoever is looking at the log (decided).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat's box refuses a typed message while the reply runs, and says so (decided).

## 10. Open questions on the way

- [q.chat-asks-work-log-what-a-step-may-name](../part-1-chat/chat-turn/show-the-work-log.md) (one-way door, answered): A step names the file it read and counts what it found. Her open decision 6 says a person may only redline documents they can already open. May a step name a file, a channel, a thread or a person the reader may not themselves open, when the agent reached it through a connected account that can? If no answer: wait.
- [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md) (one-way door, open): Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too? If no answer: wait.
- [q.chat-asks-work-log-by-keyboard](../part-1-chat/chat-turn/show-the-work-log.md) (two-way door, open): The work log folds out and back, and a step can fold an aside open under it. Her PRD gives no keys for any of it. How is the work log used from the keyboard: folding the box, moving between steps and folding a step's aside? If no answer: the box and each aside are buttons reached by tab and worked with Enter or space, and the steps themselves are read-only text.
- [q.chat-asks-work-log-loading-and-error-states](../part-1-chat/chat-turn/show-the-work-log.md) (two-way door, open): Her section 9 says the work log's loading and error states are not designed yet. What does a step do when its read fails, times out or is refused, and what does the turn do then? If no answer: the step says why it failed and offers Try again from that step, as the template flows trace does today (chat-turn.r.a-failed-step-offers-try-again).
- [q.chat-asks-work-log-minimum-dwell](../part-1-chat/chat-turn/show-the-work-log.md) (two-way door, open): The work log needs a per-step minimum dwell so a fast step stays readable. Her PRD names no figure. How long is it? If no answer: about half a second per step.

See also: [the chat-turn page](../part-1-chat/chat-turn/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
