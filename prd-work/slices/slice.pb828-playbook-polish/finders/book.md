---
finder: book
slice: slice.pb828-playbook-polish
status: done
---
<!-- TEMPLATE for finders/book.md. One finder agent writes it, alone.
     id: book.<n>, counting from 1. evidence: a quote in the shape alias:path "quote",
     or a book id. Use alias "findings" for the findings file and an alias from `reference.aliases` for the reference docs.
     Write only what is true of THIS change. A word from the prompt list alone is not a hard part. -->

# Hard parts found by reading: book

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| book.1 | `screen.playbooks-list-screen.status-filter`'s new mark depends on `PopMenu`'s optional `mark` node, a control shared by every other menu `PopMenu` draws across the app; a future caller that forgets to pass `mark` gets no icon with no error, so the change is easy to half-apply to a sibling menu (the Actions menu on the same list row) without the book or a test catching it | fe:clavia/chat/PopMenu.tsx "the optional `mark` node a menu entry can draw beside its label" |
| book.2 | the comment-bubble-with-lines mark this slice gives `screen.thread-screen.comment` is drawn by three different Comment controls (playbook, request, chat) that the book describes on three separate screen pages (`screens/part-1-chat.md`, `screens/part-2-playbooks.md`, the request intake screens); only the chat one is in this slice's touched rows, so the book has no single place that says the three must stay in step, and a later change to one icon could silently drift from the other two | screen.thread-screen.comment; obj-lb-playbook's and legal-request's own Comment controls (not touched by this slice) |
| book.3 | `screen.url-field`'s "whole link" wording and `screen.publish-playbook-dialog.publish-changes-publish`'s "left out when the line under the URL already gives the same reason" both depend on the exact text of the URL status line; the two rows do not name each other as a dependency, so a future change to one row's wording could make the other row's "repeats the reason" test silently false | screen.url-field; screen.publish-playbook-dialog.publish-changes-publish |
