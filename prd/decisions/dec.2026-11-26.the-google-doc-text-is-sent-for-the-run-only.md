---
id: dec.2026-11-26.the-google-doc-text-is-sent-for-the-run-only
kind: decision
title: A Google Doc's text goes to the analysis only for the run and is not kept
status: agreed
---

# A Google Doc's text goes to the analysis only for the run and is not kept

## 1. Question
What is kept of a Google Doc's text that a run sends to the analysis, and for how long? (q.google-docs-add-on-run-playbook-document-text, asked on Atlas LB-1077.)

## 2. Choice

```decision
id: dec.2026-11-26.the-google-doc-text-is-sent-for-the-run-only
question: What is kept of a Google Doc's text that a run sends to the analysis, and for how long?
options: [the text goes to the analysis only for the run and is not kept; the review clause rows keep each clause's words, as the Word pane's do, until the run is replaced | as the Word pane once did: the text is kept in one shared document-text row until the next run | nothing of the text or the clauses is kept once the sidebar closes]
chosen: the text goes to the analysis only for the run and is not kept; the review clause rows keep each clause's words, as the Word pane's do, until the run is replaced
reason: the PM's answer on a card, pm:answers.md "the text goes to the analysis only for the run and is not kept; the review clause rows keep each clause's words, as the Word pane's do, until the run is replaced"
door: one-way
decided_by: Vinay Khatri
date: 2026-11-26
answers: [q.google-docs-add-on-run-playbook-document-text]
changes: [google-docs-add-on.run-playbook.r.what-the-document-text-is-sent-to, google-docs-add-on.keep.a-run-and-the-document-text]
may_change_if: the PM wants the text kept for a later look
```

## 3. Why
Vinay Khatri answered this on a card on 2026-11-26, picking the recommended option. This is a privacy door: the contract's words leave Google for the analysis. Nothing holds the whole text after the run; only the clause words on the run's own rows stay, for as long as the run is kept.
