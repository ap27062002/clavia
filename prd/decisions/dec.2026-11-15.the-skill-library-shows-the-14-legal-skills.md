---
id: dec.2026-11-15.the-skill-library-shows-the-14-legal-skills
kind: decision
title: The Ask Clavia skill library shows the 14 legal skills, the same everywhere; Clavia's own 5 working skills stay hidden
status: agreed
---

# The Ask Clavia skill library shows the 14 legal skills, the same everywhere; Clavia's own 5 working skills stay hidden

## 1. Question
From slice.legal-document-ask-skill-library (`q.legal-document-ask-in-pane-skill-library-which-skills` on
legal-document.ask-in-pane): which skills does the Ask Clavia skill library offer — the 14 legal skills
Pranshu Lakhotia attached to Clavia's agent, every skill attached to the agent (Clavia's own 5 working
skills included), or a short list the PM names? make-decisions kept this open for the PM at Sujal
Aggarwal's own request on 2026-11-15, even though all 7 door tests read "no"
(prd-work/slices/slice.legal-document-ask-skill-library/questions.md). Apoorva Ankit has now answered it.

## 2. Choice

```decision
id: dec.2026-11-15.the-skill-library-shows-the-14-legal-skills
question: Which skills does the Ask Clavia skill library offer?
options: [the legal skills Pranshu Lakhotia attached to Clavia's agent on 2026-11-14 (legal-nda-triage, legal-contract-summary and the other 12); Clavia's own 5 working skills (word-add-in, document-review, clause-guidance, request-assistant, intake-drafting) are marked hidden and not offered (recommended); every skill attached to Clavia's agent, Clavia's own 5 included; a short list the PM names]
chosen: the legal skills Pranshu Lakhotia attached to Clavia's agent on 2026-11-14 (legal-nda-triage, legal-contract-summary and the other 12); Clavia's own 5 working skills (word-add-in, document-review, clause-guidance, request-assistant, intake-drafting) are marked hidden and not offered
reason: pm:answers.md "yes: the 14 legal skills show, the same everywhere; Clavia's own 5 working skills stay hidden (Apoorva Ankit, Atlas LB-840 comment e_6af960e6c1326275f4b399e4 and Slack, 2026-11-15)"
door: one-way
decided_by: person: Apoorva Ankit (Atlas LB-840, comment e_6af960e6c1326275f4b399e4, and Slack), 2026-11-15
date: 2026-11-15
answers: [q.legal-document-ask-in-pane-skill-library-which-skills]
changes: [legal-document.ask-in-pane.r.slash-opens-the-skill-library]
rule_text:
- legal-document.ask-in-pane.r.slash-opens-the-skill-library: **When** a person who may ask types "/" at the start of a word in the Ask Clavia message box, **the system shall** open the skill library under the box, opened only by typing "/" with no Skills button: the 14 legal skills attached to Clavia's agent that are offered to people, the same list everywhere, each with its name, narrowed as the person types; Clavia's own 5 working skills stay hidden; a row the person hovers, or moves to with the up and down arrow keys, **shall** show the start of its description in a small card beside that row, inside the pane and over the menu, never under it; picking one **shall** take the "/" and the typed words back out of the box and put the skill in as one "/name" chip, which also shows the description on hover. When no skill is offered it says so, and when the list cannot be read it says that, in the box's own menu, and the message box still sends.
may_change_if: the legal skill count grows past what fits one readable menu, or the PM later wants Clavia's own 5 working skills offered here too
```

## 3. Why
Apoorva Ankit, the PM, answered this on 2026-11-15 on Atlas LB-840 (comment e_6af960e6c1326275f4b399e4) and
in Slack. His words, as recorded, are the reason in section 2, and the row for this question in
`prd-work/pm/answers.md`. The pick matches the recommended option exactly: the 14 legal skills show, the
same everywhere, and Clavia's own 5 working skills, meant for its other jobs and not for a document
review, stay hidden. The choice is read live off the agent's own skill-attachment list (hp.list-on-the-agent), so
nothing is hard-coded and a later change of mind needs no code change.

The standing authority for an answer of this kind is
[dec.2026-10-27.pm-is-the-reference](dec.2026-10-27.pm-is-the-reference.md).
