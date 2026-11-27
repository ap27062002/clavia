---
id: dec.2026-11-26.clavia-offers-the-template-that-fits
kind: decision
title: Clavia works out a request's type and offers the published template that fits; the request-type map goes
status: agreed
---

# Clavia works out a request's type and offers the published template that fits; the request-type map goes

## 1. Question
q.legal-template-request-type-picks-nothing was answered the map decides: a fixed map of request types to template keys in the create automation. The request has Submit with AI pick the template that fits by type, side, jurisdiction and language. Which holds?

## 2. Choice

```decision
id: dec.2026-11-26.clavia-offers-the-template-that-fits
question: q.legal-template-request-type-picks-nothing was answered the map decides: a fixed map of request types to template keys in the create automation. The request has Submit with AI pick the template that fits by type, side, jurisdiction and language. Which holds?
options: [the map goes: whether a request comes through Submit with AI or as an uploaded document, Clavia works out its type, side, jurisdiction and language and offers the published template that fits, asking with a card when more than one could fit | the map stays as a tie-break | the map decides, as answered before]
chosen: the map goes: whether a request comes through Submit with AI or as an uploaded document, Clavia works out its type, side, jurisdiction and language and offers the published template that fits, asking with a card when more than one could fit
reason: Hitansh Chandra answered at the plan check in chat on 2026-11-27, pm:request-2026-11-26-templates.md "Submit with AI, upload both should both be able to understand the type", and confirmed the reading, pm:request-2026-11-26-templates.md "Yes, that's it".
door: one-way
decided_by: Hitansh Chandra
date: 2026-11-27
answers: [q.legal-template-request-type-picks-nothing]
changes: [feat.templates-library.scope.picking-a-type-standard, feat.use-template.scope.submit-with-ai-picks, legal-request.legal-intake-update-draft.r.more-than-one-template-fits-asks-with-a-card, legal-request.legal-intake-update-draft.r.no-template-fits-says-so, legal-request.legal-intake-update-draft.r.submit-with-ai-picks-the-template-that-fits, legal-request.legal-intake-update-draft~legal-request.l.templates, legal-template.conflict.request-type-is-not-what-picks-one, legal-template.f.request-type]
may_change_if: Clavia's pick turns out unreliable for a type, and legal wants a fixed template per request type back
```

## 3. Why
One-way: it decides what Intake offers a request and removes a stored map. It replaces the earlier answer the map decides, which had no decision page of its own. The rules are part 4's (legal-request.legal-intake-update-draft); the template side is feat.use-template.scope.submit-with-ai-picks.
