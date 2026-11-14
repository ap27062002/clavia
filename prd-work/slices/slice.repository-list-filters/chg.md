---
id: chg.2026-11-14.repository-list-filters
kind: change
title: The Repository list's filter chips
slice: slice.repository-list-filters
status: open
---

# The Repository list's filter chips

## 1. Why
The Repository list (feat.repository-list) is built on branch feat/repository-list. Its five filter chips, their tick rows and Clear filters were gap rows; the book's rows are right and keep their text, and the code now follows them. The code also keeps a ticked value no document has, which the book does not name (d.01).

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-repository-document.r.a-chip-offers-only-values-in-use | changed | part-6-vault/legal-repository-document/00-about.md | target text kept; the code must follow it; a ticked value no document has now (d.01) is not in the book: open point o.01, a question for write-prd, not a row this slice adds; why: t.06, t.07, d.01 |
| legal-repository-document.r.chips-or-within-and-and-across | changed | part-6-vault/legal-repository-document/00-about.md | target text kept; the code must follow it; why: t.02, t.03, t.04, t.05 |
| screen.repository-list.clear-filters | changed | screens/part-6-vault.md | target text kept; the code must follow it; why: missing-screen-control:screen.repository-list.clear-filters, t.05 |
| screen.repository-list.filter-counterparty | changed | screens/part-6-vault.md | target text kept; the code must follow it; why: missing-screen-control:screen.repository-list.filter-counterparty, t.01, t.02 |
| screen.repository-list.filter-option-tick | changed | screens/part-6-vault.md | target text kept; the code must follow it; why: missing-screen-control:screen.repository-list.filter-option-tick, t.03, t.04 |
| screen.repository-list.filter-source | changed | screens/part-6-vault.md | target text kept; the code must follow it; why: missing-screen-control:screen.repository-list.filter-source, t.01, t.02, t.06 |
| screen.repository-list.filter-status | changed | screens/part-6-vault.md | target text kept; the code must follow it; why: missing-screen-control:screen.repository-list.filter-status, t.01, t.02, t.06 |
| screen.repository-list.filter-type | changed | screens/part-6-vault.md | target text kept; the code must follow it; why: missing-screen-control:screen.repository-list.filter-type, t.01, t.02 |

## 3. New and changed rows in full

```change
id: chg.2026-11-14.repository-list-filters
why: the Repository list's filter chips follow their six controls and the two rules they name
decisions: []
added: []
changed: [legal-repository-document.r.a-chip-offers-only-values-in-use, legal-repository-document.r.chips-or-within-and-and-across, screen.repository-list.clear-filters, screen.repository-list.filter-counterparty, screen.repository-list.filter-option-tick, screen.repository-list.filter-source, screen.repository-list.filter-status, screen.repository-list.filter-type]
removed: []
```

### part-6-vault/legal-repository-document/00-about.md, 9. Always-true rules

#### legal-repository-document.r.a-chip-offers-only-values-in-use · A chip offers only values some document has, each with its count
**The system shall** list in each chip only the values that at least one added document has, with the number of documents that have each (counted by the server as Intake's are, see legal-request.r.the-intake-list-counts-what-the-server-counts), Counterparty and Type A to Z, Other counted like any type, and In process rows left out of every count.

#### legal-repository-document.r.chips-or-within-and-and-across · Ticks in one chip mean OR; chips and search combine with AND
**When** a Legal user ticks values in the five chips (Counterparty, Type, Status, End date, Source), **the system shall** apply each tick at once, match any ticked value within one chip, match every chip and the search together, label the chip with its name, a colon, the first value and " +N" for more, and show "Clear filters", which empties all five chips. A chip opens its menu under it; the menu closes on a click outside it, on Escape, on a second click on its chip, or when another chip opens; and a menu has no search box.

### screens/part-6-vault.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.repository-list.clear-filters | Clear filters | ours: the toolbar, after the chips, only while anything is ticked | no action: empties all five chips (see screen.intake-list.clear-filters) | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "appears once anything is ticked and empties all five chips." |
| screen.repository-list.filter-counterparty | Counterparty, or Counterparty: the first value +N | ours: the toolbar, first of the five chips | no action: opens its menu of names in use (see screen.intake-list.filter-status) | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "Five chips, in this order:" |
| screen.repository-list.filter-option-tick | a value and its count, with a tick box | ours: each chip's menu, one row per value | no action: applies or removes that value at once (see screen.intake-list.filter-option-tick) | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "Ticking an option applies it at once; there is no Apply button." |
| screen.repository-list.filter-source | Source, or Source: the first value +N | ours: the toolbar, fifth chip | no action: opens its menu of the sources in use, each with its icon and count (see screen.intake-list.filter-status) | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "Five chips, in this order:" · pm:request-2026-11-12-repository.md "each with its icon and count" |
| screen.repository-list.filter-status | Status, or Status: the first value +N | ours: the toolbar, third chip | no action: opens its menu of Active, Expired and Terminated, those in use, each with its icon and count (see screen.intake-list.filter-status) | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "Five chips, in this order:" · pm:request-2026-11-12-repository.md "each with its icon and count" |
| screen.repository-list.filter-type | Type, or Type: the first value +N | ours: the toolbar, second chip | no action: opens its menu of the types in use, Other among them (see screen.intake-list.filter-status) | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "Five chips, in this order:" · pm:request-2026-11-12-repository.md "It becomes 'Other'" |
