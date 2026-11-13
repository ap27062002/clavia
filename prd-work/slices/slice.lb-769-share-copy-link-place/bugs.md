---
id: bugs.lb-769-share-copy-link-place
slice: slice.lb-769-share-copy-link-place
skill_version: git:a264ba28 files:829bc25f
---

# Bugs found during slice.lb-769-share-copy-link-place

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.share-copy-link-place-from-handler-quote | S1 | the book put the Share dialog's Copy Link in the dialog's header; the code and the prototype draw it in the foot of both steps (LB-769) | fe:clavia/playbooks/playbookRowDialogs.tsx "<footer className=\"sh-foot\">{copyBtn}</footer>" | book | write-prd action-page-writer: the screens row's where cell was filled from a quote of the click handler only, which shows nothing about place, and K89 accepts any quote in the source cell as the where cell's source | chg.2026-11-13.lb-769-share-copy-link-place | todo.202687 |

Kind of miss: a screens row's where cell names a place (header, foot, toolbar, menu) that none of its source quotes shows.
