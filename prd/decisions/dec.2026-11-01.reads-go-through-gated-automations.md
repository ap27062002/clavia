---
id: dec.2026-11-01.reads-go-through-gated-automations
kind: decision
title: Reads of the legal objects go through gated automations, then the roles take direct access away
status: agreed
---

# Reads of the legal objects go through gated automations, then the roles take direct access away

## 1. Question
[legal-request.r.who-may-read-a-request](../part-4-requests/legal-request/00-about.md) says who may
read a request; [legal-request.r.a-read-asks-who-is-reading](../part-4-requests/legal-request/00-about.md)
says the test runs at the server. Where it runs was left to whoever owns the tenant's roles, because
the PM called it "a platform level thing" (pm:answers.md:111). Every screen today reads through one
generic data source that takes the object name and the whole filter from the browser, so a
hand-made call reads any row whatever the screens do.

## 2. Choice

```decision
id: dec.2026-11-01.reads-go-through-gated-automations
question: Where is the read test enforced for legal_request, legal_activity, legal_document and legal_comment?
options: [option 1 — gated read automations for every read, then object permissions take direct read and write of the legal objects away from every role but legal's (recommended); option 2 — gated read automations only, leaving the generic data source open, so a hand-made call still reads every row; option 3 — leave the generic data source as it is]
chosen: option 1 — gated read automations for every read, then object permissions take direct read and write of the legal objects away from every role but legal's (recommended)
reason: pm:answers.md "option 1: every read of a request, its thread, its documents and its comments goes through a gated Legal Intake automation"
door: one-way
decided_by: Sujal Aggarwal
date: 2026-11-01
answers: [q.legal-request-read-boundary-mechanism-is-the-platforms-call]
changes: [legal-request.r.a-read-asks-who-is-reading]
may_change_if: the platform gains record-level read rules on objects, which could replace the automations
```

## 3. Why

**Why not object permissions alone.** A read-only audit of the app's roles on orbit UAT (01 Nov)
found that a role's object permission is a flat list of names (view, create, edit, delete…) with no
condition, so it cannot say "only the requests I am the requester or a deal-team member on". It can
say "this role may not touch `legal_request`", which is the second step here.

**Why not automations alone.** Option 2 moves the screens and leaves the hole: the generic data
source would still answer a hand-made call for any `legal_*` row. It was put to the decider with
that consequence and not taken.

**How the automations decide.** From the signed-in user (`RUN.userId`), never from anything the
browser sends: the app's Legal role reads every request; otherwise only requests whose submitter or
deal team holds that user; a stakeholder sees only the requester-visible lines (pm:answers.md:21),
every document on a readable request (pm:answers.md:81), and a comment only when mentioned in it
(pm:answers.md:71). "Not yours" answers exactly as "not found". The Legal side of this was narrowed later (a Legal person who is not a Legal Admin reads only the requests they are on or that were shared with them), see legal-request.r.who-may-read-a-request; the automations do not test the narrowing yet.

**Two steps, in this order.** The automations ship first and the app reads only through them; only
then are the legal objects taken off the non-legal roles. Done the other way round, every screen
still on the generic data source would break for those users.

**What a person still has to do.** Nobody holds the Legal role yet. Until legal users are given it,
everyone reads only the requests they are on.

The standing authority for an answer of this kind is
[dec.2026-10-27.pm-is-the-reference](dec.2026-10-27.pm-is-the-reference.md).
