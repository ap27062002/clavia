---
slice: slice.late-comment-undo
kind: bugs
skill_version: git:746d10f0 files:882d9a07
---

# Bugs: slice.late-comment-undo

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.late-comment-false-refusal | dev-loop | QA, real Word on the web, 16 Nov 2026 (v113, NDA copy C, clause 2.1), found by the Addin test session for Sujal: applied a clause with a comment, pressed "Add comment" again on the applied card, then pressed Undo. Undo answered "This clause changed in the document since it was applied" and refused, though no word of the clause had changed since the apply — only a second Word comment had been added. Word writes one `\u0005` control character into a paragraph's text at a comment's anchor; slice.b1-11-a-changed-clause-is-refused's changed-since guard (both Apply's own check and Undo's) read that extra anchor character as a changed word. Behind the refusal: once the clause's record held a second comment, Undo would have removed only the most recently written comment text and left the first comment thread behind, because `keepApplyTrace`'s merge let a later apply's `commentText` silently replace the record's old one, with nothing keeping the first comment's text anywhere | request | code | book is right: legal-document.undo-suggestion.r.a-changed-clause-is-not-undone; missed by dev-loop [build]: this is a regression of slice.b1-11-a-changed-clause-is-refused (PR #721) — its own test suite (changedSinceRun.test.ts) never applied a comment after an apply with comment, and the shared `fakeWord.ts` test double's `currentText` never wrote a comment's anchor control character into the text it returned, so no test of that build, however written, could have exercised this; separately, legal-document.undo-suggestion.r.undo-takes-the-apply-back ("the words and their comment, whichever it wrote") was never proved for more than one comment per clause since "Add comment" on an applied card shipped (LB-607/#530), so a record built to carry only the most recent comment's text passed every check it ever faced (also stopped by todo.836928: a proof row for that case) | n/a | todo.745208 |
