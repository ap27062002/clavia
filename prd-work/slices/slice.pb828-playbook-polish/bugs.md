---
id: bugs.pb828-playbook-polish
slice: slice.pb828-playbook-polish
---

# Bugs found during slice.pb828-playbook-polish

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.opening-wait-is-a-bare-line | S1 | the link page's and the docked canvas's playbook-opening wait showed only the words "Opening the playbook…" on a blank page; a lone grey line on white read as broken (Slack, 20 Nov) | request | book | write-prd thing-page-writer: the book described the words shown while a playbook opens, never the frame drawn behind them, so a looks-only regression (the words with no frame) had no rule to disagree with | chg.2026-11-20.pb828-playbook-polish | proof.playbook-link-page-opens-with-the-same-frame-and-no-fade-in |

(Send to Clavia, `bug.send-to-clavia-has-no-book-row`, moved to its own slice, `slice.send-to-clavia-open-chat`, and its own PR.)
