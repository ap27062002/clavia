---
id: chg.2026-11-15.repository-status-marks
kind: change
title: The Repository's own status marks follow the design
slice: slice.repository-list-status-marks
status: open
---

# The Repository's own status marks follow the design

## 1. Why
QA (Atlas LB-854, under LB-843 Repository QA) found the Repository drew the Intake list's status
marks (Active an outlined, half filled green circle) where the design draws Active a filled green
circle with a white check, Expired a grey circle with a dash and Terminated a filled red circle
with an ✕. The book said only that each status shows its icon, not which one, and the prototype
drew the Intake marks. Hitansh Chandra answered on the ticket (pm:answers.md "Yes, recommended
option"): the Repository follows the design in the list, the Status filter and the details page,
the Intake list keeps its own, and the prototype changes to match. The book is fixed first
(t.01, d.01). The fix touches app/src and the prototype only. No backend change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-repository-document.r.status-and-source-show-their-icon | changed | part-6-vault/legal-repository-document/00-about.md | names the Repository's own status marks, on the details page too, and the Intake list keeps its own; why: rule-differs:legal-repository-document.r.status-and-source-show-their-icon.status-marks, t.01, d.01 |
| legal-repository-document.x.the-status-marks | changed | part-6-vault/legal-repository-document/00-about.md | an example of the three marks; why: t.01 |
| q.legal-repository-document-status-marks-follow-the-design | changed | part-6-vault/legal-repository-document/00-about.md | the PM's answered question (LB-854); why: request |

## 3. New and changed rows in full

```change
id: chg.2026-11-15.repository-status-marks
why: the Repository's status marks follow the design, as the PM answered on LB-854
bug: bug.repository-status-marks
decisions: []
added: []
changed: [legal-repository-document.r.status-and-source-show-their-icon, legal-repository-document.x.the-status-marks, q.legal-repository-document-status-marks-follow-the-design]
removed: []
```

### part-6-vault/legal-repository-document/00-about.md, 9. Always-true rules

#### legal-repository-document.r.status-and-source-show-their-icon · Status and Source show an icon beside their word
**The system shall** show each Status value and each Source value with its icon, in the chips' menus, in the list's cells and on the details page, and show a document icon before each document's name. The Status icons are the Repository's own: Active a filled green circle with a white check, Expired a grey circle with a dash, Terminated a filled red circle with an ✕. The Intake list keeps its own marks.
