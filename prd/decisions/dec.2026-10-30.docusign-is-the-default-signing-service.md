---
id: dec.2026-10-30.docusign-is-the-default-signing-service
kind: decision
title: DocuSign is the default signing service, and nothing can be sent until it is connected
status: agreed
---

# DocuSign is the default signing service, and nothing can be sent until it is connected

## 1. Question
A request's signature requests are kept as a list on the request, and each entry names the service that carried it. The store allows three — Clavia's own e-sign, DocuSign and Adobe Acrobat Sign — as a free string of three words with no list declared. The deployed signing run picks Clavia e-sign whenever the caller names nothing, and tests no connection before it sends.

The new Intake spec specifies the opposite: a whole DocuSign integration, every Part 1 envelope going through DocuSign, and a Send dialog that refuses until an admin has connected it. Nothing in this book said which of the two was the target, and the word DocuSign appeared nowhere in it, so there was no question to answer and no row to point at. That is the hole this page and its question close.

## 2. Choice

```decision
id: dec.2026-10-30.docusign-is-the-default-signing-service
question: Which signing service does an envelope go out with when no rule names one — Clavia's own e-sign, which is what the deployed run falls back to, or DocuSign?
options: [DocuSign is the default, and nothing can be sent for signature until an admin has connected it | Clavia e-sign is the default, as the deployed run already does, with DocuSign offered only where a signing rule names it | no default at all: every send names its service, and the dialog refuses until somebody picks one]
chosen: DocuSign is the default, and nothing can be sent for signature until an admin has connected it
reason: the senior lead answered this twice in one message, as his 13 and again as his 15 — pm:ruling-2026-10-30-abhishek.md:38 "Use Docusign as default" — and confirmed it a third time when he narrowed everything else back to the PM's answers and carved this one out: pm:ruling-2026-10-30-abhishek.md:47 "accept apoorva's stance in all except for docusign one". Apoorva had no answer on the signing service, so nothing of hers is overridden here; this is new. It makes the spec's baseline the target, which is pm:answers.md:85 "every envelope Part 1 sends goes through DocuSign", and it makes the deployed fallback a defect rather than a fact about the product: pm:answers.md:85 "the deployed send defaulting to Clavia e-sign with no connection check is the gap, not the target".
door: two-way
decided_by: Abhishek Singh
date: 2026-10-30
answers: [q.legal-request-signing-service-default]
changes: [legal-request.f.envelopes]
may_change_if: a workspace is sold that cannot use DocuSign, in which case the default moves and the three services stay as they are
```

## 3. Why

### One row carries it, and the chapter it belongs to is not written
`legal-request.f.envelopes` is the only row in this book that holds the service at all — `provider`, one of eleven keys inside the signature-request list — so it is the one row that can say what the default is. It now does, and names this decision.

**Everything else DocuSign implies is owed and is deliberately not written here.** The spec's DocuSign section is the OAuth grant per workspace, the three connect steps, the envelope creation with anchor-text field placement, seven webhook events mapped onto Clavia's own envelope states, the combined signed PDF and its certificate of completion, and five error and disconnect cases. That is roughly two things, five actions and twenty-five rules, all of it `ours: no-code-yet`, and it is a chapter of its own with the signing envelope beside it — `legal-document.legal-intake-signing` is still a not-written row on [features.md](../part-0-front/features.md). This page settles the default so that chapter has a settled default to be written against. It does not start it.

### What the code does, which is the reverse of this
The deployed `Legal Intake | Signing` run stamps whatever provider the caller passes and falls back to Clavia's own when the caller passes nothing, with no test anywhere that a service is connected. `f.the-send-defaults-to-clavia-e-sign-and-checks-no-connection` in `prd-work/findings.md` is that gap, and this decision is what makes it a gap: before today the fallback was simply what the product did, because nobody had said otherwise. Two things follow for whoever closes it — the service has to become a declared list rather than three words in a free string, and the refusal has to come before anything locks, because a document that locks on a send that could not go out is worse than a refusal.

### Why this is a two-way door
Changing a default is a configuration change, not a migration: the three services already coexist in the store, a signing rule can name any of them, and an envelope already carries the one it went out with. What would be hard to reverse is the OAuth grant and the webhook plumbing, and neither is decided here.
