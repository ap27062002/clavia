---
id: dec.2026-12-02.the-placeholder-tip-is-removed
kind: decision
title: The tip above the wording comes off every template page
status: agreed
---

# The tip above the wording comes off every template page

## 1. Question
On every template page a tip sat above the wording, "Type [Field name] anywhere to add a placeholder.",
with a × that hid it for good for that person. Atlas LB-2020: the team wants it gone. It takes space
and repeats what the Fields tab already shows. Does the tip stay on the template page?

## 2. Choice

```decision
id: dec.2026-12-02.the-placeholder-tip-is-removed
question: Does the tip "Type [Field name] anywhere to add a placeholder." stay above the template page's wording?
options: [no: the tip and its × come off the template page for everyone, in Clavia mode and Word mode | yes: the tip stays, and each person hides it with its × for good]
chosen: no: the tip and its × come off the template page for everyone, in Clavia mode and Word mode
reason: Vinay Khatri on Atlas LB-2020, 2026-12-02 — pm:request-2026-12-02-lb-2020-placeholder-tip.md "Remove the tip and its close button from the template page, for everyone"
door: two-way
decided_by: Vinay Khatri
date: 2026-12-02
answers: []
changes: [legal-template.r.the-hint-hides-for-good-for-that-person, screen.template-page.hint, screen.template-page.hint-close, legal-template-field.add.t.hint, q.legal-template-where-a-persons-choices-are-kept]
may_change_if: the PM team wants the tip back above the wording, for everyone or for one screen
```

## 3. Why
Nothing is stored, sent or deleted: the tip was a line of words above the wording, and the × kept its
hidden choice in the person's own browser. Taking the tip out removes a hint and a stored browser
choice, and changes no record, message or permission, so this is a two-way door.

The strip above the wording stays for the selected field: a field chosen in the Fields tab still
lights every place it is used, with ↑ ↓ to step and × Done to unselect
(legal-template-field.r.a-selected-field-lights-every-place). A name typed in brackets still makes the
placeholder and its field (legal-template-field.add.r.a-closing-bracket-makes-the-placeholder); only
the tip that told people so goes. Its rule (legal-template.r.the-hint-hides-for-good-for-that-person),
its example, its two screen rows, its screen-text row and its proof row are taken out of the book with
it, and q.legal-template-where-a-persons-choices-are-kept no longer asks about the hidden tip, only
about the column choice. The build-loop ticket that removes it is LB-2020.
