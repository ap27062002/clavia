---
slice: slice.lb-871-repository-status-dropdown
skill_version: git:c887d863 files:882d9a07
---

# Bugs of slice.lb-871-repository-status-dropdown

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.lb-871-undo-link-not-status-field | S1 | a terminated document is set back with an inline Undo link, not by picking the other choice in its Status field | request | code | book is right: legal-repository-document.set-terminated.r.undo-clears-the-date; missed by prove: the agreed proof.repository-details-terminated-and-undone ("she reopens its Status and picks Active") was never run | n/a | proof.repository-details-terminated-and-undone |
