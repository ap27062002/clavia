---
slice: slice.repository-upload-progress-close
kind: today-check
checker: today-checker-repo-upload
made_at: 2026-11-14T07:20:31Z
status: done
---

# Today check: Close on the upload progress card

Sample from `check.py --sample`: t.04, t.05, t.06, t.07, t.09 (5 of 9 claims). Read at commit 20a47aad.

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.04 | yes | yes | yes | poll(): when answer.done, failedAny = summaryGroups(...).length > 0; if at.hidden && !failedAny -> finish (card removed, ack) and return, so it never shows again; book r.progress-is-one-card-per-batch says "the card with its summary comes back when the batch finishes", so agree no is right |
| t.05 | yes | yes | yes | close(): phase done -> finish(key, b.batch), which filters the batch out, deletes kept Files and fails, and calls calls.ack(batch) when a batch id exists; skip is the same close in the api |
| t.06 | yes | yes | yes | Close's onClick is gone(() => api.close(b.key)), which runs onGone after; RepositoryListScreen passes onGone={() => uploadRef.current?.focus()} and uploadRef is the Upload button; it fires on a hide too; retry.r.focus-after-a-retry names only Retry, Retry all and Skip, so not-in-book stands |
| t.07 | yes | yes | yes | Shell.tsx wraps the Outlet in RepositoryUploadsProvider, which mounts UploadEngine once wanted, so batches and the 3 s poll outlive the list page; UploadCards is rendered only in RepositoryListScreen ConnectedList |
| t.09 | yes | yes | yes | STATUS_FAILS_ALLOWED = 5; fails counted per key and cleared on any good read, so five in a row; at 5 a non-retrying batch gets phase done, hidden false, error drawn role=alert, polling stops (watched only checking/retrying); Close on phase done -> finish; a retrying batch is finished with a toast instead, but its card is never drawn |
