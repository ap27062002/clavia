---
finder: scale
slice: slice.legal-review-answer-reject-rerun-edge
status: done
---

# Hard parts found by reading: scale

None found: a Reject writes one line on one answer in the sample store, and it reads nothing — no list, no
paging and no read cap. The table's 5-document preview, its 10,000-document limit and its 100-column limit are
untouched by this change (target.review-table-preview-size, target.review-table-documents-limit,
target.review-table-columns-limit).
