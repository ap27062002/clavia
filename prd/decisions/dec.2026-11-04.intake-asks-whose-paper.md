---
id: dec.2026-11-04.intake-asks-whose-paper
kind: decision
title: An NDA, a Drafting request and a Privacy request ask whose paper the work starts from
status: agreed
---

# An NDA, a Drafting request and a Privacy request ask whose paper the work starts from

## 1. Question
No request type had whose paper on its checklist. Intake asks only what the checklist reports missing, so it never asked, and a request was routed and submitted as our paper without anyone choosing (LB-427, raised by Apoorva Ankit: "Intake agent never asks for paper type for a request").

## 2. Choice

```decision
id: dec.2026-11-04.intake-asks-whose-paper
question: Which request types ask whose paper the work starts from?
options: [an NDA, a Drafting request and a Privacy request; every type that starts from a contract, Contract review included; none, keep the default]
chosen: an NDA, a Drafting request and a Privacy request
reason: Naman Kumar answered on 2026-11-04 for LB-427 — pm:answers.md "an NDA, a Drafting request and a Privacy request ask whose paper the work starts from". A Contract review is their document by its own definition, and Advice, Termination and Signature start from no template.
door: one-way
decided_by: Naman Kumar, answering in chat on 2026-11-04 for LB-427
date: 2026-11-04
answers: [q.legal-request-which-types-ask-whose-paper]
changes: [legal-request.legal-intake-update-draft.r.whose-paper-is-on-the-checklist-of-an-nda-a-draft-and-a-privacy-request]
may_change_if: the PM names another type, or asks that the question not be asked
```

## 3. Why
Over five days on orbit, 158 of 229 NDAs and every Drafting request were never asked whose paper; 18 of the 40 NDAs submitted went to legal as our paper with no source. The workspace settings on orbit name every type's checklist, so the label went into `legal_intake_settings.detailsByType` (record version 875) as well as into the run's own fallback list. A paper left blank still falls back to ours at routing and submit.

The standing authority for an answer of this kind is [dec.2026-10-27.pm-is-the-reference](dec.2026-10-27.pm-is-the-reference.md).
