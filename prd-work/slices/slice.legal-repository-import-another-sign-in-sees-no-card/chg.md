---
id: chg.2026-11-26.another-sign-in-sees-no-card-built
kind: change
title: The page follows the rule that another sign-in sees no upload card
slice: slice.legal-repository-import-another-sign-in-sees-no-card
status: open
skill_version: git:37cdd11a5 files:882d9a07
---

# The page follows the rule that another sign-in sees no upload card

## 1. Why
Hitansh Chandra (QA, Atlas LB-1019) saw a tab, now signed in as someone other than the uploader,
show "Upload cancelled. Nothing was added." for an upload that was not cancelled. The book was fixed
first in this PR (chg.2026-11-25.another-sign-in-sees-no-card, dec.2026-11-25.another-sign-in-sees-no-upload-card).
This note keeps that rule's text unchanged: the code must follow it.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-repository-import.r.another-sign-in-sees-no-card | changed | part-6-vault/legal-repository-import/00-about.md | target text kept; the code must follow it; why: rule-differs:legal-repository-import.r.another-sign-in-sees-no-card, t.02, t.05 |

## 3. New and changed rows in full

```change
id: chg.2026-11-26.another-sign-in-sees-no-card-built
why: QA, Atlas LB-1019 - a tab now signed in as someone else showed the cancel words for an upload that was not cancelled
decisions: []
added: []
changed: [legal-repository-import.r.another-sign-in-sees-no-card]
removed: []
bug: bug.another-sign-in-false-cancel
```

### part-6-vault/legal-repository-import/00-about.md, 9. Always-true rules

#### legal-repository-import.r.another-sign-in-sees-no-card · A browser now signed in as someone else shows no card for the upload
**If** the upload's status answers that the batch holds files but none of them are the signed-in person's (the browser was signed in as someone other than the uploader, in this tab or another), **then the system shall** remove the card and Upload details at once, and stop watching that batch in this tab, with no message, no "Upload cancelled. Nothing was added." and no upload notice; nothing of the upload is cancelled, and it carries on for its uploader.
