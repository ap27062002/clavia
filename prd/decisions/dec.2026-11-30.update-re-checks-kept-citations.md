---
id: dec.2026-11-30.update-re-checks-kept-citations
kind: decision
title: Update keeps only the newest version and reads every kept answer's citations again against it
status: agreed
---

# Update keeps only the newest version and reads every kept answer's citations again against it

## 1. Question
Update takes a folder file's newer version as the row's file. An answer that keeps its old reasoning and citations (it read the same, or its new reading was rejected) cites the earlier version. What does such a citation open?

## 2. Choice

```decision
id: dec.2026-11-30.update-re-checks-kept-citations
question: Update takes a folder file's newer version as the row's file. An answer that keeps its old reasoning and citations (it read the same, or its new reading was rejected) cites the earlier version. What does such a citation open?
options: [the row keeps each earlier version of its file, and a kept answer's citation opens the version it was read from (recommended) | only the newest version is kept, and a kept answer's citation opens it at the cited page, which may no longer hold the quote | only the newest version is kept, and Update reads every kept answer's citations again against it]
chosen: only the newest version is kept, and Update reads every kept answer's citations again against it
reason: Hitansh Chandra, for the PM team, in chat, 2026-11-30: pm:request-2026-11-30-review-tables.md "Re-check citations" (answering q.legal-review-reading-citations-into-a-replaced-version).
door: one-way
decided_by: Hitansh Chandra
date: 2026-11-30
answers: []
changes: [legal-review-reading.update-changed-files.r.update-re-checks-kept-citations-against-the-newest-version]
may_change_if: re-checking citations costs too much on large tables
```

## 3. Why
Hitansh Chandra chose the third option over the recommended one (keep each earlier version). No earlier version of a file is kept. The rule is renamed from legal-review-reading.update-changed-files.r.a-kept-answer-cites-the-version-it-was-read-from (old id in the page's old_ids). What a kept answer shows when a quote is no longer in the newest version is the new question q.legal-review-reading-a-kept-citation-not-found-again. The answer is saved word for word in prd-work/pm/request-2026-11-30-review-tables.md, under One-way answers in chat, 2026-11-30.
