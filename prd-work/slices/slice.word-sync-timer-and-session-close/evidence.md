# Evidence: slice.word-sync-timer-and-session-close (2026-11-02)

No Atlas ticket (the user asked for none); book ids are named in the PR.

## Before the build (today's deployed code), from the test writer
| row | automation | expected on today's code | seen |
|---|---|---|---|
| r1-idle-close-without-edit-sets-reclaimedAt | SharePoint v7 | FAIL | FAIL (`reclaimedAt` missing) |
| r3-reopen-after-idle-close | SharePoint v7 | FAIL | FAIL (`reclaimedAt` missing) |
| r2-live-session-not-closed | SharePoint v7 | PASS | PASS |
| g1-send-refused-while-open | Signing v5 | FAIL | FAIL (`ok` true, envelope made) |
| g4-idle-session-never-locks-forever | Signing v5 | PASS (guard) | PASS |
| w5-sweep-op-answers-deleted-count | Word Comments v17 | FAIL | ERROR (unknown op) |
| w6-sweep-after-a-fresh-download-answers-ok | Word Comments v17 | FAIL | ERROR (unknown op) |

## After the build: `run_tests.py --mode draft`
| automation | draft | summary line |
|---|---|---|
| Legal Document \| SharePoint 6ae5fdc8bd879d1920878b09 | v10 | 5 rows: 5 pass, 0 fail, 0 error (draft) |
| Legal Intake \| Signing 6addd56ffabd1f57db884308 | v6 | 4 rows: 4 pass, 0 fail, 0 error (draft) |
| Legal Document \| Word Comments 6ae5dd923687116aedc93336 | v19 | 6 rows: 6 pass, 0 fail, 0 error (draft) |
| Legal Intake \| Change Comment 6add009cf14ba609d4f88640 (unchanged, calls push) | v11 | 7 rows: 7 pass, 0 fail, 0 error (draft) |

r3 first failed in cleanup: its request was titled "r1", so r1's prefix cleanup deleted it mid-row. The
title was corrected to "r3"; the next run passed. Not a code fault.

## New automation: Legal Document | Editor Sync 6ae81b0ba34aee0d4eefa93d (draft v1)
Test trigger run `6ae81be317ec564d96c2d997`: COMPLETED,
`{checked:3, synced:3, failed:0, swept:0, sweepError:"no such document", live:3, runUserId:"87133", truncated:false, pages:1}`.
Its child calls reached the DEPLOYED SharePoint v7 and Word Comments v17 (no sweep yet), so the
sweep error is expected until Word Comments v19 is deployed. No planted-wrong-version run was made for
it; its rules are proved by the SharePoint and Signing rows plus code read.

## Proved by code read (no row can drive them)
- a non-legal caller refused by SharePoint `sync` and Word Comments `read`/`sweep` (one legal test user);
- the timer's identity on a real schedule (f.timer-identity-not-seen-on-a-real-schedule);
- Word author matched by an exact unique full name, and a shared name staying external (no way to make a .docx with a chosen author);
- the sweep deleting a marked file older than 24 hours (the platform refuses a back-dated asset);
- `openedAt` later than `reclaimedAt` after a re-open (run_tests has no numeric compare; seen in the r3 run's read: openedAt 1793596803054 > reclaimedAt 1793596801233).

## Rework after the fresh review (2026-11-02, second pass)
Drafts now: SharePoint v12, Signing v8, Editor Sync v4, Word Comments v19 (unchanged). Nothing deployed.

Test writer first, on the drafts before this rework (SharePoint v10, Signing v6): r3 (now ends with a send that must be refused) PASS, new r5 (idle close with no edit, then send allowed, versions still 1) PASS. Both are guard rows: v10 already closed untouched sessions and re-stamped `openedAt` on a re-open.

`run_tests.py --mode draft` after the rework:
| automation | draft | summary line |
|---|---|---|
| Legal Document \| SharePoint 6ae5fdc8bd879d1920878b09 | v12 | 6 rows: 6 pass, 0 fail, 0 error (draft) |
| Legal Intake \| Signing 6addd56ffabd1f57db884308 | v8 | 4 rows: 4 pass, 0 fail, 0 error (draft) |
| Legal Document \| Word Comments 6ae5dd923687116aedc93336 | v19 | 6 rows: 6 pass, 0 fail, 0 error (draft) |
| Legal Intake \| Change Comment 6add009cf14ba609d4f88640 (unchanged, calls push) | v11 | 7 rows: 7 pass, 0 fail, 0 error (draft) |

The first SharePoint run that day answered `6 rows: 5 pass, 1 fail` (s1-open-still-works, the open-then-sync still-works row); the immediate re-run passed all 6. Not reproduced; recorded as a flake to watch.

Editor Sync v4 test trigger `6ae825402099302ffbf93c1e`: `{checked:8, synced:8, failed:0, triedStamped:0, live:6, closed:2, sweepError:"no such document", truncated:false, pages:1}`.

Builder runs on their own QA records: SharePoint open → idle close → closed sync `none` (syncedAt advanced, openedAt/reclaimedAt unchanged) → re-open (openedAt > reclaimedAt); Signing refused "Vinay has Mutual NDA open in Word. Sending waits until that editing session closes: it closes once Word has had no change for 10 minutes and the next editor sync runs."

Proved by code read only (no row can drive them with one signed-in test user and no tool that types into a Word file):
- r4: a second person's open re-stamps `openedAt` (SharePoint v12 open writes `ef + [openedBy: ob, openedAt: now]` in that branch);
- r6: text typed after an idle close is pulled by the next sync, saved as a version, and re-opens the session (`reopened`);
- g5: Signing refuses when its pre-send SharePoint sync fails ("Could not check … for unsaved Word edits before sending …");
- Editor Sync's failure stamp (no sync failed in the test runs).
Known: Signing's pre-send call goes to the DEPLOYED SharePoint (`version: -1`), so the deploy order below matters.
App: `liveEditorFile` now uses the same test (no 8-hour window, no `openedBy[].at` max); `openInWord.test.ts` 6 pass.

## Rework 2 after the second review (2026-11-02)
Drafts now: SharePoint v13, Signing v9, Editor Sync v5, Word Comments v19 (unchanged). Nothing deployed.

Test written first: SharePoint r7 (same person re-opens after an idle close; their `openedBy[].at` equals the new `openedAt`, one entry; Signing names them) FAILED on v12 (`editorFile.openedBy.0.at: expected 1793599799560, got 1793599792570`) and passes on v13.

`run_tests.py --mode draft`:
| automation | draft | summary line |
|---|---|---|
| Legal Document \| SharePoint 6ae5fdc8bd879d1920878b09 | v13 | 7 rows: 7 pass, 0 fail, 0 error (draft) |
| Legal Intake \| Signing 6addd56ffabd1f57db884308 | v9 | 4 rows: 4 pass, 0 fail, 0 error (draft) |
| Legal Document \| Word Comments 6ae5dd923687116aedc93336 | v19 | 6 rows: 6 pass, 0 fail, 0 error (draft) |
| Legal Intake \| Change Comment 6add009cf14ba609d4f88640 (unchanged, calls push) | v11 | 7 rows: 7 pass, 0 fail, 0 error (draft) |

Editor Sync v5 test trigger `6ae82a3f9ec43c6ee2c29d7d`: `{checked:5, synced:5, failed:0, live:5, closed:0, quiet:0, unconfirmed:0, total:55, windows:1, window:0, startPage:0, pages:1, truncated:false, sweepError:"no such document"}`. Its child calls ran the DEPLOYED SharePoint v7.

Builder runs on QA records (SharePoint v13): `6ae82b659ec43c6ee2c303c8` file truly missing, SharePoint answered 404 "... does not exist." -> marked gone; `6ae82b539594aa458c9ed3d3` a non-404 failure ("Service ConnectionService remote call failure") -> `{ok:false, action:"failed"}`, the record unchanged but `syncTriedAt`. Signing v9 run `6ae82a1b9ec43c6ee2c298f3`: "Vinay has Mutual NDA open in Word. Sending waits ...".

Proved by code read only: a throttle, outage or expired token reading as `failed` (no Name and no 404 "does not exist"); a failed download on the pull path answering `failed`; the open path's hash guard; Editor Sync's window rotation past 20 pages (55 documents on the tenant; arithmetic checked in a scratch script), its closed/quiet ordering (no closed session on the tenant) and the ISO parse of `spModified`; Signing's two- and three-name wording (one test user).

App: `liveEditorFile` adds the `uniqueId` part of the one test (and `gone` stored as text); `vitest run` 99 files, 1103 tests pass; `tsc -b --noEmit` exit 0; `oxlint` on the two changed files: 0 findings.
