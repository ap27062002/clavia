---
id: dec.2026-12-01.an-open-page-keeps-its-model-list-until-it-reloads
kind: decision
title: A page left open keeps the model list it read at load until it reloads
status: agreed
---

# A page left open keeps the model list it read at load until it reloads

## 1. Question
When the workspace turns a model off, what happens to a person who has New Chat open with that model picked?

## 2. Choice

```decision
id: dec.2026-12-01.an-open-page-keeps-its-model-list-until-it-reloads
question: When the workspace turns a model off, what happens to a person who has New Chat open with that model picked?
options: [each send checks the pick against the workspace's list first, so a model turned off never gets another message | a page re-reads the list when the workspace changes it, and drops a turned-off pick to Auto at once | a page keeps the list it read at load, until it reloads]
chosen: a page keeps the list it read at load, until it reloads
reason: Harshal Kotti on 2026-12-01 (Atlas LB-1562), pm:answers.md "admin will set all of them at starting itself once and then will not change it": the admin sets the models once at the start, so a model turned off under an open page is rare
door: one-way
decided_by: Harshal Kotti
date: 2026-12-01
answers: [q.chat-thread-pick-a-model-open-page-and-a-turned-off-model]
changes: [chat-thread.pick-a-model.r.the-choice-is-kept-per-person-in-that-browser]
may_change_if: admins start turning models off during the working day, or a firm turns one off for a privilege reason and needs it to stop at once
```

## 3. Why
The decision review of slice.chat-thread-model-picker-prompts-for-all found that a page left open keeps sending a model the workspace has turned off, legal text included, until it reloads. That touches permissions and people part way through, so a person decided. Harshal Kotti chose to keep the load-time check: an admin sets the models once at the start and does not change them, and this is how he had it handled already. On the next load a kept model the read list does not hold is cleared and Auto is used (chat-thread.pick-a-model.r.the-choice-is-kept-per-person-in-that-browser). The recommended option, a check before each send, stays the way to go if admins start changing the list during the day. Apoorva Ankit is told in prd-work/findings/part-1-chat.md.
