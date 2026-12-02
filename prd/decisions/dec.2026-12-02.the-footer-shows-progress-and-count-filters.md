---
id: dec.2026-12-02.the-footer-shows-progress-and-count-filters
kind: decision
title: The table footer shows progress and clickable count filters
status: agreed
---

# The table footer shows progress and clickable count filters

## 1. Question
The progress line read N need review · N flagged · N assigned to you. The new design's footer shows a progress bar, counts and filters. Which?

## 2. Choice

```decision
id: dec.2026-12-02.the-footer-shows-progress-and-count-filters
question: The progress line read N need review · N flagged · N assigned to you. The new design's footer shows a progress bar, counts and filters. Which?
options: [the footer: progress bar and X of N answers verified; N documents · N columns; clickable N need review, N verified, N flagged, N comments; N assigned to you goes | keep the progress line]
chosen: the footer: progress bar and X of N answers verified; N documents · N columns; clickable N need review, N verified, N flagged, N comments; N assigned to you goes
reason: Hitansh Chandra, for the PM team, in chat, 2026-12-02, deciding item by item how the book meets the new design: pm:request-2026-12-02-review-tables-new-design.md "a progress bar and" and pm:request-2026-12-02-review-tables-new-design.md "clickable counts that filter the rows: N need review, N verified, N flagged, N comments." and pm:request-2026-12-02-review-tables-new-design.md "N assigned to you".
door: two-way
decided_by: Hitansh Chandra
date: 2026-12-02
answers: []
changes: [feat.review-table-filters.scope.apply, feat.review-table-review.scope.progress-line, legal-review-view.filter.r.the-footer-counts-filter, legal-review-view.filter.r.assigned-to-me-is-a-filter, screen.review-table.footer-progress, screen.review-table.footer-counts, screen.review-table.progress-assigned-to-you]
may_change_if: people miss their own count
```

## 3. Why
The filter field Assigned to stays (item 13 Kept). N documents · N columns counts what the person sees, and N comments the answers with open threads (round 2: q.legal-review-answer-footer-documents-and-columns, q.legal-review-answer-footer-comments-count). The request says it wins over the 30 Nov request and over the design where they disagree (chg.2026-12-02.review-tables-new-design).
