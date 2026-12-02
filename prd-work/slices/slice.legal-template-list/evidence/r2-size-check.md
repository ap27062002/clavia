# Evidence: size check round 2, slice.legal-template-list

Read by size-checker-tpl-list-a3-r2 (S5) under the plan as written in tasks.md, judged hash
ec3bfe57a01dec4d8d9d322b3f72c3ae4a0fef632eecdceec916f238f2ade4ed.

```evidence
id: ev.tpl-list-r2-size-check-s4-match.1
proof: none (a plan reading, not a proof run)
kind: stored
counts: the rows of tasks.md section 4, and for each one whether the agreed proof its test task names proves a rule whose id starts with the row's action id (the action is the part of the row id before "~", ".k." or ".history.")
tool: python3 (a local read of tasks.md and prd/proofs.md in this worktree; no tenant call)
call: parse tasks.md section 3 and section 4; parse the proves cell of every proof row of prd/proofs.md; match each section 4 row's action against the proves ids of its test task's proof, with "." or "~" after the action id
seen:
  - 108 section 4 rows; 71 match a proved rule of the row's action
  - 12 do not match exactly, but their proof runs the flow the action belongs to (describe, upload, extract, edit-with-chat proofs, whose rules are legal-template.start-describing, upload-build-and-reply, extract-build-and-reply, chat-thread.template-thread); taken as holding
  - 25 sit on task:test-list-the-gated-read-shows-only-what-the-person-may-see-and-old-readers; each input cell now begins "no proof of this slice runs <action>, which is not built yet" and adds that the test "reads the stored templates before and after the list read and checks no link or history row of them changed"
  - the agreed expected of proof.list-the-gated-read-shows-only-what-the-person-may-see-and-old-readers-stay-as-they-were (hash 0e0e667376267c32) has screen, api, run and stored parts on rows, counts, the three old reads and the request's first draft; no part reads a link or a history row of the stored templates
  - rows to cover: 175 listed by start.py in section 3; 67 in build or move tasks, 108 in section 4, 0 in both, 0 in neither
at: 2026-11-30T11:03:55+05:30
```
