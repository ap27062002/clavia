---
id: dec.2026-11-15.a-cut-off-browser-still-deletes-on-the-servers-own-timer
kind: decision
title: A cut-off browser still deletes the document, on the server's own timer
status: agreed
---

# A cut-off browser still deletes the document, on the server's own timer

## 1. Question
When is a deleted document actually removed, and how? Hitansh Chandra's request settled the
outcomes a person sees — Undo while the message shows keeps it; leaving, opening a document or
closing the browser deletes it; it is gone for good once the message goes — and handed the
mechanism to the dev team. A browser that crashes or loses its connection cannot itself say it is
closing, so which side carries the delete when that happens was left open as
`q.legal-repository-document-delete-when-the-browser-is-cut-off`.

## 2. Choice

```decision
id: dec.2026-11-15.a-cut-off-browser-still-deletes-on-the-servers-own-timer
question: When is a deleted document actually removed, and how?
options: [the server holds the delete from the moment Delete is pressed and makes it when the message's time is up unless Undo arrives first, so a crashed or cut-off browser still deletes it; the browser sends the delete as it closes, and a crash or a lost connection keeps the document]
chosen: the server holds the delete from the moment Delete is pressed and makes it when the message's time is up unless Undo arrives first, so a crashed or cut-off browser still deletes it
reason: Sujal Aggarwal answered on 2026-11-15, pm:answers.md "the server holds the delete from the moment Delete is pressed and makes it when the message's time is up unless Undo arrives first, so a crashed or cut-off browser still deletes it"
door: one-way
decided_by: Sujal Aggarwal
date: 2026-11-15
answers: [q.legal-repository-document-delete-when-the-browser-is-cut-off]
changes: [legal-repository-document.delete.r.a-browser-cut-off-while-the-message-shows, legal-repository-document.delete.r.when-the-delete-is-made]
rule_text:
- legal-repository-document.delete.r.a-browser-cut-off-while-the-message-shows: If the browser crashes, or loses its connection, while the "<name> deleted." message still shows, the system shall still delete the document for good once the message's time is up, since no Undo can arrive.
- legal-repository-document.delete.r.when-the-delete-is-made: The system shall hold the delete on the server from the moment Delete is pressed, make it when the message's time is up unless Undo arrives first, or at once when the person leaves the Repository, opens a document or closes the browser, and until then keep the document stored and shown to other Legal users.
may_change_if: the server-held timing is found not to hold other Legal users' reads consistently while a delete is pending
row_answer: [legal-repository-document.delete.k.same-time: keep]
```

## 3. Why
Both rules this decision settles already carried this exact wording as their drafted, unagreed
target text (`status: unknown`): a browser that cannot signal closing is not the thing that must
act, because the server already holds the delete on its own schedule from the moment Delete is
pressed (the delete automation's `n_sched` node arms a one-time schedule at hold time, independent
of any later signal from the browser). Sujal Aggarwal's answer of 2026-11-15 picks that option
rather than the alternative (the browser itself sending the delete as it closes, which a crash or
a lost connection would simply never do), so the rules move from `unknown` to `decided` with no
change to their sentences. The standing authority for an answer of this kind is
[dec.2026-10-27.pm-is-the-reference](dec.2026-10-27.pm-is-the-reference.md).

This same choice also settles `legal-repository-document.delete.k.same-time`, the edge slice's
case row on the race between the frontend's own "now" send (leaving the Repository, opening a
document, or closing the browser) and the delete automation's already-held schedule: `row_answer:
keep`, since the server-held schedule is the one mechanism that must act either way, and the
frontend's "now" send, when it does arrive, only moves that same held delete earlier rather than
racing a second, independent trigger.
