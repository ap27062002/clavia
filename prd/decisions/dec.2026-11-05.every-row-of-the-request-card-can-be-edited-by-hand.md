---
id: dec.2026-11-05.every-row-of-the-request-card-can-be-edited-by-hand
kind: decision
title: Every row of a draft's request card can be changed by hand
status: agreed
---

# Every row of a draft's request card can be changed by hand

## 1. Question
Since [dec.2026-11-04.the-request-card-can-be-edited-by-hand](dec.2026-11-04.the-request-card-can-be-edited-by-hand.md) the person who started a Submit with AI chat could change seven rows of its draft's card: type, needed by, priority, kind, purpose, starts from and the other party's name. The Document blanks, the Deal rows, the contact and the rows from the register, the web or Salesforce stayed as text. Hitansh Chandra reopened LB-425 ("Some fields can be edited, but not all"), and was asked which other rows should be editable.

## 2. Choice

```decision
id: dec.2026-11-05.every-row-of-the-request-card-can-be-edited-by-hand
question: Which rows of a draft's request card, beyond the seven, can the person who started it change by hand?
options: [the Document blanks only, the Deal and register rows staying as found; every row of the card]
chosen: every row of the card
reason: Hitansh Chandra answered on LB-425 on 2026-11-05 — pm:answers.md "Everything should be editable in the requeast". Who may (the person who started the chat), when (only while it is a draft), no history row and the person's value winning stay as decided on 2026-11-04. The files rows are files attached in the chat, not values, so they are not edited on the card.
door: two-way
decided_by: Hitansh Chandra, answering on LB-425 on 2026-11-05
date: 2026-11-05
answers: [q.legal-request-every-card-row-editable]
changes: [legal-request.legal-intake-update-draft.r.the-person-who-started-it-changes-the-card-by-hand, legal-request.legal-intake-update-draft.r.a-hand-change-wins-and-clavia-asks-first]
may_change_if: the PM says a row from Salesforce or the register should keep following its source after a hand edit (q.legal-request-a-hand-edited-looked-up-row-stops-following)
```

## 3. Why
The recommended option kept the Deal and register rows as found, so the card could not split from Salesforce. Hitansh chose every row: a person who sees a wrong value on the card fixes it there, whatever it came from. Naming another company still replaces every fact about the old one.

Whether a looked-up row stops following its source once edited by hand was asked on the ticket and is not answered yet (q.legal-request-a-hand-edited-looked-up-row-stops-following). Until it is, the book keeps the rule it has for every row set on the card: the person's value wins and Clavia asks first.

The standing authority for an answer of this kind is [dec.2026-10-27.pm-is-the-reference](dec.2026-10-27.pm-is-the-reference.md).
