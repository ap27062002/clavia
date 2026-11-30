---
slice: slice.lb-1251-resend-email-has-no-book-row
bug: bug.resend-email-control-has-no-book-row
finder: finder-thing-lb1251
angle: by thing
kind_of_miss: "a screen row describes a card's words and line, and a control drawn inside that line gets no row of its own"
---

| place | why it may be the same miss |
|---|---|
| screen.delete-chat.confirm | the row gives the confirm button the chat store's delete and stops there, while the code draws a ClaviaConfirm question with the title Delete Chat and lead words ("The conversation and every message in it are deleted for everyone it is shared with") that no book row holds for an agent conversation |
| screen.artifact-blocked.back | the row names one control with one word, and the code draws the same button in two states with their own lines, so a second line the page shows gets no row |
