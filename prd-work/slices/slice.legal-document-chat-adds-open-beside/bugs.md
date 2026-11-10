---
id: bugs.legal-document-chat-adds-open-beside
slice: slice.legal-document-chat-adds-open-beside
skill_version: git:none files:e3b0c442
---

# Bugs found during slice.legal-document-chat-adds-open-beside

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.chat-added-document-opens-nothing | S1 | after Clavia drafted, filled a template or compared versions from a chat and added the result to the request, nothing opened beside the chat, though an edit opens the request's editor there | fe:data/proposeEdit.ts "export const PROPOSED = 'proposed'" | book | the action page described only propose_edit's canvas; `Legal Document \| Add` began posting the same canvas for LB-513 on orbit, and no book row said what an added document opens | chg.2026-11-10.legal-document-chat-adds-open-beside | n/a |
