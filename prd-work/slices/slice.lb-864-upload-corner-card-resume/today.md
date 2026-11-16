---
slice: slice.lb-864-upload-corner-card-resume
kind: today
from: ticket
book: prd
as_built: same as book
status: draft
slice_kind: feature
---

# Today: the corner card only ever came from a choice made on this tab

The code was read on branch fix/lb-864-upload-card-resume, merge base origin/main fd0900d5.

## 1. The ask
> Atlas LB-864, Pranshu (backend dev, Import automation 6af6f0e9f3a78544d06d173a v21 on QA):
> 1. "when the Repository list opens, and after a reload, call status with no batch, so a card
>    still running comes back."
> 2. "When add-files answers busyBatch, show that upload's card (status with that batch) next
>    to the message, so Cancel is one click away."

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-repository-import.r.the-card-shows-on-the-list-only.no-status-read-on-open | rule-differs | legal-repository-import.r.the-card-shows-on-the-list-only | the corner card only ever came from a choice made in this tab's own UploadEngine state; its mount effect called `status` with no `batch` only to read `sources`, so a reload, or a second tab, while the person's own upload kept running elsewhere showed no card, and an `add-files` refusal while that same upload ran gave no way back to it |

## 2. Code read
| file | what it does here |
|---|---|
| fe:data/repositoryImport.ts | `parseStatus` dropped the server's `batch` (the caller's own running upload, when `status` is called with no `batch`); `parseAddFiles`'s refusal branch dropped the server's `busyBatch` (the other upload's batch) |
| fe:clavia/repository/RepositoryUploads.tsx | `UploadEngine`'s mount effect called `calls.status()` only for `sources`; `choose`'s `onAdded` set `error` on an add-files refusal and never read `busyBatch`; the batch's closing `phase` came only from `sendInParts`' own returned batch, never from a batch a refusal might have switched the card to |
| fe:clavia/repository/UploadCornerCard.tsx | the processing card's title read `b.n` only, with no fallback to a status answer's `total` for a card that starts with no local file count of its own |

## 3. What the code does now
| id | claim | book id | agree |
|---|---|---|---|
| t.01 | `StatusAnswer.batch` and `AddFilesRefusal.busyBatch` are parsed from the server's answer (repositoryImport.ts) | legal-repository-import.r.the-card-shows-on-the-list-only | yes |
| t.02 | `UploadEngine`'s mount effect seeds the corner with a card for `status().batch` when one is running and nothing is already in progress on this tab, so it shows on open and after a reload | legal-repository-import.r.the-card-shows-on-the-list-only | yes |
| t.03 | an `add-files` refusal carrying `busyBatch` shows the refusal message and switches that same card to the busy batch (polling, Cancel), instead of leaving a card for files that were never added | legal-repository-import.add-from-device.r.a-second-upload-while-one-runs | yes |

## 4. Already true?
Answer: no — before this change, `status`'s mount read discarded `batch`, and add-files'
refusal discarded `busyBatch`; neither UI ask was met.

## 5. Open points
None: both of Pranshu's UI asks are direct readings of the backend's new answer shape and the
already-decided `legal-repository-import.r.the-card-shows-on-the-list-only` rule ("the card shows
again, as it now stands, when they come back to the list"); no one-way door is touched (no new
stored field, no message to a real person, no permission change).
