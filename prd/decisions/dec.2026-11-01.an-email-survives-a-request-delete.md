---
id: dec.2026-11-01.an-email-survives-a-request-delete
kind: decision
title: Deleting a request does not destroy the emails sent or drafted from it
status: agreed
---

# Deleting a request does not destroy the emails sent or drafted from it

## 1. Question
[dec.2026-10-28.delete-is-a-hard-delete](dec.2026-10-28.delete-is-a-hard-delete.md), as extended on
2026-10-30, takes a request's thread, its documents and their versions away for good on delete; it
says nothing about emails, because `legal-email` did not exist yet. Should a request delete also
destroy its emails, the same cascade as its documents and comments, or keep them as a record that
survives the request?

## 2. Choice

```decision
id: dec.2026-11-01.an-email-survives-a-request-delete
question: Does deleting a request also destroy its emails?
options: [yes: a request delete destroys every email sent or drafted from it too, the same cascade as documents and comments (recommended); no: an email is a record of something that may already have reached the counterparty, and stays as evidence after the request is deleted]
chosen: no — an email is a record of something that may already have reached the counterparty, and stays as evidence after the request is deleted
reason: pm:answers.md:154 "no — an email is a record of something that may already have reached the counterparty, and stays as evidence after the request is deleted"
door: one-way
decided_by: Apoorva Ankit
date: 2026-11-01
answers: [q.legal-email-cascade-on-request-delete]
changes: [legal-email.l.request, legal-email.r.an-email-survives-its-request, legal-request.delete~legal-email.l.request]
may_change_if: the PM later asks for every trace of a deleted request to be unreachable, which this answer does not give — an email drafted or sent from a deleted request stays readable on the email's own row
```

## 3. Why

**Not the recommended option, and deliberately not.** The recommended option matched the cascade
`legal-document` and `legal-comment` already get, for consistency with the rest of the delete. The
PM's own answer draws the line differently: an email that has already left the mailbox is evidence
of something that happened, not a working document that belongs only to the request. Keeping it
readable after the request is gone is the point, not an oversight.

**What this settles.** `legal-email.l.request`'s own link row moves from `unknown` to `keep`, carried
by the new rule [legal-email.r.an-email-survives-its-request](../part-4-requests/legal-email/00-about.md),
and `legal-request.delete`'s own ripple row for that link moves the same way. A `legal-email` row
whose request has been deleted keeps `requestId` pointing at a request that no longer resolves; no
screen in this book reads an email by walking back through its request's own page once that request
is gone, so nothing here is left showing a broken link on screen.

The standing authority for an answer of this kind is
[dec.2026-10-27.pm-is-the-reference](dec.2026-10-27.pm-is-the-reference.md).
