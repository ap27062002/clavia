---
id: bugs.send-to-clavia-open-chat
slice: slice.send-to-clavia-open-chat
---

# Bugs found during slice.send-to-clavia-open-chat

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.send-to-clavia-has-no-book-row | S1 | LB-267 shipped the Send to Clavia control (and its once-per-click, already-open-chat behaviour) with no book page at all — the comments panel's rule row named only Reply, Resolve, Edit and Delete; with no rule to check it against, the control's own route-state bug (it navigated to the chat route the page was already on, so the thread stayed mounted on its existing chat and `brief={chatId ? undefined : brief}` dropped it, appearing to do nothing) went unnoticed until Saumya reported it on Slack | request | book | write-prd thing-page-writer: CLAUDE.md already says a control with no book id is not started, but LB-267 shipped from its own ticket description before check-today's S1 "refuses a feature whose rows are not in the book yet" gate existed in this app's history | chg.2026-11-20.send-to-clavia-open-chat | proof.send-to-clavia-sends-into-the-chat-already-open |
