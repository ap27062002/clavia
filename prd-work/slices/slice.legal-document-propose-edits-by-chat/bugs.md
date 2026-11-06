---
id: bugs.legal-document-propose-edits-by-chat
slice: slice.legal-document-propose-edits-by-chat
---

# Bugs found during slice.legal-document-propose-edits-by-chat

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.chat-edit-panel-not-the-request-editor | S1 | after Clavia edited a request's document from a chat, the panel beside the chat was the platform's generic doc viewer, with no Open in Word, Download or Email with Outlook | fe:clavia/artifact/types.ts "ChatRequest: 'ChatRequest'," | book | the action page named the chats and the tracked changes but no screen for the result; write-prd's screen step lists screens from the prototype and the code, and neither had this panel | chg.2026-11-06.legal-document-propose-edits-by-chat | n/a |
