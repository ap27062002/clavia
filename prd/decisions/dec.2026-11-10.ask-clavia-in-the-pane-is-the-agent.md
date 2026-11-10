---
id: dec.2026-11-10.ask-clavia-in-the-pane-is-the-agent
kind: decision
title: Ask Clavia in a request document's side pane is the real clavia_agent with document tools, and its edits come only as clause cards a person applies
status: agreed
---

# Ask Clavia in a request document's side pane is the real clavia_agent with document tools, and its edits come only as clause cards a person applies

## 1. Question
On LB-542 the book asked whether the Ask Clavia tab of a request document's side pane is the real Clavia agent
(`clavia_agent`) with tools that read the document, answering quoting it and proposing edits as clause cards the
person applies, as the Word add-in's Ask tab does. It sends the document's words to the agent.

## 2. Choice

```decision
id: dec.2026-11-10.ask-clavia-in-the-pane-is-the-agent
question: Is the Ask Clavia tab of a request document's side pane the real Clavia agent with tools that read the document, proposing edits as clause cards the person applies?
options: [yes: the real clavia_agent with document tools, edits only as clause cards the person applies (recommended); the real agent, but Clavia writes its edits as its own tracked changes, as legal-document.propose-edits-by-chat does; the prototype's written-out replies, with no agent behind them]
chosen: yes: the real clavia_agent with document tools, edits only as clause cards the person applies
reason: pm:answers.md "yes: the real clavia_agent with document tools, edits only as clause cards the person applies"
door: one-way
decided_by: Apoorva Ankit
date: 2026-11-10
answers: [q.legal-document-ask-in-pane-is-the-agent]
changes: [legal-document.ask-in-pane.r.clavia-answers-from-the-document, legal-document.ask-in-pane.r.edits-come-as-clause-cards, legal-document.apply-suggestion.r.an-ask-card-applies-the-same-way]
may_change_if: legal wants Clavia in the pane to write its own tracked changes, as it does from the request's Ask chat
```

## 3. Why
Apoorva Ankit replied on Atlas LB-542 (comment e_6af2e93e2a78505607cceb76). Clavia writes nothing into the
document from this tab; a person applies a card (dec.2026-11-10.apply-writes-into-the-live-document). Two questions on
the same tab are not settled by this answer: q.legal-document-ask-in-pane-who-may and
q.legal-document-ask-in-pane-in-history.
