---
id: dec.2026-11-29.opening-a-document-keeps-the-lists-place
kind: decision
title: Going back from a document brings the list back where it was scrolled, not at the top
status: agreed
---

# Going back from a document brings the list back where it was scrolled, not at the top

## 1. Question
The rule's own words say the list comes back "as it was" and name its filters, search, grouping and
sort. It says nothing about how far the list was scrolled or which batches it had already read.
Today the list unmounts when a document opens and reads its batches again from the first one, so a
person who opened a document sixty rows down comes back to the top (Atlas LB-1432, reported
against the Repository).

## 2. Choice

```decision
id: dec.2026-11-29.opening-a-document-keeps-the-lists-place
question: Does "the list comes back as it was" also mean the place it was scrolled to, and the batches it had already read?
options: [yes: the list comes back scrolled to the place it was left in, with the same row on screen, and the batches it had already read are drawn again while their first batch is read, with filters, search, grouping and sort unchanged | no: the four things the rule names are the whole of it, and the list opens at its top as it does today]
chosen: yes: the list comes back scrolled to the place it was left in, with the same row on screen, and the batches it had already read are drawn again while their first batch is read, with filters, search, grouping and sort unchanged
reason: engineering's call on Atlas LB-1432 (Harshal Kotti, 2026-11-29): a list that loads as you scroll is only "as it was" if the person is put back on the row they left, and the scroll place is browser state, so no PM ruling is needed
door: two-way
decided_by: Harshal Kotti (engineering), 2026-11-29, for Atlas LB-1432
date: 2026-11-29
answers: []
cases: []
changes: [legal-repository-document.r.the-details-page-opens-in-place]
row_answer: keep
rule_text:
- legal-repository-document.r.the-details-page-opens-in-place: **When** a Legal user opens a document (a row click, Enter on a row, or View details), **the system shall** show its details page in place of the list with the navigation kept, and on "← Repository", × or Escape shall bring the list back with its filters, search, grouping and sort as they were, and scrolled to the place it was left in, with the rows it had already read drawn again; Escape shall first close any open menu, editor, calendar or dialog.
may_change_if: the PM wants a document opened from anywhere in the app to count as the list's own place, or the list stops loading as you scroll and reads one page at a time
```

## 3. Why

Engineering decided this on Atlas LB-1432 on 2026-11-29, in the ticket's own words: going back from
a document brings the Repository list back where it was scrolled, with the same row on screen, and
filters, search, grouping and sort stay as they were. The four things the rule already named were
never the whole of "as it was" once the list began loading a batch at a time: the scroll place is
what decides which batches the person had reached.

Nothing is stored: the place lives in the browser for as long as the app is open, and it is dropped
the moment the list takes it back, so a later visit to the list opens at its top as it always has.
Two-way — a person loses nothing and no permission, send or stored shape is touched. The floor
decision is [dec.2026-10-27.pm-is-the-reference](dec.2026-10-27.pm-is-the-reference.md).
