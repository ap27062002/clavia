---
id: dec.2026-12-04.the-inbox-leaves-the-app-with-the-message-words
kind: decision
title: The inbox of asks leaves the app with the words of the messages in it
status: agreed
---

# The inbox of asks leaves the app with the words of the messages in it

## 1. Question
In the shared Chat prototype the inbox exports as CSV, whose Message column holds each sender's own words, or as a Markdown checklist, and email me a digest drafts an email to the person. The checklist and the digest hold Clavia's one-line ask, its source, the sender and the due date, not the message. All three take what other people asked out of the app. What may leave?

## 2. Choice

```decision
id: dec.2026-12-04.the-inbox-leaves-the-app-with-the-message-words
question: In the shared Chat prototype the inbox exports as CSV, whose Message column holds each sender's own words, or as a Markdown checklist, and email me a digest drafts an email to the person. The checklist and the digest hold Clavia's one-line ask, its source, the sender and the due date, not the message. All three take what other people asked out of the app. What may leave?
options: [the asks, who sent them and when they are due, but not the words of the messages | everything, the words included, as the shared Chat prototype does]
chosen: everything, the words included, as the shared Chat prototype does
reason: Apoorva Ankit, for the PM team, on a question card, 2026-12-04: pm:answers.md "everything, the words included, as the shared Chat prototype does" (answering q.chat-thread-gather-my-actionables-the-inbox-leaves-the-app).
door: one-way
decided_by: Apoorva Ankit
date: 2026-12-04
answers: [q.chat-thread-gather-my-actionables-the-inbox-leaves-the-app]
changes: [chat-thread.gather-my-actionables.k.outside-must-not-hold, chat-turn.build-an-actionables-inbox.k.outside-must-not-hold]
may_change_if: an exported inbox is found to have carried a colleague's message to somebody who could not have read it in the app
```

## 3. Why
**This went against the recommendation, and the card said what it lets out.** The prototype's own checklist and
digest already leave the message words behind; only its CSV carries them. So the narrow reading was not a new
restriction but the shape two of the prototype's three exports already had. She took the wide one.

**It agrees with her other answer of the same day, and that is why it reads as a line rather than a slip.**
dec.2026-12-04.a-job-sends-out-the-words-it-drafted takes the same view on what leaves in an email. Taken
together the two say the app does not strip what a person asked it to take out. The two decisions settle one
case row between them, chat-thread.gather-my-actionables.k.outside-must-not-hold, and that row names both.

**What it costs, plainly.** A colleague's own words land in a CSV with no access control on it, and a
spreadsheet is the easiest thing in the firm to forward. The exposure is narrower than the email decision's,
because the file and the digest go to the lawyer who asked rather than to a counterparty, but the words are
other people's and they were written inside the app. A lawyer who exports an inbox of fourteen asks is now
holding fourteen colleagues' messages outside every permission the app has.

**What it does not settle.** Who may run the job at all is q.chat-thread-who-may-run-a-job, and every call the
job makes is checked on the server as the signed-in person
(dec.2026-12-04.every-call-a-chat-job-makes-is-checked-on-the-server), so the export carries what that person
could already read in the app. It is a wider way out, not a wider read.

**The work this settles is not live this phase.** Later on 2026-12-04 Apoorva Ankit took the actionables inbox
out of this phase (dec.2026-12-04.the-renewal-calendar-and-the-actionables-inbox-leave-this-phase). She chose to keep
this decision, so what may leave in an export is settled for whoever builds the inbox later. What a job sends
out elsewhere is unaffected: dec.2026-12-04.a-job-sends-out-the-words-it-drafted still reaches the ten rows
that are live.
