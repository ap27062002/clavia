---
id: bugs.legal-repository-import-upload-busy-says-so
slice: slice.legal-repository-import-upload-busy-says-so
kind: bugs
skill_version: git:746d10f06 files:882d9a07
---

# Bugs found during slice.legal-repository-import-upload-busy-says-so

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.upload-busy-no-clear-word | S1 | An Upload made while another upload of the same person already runs in another tab or on another device is refused by add-files with `busyBatch`. Before the fix the chosen files were dropped with no clear word, the card switched to the other upload with the server's words in small red text, and Upload's tooltip read "Wait until your upload finishes, or cancel it." The book keeps Upload off while a batch runs, but names no tooltip and has no case for a second upload that still reaches the app from a tab that has not caught up, so the words were left to the server and the card (Hitansh Chandra, QA, Atlas LB-996) | request | book | write-prd action-page-writer: it wrote the input-while-busy rule as "Upload is off", from one tab's view only; it never asked for the off button's tooltip words, nor what shows when a second upload still reaches the server from another tab or device of the same person | chg.2026-11-23.upload-busy-says-so (draft in this slice only; BLOCKER: not yet in prd/changes/, which this run may not write) | todo.825626 |
