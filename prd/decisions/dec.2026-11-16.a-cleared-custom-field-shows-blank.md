---
id: dec.2026-11-16.a-cleared-custom-field-shows-blank
kind: decision
title: A custom field's value can be cleared, text or date, and the field keeps showing, blank
status: agreed
---

# A custom field's value can be cleared, text or date, and the field keeps showing, blank

## 1. Question
Document details -> Custom Fields. Save stayed off once a text value's box was emptied, so a wrong
value could be replaced but never removed, and a custom date value had no way to be emptied at all.
Hitansh Chandra filed Atlas LB-872 for the text box, and sent it back once text could be cleared
because custom dates still could not. May a Legal user clear a custom field's value, how, and does
the field still show once cleared?

## 2. Choice

```decision
id: dec.2026-11-16.a-cleared-custom-field-shows-blank
question: May a Legal user clear a custom field's value, how, and does the field still show once cleared?
options: [yes: a text value by saving an emptied box, a date value by its calendar's Clear as End date's has; the field keeps showing, blank, like any other empty field; no: a value can only be replaced]
chosen: yes: a text value by saving an emptied box, a date value by its calendar's Clear as End date's has; the field keeps showing, blank, like any other empty field
reason: Hitansh Chandra on Atlas LB-872, pm:answers.md "Save turns on for an emptied box, saving it clears the value, and the field keeps showing with the same blank placeholder as other empty fields." and, sending it back on 16 Nov 2026, pm:answers.md "Custom date fields still don't have any clear option."
door: two-way
decided_by: Hitansh Chandra
date: 2026-11-16
answers: [q.legal-repository-field-clear-a-text-value, q.legal-repository-field-clear-a-date-value]
changes: [legal-repository-field.edit.r.save-is-off-only-when-unchanged, legal-repository-field.edit.r.a-date-clears-like-end-date, legal-repository-field.r.a-cleared-pair-still-shows, legal-repository-field.c.shown, legal-repository-field.edit.t.save-off, legal-repository-field.edit.t.date-cleared]
may_change_if: n/a: not expected to change
```

## 3. Why
A value the AI read wrong, or a term that does not apply, must be removable, not only replaceable.
A date has no box to empty, so it takes the Clear link End date's calendar already has. A cleared
field keeps its row, blank, so it can be filled in again; a key the extractor never found a value
for is still never shown.
