---
id: dec.2026-11-29.the-model-sees-only-what-the-person-may-open
kind: decision
title: The model is given only what the person may open, for the run, and keeps nothing after it
status: agreed
---

# The model is given only what the person may open, for the run, and keeps nothing after it

## 1. Question
What goes to the model in a template flow: the whole template, the files given, the signed contracts read? Is anything kept by the model after the run?

## 2. Choice

```decision
id: dec.2026-11-29.the-model-sees-only-what-the-person-may-open
question: What goes to the model in a template flow: the whole template, the files given, the signed contracts read? Is anything kept by the model after the run?
options: [only what the person may open, for this run, and nothing kept by the model after it | only the parts Clavia needs for the step (the clauses touched, the passages read), and nothing kept | everything the person may open, kept by the model provider for its usual time]
chosen: only what the person may open, for this run, and nothing kept by the model after it
reason: Vinay Khatri on a card, 2026-11-29, pm:answers.md "only what the person may open, for this run, and nothing kept by the model after it"
door: one-way
decided_by: Vinay Khatri
date: 2026-11-29
answers: [q.legal-template-the-model-sees-what]
changes: [conv.template-drafting.r.what-the-model-is-given]
may_change_if: a model provider cannot run without keeping what it is given, which then needs a new answer
```

## 3. Why
Vinay Khatri answered q.legal-template-the-model-sees-what on a card on 2026-11-29, taking the recommended option. It is one-way: it is privacy, since signed contracts and client files go to the model. In every template flow the model is given only what the person running it may open (conv.template-drafting.r.never-reads-what-the-person-cannot-open), for that run, and the model keeps nothing of it once the run ends.
