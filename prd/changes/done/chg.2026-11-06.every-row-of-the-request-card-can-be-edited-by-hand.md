---
id: chg.2026-11-06.every-row-of-the-request-card-can-be-edited-by-hand
kind: change
title: Every row of a draft's request card can be changed by hand
status: done
---

# Every row of a draft's request card can be changed by hand

## 1. Why
LB-425, reopened by Hitansh Chandra: only seven rows of the card were inputs. He answered "Everything should be editable in the requeast". `Legal Intake | Show Request` marks only the seven with `edit`, so the app now maps every other row's key to the Update Draft field it is sent as; `Legal Intake | Update Draft` (6adcfd7f230de622dde3affc, v26) already takes those fields with `byForm`.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-request.legal-intake-update-draft.r.the-person-who-started-it-changes-the-card-by-hand | changed | part-4-requests/legal-request/legal-intake-update-draft.md | every row, not seven |
| legal-request.legal-intake-update-draft.r.a-hand-change-wins-and-clavia-asks-first | changed | part-4-requests/legal-request/legal-intake-update-draft.md | covers every row; the guard's seven-field gap and the open question named |
| legal-request.legal-intake-update-draft.x.ana-fixes-the-deal-value-on-the-card | added | part-4-requests/legal-request/legal-intake-update-draft.md | a deal value and a document date changed by hand |
| q.legal-request-every-card-row-editable | added | part-4-requests/legal-request/legal-intake-update-draft.md | answered |
| q.legal-request-a-hand-edited-looked-up-row-stops-following | added | part-4-requests/legal-request/legal-intake-update-draft.md | open |
| dec.2026-11-05.every-row-of-the-request-card-can-be-edited-by-hand | added | decisions/ | the decision |
| screen.request-artifact.edit-row | changed | screens/part-4-requests.md | every row but the files rows |

## 3. New and changed rows in full

```change
id: chg.2026-11-06.every-row-of-the-request-card-can-be-edited-by-hand
why: only seven rows of the card beside a Submit with AI chat could be changed by hand
decisions: [dec.2026-11-05.every-row-of-the-request-card-can-be-edited-by-hand]
added: [legal-request.legal-intake-update-draft.x.ana-fixes-the-deal-value-on-the-card, q.legal-request-every-card-row-editable, q.legal-request-a-hand-edited-looked-up-row-stops-following, dec.2026-11-05.every-row-of-the-request-card-can-be-edited-by-hand]
changed: [legal-request.legal-intake-update-draft.r.the-person-who-started-it-changes-the-card-by-hand, legal-request.legal-intake-update-draft.r.a-hand-change-wins-and-clavia-asks-first, screen.request-artifact.edit-row]
removed: []
```

The rows are on their pages.
