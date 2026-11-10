---
id: dec.2026-11-10.the-word-add-in-is-the-reference
kind: decision
title: The Word add-in's Playbook tab is the reference for the request document's Playbook tab, its states and behaviour, with no change; the prototype gives the look only
status: agreed
---

# The Word add-in's Playbook tab is the reference for the request document's Playbook tab, its states and behaviour, with no change; the prototype gives the look only

## 1. Question
On LB-542 the book asked which is the reference for the states and the behaviour of the Playbook tab in a request
document's side pane, and for the keyboard ways of its Playbook and Ask Clavia tabs: the Word add-in's Playbook
tab, or the Clavia prototype's states as Sujal's request listed them.

## 2. Choice

```decision
id: dec.2026-11-10.the-word-add-in-is-the-reference
question: Which is the reference for the states and the behaviour of the Playbook tab, and for the keyboard ways of both tabs?
options: [the Word add-in's Playbook tab, its states and behaviour, with no change, the prototype only for the look (recommended); the Clavia prototype's states, as the request lists them]
chosen: the Word add-in's Playbook tab, its states and behaviour, with no change, the prototype only for the look
reason: pm:answers.md "the same features exactly as in word add - in with the same states etc and behavior , no change"
door: two-way
decided_by: Apoorva Ankit
date: 2026-11-10
answers: [q.legal-document-run-playbook-same-as-word]
changes: [legal-document.run-playbook.r.a-run-checks-the-document-as-word-does, legal-document.run-playbook.r.the-pane-shows-words-states, legal-document.run-playbook.r.the-risk-bar-counts-the-last-run, legal-document.run-playbook.r.the-list-lasts-for-the-pane, legal-document.run-playbook.r.the-keyboard-is-words, legal-document.refine-suggestion.r.edit-with-ai-rewrites-the-card, legal-document.undo-suggestion.r.undo-takes-the-apply-back, legal-document.undo-suggestion~legal-document.l.artifact]
may_change_if: the PM wants a state the prototype draws and the Word add-in does not
```

## 3. Why
Apoorva Ankit answered on Atlas LB-542 (comment e_6af2e64efca19c09b4bed36b). The prototype's extra states (a
suggested playbook, three running steps, playbook changed, can't read this document, nothing to change, every
clause reviewed, a new version marks the run outdated) are not taken. The pane starts clean on a reload, as the
Word add-in's does. Undo also follows the Word add-in (legal-document.undo-suggestion.r.undo-takes-the-apply-back,
which names dec.2026-11-10.apply-writes-into-the-live-document). Where a run is stored stays open
(q.legal-document-run-playbook-where-a-run-is-kept).
