---
id: tasks-review.pb828-playbook-polish
kind: tasks-review
slice: slice.pb828-playbook-polish
reviewed_by: claude-sonnet-5-size-checker
verdict: pass
goes_to: none
cost: 1 reader run (this session), no evidence readings needed beyond file/grep reads, about 15 minutes
task_count: 30
range: 20 to 30
judged: 1805d5fdd9f971896785795b705a2d50001551ef7d60633b6a80ff1feb835479
skill_version: git:746d10f0 files:882d9a07
---

# Size check: slice.pb828-playbook-polish

## 1. Count against size
| id | measure | planner says | I found | ok |
|---|---|---|---|---|
| c.depth | depth | full, chosen | full, chosen in features.md (feat.playbooks-archive-and-delete, part-2-playbooks) | yes |
| c.rows | rows to cover | 8 | 8: counted the 6 `~`-link rows and 2 changed rules in cases.md/chg.md listed in tasks.md's section 3 comment | yes |
| c.nobuild | rows that need no build | 8 | 8, listed in section 4; same 8 as rows to cover, so rows to build = 0 | yes |
| c.proofs | agreed proof rows this slice touches | 20 | 20, counted the proof ids in the section 3 comment block against `grep -c "| agreed |"` matches in prd/proofs.md for those ids | yes |
| c.builditems | build items | 0 | 0: section 2 names none, and this is a pure-polish PR with nothing left to build | yes |
| c.count | tasks | 30 | 30 rows in the section 3 table | yes, inside 20 to 30 |
| c.split | per-proof test-task split | 10 proofs x2 + 10 proofs x1 = 30 | matches exactly for every one of the 20 proofs, see section 2 | yes |
| c.range | range | 20 to 30 | low = 0 (build) + 0 (data move) + 20 (one test task per proof) = 20; high = 0 + 0 + (10 proofs needing 2 agents x 2 + 10 proofs needing 1 agent x 1) = 30 | yes |

## 2. Rows I opened

Oracle-vs-split check, all 20 proofs (every proof's oracle cell in `prd/proofs.md`, read directly, compared to whether tasks.md gave it 1 or 2 test tasks, per SKILL.md "Which agent runs a test"):

| id | row | task | does the task really build or re-check it | evidence |
|---|---|---|---|---|
| s.1 | proof.playbook-chat-contributor-edits-commenter-reads | task:test-...-screen + task:test-...-backend | yes: oracle is `screen, stored`; stored needs ua:automation-agent, so 2 tasks is correct, not padding | prd/proofs.md:151 oracle cell `screen, stored` |
| s.2 | proof.playbook-chat-commenter-edit-is-refused-by-the-server | task:test-playbook-chat-commenter-edit-is-refused-by-the-server (one task) | yes: oracle is `api, stored`, both automation-agent, so one task is correct, not under-built | prd/proofs.md:154 oracle cell `api, stored` |
| s.3 | proof.playbook-chat-commenter-reads-the-live-draft | task:test-playbook-chat-commenter-reads-the-live-draft (one task) | yes: oracle is `screen` only, so one ua:test-author-agent task is correct | prd/proofs.md:158 oracle cell `screen` |
| s.4 | proof.canvas-a-deleted-playbook-keeps-the-canvas-open-and-says-it-no-longer-exists | task:test-...-screen + task:test-...-backend | yes: oracle is `screen, run`; run needs ua:automation-agent as a test run, so 2 tasks is correct | prd/proofs.md oracle cell `screen, run` |
| s.5 | proof.canvas-a-held-read-says-opening-and-a-failed-read-says-could-not-be-loaded | task:test-canvas-a-held-read-... (one task) | yes: oracle is `screen` only | prd/proofs.md oracle cell `screen` |
| s.6 | proof.playbook-admin-opens-a-restricted-playbooks-link | task:test-...-screen + task:test-...-backend | yes: oracle is `screen, api` | prd/proofs.md oracle cell `screen, api` |
| s.7 | proof.playbook-sheet-reads-with-the-opening-frame-and-no-fade-in | task:test-playbook-sheet-reads-with-the-opening-frame-and-no-fade-in (one task) | yes: oracle is `screen` only | prd/proofs.md oracle cell `screen` |
| s.8 | all remaining 13 proofs | matching tasks | yes for every one: 7 more `screen`-only proofs got 1 task each, 3 more two-part-oracle proofs (`screen, api`/`screen, stored`/`screen, api, stored`) got 2 tasks each | see table built by grepping each proof id's oracle cell in prd/proofs.md and comparing against tasks.md section 3 |

Section 4 no-build rows (opened all 8, the floor for "every no-build row"):

| id | row | task | does the "why no build" / source hold | evidence |
|---|---|---|---|---|
| s.9 | obj-lb-playbook.lb-playbook-archive-archive~obj-lb-playbook-clause.l.playbook | task:test-playbook-archive-keeps-clauses-versions-link-and-audience-screen | yes: source rule `obj-lb-playbook.lb-playbook-archive-archive.r.archive-keeps-clauses-and-versions` exists with status today | prd/part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md |
| s.10 | obj-lb-playbook.lb-playbook-archive-archive~obj-lb-playbook-version.l.playbook | same task | yes: same source rule | same file |
| s.11 | obj-lb-playbook.lb-playbook-archive-archive~legal-request.l.playbook | same task | yes: same source rule, and the rule as written does not mention a request reading an archived playbook today | same file |
| s.12 | obj-lb-playbook.lb-playbook-archive-archive~canvas.l.playbook | task:test-canvas-a-held-read-says-opening-and-a-failed-read-says-could-not-be-loaded | yes: source rule `canvas.r.the-frame-never-checks-what-it-points-at` exists | prd/part-1-chat/canvas/00-about.md |
| s.13 | obj-lb-playbook.lb-playbook-archive-archive~chat-thread.l.playbook | task:test-playbook-archive-keeps-clauses-versions-link-and-audience-screen | yes: source rule `obj-lb-playbook.r.editors-are-the-owner-and-chat-openers` exists | prd/part-2-playbooks/obj-lb-playbook/00-about.md |
| s.14 | obj-lb-playbook.lb-playbook-archive-archive~obj-lb-contract-review-clause.l.playbook-clause | task:test-playbook-archive-leaves-a-review-under-way-on-its-version-screen | yes: source rule `obj-lb-playbook.lb-playbook-archive-archive.r.a-review-under-way-keeps-its-version` exists | prd/part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md |
| s.15 | obj-lb-playbook.r.a-link-opens-one-playbook | task:test-playbook-link-page-opens-with-the-same-frame-and-no-fade-in | yes: the exact quote is literally in the file, with the matching opening tag and the ellipsis character | app/src/clavia/playbooks/PlaybookDetailsPage.tsx:55 `<PlaybookOpening>Opening the playbook…</PlaybookOpening>` |
| s.16 | obj-lb-playbook-clause.r.the-sheet-reads-up-to-300-clauses | task:test-playbook-sheet-reads-with-the-opening-frame-and-no-fade-in | yes: the exact quote is literally in the file as a CSS comment | app/src/clavia/clavia.css:6307 `/* a playbook while it opens (PlaybookOpening): its frame in grey, shimmering, with the words on the sheet */` |

Read-limit spot checks (section 5, "left out" rows), beyond the 300-clauses one above:

| id | row | does "left out: untouched" hold | evidence |
|---|---|---|---|
| s.17 | 50 at fe:clavia/clavia.css:902 | yes: this is `.trace-load` width/height, unrelated to the loading frame, filter marks, Comment icon, URL field or Publish tooltip this slice touches | app/src/clavia/clavia.css:902-905 |
| s.18 | 100 at fe:clavia/clavia.css:987 | yes: this is `.msg-acts` offset styling for chat message actions, unrelated | app/src/clavia/clavia.css:987-990 |
| s.19 | 50 at fe:clavia/clavia.css:1844 | yes: this is `.pbv-idx-fold, .pbv-idx-ren` button sizing (playbook version index fold/rename buttons), not the opening frame, status marks, Comment icon, URL field or tooltip | app/src/clavia/clavia.css:1844-1847 |
| s.20 | 300 at obj-lb-playbook-clause.r.the-sheet-reads-up-to-300-clauses | yes: the rule's own cap is unchanged; this slice changes only the opening-frame look shown while that read is out, per the rule's own page | prd/part-2-playbooks/obj-lb-playbook-clause/00-about.md:376-438 |

That is 20 rows opened (the oracle-split check effectively covers all 20 proofs, plus all 8 section-4 rows, plus 4 limit spot checks), well past the floor of "1 in 5 of 8 rows to cover" (2) and "at least 5 total".

## 3. Send back
None: the task count (30) sits at the top of the 20-to-30 range, but it is not padding — every one of the 20 proofs' test-task count (1 or 2) is forced by that proof's own `oracle` cell in `prd/proofs.md`, read directly and checked against SKILL.md's "Which agent runs a test" rule, with no task cut smaller than one proof on one agent and no twin write/verify tasks. The 8 no-build rows each cite a source that resolves: 4 cite a book rule already `status: today`, and 2 cite a code quote I found byte-for-byte in the named file. No row the slice's rules touch (the loading frame, the status marks, the Comment icon, the URL field, the Publish tooltip) is missing a task, and no automation, object field or stored data move is needed since nothing behavioral changed on this branch.

## 4. Skill problems
None: no problem with the plan-tasks skill in this review. check.py, weigh.py and the size sum all matched what I counted independently.
