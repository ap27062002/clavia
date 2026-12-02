---
id: hard-parts.slice.legal-template-comment-add-edge
kind: hard-parts
slice: slice.legal-template-comment-add-edge
change: chg.2026-11-30.legal-template-comment-add-edge
status: draft
---

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

# Hard parts: slice.legal-template-comment-add-edge

## 1. Finders
No finder files were written: the slice was written after the build, from the code and the book. The code reader's rows are the hard parts below.

| finder | source read | file | rows |
|---|---|---|---|
| book | the book pages of legal-template-comment.add | none (read inline) | 0 |
| code | app/src/clavia/templates/api/review.ts and the review screens | none (read inline) | 3 |
| reference | none: Legal Brain copies no product | none | 0 |
| findings | prd-work/findings/ for part-3-templates | none (read inline) | 0 |
| scale | no read limit: one template's threads and suggestions are read whole in memory | none | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.lost-answer-no-copy | A lost answer must never make two threads | a timeout after the save and a 502 before it look the same to the screen | code.1 | a client id per words; the server keeps client id to thread id and a second press returns the saved thread; one look, never a resend | proof: proof.template-comment-a-lost-answer-is-looked-for-once | kept |
| hp.two-word-return-paths | Two code paths bring Word comments back | review.ts addCommentsFromWord checks the role; word.ts reclaimIntoTheDraft (area E) does not and is the one the Word session uses | code.2 | not handled: recorded as a mismatch for area E | proof: proof.template-comment-a-comment-made-in-word | kept |
| hp.word-session-faked | The Word session is faked | there is no SharePoint file; Word's comments arrive as a test object | code.3 | the shape of the return is fixed in the API so the real connector can fill it | out of slice: slice.legal-template-open-in-editor | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| in-memory only | every slice here: no stored object or automation yet; owed in tasks.md |
| Undo window | does not apply: no Undo in this slice |
| half-done write | hp.lost-answer-no-copy |
| Word session faked | hp.two-word-return-paths, hp.word-session-faked |
