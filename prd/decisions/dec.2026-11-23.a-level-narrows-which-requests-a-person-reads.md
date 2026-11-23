---
id: dec.2026-11-23.a-level-narrows-which-requests-a-person-reads
kind: decision
title: A person reads the requests they are on; a Senior adds their reportees', an Admin adds every request — the legal side no longer reads them all
status: agreed
---

# A person reads the requests they are on; a Senior adds their reportees', an Admin adds every request — the legal side no longer reads them all

## 1. Question
Does a Legal Senior or a Legal Junior see every request, or only the ones they are on?

## 2. Choice

```decision
id: dec.2026-11-23.a-level-narrows-which-requests-a-person-reads
question: Does a Legal Senior or a Legal Junior see every request, or only the ones they are on?
options: [every request, as legal-request.r.who-may-read-a-request has said since 2026-10-31 | only the requests they are the assignee of or on the deal team of, with an Admin seeing all | the requests they are on, plus their reportees', with an Admin seeing all]
chosen: the requests they are on, plus their reportees', with an Admin seeing all
reason: pm:answers.md "a legal senior sees the requests they are on and their reportees' requests, a legal junior only their own; the legal side no longer reads every request"
door: one-way
decided_by: Apoorva Ankit
date: 2026-11-23
answers: [q.legal-request-who-may-read-a-request-is-narrowed-by-level]
changes: [legal-request.r.who-may-read-a-request, legal-request.r.roles-widen-who-may-read]
may_change_if: the PM wants the legal side to read every request again, as it did until today
```

## 3. Why
Apoorva Ankit chose this on 2026-11-23, reading the role test sheet of 21 November back against the book. Row R-01 of that sheet expects a Legal Non Admin — a Legal Senior or a Legal Junior — to see only the requests they are the assignee of or on the deal team of. Asked whether that replaced the book's "legal reads every request", she took the third option: the requests they are on, **plus their reportees'**.

**This reverses a merged rule, and it is the second thing it settles.** Until today legal-request.r.who-may-read-a-request said legal — "a lawyer or a legal admin" — reads every request, and its own prose said in as many words that there is no "assigned lawyer only" narrowing. Above it, legal-request.r.roles-widen-who-may-read said a Senior sees "their own requests and their reportees' requests" and a Junior "only their own", and the page called both of those **widenings** that take nothing away. Those two could not both be true: a blanket read for the legal side and a Junior who sees only their own are a narrowing, not an addition. The contradiction sat in the book from 2026-11-01 and this decision is what resolves it — the level layer narrows for a non-admin and widens for an Admin, and the base is the requests a person is on.

**It also corrects what was sent to engineering.** On 2026-11-23, before this decision, R-01 was reported to Hitansh as "not a bug, the app matches the PRD", on the strength of the blanket legal read. That reading is withdrawn: R-01 is a real gap, and the app's behaviour is what the sheet says it should be rather than what the book said.

**The reportee half has nothing to read it from.** No store anywhere holds a reporting line — legal-request.r.roles-widen-who-may-read has carried that gap since 2026-11-01 and this decision does not close it. So a Senior's own requests and an Admin's blanket read can be built today; "their reportees' requests" cannot, and is written and not built until a reporting line exists. That is f.2026-11-23-no-reporting-line-for-a-seniors-reportees.
