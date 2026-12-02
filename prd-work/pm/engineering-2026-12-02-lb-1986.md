---
who: Harshal Kotti
date: 2026-12-02
kind: engineering decision
authority: final for this case; no PM answer needed
source: Atlas LB-1986 (parent LB-1985), decided by Harshal Kotti on 2026-12-02
---

# Engineering decision, 2026-12-02: the Review Tables list's column order and Start in chat's second line

Atlas LB-1986 builds the Review Tables foundation. Harshal Kotti decided on 2026-12-02 that the Review Tables
UI is built now in six tickets (LB-1986..LB-1991 under LB-1985), matching the prototype completely, with the
backend hard coded in the app, and that where the book says nothing about, or differs from, a control the
prototype shows, the book changes to fit the prototype. Two list controls differ, and both are looks only: no
stored data, no send to a real person, no delete, no money, no law, no privacy and no permission changes.

## The words

> the Review Tables UI is built now in 6 tickets (LB-1986..LB-1991 under LB-1985), matching the prototype
> completely, with the backend HARD CODED in the app.

> Strict match-the-prototype: where the book says nothing about, or differs from, a control the prototype
> shows, CHANGE THE BOOK to fit the prototype (decided_by Harshal Kotti).

## What it means in the book

The list's six columns stand in the prototype's order: Name, Status, Documents, Source, Owner, Last updated
(`feat.review-tables-list.scope.table`, `screen.review-tables-list.col-documents`,
`screen.review-tables-list.col-source`). The book listed the Source column third, after Status; the prototype
draws Documents third and Source fourth (`proto:review-tables/review-tables.html`). The New review table
menu's Start in chat row carries the prototype's own second line, "Add documents and say what you need. AI
sets up the columns." (`screen.review-tables-list.new-start-in-chat`); the book's row carried none
(`proto:review-tables/review-tables.html`).

Carried by dec.2026-12-02.the-review-tables-list-follows-the-prototype.
