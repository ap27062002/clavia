---
id: bugs.lb-863-waiting-tab
slice: slice.lb-863-waiting-tab
skill_version: git:746d10f0 files:882d9a07
---

# Bugs found during slice.lb-863-waiting-tab

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.waiting-tab-about-blank | S1 | after Open in DocuSign (and Open in Word, Open in Outlook) the new tab sat on about:blank for the 9 to 40 s its link took, with no words, and the PM asked for a loading state | request | book | write-prd action-page-writer: it wrote "opens in a new tab" for a control whose link comes from a call and never asked what that tab shows while it waits or when the call fails | chg.2026-11-16.lb-863-waiting-tab | todo.863001 |
