---
id: dec.2026-12-02.the-status-view-falls-back-and-the-toolbar-icons-take-the-prototypes-padding
kind: decision
title: The status view falls back when the row it names has gone, and the toolbar's icon buttons take the prototype's padding
status: agreed
---

# The status view falls back when the row it names has gone, and the toolbar's icon buttons take the prototype's padding

## 1. Question
Atlas LB-1781 showed a Non-legal person's status menu reading "Draft 0" and "Archived 0". Building the
agreed rule raised smaller questions too: the accessible name of the menu's search box; the padding of
the Templates toolbar's icon buttons; what happens to a person left on `?view=draft` once the draft's
share is taken away; and what the menu offers before the first list read answers, and after a read
that fails.

## 2. Choice

```decision
id: dec.2026-12-02.the-status-view-falls-back-and-the-toolbar-icons-take-the-prototypes-padding
question: What do the status view's fallback, its search box's name, the toolbar's icon-button padding and the menu before a read answers do?
options: [the view falls back to All Status when the row it names is no longer offered; the search box keeps the accessible name "Search status"; the Search templates, Group By, Columns and row ⋯ buttons take the prototype's 1px 6px padding; before the first read answers and after a failed read the menu offers all four rows, each count 0 or the last number, as main does | keep the view as it is on a row that has gone, and leave the search box's name and the toolbar's padding as the code has them]
chosen: the view falls back to All Status when the row it names is no longer offered; the search box keeps the accessible name "Search status"; the Search templates, Group By, Columns and row ⋯ buttons take the prototype's 1px 6px padding; before the first read answers and after a failed read the menu offers all four rows, each count 0 or the last number, as main does
reason: Vinay Khatri answered all four on 2026-12-02 (Atlas LB-1781), each taking option 1: "Keep \"Search status\"" (the accessible name the Status menu's search box keeps), "the prototype's 1px 6px" (what the toolbar's Search templates, Group By, Columns and row ⋯ buttons are padded with, the prototype's own rule), "Fall back to All Status" (where a Non-legal person left on ?view=draft lands once the draft's share is taken away), and "All four rows, each count 0 or the last number, as main does" (what the status menu offers before the first list read answers and after a read that fails). His words are in pm:request-2026-12-02-lb-1781-status-view-questions.md "Q2 -> 1". It is a two-way door: it moves no record, deletes nothing, sends nothing and leaves every person's reach over every template exactly as it was.
door: two-way
decided_by: Vinay Khatri
date: 2026-12-02
answers: []
changes: [legal-template.r.the-status-view-counts, screen.templates-list.status-option]
may_change_if: the PM wants a person left on a view whose row has gone to keep that view, or wants the toolbar's icon buttons padded as the browser pads a button
```

## 3. Why
The four answers are one thing: which rows the status view offers, and what the screen does when the
answer changes under the person. The rule already says which rows each person is offered
(dec.2026-12-02.non-legal-status-view-hides-draft-and-archived); what it did not say is what happens
to the view the person is on when the row that view names leaves the menu. Vinay Khatri settled it:
they land on All Status, the default, rather than on a view whose row is gone.

**The two answers that are already so.** The Status menu's search box is named "Search status" today
(`app/src/clavia/templates/list/toolbar.tsx`), and the menu offers all four rows before the first
list read answers and after a read that fails, because the read's `me` is undefined until it answers
(`app/src/clavia/templates/list/listRead.ts`). Nothing in the book changes for either; they are
written here so that no later change takes them away.

**The look is the prototype's.** The Templates toolbar's icon buttons — Search templates, Group By,
Columns and the row's ⋯ — take the padding the prototype shows on them, 1px 6px: the prototype runs
with no stylesheet reset, so its buttons keep the browser's own 1px 6px padding, while the app's
Tailwind preflight sets a button's padding to 0, which the app's
`app/src/clavia/templates/list/templatesList.css` kept. A padding is a look, and the prototype is
this control's design.

**What does not change.** Who may see which template, every row's count and the narrowing that
decides it, the Status cell's own change menu and the list's empty states are untouched.
