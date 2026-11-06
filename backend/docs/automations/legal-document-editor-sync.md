---
nebula: 3
slug: "legal-document-editor-sync"
name: "Legal Document | Editor Sync"
summary: "Scheduled automation, every minute: counts non-removed legal documents, reads at most 20 pages of 500 (a clock-rotated window when there are more), calls Legal Document | SharePoint op sync for at most 50 sessions a run (live first, then closed not yet quiet, then at most 10 quiet closed ones synced over 30 minutes ago), stamps a failed one's try time, then calls Legal Document | Word Comments op sweep once."
entities: [{"kind":"automation","name":"Legal Document | Editor Sync"}]
planIds: []
updatedAt: "2026-11-06T12:00:00.000Z"
---
Automation id `6ae81b0ba34aee0d4eefa93d`, saved version 7, deployed as version 3 on orbit UAT (2026-11-06, LB-507: every 30 seconds, was every minute). Linked to the Legal Brain solution (`e_6ad809ea14919005cd488483`); read back with `solution locate --link` on 2026-11-02 (`in-this-solution`). Export: `backend/entities/WORKFLOW_DEFINITION/6ae81b0ba34aee0d4eefa93d_7.json`.

## Book

- Rule: `legal-document.reclaim-as-version.r.a-session-close-makes-no-version` (prd/part-4-requests/legal-document/reclaim-as-version.md); since LB-493 (SharePoint v18) a close makes no version and Word's text goes onto the live doc. This automation is unchanged.
- Decisions: `dec.2026-11-02.an-editor-session-closes-on-idle` (sync closes an idle session; its timer now runs every minute under `dec.2026-11-03.word-comments-come-back-at-the-next-sync`),
  `dec.2026-11-02.download-copies-are-swept-after-a-day` (the sweep),
  `dec.2026-11-02.editor-sync-runs-for-the-timer-or-a-caller-who-may-act` (the timer runs with no signed-in person).

## Trigger

Schedule, `INTERVAL` every 30 seconds (every minute until v7, LB-507; every 5 until v6, LB-422), `sequential: true` (a run waits up to 10 minutes for the one before it to finish, so two runs never sync the same document at once). The schedule only fires once the automation is deployed. On orbit the scheduler starts a run about every 2 minutes whatever the interval: measured 6 Nov, gaps of 91 to 235 seconds both at 1 minute (11:23 to 12:36 IST) and at 30 seconds, with runs of 0 to 14 seconds.

## What it does

1. **Counts** the `legal_document` rows with `removed != true` (one fetch, limit 1, `includeTotalCount: true`, continue on error) and **plans the window** in Groovy, with no stored cursor: `totalPages = ceil(total/500)`; 20 pages or fewer: read from page 0 as before (up to 20 pages, stopping at a short page). More: `windows = ceil(totalPages/20)`, `slot = floor(now_ms/300000)`, `startPage = (slot mod windows) * 20`, read pages `startPage .. min(startPage+20, totalPages)-1`. So every document is read once every `windows` runs (e.g. 25,000 documents: 3 windows, every 15 minutes). If the count answers no total, it reads from 0 as before.
   **Pages through** those rows (`removed != true`, a missing `removed` counts as not removed), projected to `editorFile`, `removed`, `locked`, `inSharePoint`, sorted by `cTm` then `id` so pages are stable, 500 a page from the window's offset.
2. **Picks**, in a Groovy node per page: a row with `editorFile.uniqueId` set and `editorFile.gone` not `true`, and either
   - live: `reclaimedAt` empty or `openedAt` later than it (the book's one test, the same in SharePoint, Signing and the app), or
   - closed and the document not `locked`. A closed session is **quiet** when `syncedAt > reclaimedAt` (a sync succeeded after the close), `editorFile.spModified` (ISO, parsed with `Instant.parse`) is set and `<= reclaimedAt` (Word had no change since the close), and `syncTriedAt <= syncedAt` (the last try did not fail). Any other closed session is not yet quiet. A closed session whose file changed after the close without new text gets `reclaimedAt` moved up to that change by SharePoint's next successful sync (draft v14), so it can go quiet too. All these fields are written by SharePoint (`6ae5fdc8bd879d1920878b09`).
   After the loop one Groovy node removes duplicates by id and, each group sorted by the later of `syncedAt` and `syncTriedAt` (else `openedAt`), then id, takes in order: all live; then closed not yet quiet; then at most **10** quiet ones whose last sync is over **30 minutes** old; at most **50** in all. A quiet file Word later changed is caught when it comes round, or by Signing before a send.
3. **Calls** `Legal Document | SharePoint` (`6ae5fdc8bd879d1920878b09`) with `{op: "sync", documentId}` for each picked document, one by one, each in its own try/catch; the catch records the current document's id. Then, for each failed id, one narrow update sets only `properties.editorFile.syncTriedAt` (onError CONTINUE), so a failing file goes to the back of the queue and a concurrent open is never overwritten.
4. **Calls** `Legal Document | Word Comments` (`6ae5dd923687116aedc93336`) once with `{op: "sweep"}` (continue on error). Its answer is `{ok, error, deleted, deletedIds}`; a failure only fills `sweepError`.
5. **Sums up** in a last Groovy node (a schedule has no caller, so this is the run's output, read in the run log):

| Field | Type | Notes |
|---|---|---|
| `checked` | integer | documents synced this run (at most 50) |
| `closed` | integer | closed sessions found (not yet quiet + quiet) |
| `unconfirmed` | integer | closed sessions found that are not yet quiet |
| `quiet` | integer | quiet closed sessions found |
| `quietPicked` | integer | quiet sessions sent to sync this run (at most 10) |
| `quietSynced` | integer | of those, not failed |
| `triedStamped` | integer | failed documents given a `syncTriedAt` |
| `stampSkipped` | list of `{documentId, reason}` | stamps not written |
| `synced` | integer | answered `ok: true` |
| `failed` | integer | an error answer or a thrown call |
| `failures` | list of `{documentId, error}` | at most 20 |
| `swept` | integer | the sweep's `deleted` |
| `sweepError` | string | empty when the sweep answered ok |
| `live` | integer | live sessions found (can be over 50) |
| `pages` | integer | pages of 500 read this run |
| `truncated` | boolean | `true` when this run read only one window (`windows > 1`), or the 20-page cap stopped a single-window read with rows left |
| `total` | integer | non-removed documents counted (`-1` when the count gave none) |
| `window`, `windows`, `startPage` | integer | which window this run read, how many there are, its first page |
| `runUserId` | string | `RUN.userId` of this run, so the first deployed run shows what identity a scheduled run carries |

Its only own write is the failure stamp (`editorFile.syncTriedAt`).

## Bounds

- 50 documents synced a run (quiet closed sessions at most 10, and only after 30 minutes); up to 20 pages of 500 rows read a run (10,000). Past that, a clock-rotated window: each row is read once every `windows` runs, so a live session in another window waits up to `5 * windows` minutes.
- The limits and their reasons are recorded on `prd/decisions/dec.2026-11-02.an-editor-session-closes-on-idle.md` (section 11).
- The candidate filter is only `removed != true`: the automation compiler does not know the `editorFile` and `inSharePoint` columns of `legal_document` (it answered `INVALID_FILTER_COLUMN` earlier), so the editor-file test is done in code. Once the compiler sees those columns, the read should add `inSharePoint = true` (set by SharePoint `open`, cleared when the file is gone) so far fewer pages are read.
- Sorting on `editorFile.openedAt` in the store was tried and is ignored (the field is inside an object with no declared sub-fields), so ordering is done in code.
- 2026-11-02 re-check (v5 work): `describe_storage_object` lists `inSharePoint` and `editorFile` as filterable, but the earlier store refusal (`INVALID_FILTER_COLUMN`) was not shown to be lifted, so the filter stays in code. The count read answers `total` (55 on orbit UAT), though the operation's output schema does not declare it (the compiler warns `pill.unknownOutput`; the test run shows it resolves).
- Offset paging over a table that changes during the run can skip or repeat a row at a page edge; a repeat is removed by id, and a skipped live session is picked up by the next run 5 minutes later.

## Identity

Test runs carry `RUN.userId` 87133 (the person who started the test). For the deployed timer, the platform's guide says a scheduled run uses the automation's owner, or the system user `-1` when there is none. The output's `runUserId` shows it on the first deployed run; what a callable child sees from a scheduled parent can be read on that run's child runs.

## How it was tested

- 2026-11-02, draft v5 (window + quiet order): test run `6ae82a3f9ec43c6ee2c29d7d`, COMPLETED: `{checked:5, synced:5, failed:0, live:5, closed:0, unconfirmed:0, quiet:0, quietPicked:0, quietSynced:0, total:55, window:0, windows:1, startPage:0, pages:1, truncated:false, swept:0, sweepError:"no such document", runUserId:"87133"}`. Child SharePoint calls use `version: -1`, which runs its deployed copy (definitionVersion 7; draft is v12) by the platform rule; the child run itself was not opened. The multi-window path and the quiet path were not reached live (55 documents, no closed sessions); proved by code read and a mirror script of the arithmetic (25,000 documents: 3 windows, all 50 pages read in 3 consecutive slots). Best practice 90 (78 of 85).
- 2026-11-02, draft v3: test run `6ae8234efbdd550a9a3bc82f`, 6 picked (all live), all `ok`. The store still refuses `inSharePoint`, `editorFile` and `editorFile.uniqueId` as filter columns (`INVALID_FILTER_COLUMN`), though `describe_storage_object` lists them.
- 2026-11-02, draft v4 (narrow stamp): test run `6ae825402099302ffbf93c1e`, COMPLETED: `{checked:8, synced:8, failed:0, triedStamped:0, live:6, closed:2, swept:0, sweepError:"no such document", truncated:false, pages:1}`. The failure stamp did not run (no sync failed). Best practice 92.

- 2026-11-02, draft v0: test run `6ae81b162099302ffbf861bb`, COMPLETED, 3 live sessions synced, sweep answered `no such document` (deployed Word Comments v17 has no `sweep` yet).
- 2026-11-02, draft v1 (paging): test run `6ae81be317ec564d96c2d997`, COMPLETED. One page: 52 rows, store `hasMore: false`, so the loop stopped after 1 page. 3 live sessions, synced in `syncedAt` order, each `{ok: true, action: "none"}`. Output: `{checked: 3, synced: 3, failed: 0, failures: [], swept: 0, sweepError: "no such document", live: 3, runUserId: "87133", truncated: false, pages: 1}`. The multi-page path and the 20-page cap were not exercised (the tenant has fewer than 500 non-removed documents).
- Best practice: 93 (80 of 85 checks) on v1.
