---
id: dec.2026-10-31.simple-request-accessibility
kind: decision
title: Who may read a request, kept deliberately simple — legal, the requester, and the deal team
status: agreed
---

# Who may read a request, kept deliberately simple — legal, the requester, and the deal team

## 1. Question
Nobody had decided who may read a request at all, at the row level — whether it shows up for a
given person in the first place. [legal-request.r.a-read-asks-who-is-reading](../part-4-requests/legal-request/00-about.md)
had sat as `unknown` since this book began, blocking two questions at once: who may read, and
where that test is enforced. The PM was asked to settle the first.

## 2. Choice

```decision
id: dec.2026-10-31.simple-request-accessibility
question: Who may read a request, its thread and its documents, at the row level?
options: [legal reads every request; the requester and the deal team read only the requests they are on; everyone else reads nothing and is told nothing (recommended); the same, narrowed further so only the specific attorney a request is assigned to may read it, not legal generally; anybody signed in reads everything, which is what the code does today]
chosen: legal reads every request; the requester and the deal team read only the requests they are on; everyone else reads nothing and is told nothing
reason: pm:answers.md:110 "let us be very simple in our approach about accessibility: a person who is a requester, a person who is the attorney, deal team / stakeholders are the only ones who would be able to see the intake / request row in their dashboard per request. There is no complexity here"
door: one-way
decided_by: Apoorva Ankit
date: 2026-10-31
answers: [q.legal-request-who-may-read]
changes: [legal-request.r.who-may-read-a-request, legal-document.conflict.change-tests-nobody]
may_change_if: q.legal-request-where-the-read-boundary-sits is answered with an enforcement mechanism that cannot express "legal reads every request" as a single rule, in which case the shape here is revisited alongside it
```

## 3. Why

**Deliberately the simple reading, not the narrower one.** The question offered a middle option —
narrowing "legal" down to only the specific attorney a request is assigned to — and the PM did not
take it. "The attorney" in her answer is the role, matching how `actor.lawyer` is already defined
elsewhere in this book (`prd/part-0-front/actors.md`: a lawyer may "read any request"), not a
narrower per-request assignment. Taking the narrower reading would have added exactly the kind of
complexity the PM asked this book to avoid — what happens before anyone is assigned, what happens
on reassignment — none of which she named.

**What this settles, and what it does not.** This is the *who*: the groups that read a request at
all are legal, the requester, and the deal team or stakeholders — nobody outside that set does,
and a reader outside it is told nothing, not even that the request exists. It does not touch the
finer split already settled underneath — a stakeholder still reads only the requester-visible
rows (`pm:answers.md:21`), and a comment still stays legal's own unless the reader is mentioned in
it (`pm:answers.md:71`). Those are about what a *readable* request shows; this decision is about
whether a request is readable at all.

**What is still open, deliberately left open here.** `q.legal-request-where-the-read-boundary-sits`
asks *where* this test runs — object permissions on the tenant, a gated automation, or neither,
which is what the code does today. Today's code enforces none of this server-side at all, for the
reason [legal-request.r.a-read-asks-who-is-reading](../part-4-requests/legal-request/00-about.md)
already lays out in full: a hand-sent call still reads everything regardless of this answer. That
gap is `f.requester-view-leaks-every-request`, already on the record, and is not resolved by naming
the policy.

The standing authority for an answer of this kind is
[dec.2026-10-27.pm-is-the-reference](dec.2026-10-27.pm-is-the-reference.md).
