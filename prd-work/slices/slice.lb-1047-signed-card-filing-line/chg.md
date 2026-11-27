---
id: chg.2026-11-24.lb-1047-signed-card-filing-line
kind: change
title: A signed copy being filed shows at once, with filing as a status line
slice: slice.lb-1047-signed-card-filing-line
status: open
skill_version: git:37cdd11a5 files:882d9a07
---

# A signed copy being filed shows at once, with filing as a status line

## 1. Why

Atlas LB-1047 (e_e5e22c78927d441c92befedc): while the Repository filed a signed copy, the
document panel put the working card in front of it, and every visit showed it again for two
minutes. Hitansh Chandra asked for the signed copy at once with filing as a status line
(pm:answers.md "Filing as a status, not a blocker").

## 2. Rows

| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-document.r.a-signed-document-shows-a-card-not-a-preview | changed | part-4-requests/legal-document/00-about.md | while filed, the card shows at once with Filing in the Repository… as a status line until the filing ends; why: request, t.01, t.04 |
| legal-document.x.the-signed-pdf-shows-a-card | changed | part-4-requests/legal-document/00-about.md | its read-back says the status line, not the working card; why: request |
| q.legal-document-filing-shows-as-a-line-on-the-signed-card | added | part-4-requests/legal-document/00-about.md | the question the ticket answered; why: request |

## 3. New and changed rows in full

```change
id: chg.2026-11-24.lb-1047-signed-card-filing-line
why: LB-1047 — a signed copy being filed was hidden behind the working card, again on every visit
decisions: []
added: [q.legal-document-filing-shows-as-a-line-on-the-signed-card]
changed: [legal-document.r.a-signed-document-shows-a-card-not-a-preview, legal-document.x.the-signed-pdf-shows-a-card]
removed: []
```

Screen only. Nothing is saved differently and nobody sees anything new: the same card, with one more line while it is filed.
