---
id: tasks-review.lb-925-repository-clavia-request
kind: tasks-review
slice: slice.lb-925-repository-clavia-request
reviewed_by: size-checker-lb925
verdict: pass
goes_to: none
cost: 1 reader run, about 60k tokens, about 8 minutes
task_count: 6
range: 4 to 10
judged: 44c9eafe198cbf7ca73c6d48f61f37402b34b2f5d49e2a2f718f72eb1b31b5ca
skill_version: git:746d10f06 files:882d9a07
---

# Size check: slice.lb-925-repository-clavia-request

## 1. Count against size
| id | measure | planner says | I found | ok |
|---|---|---|---|---|
| c.depth | depth | full | full, chosen (size-first.json "depth how: chosen") | yes |
| c.rows | rows to cover | 4 | 4: 1 row in cases.md section 7 (add.k.request-not-openable) + 3 changed rows in chg.md; sections 3 to 6 of cases.md are "None" | yes |
| c.proofs | proofs | 2 | 2 agreed rows in prd/proofs.md (shows-its-request-as-a-link, an-older-clavia-document-reads-a-dash) | yes |
| c.items | build items | 2 | 2: Get (automation) and the code app page; no object change here (landing slice owns the field), no data move | yes |
| c.range | range | 4 to 10 | build low max(2, ceil(3/3))=2, high max(2, 3x2)=6; proofs 2 to 4; sum 4 to 10 | yes |
| c.count | tasks | 6 | 6 (2 build, 4 test), inside 4 to 10 | yes |
| c.per-row | tasks per row to build | n/a | 3 rows to build, 2 build tasks, one per item | yes |
| c.tests | test tasks | 4 | 2 proofs x 2 agents. Both oracles carry screen plus api/run/stored, so two tasks each is right | yes |

Too few? Nothing found missing. The object field `request` and Import/Check are the landing slice's; the request delete's Repository step is out of slice as stated. Get is the only writer of the read fields. The code-app callers (RequestLink, requestOf) were searched in app/src: only RepositoryDocumentPage.tsx and documentOf use them.
Too many? No. No write-and-verify twins. The two test tasks of one proof differ by agent and oracle part.

## 2. Rows I opened
| id | row | task | does the task really build or re-check it | evidence |
|---|---|---|---|---|
| s.1 | legal-repository-document.r.a-clavia-document-shows-its-request | task:details-page-request-line | yes: Row "Request" is drawn only when d.source === 'clavia', right above Row "Source"; the link opens in a new tab | app:clavia/repository/RepositoryDocumentPage.tsx "<Row label=\"Request\">" |
| s.2 | legal-repository-document.r.an-older-clavia-document-has-no-request | task:details-page-request-line | yes: with no number, RequestLink returns the blank "—" span with no link | app:data/repository.ts "if (!requestNumber) return { requestNumber: ''" |
| s.3 | legal-repository-document.r.the-read-says-what-the-request-is | task:get-export-carries-the-request-fields | partly checked: the page reads requestNumber, requestExists, requestCanOpen from Get; the saved export is v8 and has none of them (grep empty), so the task of saving v31 is needed. I cannot read v31 itself (not in backend/entities); the "nothing for another source" half is checked only on the page side (requestOf drops it) | be:entities/WORKFLOW_DEFINITION/6af6f0d72b51f02afcc908f1_8.json (no requestNumber) |
| s.4 | legal-repository-document.add.k.request-not-openable (section 4, no build) | task:test-request-link-on-screen | yes, holds at the highest version: when canOpen is false the page shows a button that toasts "You don't have access to <number>." and opens nothing; the DOM test file exists | app:clavia/repository/RepositoryDocumentPage.tsx "toast.error(`You don't have access to ${number}.`)"; RepositoryDocumentPage.request.dom.test.ts |
| s.5 | q.legal-repository-document-who-may-not-open-its-request | none waits | holds: no task has it in "waits on"; the message is built, only its own proof row waits | tasks.md section 6 |
| s.6 | read limit 5000 at 6af6f0d52b51f02afcc9084b_8.json:685 (List) and 500 at the Import/Check files | task:get-export-carries-the-request-fields | left out is true: Get reads one document by id; List, Import, Check, Timer are not touched by this slice | tasks.md section 2 |
| s.7 | proof.repository-details-an-older-clavia-document-shows-a-dash-for-request | task:test-older-document-dash-on-screen, task:test-older-document-read-and-store | yes: screen part (dash, no link, no tab, Alpen NDA shows no line) and api/stored part (no number returned, request stays empty) are split by agent | prd/proofs.md proof row |

Sample: 7 opened for 4 rows to cover (floor 5, 1 in 5); the one no-build row and every proof opened.

## 3. Send back
None: counts match, the range is right, no padding, no missing item, and no sampled row fails.

## 4. Skill problems
None: no problem with the plan-tasks skill in this review. (judged.py is at .claude/scripts/judged.py, not under plan-tasks/scripts as a reader may guess; the card says <plugin>/scripts, so it is right.)
