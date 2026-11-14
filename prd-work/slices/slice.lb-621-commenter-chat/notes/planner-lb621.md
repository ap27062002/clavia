# Notes: planner-lb621 (slice.lb-621-commenter-chat)

## Feature and depth
The slice's 6 rows split across two parts: the 3 `chat-thread.ask.k.*` rows are part-1-chat
(`chat-thread`), the 3 `legal-comment.legal-playbook-comments-*.k.*` rows are part-4-requests
(`legal-comment`). Neither part has a feature that is really "the playbook's comments gate" —
`legal-comment`'s own features (`feat.intake-documents`, `feat.every-version-editable`) are about a
request document's comments, not a playbook's. P12 only needs the chosen feature's part to be one of
the rows' parts, so I used `feat.chat-ask` (part-1-chat, full depth, chosen on 2026-10-29 under
q.chat-depth). Flagging for the person: if the playbook comments gate ever gets its own action pages
(hp.comments-gate-opens-every-op-to-chat-roles says that slice is owed), that slice should probably
also add `legal-comment` to `feat.playbooks-build`'s part, or give it a feature of its own, since
"part-4-requests feature, rows about a part-2-playbooks thing" is an odd fit.

## Why every row is no-build
The build is already in this worktree (git diff origin/main -- app/src shows it) and the QA
automation Legal Playbook | Comments is already saved and deployed at v5. So all 6 rows ride on test
tasks as re-checks (section 4); section 2 is empty on purpose.

## Backend: QA only, UAT untouched
Per the task brief, I did not run sync_items.py or a solution refresh against backend/ (this repo's
UAT copy). I cited two exports as given: the QA export at
/Users/sujal.aggarwal/Desktop/legal-brain-qa/entities/WORKFLOW_DEFINITION/6ae85901f6f76639f80ab5ec_5.json
for the deployed v5 gate, and this repo's backend/entities/WORKFLOW_DEFINITION/6ae85901f6f76639f80ab5ec_3.json
for UAT's still-older v3. hp.qa-gate-not-on-uat (hard-parts.md) already sends "carry the gate to UAT"
to its own slice (slice.legal-playbook-comments-uat-gate); this plan does not touch it.

## Test task agent split
Read via `common.test_agents` (not hand-counted) against the 4 proofs' real oracle/setup/action
cells: 3 proofs (`proof.playbook-chat-contributor-edits-commenter-reads`,
`proof.playbook-chat-admin-and-link-roles-decide-who-edits`,
`proof.playbook-a-chat-named-in-the-address-gives-no-edit`) need both a screen test and a backend
test run (their oracle is `screen, stored` or `screen, api, stored`); 1
(`proof.playbook-chat-commenter-edit-is-refused-by-the-server`, oracle `api, stored`) needs only the
backend run. That is 7 test tasks, inside the weighed range (4 to 7), with no build and no data move.

## A gotcha for the skill (also filed via skills_todo.py, todo.552767)
`read_tasks` strips every backtick from table cells before P13's `quote_found` check. A section 4
source quote taken from a code comment that itself uses backticks (chatShare.ts's "while `me` is
unknown...") always fails P13 with "quote not in <file>" even though the quote is right there in the
file — because the stripped cell text no longer matches the file's un-stripped text. I worked around
it by picking a backtick-free slice of the same sentence ("is unknown, the merged rights stand
alone, so nothing flickers for the owner."). Future planners hitting a baffling P13 "quote not in
file" on a quote they can see in the file should check for backticks in it first.

## What the person still owes
Three open one-way questions this slice itself raises block none of its tasks from running (every
test task can run and show today's answer either way), but 4 of the 7 tasks name the relevant q. id
in `waits on` so the result is read against the right expectation:
- q.lb-621-controls-while-the-grant-is-not-current (rows 2 and 3)
- q.lb-621-commenter-comment-ops (row 4)
- q.lb-621-link-opens-draft-comments (row 5)
The other 2 open questions on this slice's questions.md (q.playbook-sharing-who-else-sees,
q.legal-request-where-the-read-boundary-sits) block hard parts that are out of this slice
(slice.obj-lb-playbook-admin-sight, slice.legal-object-read-boundary), not a row this plan covers,
so no task here names them.
