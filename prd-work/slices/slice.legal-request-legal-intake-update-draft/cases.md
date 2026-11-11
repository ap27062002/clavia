---
id: cases.legal-request-legal-intake-update-draft
kind: cases
slice: slice.legal-request-legal-intake-update-draft
change: chg.2026-11-05.a-draft-declares-its-fields
status: done
---

# Cases: slice.legal-request-legal-intake-update-draft

## 1. What changes
`legal_request` declares `noDeal`, `draftFiles` and `heldFiles`, the three columns Update Draft already writes.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-request.legal-intake-update-draft | legal-request | update | it writes the three columns | yes |
| Legal Request \| Record Edit (6adca4097922217b4163b717) | legal-request | update | its edit validates the row, and was the one refused | yes, as the record tool |

## 3. Ripple rows
| id | row kind | other end | answer | reason |
|---|---|---|---|---|
| legal-request.f.no-deal~request-card | ripple | the request card | keep | it already reads `noDeal`; nothing changes for it |
| legal-request.f.draft-files~create-request | ripple | Create Request | keep | it already reads `draftFiles` for what is missing |
| legal-request.f.held-files~update-draft | ripple | Update Draft | keep | it writes and reads it as before |

## 4. People part way through
| id | state | answer | what happens |
|---|---|---|---|
| legal-request.f.*~existing-drafts | 98 rows hold `noDeal`/`draftFiles`, 9 hold `heldFiles` | keep | all fit the new declaration (checked before the change); no value moves; their later edits now save |

## 5. Other cases
| id | case | answer |
|---|---|---|
| k.edit-after-draft | title edit of a draft with `noDeal` and `draftFiles` | saves (test row d1) |
| k.edit-with-held-file | title edit of a draft holding a second file | saves (test row d3) |
| k.plain-draft | draft with a title only | works as before (test row d2) |
| k.history | history row | n/a: declaring a field writes no history line |
