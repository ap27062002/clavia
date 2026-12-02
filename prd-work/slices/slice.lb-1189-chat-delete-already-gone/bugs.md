---
slice: slice.lb-1189-chat-delete-already-gone
kind: bugs
---

# Bugs of this slice

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.chat-delete-already-gone-shows-the-raw-line | S1 | a lawyer deleted a rail row another tab had already deleted and was shown the platform's raw failure line — an internal URL and a request id — instead of what happened, and the stale row stayed (LB-1189, the automated QA run's case qa.flow.chat-threads.delete-not-found-stale-row) | fe:clavia/history/chatRowActions.tsx "'This chat could not be deleted.'," | code | book is right: chat-thread.r.deleting-a-listed-chat-is-for-ever | n/a | n/a |
