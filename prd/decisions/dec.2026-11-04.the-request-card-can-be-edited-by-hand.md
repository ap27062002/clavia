---
id: dec.2026-11-04.the-request-card-can-be-edited-by-hand
kind: decision
title: The person who started a Submit with AI chat may change its draft's card by hand
status: agreed
---

# The person who started a Submit with AI chat may change its draft's card by hand

## 1. Question
Only Clavia filled in the card beside a Submit with AI chat: the book listed Clavia as the one actor that changes a draft, and the card drew its rows read only (LB-425, raised by Apoorva Ankit: "The request artifact should be editable manually").

## 2. Choice

```decision
id: dec.2026-11-04.the-request-card-can-be-edited-by-hand
question: Should the person change the draft's card by hand, and if so which rows, who, which value wins, and does a change write history?
options: [yes, the Request rows and the other party's name while it is a draft, by the person who started the chat, their change wins and Clavia asks first, no history row; no, only Clavia fills in the card]
chosen: yes, the Request rows and the other party's name while it is a draft, by the person who started the chat, their change wins and Clavia asks first, no history row
reason: Apoorva Ankit answered on LB-425 on 2026-11-04 — pm:answers.md "the person's edit wins, and Clavia asks before changing it". The rows are the ones she named; the register and Salesforce rows stay as found, and naming another company replaces them.
door: two-way
decided_by: Apoorva Ankit, answering on LB-425 on 2026-11-04
date: 2026-11-04
answers: [q.legal-request-the-card-edited-by-hand]
changes: [legal-request.legal-intake-update-draft.r.the-person-who-started-it-changes-the-card-by-hand, legal-request.legal-intake-update-draft.r.a-hand-change-wins-and-clavia-asks-first]
may_change_if: the PM adds rows, lets a lawyer or legal admin change a draft too, or asks for a history row
```

## 3. Why
A person can see a value on the card that is wrong or out of date and fix it in one click instead of typing it to Clavia. Her answer names only the person who started the chat; a lawyer or legal admin was suggested on the ticket and left out of her answer, so the card refuses them. A draft keeps no history today (legal-request.legal-intake-update-draft.x.a-draft-leaves-no-trail), so a hand change writes none either.

The standing authority for an answer of this kind is [dec.2026-10-27.pm-is-the-reference](dec.2026-10-27.pm-is-the-reference.md).
