---
slice: slice.lb-1778-status-menus-offer-only-allowed
kind: bugs
skill_version: git:37cdd11a5 files:882d9a07
---

# Bugs of this slice

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.status-menus-offer-every-status | S1 | The Status cell on the Templates list and the Status row in Details draw every status — Published on a Draft, Draft on a Published template, Published on an Archived one — and then refuse the pick with the book's message (Atlas LB-1778) | fe:clavia/templates/list/toolbar.tsx "STATUS_ORDER.map((s) => ({" | code | book is right: legal-template.r.only-the-allowed-status-changes-are-offered | n/a | n/a |
