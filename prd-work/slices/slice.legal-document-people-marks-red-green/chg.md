---
id: chg.2026-11-12.people-marks-red-green
kind: change
title: People's tracked changes are drawn green and red, like Clavia's
slice: slice.legal-document-people-marks-red-green
status: open
skill_version: git:none files:e3b0c442
---

# People's tracked changes are drawn green and red, like Clavia's

## 1. Why
The PM answered on 12 Nov (q.legal-document-people-marks-colour) that people's tracked changes are red and green like
Clavia's. The fix is four colour rules in `fe:clavia/clavia.css`.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-document.track-changes.r.every-edit-is-marked | changed | legal-document/track-changes.md | green inserted, red deleted; why: rule-differs:legal-document.track-changes.r.every-edit-is-marked.colour, t.01, t.02 |
| screen.request-page.live-doc-track-changes | changed | screens/part-4-requests.md | names the colours |
| feat.intake-documents.scope.track-changes | changed | feature-intake-documents.md | names the colours |

## 3. New and changed rows in full

```change
id: chg.2026-11-12.people-marks-red-green
why: people's tracked changes were one blue; the PM chose red and green like Clavia's
decisions: []
added: []
changed: [legal-document.track-changes.r.every-edit-is-marked, screen.request-page.live-doc-track-changes, feat.intake-documents.scope.track-changes]
removed: []
```

The rows keep the text this PR gave them.
