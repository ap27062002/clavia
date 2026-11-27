---
id: chg.2026-11-25.hidden-card-shows-on-reload
kind: change
title: A reload of the Repository list shows a hidden upload card again
status: open
---

# A reload of the Repository list shows a hidden upload card again

## 1. Why
Hitansh Chandra's QA comment on Atlas LB-906, 2026-11-24, point 4: after × hides the progress
card, reloading the Repository page shows it again while the upload still runs
(dec.2026-11-25.a-reload-of-the-repository-list-shows-a-hidden-card).

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| dec.2026-11-25.a-reload-of-the-repository-list-shows-a-hidden-card | added | decisions/dec.2026-11-25.a-reload-of-the-repository-list-shows-a-hidden-card.md | the choice; why: Hitansh's round-4 ask |
| legal-repository-import.r.hiding-the-card | changed | part-6-vault/legal-repository-import/00-about.md | a reload of the Repository list ends the hide; why: Hitansh's round-4 ask |
| legal-repository-import.x.priya-reloads-the-list-while-hidden | added | part-6-vault/legal-repository-import/00-about.md | the reload example; why: Hitansh's round-4 ask |
| legal-repository-import.r.the-card-shows-on-the-list-only | changed | part-6-vault/legal-repository-import/00-about.md | a hidden card also comes back on a reload of the list; why: Hitansh's round-4 ask |
| screen.repository-upload-progress.hide | changed | screens/part-6-vault.md | the × hides the card until the batch ends or the list is reloaded; why: Hitansh's round-4 ask |

## 3. New and changed rows in full

```change
id: chg.2026-11-25.hidden-card-shows-on-reload
why: Hitansh Chandra asked that a reload of the Repository page shows a hidden upload card again
decisions: [dec.2026-11-25.a-reload-of-the-repository-list-shows-a-hidden-card]
added: [legal-repository-import.x.priya-reloads-the-list-while-hidden]
changed: [legal-repository-import.r.hiding-the-card, legal-repository-import.r.the-card-shows-on-the-list-only, screen.repository-upload-progress.hide]
removed: []
```

The rows are written in the book as this change gives them.
