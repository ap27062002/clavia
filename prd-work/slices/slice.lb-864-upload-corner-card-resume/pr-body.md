## Book ids
slice.lb-864-upload-corner-card-resume

## Path
- [x] short

## Found or missed
Found by the backend developer (Pranshu) on Atlas LB-864, not by the book's own checks. The
Import automation (`6af6f0e9f3a78544d06d173a`, v21 on QA) now answers `status` with no `batch`
with the caller's own running upload (its batch id), and `add-files`' refusal while that upload
runs carries `busyBatch`. Pranshu's two UI asks on the ticket:
1. On the Repository list opening, and after a reload, call `status` with no `batch`, so a card
   still running comes back.
2. When `add-files` answers `busyBatch`, show that upload's card (`status` with that batch) next
   to the message, so Cancel is one click away.

Both are direct readings of `legal-repository-import.r.the-card-shows-on-the-list-only` ("the
card shows again, as it now stands, when they come back to the list") and
`legal-repository-import.add-from-device.r.a-second-upload-while-one-runs`, already `decided`.
Gap row: `rule-differs:legal-repository-import.r.the-card-shows-on-the-list-only.no-status-read-on-open`
(`prd-work/gaps/done/lb-864.json`, joined into `prd-work/gaps/gaps.json`). No `prd/` change: no
rule, decision or field changed shape.

## What changed
- `app/src/data/repositoryImport.ts`: `StatusAnswer.batch` (status with no `batch` → the
  caller's running upload, parsed from the server's `batch`); `AddFilesRefusal.busyBatch` on an
  add-files refusal; `ImportParsed<T, R>` widened with an optional refusal type parameter so
  `AddFilesResult` can carry it without weakening `retry`'s own refusal type.
- `app/src/clavia/repository/RepositoryUploads.tsx`: the mount effect (today only reading
  `sources`) now also seeds a corner card from `status().batch` when nothing is already running
  on this tab, for the open and the reload case. `choose`'s `onAdded` now reads
  `answer.busyBatch` on a refusal: it shows the refusal's message (as before) and switches that
  same card's `batch`/`phase` to the busy upload, so the existing 3 s poll and Cancel reach it.
  The batch's closing `phase` (on `sendInParts` settling) now also respects a card a refusal
  already pointed at another batch, instead of always falling back to "done".
- `app/src/clavia/repository/UploadCornerCard.tsx`: the processing card's title now falls back to
  `status?.total` when the card has no local file count of its own yet (a resumed or
  busyBatch-switched card).
- Tests: `repositoryImport.test.ts` (unit, `parseStatus`'s `batch`, `parseAddFiles`'s
  `busyBatch`); new `RepositoryListScreen.resume-upload.dom.test.ts` (mounts the real
  `RepositoryUploadsProvider` and corner card; status-with-no-batch resuming a running upload,
  shows no card when nothing runs, and add-files refused with `busyBatch` switching the card and
  reaching the other batch's Cancel).

## Regression check
`calls.addFiles`/`calls.status` (the two calls touched) are used only from
`RepositoryUploads.tsx`'s `UploadEngine` — the Repository list's one upload provider; no other
screen or automation calls them. `UploadCornerCard`'s title line is drawn from this same
`UploadBatch` by `RepositoryListScreen.tsx` alone (`UploadCornerCard` import, `uploads?.card`).
Checked and passing:
- every existing `UploadCornerCard.test.ts` case (title, Cancel, polling, finished card, Upload
  details) — the `status?.total` fallback does not change any case where `status.total` already
  equals `b.n` (every existing fixture sets them equal).
- every existing `repositoryImport.test.ts` case — `partLines`, `sendInParts`, `finishedOf`, etc.
  all still take the same answer shape; `AddFilesResult`'s extra `busyBatch` field is optional.
- the Repository list's own dom tests (`RepositoryListScreen.loading.dom.test.ts`) — unaffected;
  they never mount the uploads provider.

## How tested
- `cd app && bunx tsc -b` — clean.
- `bunx vitest run src/data src/clavia/repository src/clavia/shared` — all passing.
- `bunx vitest run` (full suite) — 2 failures, both in `docxView`/`wordFidelity` timing tests
  (`loadDocx refuses a file that inflates past the limits...`, `four times the tabs take about
  four times as long...`); re-run alone (`bunx vitest run src/clavia/shared/docxView`) and both
  pass — the documented flaky set, unrelated to this change.
- `bunx oxlint` on every touched file — clean.
- Fail-before / pass-after: before this change, `parseStatus` dropped the server's `batch` and
  `parseAddFiles`'s refusal dropped `busyBatch`, and `UploadEngine`'s mount effect never seeded a
  card from a running batch — the new unit tests and the new dom test fail against that code and
  pass against this PR's.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
