# Evidence: size check, round 1

Read by size-checker-lb906-round-1 (S5) under the plan as written in tasks.md, judged hash
9b3d27a02e5d20ceb17aebf0f678caa95ff7818746e25e96bb67dbfcf6dde55a.

```evidence
id: ev.size-check-hp-proofs.1
proof: none (a plan reading, not a proof run)
kind: stored
counts: kept hard parts in hard-parts.md whose becomes cell holds "proof: <what>", and for each, whether any of the 27 agreed proof rows the slice names (tasks.md section 3 comment) does what that proof line asks; read from the setup, action and expected cells of prd/proofs.md
tool: python3 (a local parse of hard-parts.md, tasks.md and prd/proofs.md) and reading the matched cells by eye
call: list hp rows with status kept and "proof:" in becomes; search the 27 rows' setup/action/expected for the action each proof line needs (a reload with the card hidden, a reload after the end, a reload on Intake, a route outside the Shell, a choice in parts and one notice, a footer Retry after a hidden batch, two files of one name, a reason failing under an open dialog and focus, Tab to the notice, a SharePoint card after a reload, a new upload over a waiting finished card)
seen:
  - 0 of 27 rows reload while the card is hidden, or reload after a hidden batch ended (hp.hide-and-notice-across-a-reload; cases k.reload-while-hidden, k.end-after-a-reload; hp.x-must-not-ack's "after a reload ... still name the uploader")
  - 0 rows reload on Intake or Chat before the end (hp.notice-needs-a-watcher-on-every-shell-page; k.end-on-another-shell-page); proof.repository-upload-the-notice-on-another-page-and-its-status-link reaches Intake by the rail with no reload
  - 0 rows open a route outside the Shell (k.end-outside-the-shell)
  - 0 rows check one notice for a choice sent in parts, or no notice for a card rebuilt as finished (hp.notice-fires-on-a-real-end-only)
  - 0 rows run a footer Retry after a hidden batch and look for its × and its own notice (hp.hide-and-notice-keyed-by-batch)
  - 0 rows hold two files of one name in Upload details' running count (hp.which-n, "Signed.pdf")
  - 0 rows read focus while a new reason appears in Upload details (hp.new-reason-steals-focus); proof.repository-upload-details-while-the-batch-runs has no "focus"
  - 0 rows Tab to the notice's status and × (hp.keyboard-and-focus-for-the-x-and-notice, its notice half); the × half is in proof.repository-upload-the-card-hides-with-its-x-and-the-notice-shows-on-the-list
  - 0 rows read a SharePoint or Google Drive card's title after a reload while the batch runs (hp.rebuilt-card-title); proof.repository-drive-pick-a-folder-of-three says "with no reload", and proof.repository-drive-google-drive-pick-keeps-a-long-file-name reloads only after Processing completed and then reads the list, not the card
  - 0 rows start an upload over a finished card left by a closed notice (k.over-a-waiting-finished-card)
  - grep -c "hp\." prd/proofs.md = 0; decide-cases SKILL.md: "A test to write is becomes: proof: <what>; the proofs step's writer turns it into a row of <book>/proofs.md"
at: 2026-11-19T14:10:00+05:30
```

```evidence
id: ev.size-check-import-reads.1
proof: none (a plan reading, not a proof run)
kind: stored
counts: the title, id and filter of the read node holding each "limit": 5000 line that tasks.md section 5 cites in Import v13
tool: python3 and sed over backend/entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_13.json
call: for lines 2219, 3080, 3717, 4096, print the node title, id and properties_* filter around the line; grep the "imports" input that feeds the status code
seen:
  - line 2219: node n_slImp, titled "The batch's files", under "Its own check, 30 minutes on: is a file of the batch stuck?", filter properties_batch EQUAL n_start.outputs.batch (filtered by batch: the stall check)
  - line 4096: node n_bimp, titled "The person's files", filter properties_startedBy EQUAL n_gate uid only, limit 5000, OFFSET; its objects feed "imports": "{{ n_bimp.outputs.objects }}", read by the status code as "List mineAll = asList(v('imports'))" then "mineAll.findAll { str(it.batch) == want }"
  - tasks.md section 5 gives line 2219 the reason "Import's status read is one unsorted page not filtered by batch" and line 4096 the reason "Import's retry, cancel or ack reads, unchanged"
at: 2026-11-19T14:10:00+05:30
```

```evidence
id: ev.size-check-rechecks.1
proof: none (a plan reading, not a proof run)
kind: stored
counts: rows of tasks.md section 4, the test task each names, and whether that test task's task cell holds the section 4 row's "input that makes it run" or the words startedBy / activity
tool: python3 and grep over tasks.md
call: read section 4's 8 rows and their test task ids; for each "| task:test-" row grep its task cell for "startedBy", "activity" and "Re-check"
seen:
  - section 4 holds 8 rows; they name 4 test tasks: task:test-card-hides-with-its-x-run, task:test-drive-pick-a-folder-of-three-run, task:test-one-file-runs-the-six-steps-run, task:test-retry-every-file-left-from-the-footer-run
  - each of the 4 names its section 4 rows in its rows cell
  - none of the 4 task cells holds "startedBy", "activity" or "Re-check"; task:test-card-hides-with-its-x-run's cell is only "a test run proves after the press at least one import moves to a later step, none is cancelled, and when the batch ends 5 documents ... exist"
  - the only test task cell with "startedBy" is task:test-two-people-upload-the-same-file-run, from its own proof's stored part
at: 2026-11-19T14:10:00+05:30
```
