---
id: chg.2026-11-16.lb-872-clear-custom-date
kind: change
title: A custom date value is cleared by its calendar's Clear, as End date is
slice: slice.lb-872-clear-custom-date
status: open
---

# A custom date value is cleared by its calendar's Clear, as End date is

## 1. Why
LB-872 (Hitansh Chandra) asked that a custom field's value can be cleared. PR #688 did it for text.
He sent it back: "Custom date fields still don't have any clear option." The book had no rule for
clearing at all on main, and gave only End date a Clear. This change writes the rules from his
words (pm:answers.md) and gives the custom date calendar End date's Clear.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-repository-field.edit.r.a-date-clears-like-end-date | added | part-6-vault/legal-repository-field/edit.md | Clear beside Today while a day is held; sends the empty value; "<Field> cleared."; row shows "—"; viewers see no Clear |
| legal-repository-field.edit.r.save-is-off-only-when-unchanged | changed | part-6-vault/legal-repository-field/edit.md | was save-is-off-until-the-text-changes; an emptied box now turns Save on and clears (shipped in #688) |
| legal-repository-field.r.a-cleared-pair-still-shows | added | part-6-vault/legal-repository-field/00-about.md | a cleared field keeps its row, blank |
| screen.repository-details.custom-date-clear | added | screens/part-6-vault.md | the Clear link on the custom date calendar |
| screen.repository-details.custom-text-save | changed | screens/part-6-vault.md | text no longer says "off until ... not empty" |
| feat.repository-details.scope.custom-fields | changed | part-6-vault/feature-repository-details.md | values are also cleared: text by an emptied box, a date by Clear |

## 3. New and changed rows in full

```change
id: chg.2026-11-16.lb-872-clear-custom-date
why: a custom date field had no Clear; the book now says a custom value is cleared (text by an emptied box, date by the calendar's Clear) and the cleared row stays, blank
decisions: [dec.2026-11-16.a-cleared-custom-field-shows-blank]
added: [legal-repository-field.edit.r.a-date-clears-like-end-date, legal-repository-field.r.a-cleared-pair-still-shows, screen.repository-details.custom-date-clear]
changed: [legal-repository-field.edit.r.save-is-off-only-when-unchanged, screen.repository-details.custom-text-save, feat.repository-details.scope.custom-fields]
removed: []
```
