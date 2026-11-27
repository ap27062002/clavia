---
slice: slice.legal-repository-import-another-sign-in-sees-no-card
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb1019
made_at: 2026-11-26T09:20:00Z
status: draft
slice_kind: bug
skill_version: git:37cdd11a5 files:882d9a07
---

# Today: a browser now signed in as someone else shows no upload card, and no false cancel

This slice is written after the fix was coded. The code was read on branch
fix/lb-1019-not-yours (HEAD 16d112b1f, "Merge origin/main into LB-1019 another sign-in"). Every
quote below is from the branch. Where a claim says "on origin/main", it describes origin/main, read
with `git diff origin/main...HEAD` and `git show origin/main:<file>`: on origin/main neither
`app/src/data/repositoryImport.ts` nor `app/src/clavia/repository/RepositoryUploads.tsx` names
`notYours` (0 lines each).

## 1. The ask
> Hitansh Chandra, QA, Atlas LB-1019 (23 Nov): a tab watching an upload was signed in as another
> person; the status answered with none of the files, and the card said "Upload cancelled. Nothing
> was added.", which is false. His answer on 25 Nov: "It should not be visible to another user at
> all, it should only be visible to the user who has uploaded the file(s)."

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-repository-import.r.another-sign-in-sees-no-card | rule-differs | legal-repository-import.r.another-sign-in-sees-no-card | on origin/main a status with no file of the signed-in person's was read as a cancel in another tab, and the card showed "Upload cancelled. Nothing was added."; the branch reads the backend's `notYours` and drops the card quietly before that check |

Seeds given to find_touched.py: legal-repository-import.r.another-sign-in-sees-no-card (the new
rule, from the gap row), legal-repository-import.r.cancel-adds-nothing (the cancel words the card
showed by mistake).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-repository-import.r.another-sign-in-sees-no-card | part-6-vault/legal-repository-import/00-about.md | changes | seed; the rule the code must follow: the card goes quietly for another sign-in | t.01, t.02, t.03, t.05 |
| legal-repository-import.r.cancel-adds-nothing | part-6-vault/legal-repository-import/00-about.md | reads | seed; its words "Upload cancelled. Nothing was added." are what the card showed by mistake, and a real cancel elsewhere keeps them | t.04 |
| legal-repository-import | part-6-vault/legal-repository-import/00-about.md | not touched | the thing of both seed rules; no field, state or link of it changes | n/a: the fix changes only how the page reads one status answer |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:data/repositoryImport.ts | n/a | n/a | yes | added by reader: `parseStatus` turns the status envelope into `StatusAnswer`; the branch adds `notYours`; `CANCELLED` holds the cancel words |
| fe:clavia/repository/RepositoryUploads.tsx | n/a | n/a | yes | added by reader: `poll` reads each watched batch's status every 3 s; the branch drops the card on `notYours` before the cancelled-elsewhere check; `drop` removes the card and the tab's watch |
| be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_58.json | 58 | 58 | yes | added by reader: the Import automation that answers `op: status`; the export on disk has no `notYours` (QA runs v79, which sends it, per the PR's QA run) |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The status parse reads the backend's `notYours` flag as true only when the answer says `true`; any other value, or none, reads as false. On origin/main the parse had no such field. | legal-repository-import.r.another-sign-in-sees-no-card | fe:data/repositoryImport.ts "notYours: out.notYours === true" | yes |
| t.02 | A good status read with `notYours` drops the card at once and returns, before the cancelled-elsewhere check, so no toast, no list re-read and no notice follow. | legal-repository-import.r.another-sign-in-sees-no-card | fe:clavia/repository/RepositoryUploads.tsx "if (answer.notYours) {" | yes |
| t.03 | Dropping a card removes it from the tab's batches and clears the tab's watch of the batch; it sends no cancel, and sends an ack only when one is passed, which the `notYours` path does not do. | legal-repository-import.r.another-sign-in-sees-no-card | fe:clavia/repository/RepositoryUploads.tsx "setBatches((bs) => bs.filter((b) => b.key !== key))" · fe:clavia/repository/RepositoryUploads.tsx "if (ack) void calls.ack(ack)" | yes |
| t.04 | A read with no file at all, none in process and not done, for a card past sending whose first read counted files, is taken as a cancel in another tab: the card goes and the toast shows the cancel words. | legal-repository-import.r.cancel-adds-nothing | fe:clavia/repository/RepositoryUploads.tsx "const gone = answer.total === 0" · fe:clavia/repository/RepositoryUploads.tsx "if (gone && at.phase === 'checking'" · fe:data/repositoryImport.ts "CANCELLED = 'Upload cancelled. Nothing was added.'" | yes |
| t.05 | Joined from t.01 and t.04: the page knows another sign-in only through `notYours`. A status answer for another person that holds no `notYours` (an Import version that does not send it, as the v58 export on disk) still has total 0 and reaches the t.04 check, so the false "Upload cancelled. Nothing was added." comes back. On origin/main this was every such answer: it is the bug QA saw. | legal-repository-import.r.another-sign-in-sees-no-card | fe:data/repositoryImport.ts "notYours: out.notYours === true" · fe:clavia/repository/RepositoryUploads.tsx "const gone = answer.total === 0" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json lists 0 JSON id paths; grepped app/src for `notYours` and for other readers of `StatusAnswer` fields: only repositoryImport.ts, RepositoryUploads.tsx and their tests | 0 |
| used-by | grepped app/src for `calls.status(` and `parseStatus(`: the poll and the open read in RepositoryUploads.tsx, through `landed(... parseStatus ...)` in repositoryImport.ts | 0 |
| history | the fix writes no history row; `drop` sends no call; grepped RepositoryUploads.tsx for `history`: none | 0 |
| timer | the 3 s poll is the only timer on the path; the backend timer (stall checks) is not reached by a status read | 0 |
| shared-code | the status answer is built by the Import automation, shared by every tab and person; read the highest export on disk (v58) | 1 |
| copy | no copy of the status parse or the poll elsewhere: grepped app/src for `const gone = answer.total` and `retryAll: out.retryAll`: one each | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | shared-code | legal-repository-import | legal-repository-import | the Import automation's `op: status` answer | the page relies on the backend's `notYours`; an Import version without it (the v58 export on disk, or an environment where a UAT-to-QA import puts an older version back) brings the false cancel back (t.05) | legal-repository-import.r.another-sign-in-sees-no-card | be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_58.json "lines: lines, total: n, added: added" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|

## 7. Already true?
Answer: yes
- On this branch the code does what the new rule says: t.01, t.02 and t.03 drop the card quietly, with no message, no cancel and no notice; t.04 keeps the real cancel's words. The book was fixed first in this PR (chg.2026-11-25.another-sign-in-sees-no-card), so `chg.md` holds only the rule the code follows. On origin/main it was not true (t.05).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The fix holds only where the Import automation sends `notYours` (QA v79). The export in backend/entities is v58 and UAT's version is not known here; a UAT-to-QA import could put an older version back on QA. | no | t.05 |
