---
id: dec.2026-12-02.the-source-column-is-back
kind: decision
title: The list has a Source column listing every way documents came in
status: agreed
---

# The list has a Source column listing every way documents came in

## 1. Question
The list had no Source column, as a table can hold documents from several places. The new design has one. Is it in, and what does it say?

## 2. Choice

```decision
id: dec.2026-12-02.the-source-column-is-back
question: The list had no Source column, as a table can hold documents from several places. The new design has one. Is it in, and what does it say?
options: [in: it lists every way the table's documents were brought in, in the order first used, such as Uploaded, SharePoint, and never says Mixed | out]
chosen: in: it lists every way the table's documents were brought in, in the order first used, such as Uploaded, SharePoint, and never says Mixed
reason: Hitansh Chandra, for the PM team, in chat, 2026-12-02, deciding item by item how the book meets the new design: pm:request-2026-12-02-review-tables-new-design.md "**The Source column is back on the list.**" and pm:request-2026-12-02-review-tables-new-design.md "It lists every way the table" and pm:request-2026-12-02-review-tables-new-design.md "It never says".
door: one-way
decided_by: Hitansh Chandra
date: 2026-12-02
answers: []
changes: [feat.review-tables-list.scope.source-column, legal-review-row.f.source, screen.review-tables-list.col-source]
may_change_if: the list gets too wide
```

## 3. Why
Reverses the 30 Nov out row (feat.review-tables-list.scope.source-column). Keeping the order first used needs a list stored on the table, which round 2 settled (dec.2026-12-02.the-ways-in-are-kept-on-the-table). The request says it wins over the 30 Nov request and over the design where they disagree (chg.2026-12-02.review-tables-new-design).
