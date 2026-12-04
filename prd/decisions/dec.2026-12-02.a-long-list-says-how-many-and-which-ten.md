---
id: dec.2026-12-02.a-long-list-says-how-many-and-which-ten
kind: decision
title: A person's list of requests says how many there are and that it shows the 10 due soonest, and Check on my requests shows it too
status: agreed
---

# A person's list of requests says how many there are and that it shows the 10 due soonest, and Check on my requests shows it too

## 1. Question
When somebody asks for their requests and has more than 10, what does Clavia say about the ones it shows, and which 10 are they? And does the Teams starter Check on my requests list them?

## 2. Choice

```decision
id: dec.2026-12-02.a-long-list-says-how-many-and-which-ten
question: When somebody asks for their requests and has more than 10, what does Clavia say about the ones it shows, and which 10 are they?
options: [the 10 due soonest, with how many there are in all and that these are the 10 due soonest, then View All Requests ↗ | the 10 most recently raised | the 10 most recently updated | due soonest unless the person asks for recent ones]
chosen: the 10 due soonest, with how many there are in all and that these are the 10 due soonest, then View All Requests ↗
reason: pm:request-2026-12-02-my-requests-count.md "Due soonest (Recommended)"
door: one-way
decided_by: Nishtha Sharma
date: 2026-12-02
answers: []
changes: [legal-request.answer-update-ask.r.the-list-is-sorted-and-capped, legal-request.show-teams-prompt-starters.r.check-on-my-requests]
may_change_if: the PM wants a different 10, or the list grouped
```

## 3. Why
Nishtha Sharma said it in chat on 2026-12-02 (pm:request-2026-12-02-my-requests-count.md "we want to show the rquests when someone asks"),
and that a long list should say how many there are and which 10 it shows before the link to the
rest. She picked due soonest on a card, the order the list already had, so nobody is surprised by
which 10 appear. The Teams starter Check on my requests asked which one request was meant (her
answer of 2026-11-25); asking for one's requests now lists them there too. It is a message to real
people, so a one-way door.
