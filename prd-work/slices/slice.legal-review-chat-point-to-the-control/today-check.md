---
slice: slice.legal-review-chat-point-to-the-control
kind: today-check
checker: rt-checker-3
made_at: 2026-12-04T12:00:00Z
status: done
skill_version: git:217936b40 files:15578cd5
---

# Today check: the table chat says who may share and save, and answers restore with the Restore line

Sample from `check.py --sample`: t.01, t.02, t.05, t.08 (4 of 8 claims).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.01 | yes | yes | yes | quote is in ledger-fix-1901-skill.json "why" (words about code); the code check is the older export in git 01ff90246: skill says archived table "refuse every change: This table is archived, so it can't be changed." and its actions list has no Restore line, so restore got the archived words. Caveat: the ledger says v8 was saved on live v7, not this export |
| t.02 | yes | yes | yes | quote is in ledger-fix-overview-share.json "change"; the code in git 01ff90246 review-table-chat-table.ts has `shareArchiveDelete: role in ['owner', 'admin']` and no share or saveTemplate key, so Edit read as may not share or save |
| t.05 | yes | yes | yes | skill-review-table-chat.md lines 174-175 hold the Restore line; lines 38-40 carve restore out of the archived refusal ("never with the archived words"); prompt text is the code here, no other override found |
| t.08 | yes | yes | yes | round 2: re-opened. The new quote is in ledger-publish-agent-v14.json (untracked, added by the reader) on one line: published true, needsPublish false, v11 to v14, and its "what" says v14 = the draft v12 fix edits plus later e2e edits. The instructions copy holds the restore, share and who-may-not lines word for word (lines 262-276), and its unstaged diff shows the e2e edits the ledger names, so it reads as the v14 text. The publish itself is shown only by this ledger (no tenant call made); o.01 (a Legal QA user still has to see the lines) stays open |
