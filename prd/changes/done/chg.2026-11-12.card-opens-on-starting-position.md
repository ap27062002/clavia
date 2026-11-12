---
id: chg.2026-11-12.card-opens-on-starting-position
kind: change
title: A playbook suggestion card opens on the playbook's Starting Position (LB-608)
status: done
---

# A playbook suggestion card opens on the playbook's Starting Position (LB-608)

## 1. Why
LB-608: a suggestion card opened on the wording Clavia suggested, a Fallback 1 or 2 at times, so Apply with nothing picked put in a fallback. The ticket asks for the Starting Position first. Option A was put to Apoorva Ankit on Atlas LB-608, with A as the default if skipped, and Sujal Aggarwal confirmed A on 2026-11-12. The book had no rule for which wording a card opens on, so it is added, with an example. The build is slice.lb-608-card-opens-on-starting-position. No backend change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-document.apply-suggestion.r.a-card-opens-on-the-starting-position | added | part-4-requests/legal-document/apply-suggestion.md | the card opens on Starting Position, keeps a person's pick, and opens on Clavia's wording when there is no Starting Position; why: request |
| legal-document.apply-suggestion.x.ana-sees-the-starting-position-first | added | part-4-requests/legal-document/apply-suggestion.md | the rule's example; why: request |
| q.legal-document-apply-suggestion-card-opens-on | added | part-4-requests/legal-document/apply-suggestion.md | the question, answered A; why: request |

## 3. New and changed rows in full

```change
id: chg.2026-11-12.card-opens-on-starting-position
why: LB-608, a playbook suggestion card opens on the Starting Position
decisions: []
added: [legal-document.apply-suggestion.r.a-card-opens-on-the-starting-position, legal-document.apply-suggestion.x.ana-sees-the-starting-position-first, q.legal-document-apply-suggestion-card-opens-on]
changed: []
removed: []
```

### part-4-requests/legal-document/apply-suggestion.md, 2. Rules

#### legal-document.apply-suggestion.r.a-card-opens-on-the-starting-position · A suggestion card opens on the playbook's Starting Position
**When** a playbook run lists a clause with a suggestion card, **the system shall** open the card on the playbook's Starting Position wording, so Apply with nothing picked puts that wording in; the wording Clavia suggested (a Fallback 1 or 2, at times) **shall** stay in the card's position list, one click away; **when** the person picks another position, the card **shall** keep their pick; a card with no Starting Position on offer **shall** open on the wording Clavia suggested.
