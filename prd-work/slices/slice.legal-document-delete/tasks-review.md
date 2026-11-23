---
id: tasks-review.legal-document-delete
kind: tasks-review
slice: slice.legal-document-delete
reviewed_by: size-checker-lb1020-r2
verdict: pass
goes_to: none
cost: round 2; 1 reader, no tenant runs, about 60k tokens, about 10 minutes
task_count: 11
range: 6 to 12
judged: a1ec149b3d68c807ca4452c5b69e1092a54435a08e9e6c7da4b1bd98c7d2e600
skill_version: git:746d10f0 files:882d9a07
---

# Size check: slice.legal-document-delete (round 2)

## 1. Count against size
| id | measure | planner says | I found | ok |
|---|---|---|---|---|
| c.depth | depth | full | full, chosen in features.md (dec.2026-10-28.intake-depth); cap 3 rows per build task | yes |
| c.rows | rows to cover | 7 | 7: cases.md 5 ripple rows (lines 23 to 27) and legal-document.delete.k.deleted-on-show (line 41); chg.md legal-document.delete.k.changed-while-open (changed); no decisions add a row | yes |
| c.nobuild | rows that need no build | 5 | 5, the 5 ripple rows; 5c0cb13d touches only app/src/clavia/intake (RequestPage.tsx, deletedDocs.ts, deletedDocs.test.ts) | yes |
| c.proofs | proofs | 5 | 5 agreed rows in prd/proofs.md; each oracle holds screen plus run, stored or api parts | yes |
| c.items | build items | 1 | 1 (Clavia code app), 1 layer (page), 0 data moves | yes |
| c.range | range | 6 to 12 | build 1 to 2, proofs 5 to 10: 6 to 12, same as size-first.json and check.py | yes |
| c.count | tasks | 11 | 11 (1 build, 5 test runs, 5 screen tests), inside 6 to 12 | yes |
| c.per-row | rows per build task | 3 | task:deleted-document-leaves-the-page names 3 rows, at the cap | yes |
| c.padding | padding | none | none: no verify twin of the build task, no 1-row re-check task; each proof has exactly one run task and one screen task, and each pair splits the oracle by agent with no part named twice as a separate check | yes |
| c.split | two test tasks per proof | all 5 | allowed by SKILL.md "Which agent runs a test" point 3; the one-task exception does not hold here because the bug is the screen and the documents read disagreeing (5c0cb13d message), so every Documents or Activity tab part is screen-only | yes |

## 2. Rows I opened
| id | row | task | does the task really build or re-check it | evidence |
|---|---|---|---|---|
| s.1 | legal-document.delete.k.changed-while-open | task:deleted-document-leaves-the-page | yes, and really done: 5c0cb13d is an ancestor of HEAD; the id is added only after the awaited delete answers, inside the try, so a not-ok answer hides nothing | fe:clavia/intake/RequestPage.tsx "await changeDocument({ documentId: d.id, op: 'delete' })" then "setDeletedDocIds((ids) => new Set(ids).add(d.id))" (line 1225); "const docRows = useMemo(() => withoutDeleted(readDocRows, deletedDocIds), [readDocRows, deletedDocIds])" (line 936) |
| s.2 | legal-document.delete.k.deleted-on-show | task:deleted-document-leaves-the-page | yes: docs comes from the filtered rows, so the pane falls to the first document left or null | fe:clavia/intake/RequestPage.tsx "const doc = docs.find((d) => d.id === docId) ?? docs[0] ?? null" (line 1804) |
| s.3 | legal-document.delete~legal-comment.l.document | task:test-nda-delete-takes-threads-keeps-email + task:test-nda-delete-screen | re-checked: run task holds C1/C3 deleted before the row, CM kept; screen task holds 'MSA note' still shown. No-build holds (round 1 s.3 read of 6add049ef14ba609d4f9200e_26.json; this slice changes no backend file) | prd/proofs.md proof.deleting-the-nda-takes-its-threads-and-keeps-the-email; git show --stat 5c0cb13d |
| s.4 | legal-document.delete~legal-request.l.main-document | task:test-nda-delete-takes-threads-keeps-email | re-checked: mainDocumentId empty, clear step after the row removal | same proof row, run and stored parts |
| s.5 | legal-document.delete~legal-email.l.document | task:test-nda-delete-takes-threads-keeps-email + task:test-nda-delete-screen | re-checked: email row equals E, line D unchanged (stored), and line D drawn with the same words (screen). No-build holds: the filter is page-local and runs only on the documents read | callers grep: withoutDeleted and deletedDocIds appear only in RequestPage.tsx, deletedDocs.ts, deletedDocs.test.ts |
| s.6 | legal-document.delete~legal-email.l.attachment-document | task:test-nda-delete-takes-threads-keeps-email | re-checked: the email attaches v1 still | same as s.5 |
| s.7 | legal-document.delete~legal-document.l.artifact | task:test-delete-goes-ahead-while-a-copy-cannot-be-erased + task:test-delete-goes-ahead-screen | re-checked: every api, stored and run part is in the run task, every screen part (no 'cannot be deleted yet', gone with and without reload, Acme MSA delete on the screen, both Activity lines) is in the screen task | prd/proofs.md proof.a-delete-is-refused-while-a-copy-cannot-be-erased |

Round 1 findings, each checked against the proof's expected cell:
- r1.1 (NDA proof had no screen task): fixed. task:test-nda-delete-screen (ua:test-author-agent) holds both screen parts; the false "screen parts read what the reads return" claim is gone.
- r1.2 (copy-cannot-be-erased had no screen task): fixed. task:test-delete-goes-ahead-screen holds all three screen parts.
- r1.3 (erases-every-version had no screen task): fixed. task:test-delete-erases-screen holds the Documents tab and the Activity "plain deleted state in words" part, and waits for o.06 like the proof.
- r1.4 (email proof's Activity line D0): fixed. task:test-email-outlives-screen holds it.
- r1.5 (eight-cases parts dropped): fixed. The screen task now has the legalAccess empty and absent menus for Lena and Dev, and "U ... shows no word of TS"; the run task now has "no Activity line names DK".

Owed work: the build is the only thing written as done, and it is done (s.1). The book fix of k.changed-while-open (prd/part-4-requests/legal-document/delete.md still has the n/a text) and the five hard-part proofs are written in section 6 as OWED, not done. No task waits on a q. id. Read limits: all left out because the change adds no read and changes no read size; the diff adds no read, so the reason holds.

Non-blocking: task:test-eight-cases-screen says "one deleted line each" where the proof says "exactly one line each"; the test author works from the proof row, so this is not sent back.

## 3. Send back
None: all 5 round 1 findings are fixed, the count is inside the range, and no task is padded, too big, on the wrong agent, or owed work written as done.

## 4. Skill problems
None: no new problem with the plan-tasks skill in this round (round 1's two skill lines still stand).
