---
slice: slice.lb-1251-resend-email-has-no-book-row
bug: bug.resend-email-control-has-no-book-row
finder: finder-code-lb1251
angle: by code
kind_of_miss: "a screen row describes a card's words and line, and a control drawn inside that line gets no row of its own"
---

| place | why it may be the same miss |
|---|---|
| screen.delete-chat.confirm | fe:clavia/chat/caseControls.tsx "title=\"Delete Chat\"" draws the question and its lead words for an agent conversation, while the book's row gives the button the chat store's delete and no row holds the question's words |
| screen.artifact-blocked.back | fe:clavia/playbooks/ArtifactBlocked.tsx "Back to Playbooks" is drawn under two different lines (COPY.access and COPY.broken), and the book's one row for the page names neither the two states nor the words they show |
