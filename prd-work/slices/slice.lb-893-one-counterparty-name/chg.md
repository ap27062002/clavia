---
id: chg.2026-11-17.lb-893-one-counterparty-name-code
kind: change
title: "LB-893: the code follows the book: no Add counterparty, the full Set"
slice: slice.lb-893-one-counterparty-name
status: open
written_by: write_short_slice.py
---

# LB-893: the code follows the book: no Add counterparty, the full Set

## 1. Why
Hitansh Chandra (PM team) on Atlas LB-893: no "Add counterparty" at all, and an empty Counterparty
reads the full "Set" like an empty End date. The book took his answer first
(chg.2026-11-17.lb-893-one-counterparty-name); this slice keeps that text and makes the code follow it.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-repository-document.set-counterparty.r.no-second-name-is-added-by-hand | changed | part-6-vault/legal-repository-document/set-counterparty.md | target text kept; the code drops Add counterparty; why: d.01, rule-differs:legal-repository-document.set-counterparty.r.no-second-name-is-added-by-hand.add-counterparty-still-shows |
| legal-repository-document.set-counterparty.r.an-empty-counterparty-reads-set | changed | part-6-vault/legal-repository-document/set-counterparty.md | target text kept; the code shows the full Set; why: d.02, rule-differs:legal-repository-document.set-counterparty.r.an-empty-counterparty-reads-set.set-is-cut |
| q.legal-repository-document-one-counterparty-name | changed | part-6-vault/legal-repository-document/set-counterparty.md | answered by the book change; nothing more; why: request |
| legal-repository-document.set-counterparty.x.orbit-ltd-is-set | changed | part-6-vault/legal-repository-document/set-counterparty.md | the example the build is checked against; why: t.02, t.04 |
| legal-repository-document.set-counterparty.x.no-add-beside-acme-corp | changed | part-6-vault/legal-repository-document/set-counterparty.md | the example the build is checked against; why: t.01 |
| legal-repository-document.set-counterparty.t.set | changed | part-6-vault/legal-repository-document/set-counterparty.md | "Counterparty set to <name>." after the Set box's save; why: t.03 |
| legal-repository-document.set-counterparty.t.set-link | changed | part-6-vault/legal-repository-document/set-counterparty.md | the Set text of the empty state; why: t.02, d.02 |

## 3. New and changed rows in full

```change
id: chg.2026-11-17.lb-893-one-counterparty-name-code
why: target text kept; the code must follow it (gap rows rule-differs:legal-repository-document.set-counterparty.r.no-second-name-is-added-by-hand.add-counterparty-still-shows, rule-differs:legal-repository-document.set-counterparty.r.an-empty-counterparty-reads-set.set-is-cut)
decisions: []
added: []
changed: [legal-repository-document.set-counterparty.r.no-second-name-is-added-by-hand, legal-repository-document.set-counterparty.r.an-empty-counterparty-reads-set, q.legal-repository-document-one-counterparty-name, legal-repository-document.set-counterparty.x.orbit-ltd-is-set, legal-repository-document.set-counterparty.x.no-add-beside-acme-corp, legal-repository-document.set-counterparty.t.set, legal-repository-document.set-counterparty.t.set-link]
removed: []
```

### part-6-vault/legal-repository-document/set-counterparty.md, 2. Rules

#### legal-repository-document.set-counterparty.r.an-empty-counterparty-reads-set · An empty Counterparty reads "Set", and its box sets the one name
**When** a Legal user clicks the greyed "Set" that a document with no counterparty name shows in Counterparty, types a name in the empty box that opens and presses Enter or Save, **the system shall** store that name, with the spaces at each end dropped, as the document's one counterparty name, close the box and show "Counterparty set to <name>."; Escape, Cancel or a click outside stores nothing. The "Set" is the full word, in the same light text and at the same width as an empty End date.

#### legal-repository-document.set-counterparty.r.no-second-name-is-added-by-hand · No "Add counterparty": a second name is never added by hand
**While** a document holds one counterparty name or more, **the system shall** show no "Add counterparty" control, or any other way to add a name, on its details page, so a Legal user never adds a second name by hand; a document that already holds several names, read on arrival or saved before 2026-11-17, keeps every one of them, each with its box and its ×, and nothing is taken off it.

### part-6-vault/legal-repository-document/set-counterparty.md, 7. Screen text that must match

| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-repository-document.set-counterparty.t.set | screen.repository-details.counterparty-name-save | Counterparty set to <name>. | the one name is set on a document that had none, and Last updated moves | legal-repository-document.set-counterparty.r.an-empty-counterparty-reads-set | yes |
| legal-repository-document.set-counterparty.t.set-link | screen.repository-details.counterparty-set | Set | opens an empty box; nothing is saved until Enter or Save | legal-repository-document.set-counterparty.r.an-empty-counterparty-reads-set | yes |
