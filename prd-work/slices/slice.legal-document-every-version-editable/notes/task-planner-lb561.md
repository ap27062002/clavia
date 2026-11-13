# task-planner-lb561 notes (S5, plan-tasks)

## Result
- First range 77 to 247; now 78 to 249 after proof.no-save-as-version-on-any-version was added after S4 (weigh.py --why). 148 tasks: 41 build (16 automations, 1 code app), 107 test.
- Round 1 send-back (test twins repeating the whole expected) fixed: each twin now holds only its own oracle parts; count and range unchanged.
- check.py: 0 blocking. P20 was cleared in the slice by that new proof row; skill problem 1 still stands for the skill.

## Rows I think are missing (for decide-cases, not added here)
- Legal Document | Change's rename op and Approval's other ops (ask, approve, remind, reassign, cancel, withdraw,
  replace) still write the whole versions list read a moment before; after this change an entry holds the only
  handle to that version's doc, so a race can drop it (decision review rv2.02). No row carries it; recorded as out of
  slice in tasks.md section 6, and it needs a line in prd-work/findings.md.
- Legal Intake | DocuSign Sync adds the signed PDF as each document's next version: a versions writer outside
  Legal Document | Add with no row in this slice (like hp.after-turn-adds-versions-without-a-doc).
- The three screen rows chg.md names as changed (screen.request-page.live-doc, .read-only-reason, .open-in-word) are
  not rows to cover (start.py counts no screen-control shape); the gate and Open in Word tasks build them anyway.

## Skill problems (one line each; skills_todo.py writes outside the slice folder, which this run may not touch)
1. plan-tasks P20 (proof_stops via prove's slice_proofs) blocks on legal-document.save-version.r.save-as-version-freezes-the-live-doc, a rule whose book status is `removed`, reached only through a cases.md `see` source; slice_proofs drops chg.md-removed rules but not book-removed ones. Fix: skip rules with status removed in slice_proofs' no_proof.
2. dev-loop size_slice.py was run with --out <slice>/size-first.json, the file plan-tasks' weigh.py owns; weigh.py then dies with KeyError 'range' instead of saying the file is not its own. Fix: weigh.py refuses a size-first.json with no range, and dev-loop SKILL.md names size.json only.
3. The task-planner card's last step says to run skills_todo.py, but a planner started with "write only in the slice folder" cannot; the card should say where the line goes then.

## Size check round 2
- Reconnect has no code (no per-document op, band or control); legal-document.reconnect-editor~legal-document.l.request moved out of section 4 into task:sharepoint-reconnect-catches-up-each-version and task:document-row-shows-not-syncing-and-reconnect. Now 150 tasks, range 78 to 251 (weigh.py --why).
- Possibly missing row for decide-cases: the pause and queue the catch-up replays (legal-comment.sync-comment.r.token-expiry-pauses-sync-and-queues-changes) is not a row of this slice, and I found no queue in the code; the reconnect task replays what each session holds since its last sync.
