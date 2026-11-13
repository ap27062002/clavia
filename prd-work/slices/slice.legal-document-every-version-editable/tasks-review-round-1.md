---
id: tasks-review.legal-document-every-version-editable
kind: tasks-review
slice: slice.legal-document-every-version-editable
reviewed_by: size-checker-lb561-c3
round: 1
verdict: send-back
goes_to: none
cost: 0 reader runs (no tenant call), about 120k tokens, about 18 minutes
task_count: 176
range: 92 to 307
judged: b860270f1e1e5f43011d4bbfbf0ee6bd73f2ce9c0d1debbdd26b9a1946280ff3
---

# Size check: slice.legal-document-every-version-editable

Round 1 of a new cycle. Earlier cycles: notes/tasks-review-before-pm-answers/ and notes/tasks-review-after-pm-answers/. My own pass was made before I read any planner note.

## 1. Count against size
| id | measure | planner says | I found | ok |
|---|---|---|---|---|
| c.depth | depth | full | full, chosen by Sujal Aggarwal (pm:answers.md "full for every action it changes") | yes |
| c.rows | rows to cover | 118 | 118: 60 from cases.md, 56 more from chg.md changed (64 ids, 8 already in cases.md), 2 from dec.2026-11-10.a-run-is-stored-as-the-word-add-in-stores-it; the comment list in section 3 shows 117 lines, the script set is 118 | yes |
| c.nobuild | rows that need no build | 25 | 25 distinct rows in section 4 | yes |
| c.build | rows to build | 93 | 118 - 25 = 93 | yes |
| c.proofs | proofs | 61 | 61 agreed proof rows; 60 of them need both test agents | yes |
| c.items | build items | 20 | 20 (19 automations, 1 code app), 2 layers, 0 data moves | yes |
| c.range | range | 92 to 307 | low: max(20, ceil(93/3)=31) + 0 + 61 = 92; high: max(20, 93 x 2 = 186) + 0 + 61 + 60 = 307 | yes |
| c.count | tasks | 176 | 176 = 55 build tasks + 121 test tasks (61 proofs, 60 split into a run task and a screen task), inside 92 to 307 | yes |
| c.per-row | tasks per row to build | 55 build tasks for 93 rows | about 1.7 rows per build task, none over 3; no write/check twins; test tasks are 1 or 2 per proof as the size sum allows | yes |

## 2. Rows I opened
| id | row | task | does the task really build or re-check it | evidence |
|---|---|---|---|---|
| s.1 | legal-document.add.r.who-may-add, legal-document.add.k.who-may | task:add-checks-who-may-add | no, as written: "lets a person with an app Legal role through and refuses every other caller", made "before any file is read". Add is also called with no signed-in person by the editor timer (Editor Sync is a SCHEDULED start; it calls Sync Now / SharePoint, which call Add with intoLiveDoc). Add v27 lets that timer through today; the task drops it. See f.1 | be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_27.json "boolean timer = me == '' \|\| me == '-1' \|\| me.toLowerCase() == 'null'"; be:entities/WORKFLOW_DEFINITION/6af2b44dbee3263b44ea6eed_7.json "timer: Editor Sync"; be:entities/WORKFLOW_DEFINITION/6ae81b0ba34aee0d4eefa93d_7.json "New recurring event"; prd/part-4-requests/legal-document/reclaim-as-version.md "who_may: [actor.editor-connector, timer.editor-idle]" |
| s.2 | legal-document.add.k.asker-still-submitting | task:create-request-makes-the-askers-papers-in-its-run | yes: Create Request v7's loop 'Each document' calls Add once per paper through 'Make the document' (CALL_WORKFLOW to automationIds.add_doc, stepError CONTINUE); the task moves that make into the run, as the decision says | be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json "Make the document"; pm:answers.md "the submit call itself adds the asker's templates and files in the same run that makes the request" |
| s.3 | legal-document.add.k.asker-still-submitting (page) | task:request-form-sends-its-papers-with-the-submit | yes: RequestForm.tsx calls addDocument once per template and file after the request is made, with "already submitted either way"; Create Request (gated) v7 already takes templateIds and files | fe:clavia/intake/RequestForm.tsx "The request itself is already submitted either way."; be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json "templateIds" |
| s.4 | legal-intake-settings ... a-failed-run-leaves-nothing-behind, via legal-document.add.r.who-may-add | task:create-request-gated-undo-erases-each-papers-doc | yes, and correctly blocked on o.06: the gated undo ('For each document this run made', 'Delete the document') deletes the row only and nothing there calls /api/doc | be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json "For each document this run made" |
| s.5 | legal-document.edit-in-place.k.next-open-ask-is-stored | task:approval-keeps-the-next-open-marks | yes: Approval v0 has no mark key today and rewrites the versions list; the task adds the mark, the drop op, the clear on answer/withdraw/restart and keeps marks on every other write, as Sujal's answer says | be:entities/WORKFLOW_DEFINITION/6addd575fabd1f57db8843f2_0.json "ap.state = 'replaced'; ap.at = now"; pm:answers.md "a per-person, per-version \"ask at next open\" mark kept on the version entry" |
| s.6 | legal-request.delete.r.refused-while-a-copy-cannot-be-erased | task:delete-request-refuses-while-a-copy-cannot-be-erased, task:delete-request-reads-every-document-before-the-refusal | yes: Delete Request v2 reads the request's documents before the delete (limit 1000) and has no refusal today; the page already shows the automation's sentence through failureMessage | be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_2.json "The request's documents, read before the delete so their versions can be counted"; fe:clavia/intake/RequestPage.tsx "failureMessage(failure" |
| s.7 | legal-document.reclaim-as-version.r.a-session-on-any-version-refuses-the-send, legal-document.download.k.signing-an-older-version | task:signing-refuses-while-any-version-is-in-word, task:docusign-checks-sessions-before-the-envelope, task:signing-sends-lb-595s-pick-as-it-stands-under-the-lock | yes: all three now follow LB-595, add only the all-version lock and the Word-session check, and leave the dropdown and the any-version send to LB-595 (pm:answers.md "any version may be sent for signature, comparisons included"). Waiting on LB-595 is allowed | tasks.md section 3 rows of these tasks |
| s.8 | legal-document.r.a-comparison-shows-each-version-as-it-stands-now | task:compare-reads-each-side-as-it-stands, task:compare-dialog-shows-sides-as-they-stand | yes: the kept-comparison remake is its own book rule (legal-document.r.how-a-kept-comparison-follows-later-edits), not a row of this slice, and slice.legal-document-comparison-editable exists | prd/part-4-requests/legal-document/00-about.md "how a comparison already kept as its own document follows them is legal-document.r.how-a-kept-comparison-follows-later-edits" |
| s.9 | legal-document.add.k.version-that-is-never-a-doc (section 4) | none (no build) | holds: Add v27 still makes no doc for a comparison or a PDF | be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_27.json "a comparison or a PDF has no doc" |
| s.10 | legal-request.delete~legal-activity.l.request (section 4) | none (no build) | holds: when the request has no per-version copy, Delete Request v2 deletes every thread line as today | be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_2.json "Delete every thread line of the request" |

## 3. Send back
- f.1 task:add-checks-who-may-add: as written it refuses "every other caller" before any file is read. But Add v27 has three Word-sync callers that reach it with no signed-in person when the editor timer runs. They are Legal Document | Editor Sync (a SCHEDULED start), which goes to Sync Now (source "timer: Editor Sync", step "Word's text onto the page (Add)") and to SharePoint ("A new version: Edited in Word", intoLiveDoc). Add v27 lets the timer through today (`boolean timer = me == '' || me == '-1' ...`). The book gives that path to the timer (reclaim-as-version who_may: timer.editor-idle). A build that follows the task word for word would refuse every idle sync. Then task:add-brings-words-from-word-into-their-version, task:editor-sync-closes-every-versions-session and proof.v2s-word-file-comes-back-after-v3-came could not hold. What to change: say that the new refusal keeps today's timer path (no signed-in person or system user -1) for the editor's intoLiveDoc sync only. Reuse Add v27's own LB-493 LEGAL_ROLES read, not a new one copied from SharePoint (its "searched" line missed it). Then name that path in the test task's api part, so a timer sync is shown to still go through. The book rule says "every other caller" with no word on the timer. So also record a finding, so write-prd states the timer exception on legal-document.add.r.who-may-add. If the planner reads the rule as forbidding the timer, this goes to make-decisions as a permissions door.

## 4. Skill problems
- plan-tasks, P06/P18 "searched" check: it accepts a "searched" line that names another automation's role read (SharePoint v26) while the item's own file (Add v27) already holds the same read and a caller exception. Smallest fix: when a task adds a who-may check to an automation, the size-checker card should tell the checker to grep that automation's own file for an existing role or caller check, and list every caller of the automation that runs with no person (scheduled starts).
