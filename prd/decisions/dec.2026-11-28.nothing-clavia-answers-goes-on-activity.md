---
id: dec.2026-11-28.nothing-clavia-answers-goes-on-activity
kind: decision
title: Nothing Clavia answers by itself goes on a request's Activity
status: agreed
---

# Nothing Clavia answers by itself goes on a request's Activity

## 1. Question
An ask for an update adds nothing to the request. Does that hold for everything else Clavia answers by itself in a request's thread, such as an ask for something the requester view does not show?

## 2. Choice

```decision
id: dec.2026-11-28.nothing-clavia-answers-goes-on-activity
question: An ask for an update adds nothing to the request. Does that hold for everything else Clavia answers by itself in a request's thread, such as an ask for something the requester view does not show?
options: [yes: nothing Clavia answers by itself goes on Activity, the ask or the answer, for an update ask, an ask for internal information or any other | only an ask for an update adds nothing]
chosen: yes: nothing Clavia answers by itself goes on Activity, the ask or the answer, for an update ask, an ask for internal information or any other
reason: pm:request-2026-11-28-slack-message-formats.md "10. Nothing Clavia answers itself goes on Activity."
door: one-way
decided_by: Nishtha Sharma
date: 2026-11-28
answers: []
changes: [legal-request.answer-update-ask.r.adds-nothing]
may_change_if: the PM wants Clavia's own answers kept on Activity
```

## 3. Why
Her list's tenth line, given as the book's own words
(pm:request-2026-11-28-slack-message-formats.md "and asks for internal information too, not only update asks."). It widens
legal-request.answer-update-ask.r.adds-nothing from an ask for an update to everything Clavia answers
without legal, so the message pointing to Clavia for something the requester view does not show
(legal-request.answer-update-ask.r.a-confidential-ask-is-pointed-to-clavia) writes nothing either.
A reply meant for legal still comes in as a line (legal-activity.take-channel-reply).
