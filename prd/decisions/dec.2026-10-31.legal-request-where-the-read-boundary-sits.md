---
id: dec.2026-10-31.legal-request-where-the-read-boundary-sits
kind: decision
title: Where the read boundary for legal objects sits is a platform decision, not the PM's to pick among the three options
status: agreed
skill_version: git:a264ba28 files:829bc25f
---

# Where the read boundary for legal objects sits is a platform decision, not the PM's to pick among the three options

## 1. Question
`q.legal-request-where-the-read-boundary-sits` is the book's own question
(`prd/part-4-requests/legal-request/00-about.md`, section 14): whatever the answer on who may
read, the app cannot enforce it today, because the general data sources read any legal object for
any signed-in person by hand. Closing it needs either object permissions on the tenant, gated read
automations alone, or leaving it as it is. Which should it be?

slice.lb-621-commenter-chat re-raised this same question under its own hard part
(`hp.direct-read-of-comments`): LB-621's comments gate guards only the one path through the
Comments panel; a direct read of `legal_comment` by `playbookId` still goes round it, for a draft
playbook's comments the same as for every other legal object, until the platform-level mechanism
this question points at is built (`slice.legal-object-read-boundary`, out of this slice).

## 2. Choice

```decision
id: dec.2026-10-31.legal-request-where-the-read-boundary-sits
question: Which should enforce the read boundary for the legal objects — object permissions, gated automations alone, or neither?
options: [take direct read and write of the legal objects away from every role but legal's through object permissions, and move the Intake list, the request page and the requester view onto gated read automations that apply the answer to q.legal-request-who-may-read; keep the general data source open and move the screens onto gated automations only, accepting that a hand-made call still reads everything; keep things as they are and treat the browser's filters as enough]
chosen: this is a platform level thing let it be
reason: pm:answers.md "this is a platform level thing let it be"
door: one-way
decided_by: Apoorva Ankit
date: 2026-10-31
answers: [q.legal-request-where-the-read-boundary-sits]
changes: []
keeps_today: no read boundary is built yet for any legal object, `legal_comment` included; the PM declines to pick among the three mechanisms, so nothing is enforced today and this answer changes no rule text
may_change_if: the mechanism (q.legal-request-read-boundary-mechanism-is-the-platforms-call, answered by dec.2026-11-01.reads-go-through-gated-automations) is built, at which point slice.legal-object-read-boundary applies it to legal_comment, playbook comments included
```

## 3. Why
Apoorva Ankit declined to pick among object permissions, gated automations alone, or leaving the
general data source as it is; the choice moved to whoever owns the tenant's roles, and the
remainder was carried to `q.legal-request-read-boundary-mechanism-is-the-platforms-call`, answered
by `dec.2026-11-01.reads-go-through-gated-automations` (option 1: every read of a request, its
thread, its documents and its comments goes through a gated Legal Intake automation). That
mechanism's own chosen text already names "its comments" beside "its thread" and "its documents",
and `dec.2026-11-02.playbook-comments-are-legal-comments` establishes that a playbook's comment
and a request's comment are the same `legal_comment` row shape (requestId/documentId empty,
playbookId/playbookClauseId set instead) — so the chosen mechanism, once built, reaches a
playbook's comments the same way it reaches a request's. This page carries the PM's original
2026-10-31 answer into slice.lb-621-commenter-chat's own copy of the question, so that slice's
hard part `hp.direct-read-of-comments` closes the same way every other legal object's direct-read
gap does: the mechanism is agreed, the building of it is out of this slice
(`slice.legal-object-read-boundary`).

The standing authority for an answer of this kind is
[dec.2026-10-27.pm-is-the-reference](dec.2026-10-27.pm-is-the-reference.md).
