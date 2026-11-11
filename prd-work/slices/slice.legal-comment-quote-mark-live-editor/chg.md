---
id: chg.2026-11-11.legal-comment-quote-mark-live-editor
kind: change
title: A thread's words are marked in the live editor, and found from Word
slice: slice.legal-comment-quote-mark-live-editor
status: open
skill_version: git:none files:e3b0c442
---

# A thread's words are marked in the live editor, and found from Word

## 1. Why
LB-591: opening a thread in the request's live editor marked nothing, and a Word comment's quote with a line
break or tab was never found on the page. The book anchors a Word comment's thread on the same words, and
the PM's answer keeps the highlight when a thread is clicked; the rule keeps its text and the code follows
it. The fix touches app/src only: `fe:clavia/intake/CommentsPane.tsx`, `fe:clavia/intake/quoteRange.ts` and
`fe:data/intakeRecords.ts`. No backend change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-comment.sync-comment.r.a-native-comment-becomes-a-thread | changed | part-4-requests/legal-comment/sync-comment.md | target text kept; the code must follow it; why: rule-differs:legal-comment.sync-comment.r.a-native-comment-becomes-a-thread.quote-found, t.02 |

## 3. New and changed rows in full

```change
id: chg.2026-11-11.legal-comment-quote-mark-live-editor
why: a thread's words were not marked in the live editor, and Word's quotes were not found
decisions: []
added: []
changed: [legal-comment.sync-comment.r.a-native-comment-becomes-a-thread]
removed: []
```

### part-4-requests/legal-comment/sync-comment.md, 2. Rules

#### legal-comment.sync-comment.r.a-native-comment-becomes-a-thread · A native comment becomes a Clavia thread, tagged where it came from, at the next sync
**When** a comment is added in Word on a document with a live editor session, **the system shall** create a `legal_comment` thread anchored on the same words, tagged `in-word`, carrying the native comment's own id so a later reply or resolve finds the same thread, at the next sync — within a minute or two, without waiting for the file to go idle.
