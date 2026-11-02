---
nebula: 3
slug: "legal-document-editor-sync"
name: "Legal Document | Editor Sync"
summary: "Scheduled automation, every 5 minutes: pages through non-removed legal documents (500 a page, at most 20 pages), calls Legal Document | SharePoint op sync for each live Word session and each closed, not-gone session of an unlocked document (at most 50 a run, least recently synced or tried first), stamps a failed one's try time, then calls Legal Document | Word Comments op sweep once."
entities: [{"kind":"automation","name":"Legal Document | Editor Sync"}]
planIds: []
updatedAt: "2026-11-02T00:00:00.000Z"
---
Automation id `6ae81b0ba34aee0d4eefa93d`, saved version 4, **not deployed** (a reviewer runs first; the user approves the deploy). Linked to the Legal Brain solution (`e_6ad809ea14919005cd488483`); read back with `solution locate --link` on 2026-11-02 (`in-this-solution`). Export: `backend/entities/WORKFLOW_DEFINITION/6ae81b0ba34aee0d4eefa93d_4.json`.

## Book

- Rule: `legal-document.reclaim-as-version.r.a-closed-or-idle-session-becomes-a-version` (prd/part-4-requests/legal-document/reclaim-as-version.md).
- Decisions: `dec.2026-11-02.an-editor-session-closes-on-idle` (a 5-minute timer; sync closes an idle session),
  `dec.2026-11-02.download-copies-are-swept-after-a-day` (the sweep),
  `dec.2026-11-02.editor-sync-runs-for-the-timer-or-a-caller-who-may-act` (the timer runs with no signed-in person).

## Trigger

Schedule, `INTERVAL` every 5 minutes, `sequential: true` (a run waits up to 10 minutes for the one before it to finish, so two runs never sync the same document at once). The schedule only fires once the automation is deployed.

## What it does

1. **Pages through** every `legal_document` row with `removed != true` (a missing `removed` counts as not removed), projected to `editorFile` and `removed`, sorted by `cTm` then `id` so pages are stable. A while loop reads pages of 500 (offset +500 each time) until a short page (or the store's `hasMore` is false), with a hard cap of **20 pages (10,000 rows)**. If the cap is hit while more rows remain, the output says `truncated: true`.
2. **Picks**, in a Groovy node per page: a row with `editorFile.uniqueId` set and `editorFile.gone` not `true`, and either
   - live: `reclaimedAt` empty or `openedAt` later than it (the book's one test, the same in SharePoint, Signing and the app), or
   - closed and the document not `locked`: read so text typed in Word after an idle close is pulled (SharePoint then re-opens the session).
   After the loop one Groovy node removes duplicates by id, sorts by the later of `editorFile.syncedAt` and `editorFile.syncTriedAt` (else `openedAt`), then id, ascending, and takes the first 50. SharePoint stamps `syncedAt` on every sync, so every candidate is reached over successive runs.
3. **Calls** `Legal Document | SharePoint` (`6ae5fdc8bd879d1920878b09`) with `{op: "sync", documentId}` for each picked document, one by one, each in its own try/catch; the catch records the current document's id. Then, for each failed id, one narrow update sets only `properties.editorFile.syncTriedAt` (onError CONTINUE), so a failing file goes to the back of the queue and a concurrent open is never overwritten.
4. **Calls** `Legal Document | Word Comments` (`6ae5dd923687116aedc93336`) once with `{op: "sweep"}` (continue on error). Its answer is `{ok, error, deleted, deletedIds}`; a failure only fills `sweepError`.
5. **Sums up** in a last Groovy node (a schedule has no caller, so this is the run's output, read in the run log):

| Field | Type | Notes |
|---|---|---|
| `checked` | integer | documents synced this run (at most 50) |
| `closed` | integer | of them, closed sessions read for later edits |
| `triedStamped` | integer | failed documents given a `syncTriedAt` |
| `stampSkipped` | list of `{documentId, reason}` | stamps not written |
| `synced` | integer | answered `ok: true` |
| `failed` | integer | an error answer or a thrown call |
| `failures` | list of `{documentId, error}` | at most 20 |
| `swept` | integer | the sweep's `deleted` |
| `sweepError` | string | empty when the sweep answered ok |
| `live` | integer | live sessions found (can be over 50) |
| `pages` | integer | pages of 500 read this run |
| `truncated` | boolean | `true` when the 20-page cap stopped the read with rows left |
| `runUserId` | string | `RUN.userId` of this run, so the first deployed run shows what identity a scheduled run carries |

Its only own write is the failure stamp (`editorFile.syncTriedAt`).

## Bounds

- 50 documents synced a run; up to 20 pages of 500 candidate rows read (10,000). Past that the run says `truncated: true`; raise the cap or narrow the filter then.
- The limits and their reasons are recorded on `prd/decisions/dec.2026-11-02.an-editor-session-closes-on-idle.md` (section 11).
- The candidate filter is only `removed != true`: the automation compiler does not know the `editorFile` and `inSharePoint` columns of `legal_document` (it answered `INVALID_FILTER_COLUMN` earlier), so the editor-file test is done in code. Once the compiler sees those columns, the read should add `inSharePoint = true` (set by SharePoint `open`, cleared when the file is gone) so far fewer pages are read.
- Sorting on `editorFile.openedAt` in the store was tried and is ignored (the field is inside an object with no declared sub-fields), so ordering is done in code.
- Offset paging over a table that changes during the run can skip or repeat a row at a page edge; a repeat is removed by id, and a skipped live session is picked up by the next run 5 minutes later.

## Identity

Test runs carry `RUN.userId` 87133 (the person who started the test). For the deployed timer, the platform's guide says a scheduled run uses the automation's owner, or the system user `-1` when there is none. The output's `runUserId` shows it on the first deployed run; what a callable child sees from a scheduled parent can be read on that run's child runs.

## How it was tested

- 2026-11-02, draft v3: test run `6ae8234efbdd550a9a3bc82f`, 6 picked (all live), all `ok`. The store still refuses `inSharePoint`, `editorFile` and `editorFile.uniqueId` as filter columns (`INVALID_FILTER_COLUMN`), though `describe_storage_object` lists them.
- 2026-11-02, draft v4 (narrow stamp): test run `6ae825402099302ffbf93c1e`, COMPLETED: `{checked:8, synced:8, failed:0, triedStamped:0, live:6, closed:2, swept:0, sweepError:"no such document", truncated:false, pages:1}`. The failure stamp did not run (no sync failed). Best practice 92.

- 2026-11-02, draft v0: test run `6ae81b162099302ffbf861bb`, COMPLETED, 3 live sessions synced, sweep answered `no such document` (deployed Word Comments v17 has no `sweep` yet).
- 2026-11-02, draft v1 (paging): test run `6ae81be317ec564d96c2d997`, COMPLETED. One page: 52 rows, store `hasMore: false`, so the loop stopped after 1 page. 3 live sessions, synced in `syncedAt` order, each `{ok: true, action: "none"}`. Output: `{checked: 3, synced: 3, failed: 0, failures: [], swept: 0, sweepError: "no such document", live: 3, runUserId: "87133", truncated: false, pages: 1}`. The multi-page path and the 20-page cap were not exercised (the tenant has fewer than 500 non-removed documents).
- Best practice: 93 (80 of 85 checks) on v1.
