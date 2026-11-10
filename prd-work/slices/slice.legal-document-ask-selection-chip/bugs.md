---
id: bugs.legal-document-ask-selection-chip
slice: slice.legal-document-ask-selection-chip
---

# Bugs found during slice.legal-document-ask-selection-chip

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.ask-chip-stays-after-deselect | S1 | the selected-text chip stayed in the Ask Clavia composer after a click outside the page that was not the composer | fe:documentHost/web/webHost.ts "outside the document (the chat's composer): the reader's selection there stands" | book | write-prd action-page-writer: the Ask tab page said only "same as Word" and never wrote when the selection chip goes | chg.2026-11-11.ask-selection-chip-clears | todo.235642 |
