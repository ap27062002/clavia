# Playbook server guards and the playbook history store

Tickets: LB-1360, LB-1376, LB-1294, LB-1344, LB-1356, LB-1176, LB-1175, LB-1299 (backend half),
LB-1361, LB-1358, LB-1362. Slice: `slice.lb-1360-playbook-server-guards-and-history`.
Decisions (engineering, Harshal Kotti, 2026-11-30):
`dec.2026-11-30.who-can-view-and-the-link-name-leave-the-change-time`,
`dec.2026-11-30.the-server-refuses-a-legal-admin-on-who-can-view`,
`dec.2026-11-30.the-server-shapes-claims-and-keeps-the-link-name`,
`dec.2026-11-30.playbook-history-rows-live-in-their-own-object`.

Built and deployed on QA (`https://qa.unifyapps.com`) on 2026-11-30, and linked to QA's Legal Brain
solution (`e_6af4bf612d067e7ff85c719f`). Not on UAT/orbit yet: UAT has no `OBJ_lb_playbook_history`.
The QA automations are `standard`; the flag was cleared with the helper `6af873796201ab116dd82039` for
each save and set back to true after deploy.

| entity | kind | id | version | why |
|---|---|---|---|---|
| LB \| playbook.edit | automation | `6ae9162c9be7ac5b0797fb4b` | saved v37, deployed 22 | LB-1360/1376: `set_audience` and `set_link_name` no longer stamp `updated_at`. LB-1294/1344/1356: both refused for anyone but the owner, a Legal Admin included ("Refused: Only the owner of this playbook can change who can view it or its link name. Nothing was written."). LB-1176: `set_link_name` shapes the name (lower case, other marks one dash, no end dashes, at most 40). LB-1175: a different name is refused once one is stored; the same name answers ok |
| LB \| playbook.publish | automation | `6ae185a10b29da15b96fce87` | saved v33, deployed 15 | LB-1299: optional input `link_name`; on a first publish it is checked, claimed and checked again before the version is written; taken: no version, stays a draft, "Refused: This URL is already taken. Try another slug. Nothing was written.". LB-1361: one `published` history row after the playbook is set live (on error: continue) |
| LB \| playbook.archive | automation | `6ae182ccf0959a6e5a711f6f` | saved v29, deploy 16 | LB-1358: one `deleted` history row after a real delete removes the playbook row (on error: continue); an archive writes none |
| LB \| playbook.restore_version | automation | `6ae185a8dd4a2e2af451e16b` | saved v31, deploy 16 | LB-1362: one `restored` history row, with the restored version number, after the playbook is stamped (on error: continue) |
| LB Playbook History | object | `OBJ_lb_playbook_history` | new | the history store: `kind` (published, deleted, restored, owner-changed), `user_id` (text), `playbook_key` (text, no link), `version` (integer), `time` (epoch); required kind, user_id, playbook_key, time; index `playbook_time` (playbook_key asc, time desc). Ids only, no name or email |

Data sources: none made or changed.

## Exports in this repo

`backend/entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_29.json` and
`6ae185a8dd4a2e2af451e16b_31.json` are the full QA definitions. `6ae9162c9be7ac5b0797fb4b_37.json` and
`6ae185a10b29da15b96fce87_33.json` hold the deployed TypeScript source (`entity.code`) and the deploy
record, as the compile-and-deploy step returned them, not the node graph; the next solution refresh
replaces them with the full definition. `backend/entities/ENTITY_TYPE/OBJ_lb_playbook_history_0.json`
is the new object.

## Test runs on QA (2026-11-30)

| ticket | runs | seen |
|---|---|---|
| LB-1360, LB-1376 | 6b0c924e91f33f70ab7e035b, 6b0c9284a101da58109d278a; regression 6b0c9290a101da58109d4fec | set_audience leaves updated_at (also after a publish); rename still stamps it |
| LB-1294, LB-1344, LB-1356 | 6b0c922191f33f70ab7df9a7; 6b0c9261a101da58109d0155, 6b0c926291f33f70ab7e0587 | owner ok; non-owner refused. The Legal Admin path is checked by code only (the test user is not a QA Legal Admin) |
| LB-1176 | 6b0c922291f33f70ab7df9c2, 6b0c925f91f33f70ab7e0557 | "  QA Test LB_1176 Name!! " stored as qa-test-lb-1176-name; a long name cut at 40 |
| LB-1175 | 6b0c924fa101da58109cfe1a, 6b0c9251a101da58109cfe3e | same name ok, nothing written; a different name refused, stored name kept |
| LB-1299 | 6b0c927991f33f70ab7e0b23, 6b0c9271a101da58109d03fd, 6b0c927691f33f70ab7e0afa; race 6b0c928591f33f70ab7e0f1b / 6b0c928691f33f70ab7e0f1c | with link_name: live and named; without: unchanged; taken: refused, draft, 0 versions; of two at once the loser is a draft with 0 versions and no name |
| LB-1361 | 6b0c9304a101da58109dc966; refused 6b0c930291f33f70ab7e2da7 | exactly one published row (user 19752, version 1); a refused publish writes none |
| LB-1358 | 6b0c923e91f33f70ab7e0179 (gate-free copy); 6b0c923d91f33f70ab7e013d; refused 6b0c920891f33f70ab7df39e, 6b0c920c91f33f70ab7df4a8 | one deleted row; an archive writes none; refused calls write none |
| LB-1362 | 6b0c920c91f33f70ab7df535, 6b0c925191f33f70ab7e038b; refused 6b0c920e91f33f70ab7df5ca | one restored row with version 1; no version 9, no row |

## Known limits

- The Publish dialog does not send `link_name` on the publish yet (LB-1299 app half, a separate pull
  request), so in the app the name is still claimed after the publish.
- A Legal Admin who publishes someone else's first playbook now goes live with no link name: the
  dialog's `set_link_name` after the publish is refused.
- A claim stays on a draft when the version write fails twice after it. A draft holding a name (for
  example archived then restored) blocks that name for publish, though the app's availability lookup
  may say free.
- `owner-changed` is in the kind list, but change owner is not built, so no such row is written.
- Object grants on `OBJ_lb_playbook_history` are empty (the sibling OBJ_lb_playbook has GLOBAL view);
  automations write it and nothing reads it yet.
- Test records left on QA: playbooks qa-lbc-a..e-85928, lbtest-1362-rst, lbtest-1358-arc, their clause
  and version rows, history rows e_6b0c9305021af44f1ed4a021, e_6b0c920ddba29729d6b1b8ee,
  e_6b0c923edba29729d6b1c449, e_6b0c9251021af44f1ed47a8e; the throwaway automation
  6b0c922c91f33f70ab7dfc4b (not deployed); a duplicate solution link row e_6b0c9160366d006fdb4872d8.

## LB-1177: set_link_name claims and reads again (2026-11-30, later)

Slice `slice.lb-1177-set-link-name-claims-and-reads-again`. Book rule
`obj-lb-playbook.set-link-name.r.unique-across-every-kind-of-artifact`, under
`dec.2026-11-30.the-server-shapes-claims-and-keeps-the-link-name`.

| entity | kind | id | version | why |
|---|---|---|---|---|
| LB \| playbook.edit | automation | `6ae9162c9be7ac5b0797fb4b` | saved v44, deployed 26 | LB-1177: `set_link_name`, while no name is stored, reads every other playbook in any status (draft, live, archived) that holds the shaped name and refuses with "Refused: This URL is already taken. Try another slug. Nothing was written."; else it claims the name, reads every holder again (whole rows, for `modifiedTime`), and when another playbook claimed it earlier (then the smaller key on the same millisecond; a time that cannot be read loses) gives the name back and refuses with the same words. Other kinds of artifact are still not checked (the decision's `may_change_if`). Built on the merged v37 code |
| LB \| playbook.publish | automation | `6ae185a10b29da15b96fce87` | saved v36, deployed 17 | no change: v36 is v33's code, saved again because QA had been put back to an older version (below) |

**QA had been put back.** At 14:22 to 14:29 IST on 30 Nov a deploy put many `LB | playbook.*` automations
on QA back to versions older than PR #1002 (edit: deployed v38 = the LB-765 code, so a Legal Admin could
again set another person's link name; publish v34 without `link_name` or the history row; also
`playbook.archive` v30 and `playbook.restore_version` v32, not changed here). edit and publish were
unflagged with `6afb30065d7fcf776683ccb1` (action clear), saved from the merged code, deployed, and
flagged standard again with `6af873796201ab116dd82039` (action restore).

Test rows on QA, all owned by user 19752 and named `QA test only - LB-1177 ...`:
`qa-test-only-lb-1177-a` to `-e`, `-g` to `-n` and `-p`. Temp automation (never deployed, not linked):
`6b0daf30c7327230107fb007` "LB-1174 test copy of playbook.edit, caller counted as Legal Admin".

| check | runs | seen |
|---|---|---|
| normal set (saved lane) | 6b0dada4c7327230106fde50 | "QA Lb 1177 Normal!" stored as `qa-lb-1177-normal` |
| race, saved lane | 6b0dae3ec73272301076398f (won), 6b0dae3fc732723010763f95 (lost) | both passed the first check and claimed 1 ms apart; only the earlier kept `qa-lb-1177-race2`, the other gave it back |
| normal set, deployed | 6b0daeadc7327230107abd53 | `qa-test-only-lb-1177-g` stored |
| race, deployed | 6b0daeaec7327230107ad34a (won), 6b0daeaec7327230107ad365 (lost) | one holds `qa-lb-1177-race3`, the other is a draft with no name |
| held by an archived playbook, deployed | 6b0daeafc7327230107aef26 | refused, nothing written |
| a different name once stored (LB-1175), deployed | 6b0daeb0c7327230107af9f3 | refused, the stored name kept |
| non-owner, deployed | 6b0daeb3c7327230107b1428 | refused, nothing written on the other person's playbook |
| non-owner counted as Legal Admin (LB-1174), test copy | 6b0daf49c732723010805488 | passes the edit gate, then "Refused: Only the owner of this playbook can change who can view it or its link name. Nothing was written." |
| publish with a taken name, deployed | 6b0dafaec732723010848f6f | no name, no version row, still a draft |
| v43 (a tie loses), deployed race | 6b0db2db3ee89566aa22d080, 6b0db2dbfd2bcc271eed8ea4 | claims on the same millisecond: both refused, so v44 went back to the key on a tie |
| v44, deployed race | 6b0db3273ee89566aa22e8e4 (won), 6b0db3273ee89566aa22e8e5 (lost) | same millisecond again; only the smaller key kept `qa-lb-1177-race6` |

Left open: a claim that reads back in the same millisecond, before the other claim's write lands, can still keep the name next to it. Only a unique index on `unique_name` closes that, and a stored-data change is a person's door.
