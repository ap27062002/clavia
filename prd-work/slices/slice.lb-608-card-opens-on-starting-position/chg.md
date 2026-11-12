---
id: chg.2026-11-12.lb-608-card-opens-on-starting-position
kind: change
title: A playbook suggestion card opens on the Starting Position
slice: slice.lb-608-card-opens-on-starting-position
status: open
skill_version: git:24bf3033 files:c680f140
---

# A playbook suggestion card opens on the Starting Position

## 1. Why
LB-608, option A. The rule is in the book (chg.2026-11-12.card-opens-on-starting-position); the code follows it on this branch.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-document.apply-suggestion.r.a-card-opens-on-the-starting-position | changed | part-4-requests/legal-document/apply-suggestion.md | target text kept; the code must follow it; why: rule-differs:legal-document.apply-suggestion.r.a-card-opens-on-the-starting-position.opens-on-the-suggestion, t.01, t.02, t.03 |

## 3. New and changed rows in full

```change
id: chg.2026-11-12.lb-608-card-opens-on-starting-position
why: the playbook cards follow legal-document.apply-suggestion.r.a-card-opens-on-the-starting-position
decisions: []
added: []
changed: [legal-document.apply-suggestion.r.a-card-opens-on-the-starting-position]
removed: []
```

### part-4-requests/legal-document/apply-suggestion.md, 2. Rules

#### legal-document.apply-suggestion.r.a-card-opens-on-the-starting-position · A suggestion card opens on the playbook's Starting Position
**When** a playbook run lists a clause with a suggestion card, **the system shall** open the card on the playbook's Starting Position wording, so Apply with nothing picked puts that wording in; the wording Clavia suggested (a Fallback 1 or 2, at times) **shall** stay in the card's position list, one click away; **when** the person picks another position, the card **shall** keep their pick; a card with no Starting Position on offer **shall** open on the wording Clavia suggested.
