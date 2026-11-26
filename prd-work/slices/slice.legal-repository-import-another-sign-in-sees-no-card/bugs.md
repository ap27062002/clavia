---
id: bugs.legal-repository-import-another-sign-in-sees-no-card
slice: slice.legal-repository-import-another-sign-in-sees-no-card
kind: bugs
skill_version: git:37cdd11a5 files:882d9a07
---

# Bugs found during slice.legal-repository-import-another-sign-in-sees-no-card

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.another-sign-in-false-cancel | S1 | A tab watching an upload, whose browser was then signed in as someone other than the uploader, read the status with none of the files and took it for a cancel in another tab: the card showed "Upload cancelled. Nothing was added." though nothing was cancelled (Hitansh Chandra, QA, Atlas LB-1019, 23 Nov). The book had no rule for a tab now signed in as another person, so the page's cancelled-elsewhere check was the only reading of an empty answer | request | book | write-prd thing-page-writer: it wrote the upload card's rules from one sign-in only and never asked what a status read shows when the browser is signed in as another person part way through | chg.2026-11-25.another-sign-in-sees-no-card | proof.repository-upload-another-sign-in-sees-no-card |
