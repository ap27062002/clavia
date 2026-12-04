---
id: dec.2026-12-02.the-review-tables-list-follows-the-prototype
kind: decision
title: The Review Tables list's column order and Start in chat's second line follow the prototype
status: agreed
---

# The Review Tables list's column order and Start in chat's second line follow the prototype

## 1. Question
The prototype the book reads as a screens source draws the list's Documents column third and its Source column
fourth, and gives Start in chat a second line. The book listed Source third and gave Start in chat no second
line. Which wins?

## 2. Choice

```decision
id: dec.2026-12-02.the-review-tables-list-follows-the-prototype
question: The prototype draws the list's Documents column before Source and gives Start in chat a second line; the book had Source third and no second line. Which wins?
options: [the prototype's order and second line, with the book changed to fit | keep the book's order and its one-line Start in chat]
chosen: the prototype's order and second line, with the book changed to fit
reason: Harshal Kotti, 2026-12-02, on Atlas LB-1986 (parent LB-1985): the Review Tables UI is built now in six tickets matching the prototype completely, and where the book does not settle, or differs from, a control the prototype shows, the book changes to fit the prototype (prd-work/pm/engineering-2026-12-02-lb-1986.md "Strict match-the-prototype: where the book ... differs from, a control the prototype shows, CHANGE THE BOOK to fit the prototype").
door: two-way
decided_by: Harshal Kotti
date: 2026-12-02
answers: []
changes: [feat.review-tables-list.scope.table, screen.review-tables-list.col-documents, screen.review-tables-list.col-source, screen.review-tables-list.new-start-in-chat]
may_change_if: the list is drawn from a design that puts Source before Documents again
```

## 3. Why
Both are look-only differences on one list screen, and the PM's own words still beat the prototype where
they disagree: the rail item reads Repository, never Vault; nothing is saved to the Repository; and the
prototype's own rail and Home are not built. No stored field, automation or object changes: the Review
Tables backend is hard coded in the app (prd-work/pm/engineering-2026-12-02-lb-1986.md).
