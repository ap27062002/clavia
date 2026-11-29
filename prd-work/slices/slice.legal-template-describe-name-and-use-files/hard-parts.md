---
id: hard-parts.slice.legal-template-describe-name-and-use-files
kind: hard-parts
slice: slice.legal-template-describe-name-and-use-files
change: chg.2026-11-30.legal-template-describe-name-and-use-files
status: draft
---

# Hard parts: slice.legal-template-describe-name-and-use-files

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | the book pages of the touched action | n/a: read inline | 0 |
| code | app/src/clavia/templates/api/chat.ts, chatLibrary.ts, chat/* | n/a: read inline | 2 |
| reference | none: Legal Brain copies no product | n/a | 0 |
| findings | prd-work/findings/ part-3-templates | n/a: read inline | 0 |
| scale | read limits in the code: none in this slice (in memory) | n/a | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.files-not-opened | Files are not opened | the canned reader works on the file name; real wording, blanks and signatures need the backend to read the file | code.1 | fe:clavia/templates/api/chatLibrary.ts "const base = (file.label ?? file.name).replace(" | proof: proof.describe-files-only-send-is-off-then-the-file-is-the-ask (owed to the backend task) | kept |
| hp.only-sharepoint-known | Only SharePoint's connection is known | the other sources have no connection in the app; the rule offers only connected ones, so none show | code.2 | fe:clavia/templates/chat/CreateNewTemplatePage.tsx "// PM: only the SharePoint connection is known to the app; OneDrive, Google Drive, iManage, Dropbox and Box wait for theirs" | proof: proof.describe-the-plus-menu-offers-only-connected-sources (owed) | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| What is canned and must be real later? | hp.files-not-opened, hp.only-sharepoint-known |
| Two people at once? | does not apply: the run is one chat; a free name is conv.template-drafting.r.a-taken-name-gets-a-number |
| A step that fails half way? | does not apply in memory; owed to the backend task (tasks.md) |
| Law or privacy door? | does not apply: no new door; the decided rules are built as written |
