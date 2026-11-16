---
slice: slice.lb-864-upload-corner-card-resume
kind: finders
finder: code
---

# Code touched by this slice

| file | why |
|---|---|
| app/src/data/repositoryImport.ts | `StatusAnswer.batch` (status with no `batch`: the caller's running upload) and `AddFilesRefusal`/`AddFilesResult` (`busyBatch` on a refusal); `ImportParsed` widened to carry an optional refusal type so `busyBatch` type-checks without weakening `retry`'s refusal |
| app/src/data/repositoryImport.test.ts | unit tests for `parseStatus`'s `batch` and `parseAddFiles`'s `busyBatch` |
| app/src/clavia/repository/RepositoryUploads.tsx | the mount effect seeds a resumed card from `status().batch`; `choose`'s `onAdded` switches the card to `answer.busyBatch` on a refusal; the batch's closing `phase` now also follows a card whose `batch` a refusal already set |
| app/src/clavia/repository/UploadCornerCard.tsx | the processing card's title falls back to `b.status?.total` so a resumed or switched card (no local file count of its own yet) shows the right count as soon as a status read lands |
| app/src/clavia/repository/RepositoryListScreen.resume-upload.dom.test.ts | new dom test: mounts the real `RepositoryUploadsProvider` and corner card; status with no batch answering a running batch shows the card with Cancel; status answering nothing running shows no card; add-files refused with `busyBatch` shows the message and switches the card to that batch (Cancel reaches it) |

No backend, automation or object change: the backend (Import automation v21) already shipped
`batch` and `busyBatch` on QA (Pranshu). No `prd/` change: both book rules this slice follows
were already `decided` (`legal-repository-import.r.the-card-shows-on-the-list-only`,
`legal-repository-import.add-from-device.r.a-second-upload-while-one-runs`).
