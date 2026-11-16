---
slice: slice.legal-repository-import-add-from-connection
kind: cases
status: draft
---

# Cases this slice touches

add-from-connection.md already carries every case this build needs, each `status: decided`
before this slice started (see chg.md for the one open exception):

| case | rule / example | this PR |
|---|---|---|
| outside (Microsoft's own picker, signed in already) | r.the-picker-opens-on-the-company-connection | the picker opens on the person's own SharePoint connection instead (o.01, questions.md q.01) |
| same-time (two people pick the same file) | x.two-people-pick-one-file | unchanged: the import pipeline (add-files, one batch per pick) is the same one add-from-device already uses |
| bad-input (a folder with other file types inside) | r.what-a-folders-other-files-show, x.a-folder-of-three | built: repositorySharePoint.ts's `acceptedMetas` filters one level in, counts the rest as `skipped` |
| empty-input (Cancel) | r.cancel-adds-nothing, x.cancelled-picker | unchanged: SharePointPicker's own close/Cancel calls `onClose`, no `onFiles` |
| deleted-link / call-fails (a file removed at the source, or the connection refuses) | r.a-file-that-cannot-be-copied, x.a-file-removed-in-sharepoint | built: `downloadAccepted` keeps a failed download apart (`failed`), the rest go on; shown as Not added, Could not be read through the same `localLine(..., SEND_FAILED)` add-from-device already uses |
| input-while-busy (a second upload while one runs) | add-from-device.r.a-second-upload-while-one-runs (shared rule) | unchanged: `RepositoryUploads.tsx`'s `start` refuses a second choice while the corner card is not `done`, for every source |

No case on this page needed a new decision; the one open point (connection source) is not a
"case" of the action, it is who the picker signs in as, which is why it is a question
(questions.md), not a cases.md row.
