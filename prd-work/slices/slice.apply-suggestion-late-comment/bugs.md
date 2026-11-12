---
slice: slice.apply-suggestion-late-comment
kind: bugs
skill_version: git:24bf3033 files:c680f140
---

# Bugs of this slice

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.late-comment-not-added | S1 | Add comment on a card already applied wrote no comment after a rewrite (low-match) or an untracked apply (no-change): the Word engine looked the clause up by its old wording (LB-607) | fe:review/session/useWordActions.ts "mode: 'tracked+comment'," | code | book is right: legal-document.apply-suggestion.r.the-comment-is-a-thread | n/a | n/a |
