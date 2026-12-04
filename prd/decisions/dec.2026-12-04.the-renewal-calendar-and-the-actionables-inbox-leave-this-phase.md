---
id: dec.2026-12-04.the-renewal-calendar-and-the-actionables-inbox-leave-this-phase
kind: decision
title: The renewal calendar and the actionables inbox are out of scope for this phase
status: agreed
---

# The renewal calendar and the actionables inbox are out of scope for this phase

## 1. Question
Both panels need buttons that do something — opening a contract, drafting a notice, replying to an ask, ticking it done — and nothing the platform offers can carry them. Building them means building a surface of our own. Is that work in this phase?

## 2. Choice

```decision
id: dec.2026-12-04.the-renewal-calendar-and-the-actionables-inbox-leave-this-phase
question: Both panels need buttons that do something, and nothing the platform offers can carry them, so building them means building a surface of our own. Is that work in this phase?
options: [a page of Legal Brain's own beside the chat, which the agent fills with what the job read | an interactive HTML artifact the agent builds with Build_App, once it is switched on | a sheet artifact, view only, with no live actions | neither: the renewal calendar and the actionables inbox are out of scope for this phase]
chosen: neither: the renewal calendar and the actionables inbox are out of scope for this phase
reason: Apoorva Ankit, for the PM team, on a question card, 2026-12-04: pm:answers.md "the renewal calendar and the actionables inbox are out of scope for this phase" (answering q.chat-turn-calendar-and-inbox-are-built-as). Asked which of two readings she meant, she confirmed the phase rather than the day.
door: one-way
decided_by: Apoorva Ankit
date: 2026-12-04
answers: [q.chat-turn-calendar-and-inbox-are-built-as]
changes: [feat.chat-flows.scope.job-renewal-calendar, feat.chat-flows.scope.job-my-actionables, feat.chat-flows.scope.output-calendar, feat.chat-flows.scope.output-inbox, chat-turn.build-a-calendar.r.the-agent-can-open-a-calendar-beside-the-chat, chat-turn.build-a-calendar.r.the-calendar-is-given-each-date-with-its-clause, chat-turn.build-a-calendar.r.the-calendar-shows-tiles-a-grid-and-the-clause-behind-every-date, chat-turn.build-a-calendar.r.a-filter-asked-for-in-the-chat-drives-the-calendar, chat-turn.build-a-calendar.r.a-calendar-leaves-as-a-feed-or-a-sheet-and-can-tell-the-owners, chat-turn.build-a-calendar.r.a-calendar-sheet-is-built-as-a-table, chat-turn.build-a-calendar.r.the-deadline-emails-are-drafted-by-the-email-action, chat-turn.build-an-actionables-inbox.r.the-agent-can-open-an-inbox-beside-the-chat, chat-turn.build-an-actionables-inbox.r.the-inbox-is-given-each-ask-with-where-it-came-from, chat-turn.build-an-actionables-inbox.r.the-inbox-groups-by-when-it-is-due-and-says-where-each-ask-came-from, chat-turn.build-an-actionables-inbox.r.a-reply-from-the-inbox-is-grounded-and-closes-the-ask, chat-turn.build-an-actionables-inbox.r.post-reply-posts-once-in-the-thread-it-came-from, chat-thread.build-a-renewal-calendar.r.a-renewal-calendar-reads-the-dates-out-of-the-clauses-the-person-may-see, chat-thread.build-a-renewal-calendar.r.a-calendar-reply-leads-with-what-is-about-to-bite, chat-thread.gather-my-actionables.r.an-inbox-reply-counts-merges-and-names-where-to-start, chat-thread.gather-my-actionables.r.the-asks-gathered-are-only-the-ones-the-person-could-already-read, chat-thread.gather-my-actionables.r.each-place-is-read-through-a-connection, chat-turn.conflict.the-agent-has-no-way-to-open-a-calendar-or-an-inbox, chat-thread.conflict.the-agent-reads-none-of-the-outside-places, kind.panel-surface.calendar, kind.panel-surface.actionables-inbox, chat-turn.build-a-calendar, chat-turn.build-an-actionables-inbox, chat-thread.build-a-renewal-calendar, chat-thread.gather-my-actionables, journey.the-calendar-opens-and-is-narrowed, journey.the-inbox-opens-and-an-ask-is-answered]
may_change_if: the phase after this one takes the panels up, when the four decisions already made about them are read back rather than re-asked
```

## 3. Why
**Nothing is deleted.** Every sentence, id and source of the seventeen rules is kept, each page says that
removed means not live this phase rather than gone, and the four scope rows carry a `later:` reason. The two
jobs and the two outputs can be picked up by reading this book, not by asking the PM again.

**The question was really about cost, and the cost was the answer.** The three readings on the card were a
page of our own, the platform's interactive HTML artifact, or a view-only sheet. The sheet removes every
button and with it the point of both panels. Build_App is switched off, so that reading is blocked on
somebody else. A page of our own was the recommendation and remains the right shape — and it is a surface
Legal Brain does not have, with stored state of its own per
dec.2026-12-03.a-panel-keeps-every-decision-through-a-reload. She took the fourth reading instead: not this
phase.

**It reaches back into a decision of the day before, and that is written on it.**
dec.2026-12-03.a-panel-keeps-every-decision-through-a-reload named six panel surfaces that keep what the
person decided through a reload, and two of the six were these. That decision stands for the four that are
left; the note on its page says two left the phase here rather than letting a reader think six are being
built.

**Four answers she gave on 2026-12-04 settle work that is no longer live, and they were kept on purpose.**
dec.2026-12-04.a-renewal-with-no-period-is-checked-by-hand,
dec.2026-12-04.a-notice-is-pre-filled-from-the-notices-clause and
dec.2026-12-04.the-inbox-leaves-the-app-with-the-message-words were all answered earlier the same day, before
this one, and all three are about these two panels. Asked what should happen to them, she chose to keep the
decisions and take the tickets out of scope. So the answers are not thrown away and nobody re-asks her when
the panels come back. Each of those three pages carries a note saying the work it settles is not live this
phase.

**Four agreed proof rows now test work that is not in the phase**, and they are not touched here, because only
write-proofs may change an agreed row: proof.calendar-covers-only-contracts-the-person-may-open,
proof.calendar-tiles-grid-and-the-clause-behind-a-date, proof.inbox-holds-only-asks-she-could-read and
proof.inbox-reply-counts-merges-and-groups-by-due. Until write-proofs takes them out of the run, a red on any
of the four is the phase's own scope rather than a broken feature, and F-2026-12-04-620107 says so.
