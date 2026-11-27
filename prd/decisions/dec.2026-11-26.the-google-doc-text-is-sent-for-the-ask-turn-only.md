---
id: dec.2026-11-26.the-google-doc-text-is-sent-for-the-ask-turn-only
kind: decision
title: The Google Doc's words Clavia reads go to the platform's agent for the turn only
status: agreed
---

# The Google Doc's words Clavia reads go to the platform's agent for the turn only

## 1. Question
The words of the Google Doc that Clavia reads for a question go to the platform's agent. Are they sent for that turn only, kept nowhere but in the chat's own turns, as a Playbook run sends them for the run only (dec.2026-11-26.the-google-doc-text-is-sent-for-the-run-only)? (q.google-docs-add-on-ask-clavia-document-text, asked on Atlas LB-1077.)

## 2. Choice

```decision
id: dec.2026-11-26.the-google-doc-text-is-sent-for-the-ask-turn-only
question: The words of the Google Doc that Clavia reads for a question go to the platform's agent. Are they sent for that turn only, kept nowhere but in the chat's own turns, as a Playbook run sends them for the run only (dec.2026-11-26.the-google-doc-text-is-sent-for-the-run-only)?
options: [sent to the platform's agent for the turn only, and kept nowhere but in the chat's turns; a copy of the whole document is kept with the chat]
chosen: sent to the platform's agent for the turn only, and kept nowhere but in the chat's turns
reason: the PM's answer on a card, pm:answers.md "sent to the platform's agent for the turn only, and kept nowhere but in the chat's turns"
door: one-way
decided_by: Vinay Khatri
date: 2026-11-26
answers: [q.google-docs-add-on-ask-clavia-document-text]
changes: [google-docs-add-on.ask-clavia.r.what-the-document-text-is-sent-to]
may_change_if: the PM wants a copy of the document kept with each chat
```

## 3. Why
Vinay Khatri picked the recommended option on 2026-11-26, from his words that night to take the decisions from the Word add-in (pm:request-2026-11-26-google-docs-add-in.md "take decisions based on previous messages and microsoft word add in reference"). This is a privacy door. It matches a Playbook run in the sidebar (dec.2026-11-26.the-google-doc-text-is-sent-for-the-run-only).
