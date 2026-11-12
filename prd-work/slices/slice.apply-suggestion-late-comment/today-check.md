---
slice: slice.apply-suggestion-late-comment
kind: today-check
checker: today-checker-apply-suggestion-late-comment
made_at: 2026-11-12T15:42:07Z
status: done
skill_version: git:24bf3033 files:c680f140
---

# Today check: a comment added to a suggestion card that is already applied

Sample from `check.py --sample`: t.01, t.05 (2 of the claims in today.md section 4).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.01 | yes | yes | yes | PlaybookReviewScreen.tsx:159 is code: onComment calls word.commentSuggestion(id, text, true); SuggestionCard.tsx:79-83 passes onComment only to AppliedCard, whose "Add comment" button calls it. The true is the isApplied argument in useWordActions.ts:69-80, used only by keepApplyTrace; the engine's applied path keys off records[id].level === 'success', not this flag |
| t.05 | yes | yes | yes | applyClause.ts:100 is code, the last line of applyClause; the LB-607 branch (lines 91-99) returns early only when the comment-only attempt by the applied wording is 'verified', every other status (including error) falls through to attempt(inputs, flags), the usual apply, unchanged; only one applyClause.ts in word/engine/apply/ |
