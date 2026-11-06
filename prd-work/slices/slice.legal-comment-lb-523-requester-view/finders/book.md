---
finder: book
slice: slice.legal-comment-lb-523-requester-view
status: done
---
<!-- TEMPLATE for finders/book.md. One finder agent writes it, alone.
     id: book.<n>, counting from 1. evidence: a quote in the shape alias:path "quote",
     or a book id. Use alias "findings" for the findings file and an alias from `reference.aliases` for the reference docs.
     Write only what is true of THIS change. A word from the prompt list alone is not a hard part. -->

# Hard parts found by reading: book

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| book.1 | The one Messages list mixes a paged read with a whole read: activity lines come 50 at a time newest first, comments come all at once, so with more than 50 lines an old comment draws among the newest lines while the lines of its own time are not yet loaded, and "newest first" is false below the first page | the change is exactly the merge of these two reads into one list ordered newest first | legal-activity.r.the-thread-must-page-to-its-end · screen.requester-portal.comment-reply |
| book.2 | Two lines of different kinds in the same millisecond have no settled order: the thread breaks ties on its row id, a comment's row id is from another store, so a line and a comment can swap places between loads | one list now holds rows from two stores; the tie rule the PM decided covers one store only | legal-activity.r.ordered-by-time-then-row-id |
| book.3 | One read fails and the other answers: the screen states say failed comments show their own error box and a failed thread read says The messages could not be loaded, which were two sections; one list must say which half is missing without showing a half list as the whole, or No messages yet while one read is still running | the two error and loading states were written for two sections that this change removes | screen.requester-portal.k.piece-fails · legal-request.r.the-requester-view-waits-for-who-is-looking |
| book.4 | Legal previewing the requester view sees every comment thread (legal reads all) in the Messages list and the banner names legal, so the preview no longer shows what the requester sees, and a lawyer may reply from it | the banner now names the signed-in person and lists actor.lawyer and actor.legal-admin; the list is filled by who is looking | screen.requester-portal.signed-in-as · legal-comment.r.legal-reads-every-comment-and-non-legal-reads-their-tags |
| book.5 | A mention in a comment on a document not shared with the requester, or on an older version, now lands in Messages under a document name and version the requester view does not show among its shared documents | the Messages row says each comment sits under its document's name and version; the view lists only shared documents, newest version | screen.requester-portal.comment-reply · legal-request.r.the-requester-view-waits-for-who-is-looking |
| book.6 | A reply that names a person hands the thread to them as assignee, and a resolve or reopen notifies the assignee, but an assignee who is not mentioned cannot see or answer it until the PM answers; a Non-Legal person can be made assignee and told about a thread they cannot open | the assignee half of LB-523 is unknown; the hand-on and the notice already reach the assignee | legal-comment.r.a-non-legal-assignee-may-read-and-reply · legal-comment.r.a-reply-moves-the-thread-to-replied · legal-comment.r.resolving-or-reopening-notifies-author-and-assignee |
| book.7 | A doc-comment tag to someone off the deal team lands, but that person gets Request not found, so their Messages list never shows it; a note asks legal to add them first and a comment does not | open one-way question; the reported "tagged person cannot respond" is partly this | q.legal-comment-a-doc-comment-tag-outside-the-deal-team |
| book.8 | The book has no Junior or Senior split in any store, so the merged list gives every Non-Legal reader every tag, while the decided rule says a Junior sees only their own | the change claims to follow the messages-column rule, which is only partly built | legal-activity.r.the-messages-column-shows-a-non-legal-reader-their-tags |
