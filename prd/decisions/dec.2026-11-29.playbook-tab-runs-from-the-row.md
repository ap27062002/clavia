---
id: dec.2026-11-29.playbook-tab-runs-from-the-row
kind: decision
title: The Playbook tab runs a playbook from its own row; Run sits on each row with no step before it
status: agreed
---

# The Playbook tab runs a playbook from its own row; Run sits on each row with no step before it

## 1. Question
A request document's Playbook tab lists the playbooks the person may see. Does pressing Run on a row
start the run at once, or does the pane take the person through a step first: the chosen playbook's
clauses with the line "These are the playbook’s clauses. Run it to check your document against them."
and a Run beside it, and only that Run starts the run?

## 2. Choice

```decision
id: dec.2026-11-29.playbook-tab-runs-from-the-row
question: Does the Playbook tab take the person through a step first (the chosen playbook's clauses with the line "These are the playbook’s clauses. Run it to check your document against them." and Run, and only that Run starts the run), or does Run sit on each playbook row and start the run at once?
options: [Run sits on each playbook row and starts that playbook's run at once, with no step before it; the pane first shows the chosen playbook's clauses with the line "These are the playbook’s clauses. Run it to check your document against them." and Run, and only that Run starts the run]
chosen: Run sits on each playbook row and starts that playbook's run at once, with no step before it
reason: engineering, Harshal Kotti, on Atlas LB-1302 (recorded 2026-11-30, written on the ticket as a comment), final, no PM needed. His words on the ticket: "Keep Run on each row; remove the step-before-Run from legal-document.run-playbook.r.the-pane-shows-words-states and update its proof. No code change." The pane's own code already puts Run on every playbook row (fe:review/parts/PlaybookRow.tsx "label: 'Run'"), pressing it runs that playbook (fe:review/session/useReviewSession.ts "const pressed = onRunPressed"), and the line the rule asked for is drawn only for a playbook opened to read, never as a step a run goes through.
door: two-way
decided_by: engineering (Harshal Kotti)
date: 2026-11-29
answers: []
changes: [legal-document.run-playbook.r.the-pane-shows-words-states, legal-document.run-playbook.x.before-the-first-run, screen.request-doc-playbook.choose-playbook, screen.request-doc-playbook.run, proof.before-the-first-run, proof.request-doc-playbook-long-names-at-two-widths]
may_change_if: the Word add-in's Playbook tab, or the PM, asks for a step between picking a playbook and running it
```

## 3. Why
The rule said the pane shows, before a run, the chosen playbook's clauses with the line "These are
the playbook’s clauses. Run it to check your document against them." and Run — a pick step between
the list and the run. The pane does not take it: a playbook's row carries its own Run, and pressing
it starts that playbook's run (Atlas LB-1302, "The Playbook tab starts a run at once and skips the
line before it"). Engineering kept Run on each row and dropped the step from the rule, with no code
change, because the code already does what the ticket keeps.

It is two-way: what the pane draws before a run is a screen state, and putting a step back is a code
change with nothing lost and nothing new stored. Engineering decided it, Harshal Kotti, whose words
are quoted above, so no PM answer is needed.

The change reaches the rule's sentence, its `empty-input` example (the same words described it), and
the two proof rows that read the pane before a run (proof.before-the-first-run and
proof.request-doc-playbook-long-names-at-two-widths), together with the two screen rows that say
where Run sits.
