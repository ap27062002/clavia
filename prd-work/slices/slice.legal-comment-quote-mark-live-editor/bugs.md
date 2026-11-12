---
slice: slice.legal-comment-quote-mark-live-editor
kind: bugs
skill_version: git:none files:e3b0c442
---

# Bugs of this slice

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.thread-words-not-marked-in-live-editor | S1 | opening a thread in the request's live editor marked none of its words: the mark was painted once, before the editor drew its page (LB-591) | fe:clavia/intake/CommentsPane.tsx "const watch = new MutationObserver(later)" | code | book is right: q.legal-comment-highlight-on-resolve | n/a | n/a |
| bug.word-quote-not-found | S1 | a Word comment's quote with a line break or a tab was never found on the page, so it was neither marked nor sorted where it sits (LB-591) | fe:data/intakeRecords.ts "const at = findQuote(text, quote)" | code | book is right: legal-comment.sync-comment.r.a-native-comment-becomes-a-thread | n/a | n/a |
| bug.thread-mark-looks-like-highlight | S1 | a thread's marked words were the same yellow as the page highlighter, so commented and highlighted words could not be told apart (LB-591 follow-up) | fe:clavia/clavia.css "::highlight(rqp-wc) { background: #DCCBF5; }" | code | the book names no colour for the mark: a screen detail, not a rule | n/a | n/a |
