---
id: hard-parts.slice.legal-repository-import-upload-corner
kind: hard-parts
slice: slice.legal-repository-import-upload-corner
change: chg.2026-11-15.legal-repository-import-upload-corner-ui
status: done
---
<!-- TEMPLATE for <book>-work/slices/slice.legal-repository-import-upload-corner/hard-parts.md. The hard-part judge writes it.
     Section 1: one row per finder file. rows: how many rows the file has.
     Section 2: id hp.<slug>. found by: finder row ids (book.1, scale.2). Every finder row appears here once.
     becomes: one or more targets split by "; ". Each is a row id in cases.md, a q. id, "proof: <what to prove>", or "out of slice: <slice id>" (a risk left for later: the slice that will take it).
     Example: "label.delete~task.l.labels; proof: a label on task 501 is gone after the delete". check.py H05 checks each target.
     status: kept, or dropped (reason in becomes). Two finder rows of one fault go in one kept row's found by.
     (Older files may have a merged row, "same as hp.<id>" in becomes; H02 counts it with its kept row.)
     Section 3: every prompt, with the hard parts it led to, or "does not apply: <reason>". -->

# Hard parts: slice.legal-repository-import-upload-corner

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | the book pages of the touched things and actions | finders/book.md | 0 |
| code | the code of the touched actions, at the newest version | finders/code.md | 6 |
| reference | the reference product docs (the docs of the product this app copies, if any) | finders/reference.md | 0 |
| findings | the findings file of bugs already written down | finders/findings.md | 0 |
| scale | read limits and sizes in the code (limits.md) | finders/scale.md | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.cancel-while-adding | Cancel pressed while a file's add-files is on its way | the late call would leave files In process in a cancelled batch | code.1 | fe:clavia/repository/RepositoryUploads.tsx "const batch = (await sending.current.get(key))" | proof: Cancel at any point adds nothing, a file sent after Cancel is never added (unit test "adds no part sent after Cancel") | kept |
| hp.retry-before-the-server-line | a retry pressed before the server holds its new line | a second press, or a row that flickers back to its retry icon | code.2 | fe:data/repositoryImport.ts "if (f.result === 'retrying'" | proof: a pressed row spins until the server's result, then shows its tick or cross (unit test "a file's row: its retry icon, a spinner once pressed") | kept |
| hp.unsent-file-has-no-line | a file the uploader could not send has no server line | the card's N and failed count would not match the files chosen | code.3 | fe:data/repositoryImport.ts "const lost = local.filter((l) => l.state === 'not-added' && !known.has(l.fileName))" | proof: such a file joins N and Could not be read with no retry (unit test "a file the uploader could not send joins N") | kept |
| hp.retry-all-mode-input | Retry all's mode is not a stored input of the Import data source | if the platform drops it, Retry all retries in the same batch and the card keeps its old batch | code.4 | fe:data/callables.ts "export const LEGAL_REPOSITORY_IMPORT = {" | proof: on QA, Retry all moves the card to the new batch Import answers, and the old batch's failed files are gone (asked of the backend on Atlas LB-864) | kept |
| hp.uat-runs-older-import | UAT runs an older Import than QA | the new ops cannot be proven from the local app | code.5 | legal-repository-import.r.cancel-adds-nothing | proof: the card, Cancel and Retry all on QA once the build is there (the main session's QA check) | kept |
| hp.reload-loses-the-card | a reload while a batch runs loses the card | the person cannot see or cancel the running batch, and Upload is refused until it ends | code.6 | legal-repository-import.r.the-card-shows-on-the-list-only | proof: after a reload while a batch runs, Upload Files is refused with Import's reason and works once that batch ends (asked of the backend on Atlas LB-864) | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| How the data is stored | does not apply: the UI stores nothing; failed Files stay in the page's memory until the card closes, as before |
| Scale and read limits | does not apply: one status read every 3 s while a batch runs or a retry waits; no limit on files, as before |
| Abuse | does not apply: every op is refused by Import for anyone but the uploader (retry.r.only-the-uploader-retries) |
| Who may do it | does not apply: who may upload and retry is unchanged; the card shows to the uploader only |
| How it reaches people | hp.cancel-while-adding, hp.retry-before-the-server-line, hp.unsent-file-has-no-line |
| Links to other things | does not apply: no link changes; cases.md ripple rows keep |
| History that must survive a delete | does not apply: an upload writes no history |
| People part way through | hp.reload-loses-the-card |
| Different behaviour per kind | does not apply: the source only changes the title words |
| Two things at the same time | hp.cancel-while-adding |
| A trigger or timer that runs twice | does not apply: the poll skips a read while one is on its way, as before |
| Old data and the move to the new rule | hp.uat-runs-older-import, hp.retry-all-mode-input |
