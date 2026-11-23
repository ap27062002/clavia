---
id: tasks-review.legal-document-delete
kind: tasks-review
slice: slice.legal-document-delete
reviewed_by: size-checker-lb1020-r1
verdict: send-back
goes_to: none
cost: round 1; 1 reader, no tenant runs, about 90k tokens, about 15 minutes
task_count: 7
range: 6 to 12
judged: aa05f6c7fff7ac33d8d8298f83ffa08eb5627e9758827d54e93468857e0df914
skill_version: git:746d10f0 files:882d9a07
---

# Size check: slice.legal-document-delete

## 1. Count against size
| id | measure | planner says | I found | ok |
|---|---|---|---|---|
| c.depth | depth | full | full, chosen in features.md (dec.2026-10-28.intake-depth); cap 3 rows per build task | yes |
| c.rows | rows to cover | 7 | 7: cases.md 5 ripple rows (section 3) and 1 other row (section 7, legal-document.delete.k.deleted-on-show), chg.md 1 changed row (legal-document.delete.k.changed-while-open); no decisions named | yes |
| c.nobuild | rows that need no build | 5 | 5, the 5 ripple rows; the commit 5c0cb13d touches only app/src/clavia/intake (RequestPage.tsx, deletedDocs.ts, deletedDocs.test.ts), no backend item | yes |
| c.proofs | proofs | 5 | 5 agreed rows in prd/proofs.md; every one's oracle holds a screen part and a stored, api or run part, so test_agents gives both agents for each | yes |
| c.items | build items | 1 | 1, the Clavia code app; 0 data moves; 1 layer (page) | yes |
| c.range | range | 6 to 12 | build 1 to 2 (max(1, ceil(2/3)) to max(1, 2 x 1)), proofs 5 to 10 (each of the 5 may take two): 6 to 12, same as size-first.json | yes |
| c.count | tasks | 7 | 7, inside 6 to 12 (1 build, 6 test) | yes |
| c.per-row | rows per build task | 3 | task:deleted-document-leaves-the-page names 3 rows, at the full cap of 3 | yes |
| c.padding | padding | none said | none: no verify twin, no 1-row re-check task; the 5 ripple rows ride on 3 proof test tasks | yes |
| c.split | proof with two test tasks | eight-cases has two | allowed by SKILL.md "Which agent runs a test" point 3: its screen parts (Delete drawn or not, the question's words, no Undo on the toast, the row leaving with no reload) are not values the API returns | yes |

## 2. Rows I opened
| id | row | task | does the task really build or re-check it | evidence |
|---|---|---|---|---|
| s.1 | legal-document.delete.k.changed-while-open | task:deleted-document-leaves-the-page | yes: built in 5c0cb13d; the ids whose delete answered ok are kept in page state and filtered out of every documents read | fe:clavia/intake/RequestPage.tsx "const docRows = useMemo(() => withoutDeleted(readDocRows, deletedDocIds), [readDocRows, deletedDocIds])"; git show 5c0cb13d adds "setDeletedDocIds((ids) => new Set(ids).add(d.id))" after the awaited changeDocument |
| s.2 | legal-document.delete.k.deleted-on-show | task:deleted-document-leaves-the-page | yes: docs is built from the filtered docRows, so the pane falls to the first document left | fe:clavia/intake/RequestPage.tsx "const doc = docs.find((d) => d.id === docId) ?? docs[0] ?? null" (line 1804 at HEAD) |
| s.3 | legal-document.delete~legal-comment.l.document | task:test-nda-delete-takes-threads-keeps-email | no-build holds: book row status today; the delete automation (6add049ef14ba609d4f9200e v26) still reads and deletes the document's legal_comment rows; the change touched no backend file | be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_26.json reads legal_comment (limit 1000, line 712) |
| s.4 | legal-document.delete~legal-request.l.main-document | task:test-nda-delete-takes-threads-keeps-email | no-build holds: book row status today; the same automation still clears properties.mainDocumentId | be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_26.json "properties.mainDocumentId" (line 792) |
| s.5 | legal-document.delete~legal-email.l.document | task:test-nda-delete-takes-threads-keeps-email | no-build holds (book row status decided, so opened): the delete automation names legal_email 0 times, so the email row keeps naming the document | grep of 6add049ef14ba609d4f9200e_26.json: legal_email 0 hits |
| s.6 | legal-document.delete~legal-email.l.attachment-document | task:test-nda-delete-takes-threads-keeps-email | no-build holds (status decided, opened): same reading, the attachment list is never written by the delete | as s.5 |
| s.7 | legal-document.delete~legal-document.l.artifact | task:test-delete-goes-ahead-while-a-copy-cannot-be-erased | no-build holds (status decided, opened): the automation names no artifact or doc-delete call, so the handle goes with the row and the copies wait for a platform purge, as dec.2026-11-14.a-delete-goes-ahead-and-the-copies-wait-for-a-platform-purge says | grep of 6add049ef14ba609d4f9200e_26.json: artifact 0, api/doc 0 |
| s.8 | owed book fix and owed proofs | section 6 notes | written as owed, not done: prd/part-4-requests/legal-document/delete.md still holds the old n/a text of k.changed-while-open (line 431) and prd/proofs.md has no row for the five hp. proofs; git diff of prd/ in this worktree touches none of the slice's pages (the 4 changed prd files are quote repoints on other pages, uncommitted, not from this slice) | prd/part-4-requests/legal-document/delete.md "n/a: the request page reloads its document list after the delete call" |

No task waits on a q. id (questions.md: "None: no one-way doors"). With the send-back fixes the plan grows to at most 10 tasks, still inside 6 to 12; the build task, section 4 and the owed notes need no change. Read limits: every limit is left out because the change adds no read and changes no read size; the commit adds no read, so this holds.

## 3. Send back
- task:test-nda-delete-takes-threads-keeps-email: one ua:automation-agent task is not enough for proof.deleting-the-nda-takes-its-threads-and-keeps-the-email. Its oracle has screen parts that are not values the API returns: "the Documents tab lists only the Northwind MSA, whose comments still show 'MSA note'", after Ana presses Delete on the screen and moves between tabs with no reload. The task's own claim "the screen parts read what the documents and activity reads return" is false for this exact bug: commit 5c0cb13d says the page "read the list again after the delete, but that read could still return the document". So the exception for a screen part the API also returns does not apply. Add a ua:test-author-agent task for the screen parts (needs the automation task for the main-document setup and the email draft read), and drop the false claim.
- task:test-delete-goes-ahead-while-a-copy-cannot-be-erased: same fault for proof.a-delete-is-refused-while-a-copy-cannot-be-erased. "No 'cannot be deleted yet' message shows" and "with no reload ... the Documents tab no longer lists the Northwind NDA" are screen-only, and so is the Acme MSA delete pressed on the screen. Add a ua:test-author-agent task for the screen parts; keep the api, stored and run parts in the automation task.
- task:test-delete-erases-every-versions-doc: proof.a-delete-erases-every-versions-doc has screen parts that are not API values: the Documents tab with no reload, and each earlier Activity line drawn "with a plain deleted state in words where it points at the document". Add a screen task for them too (it can wait for the platform's doc delete too, as the proof's setup says), or write in the task why an API read shows the same thing.
- task:test-email-outlives-document-and-request: the screen part "the Activity tab still shows line D0 ... with no blank, raw id or 'not found'" checks how the page draws a link to a deleted document, not only the stored words. Either add a screen task, or write in the task the reading that shows the screen draws the stored text with no lookup of the document (then the exception holds).
- task:test-eight-cases-screen and task:test-eight-cases-run: together they leave out parts of proof.eight-cases-at-a-documents-delete. Missing from both: "screen: with legalAccess empty, and again with it absent, Lena's and Dev's ⋯ menus on DK have no Delete"; "U ... shows no word of TS" (the screen task says only that U lists Keep and none of the other three); and "no line names DK" (the run task says only that DK and its versions equal K0). Add the two screen parts to task:test-eight-cases-screen (it already needs the run task, which makes the store writes), and the stored part to task:test-eight-cases-run.

## 4. Skill problems
- step plan-tasks; what: SKILL.md "Which agent runs a test" point 3 lets one automation-agent task stand for a proof "when the screen part only reads a value the API also returns", with no warning that a slice whose bug is the screen and a read disagreeing (a stale read, a cache) makes that false for every proof that looks at the fixed screen; P04 passed four such proofs here; smallest fix: add one line to point 3 that the exception never applies to a screen part about the very surface the slice's change fixes.
- step plan-tasks; what: P05 checks that a proof has one or two test tasks, but nothing checks that two split tasks together name every oracle part; here three parts of proof.eight-cases-at-a-documents-delete fell between them; smallest fix: the size-checker card's method step 3 could say "for each proof with two test tasks, tick every oracle clause against the two task texts".
