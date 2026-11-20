---
slice: slice.legal-repository-import-upload-card-hides-and-notifies
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb-906-card
made_at: 2026-11-19T07:10:38Z
status: draft
slice_kind: feature
book_change: chg.2026-11-18.repository-upload-together-and-notice
skill_version: git:746d10f06 files:882d9a07
---

# Today: the upload card's ×, the upload notice, and Upload details' new layout

Read on branch fix/lb-906-design-18nov (worktree lb-906-design, HEAD 508bd125), on 19 Nov 2026. The card,
Upload details and their state are all in the browser (app/src); Legal Repository | Import v13 only
answers the status the card draws. Today the running card has no ×, nothing draws an upload notice,
the time-left line still ends "· We'll notify you when it's done", and Upload details lists the files
in process first, all of them, with no marks on the reason headings. Its one fixed height and its
scrolling body are already built. The finished card's all-added icon is drawn white on white.

## 1. The ask
> Atlas LB-906 (Hitansh Chandra, 18 Nov; design agreed and booked by PR #791, decisions dec.2026-11-18.upload-card-hides-and-notifies and dec.2026-11-18.files-appear-together-at-the-end): build the upload corner card and Upload details as booked: a round × on the running card that hides it (tooltip "Close. We'll notify once completed"); time-left line only "About N min left" / "Less than a minute left"; Show progress 11.5px #6B6862; Cancel border #E8E4DF; finished all-added icon a solid green circle with a white tick; Upload details fixed height, content centred when short, scroll inside; while running at most 5 files then "View all N files" / "Show fewer"; failures above the files being checked with an "Uploading · N files" label; subtitle "N files upload in process · M failed"; reason marks (Not signed by all parties red ×, Could not be read amber !); a top-right "Upload process completed · Check status" notice when an upload ends on another page or with the card hidden. Rules: legal-repository-import r.progress-is-one-card-per-batch, r.hiding-the-card, r.the-card-shows-on-the-list-only, r.the-upload-notice, r.the-failed-files-summary-words, r.the-finished-card, plus the screen rows of screen.repository-upload-progress, screen.repository-upload-details and screen.repository-upload-notice in prd/screens/part-6-vault.md.

| gap id | kind | book id | code does |
|---|---|---|---|
| n/a: a request, no gap rows | n/a | n/a | n/a |

Seeds given to find_touched.py: legal-repository-import.r.progress-is-one-card-per-batch, legal-repository-import.r.hiding-the-card, legal-repository-import.r.the-card-shows-on-the-list-only, legal-repository-import.r.the-upload-notice, legal-repository-import.r.the-failed-files-summary-words, legal-repository-import.r.the-finished-card, screen.repository-upload-progress, screen.repository-upload-details, screen.repository-upload-notice, screen.repository-upload-progress.hide, screen.repository-upload-progress.cancel, screen.repository-upload-progress.show-progress, screen.repository-upload-progress.view-details, screen.repository-upload-progress.close, screen.repository-upload-details.view-all, screen.repository-upload-details.reason, screen.repository-upload-details.close, screen.repository-upload-notice.status, screen.repository-upload-notice.close, legal-repository-import.add-from-device, legal-repository-import.add-from-connection, legal-repository-import.retry.

The first run with the six rule seeds only found 7 rows and 0 code files; this run, with the screens, their controls and the three actions that start or rerun a batch, found 114 rows and 44 code files (3 in app/src). The card's own files are not named by any seed's source, so they are added by the reader in section 3.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| kind.legal-repository-source.device-upload | part-6-vault/kinds-legal-repository-source.md | not touched | a source kind; it names an action, not the card | n/a: nothing the slice changes |
| kind.legal-repository-source.google-drive | part-6-vault/kinds-legal-repository-source.md | not touched | a source kind; it names an action, not the card | n/a: nothing the slice changes |
| kind.legal-repository-source.sharepoint | part-6-vault/kinds-legal-repository-source.md | not touched | a source kind; it names an action, not the card | n/a: nothing the slice changes |
| legal-repository-import | part-6-vault/legal-repository-import/00-about.md | reads | the thing whose card, window and notice the slice draws | t.04, t.05 |
| legal-repository-import.add-from-connection | part-6-vault/legal-repository-import/add-from-connection.md | reads | starts a batch through the same card (Importing N files from <source>) | t.04 |
| legal-repository-import.add-from-connection.k.call-fails | part-6-vault/legal-repository-import/add-from-connection.md | not touched | a case row of a seed action; the card, window and notice change none of its answers | n/a: nothing the slice changes |
| legal-repository-import.add-from-connection.k.copy | part-6-vault/legal-repository-import/add-from-connection.md | not touched | a case row of a seed action; the card, window and notice change none of its answers | n/a: nothing the slice changes |
| legal-repository-import.add-from-connection.k.deleted-link | part-6-vault/legal-repository-import/add-from-connection.md | not touched | a case row of a seed action; the card, window and notice change none of its answers | n/a: nothing the slice changes |
| legal-repository-import.add-from-connection.k.empty-input | part-6-vault/legal-repository-import/add-from-connection.md | not touched | a case row of a seed action; the card, window and notice change none of its answers | n/a: nothing the slice changes |
| legal-repository-import.add-from-connection.k.input-while-busy | part-6-vault/legal-repository-import/add-from-connection.md | not touched | a case row of a seed action; the card, window and notice change none of its answers | n/a: nothing the slice changes |
| legal-repository-import.add-from-connection.k.outside | part-6-vault/legal-repository-import/add-from-connection.md | not touched | a case row of a seed action; the card, window and notice change none of its answers | n/a: nothing the slice changes |
| legal-repository-import.add-from-connection.k.outside-value | part-6-vault/legal-repository-import/add-from-connection.md | not touched | a case row of a seed action; the card, window and notice change none of its answers | n/a: nothing the slice changes |
| legal-repository-import.add-from-connection.k.part-done | part-6-vault/legal-repository-import/add-from-connection.md | not touched | a case row of a seed action; the card, window and notice change none of its answers | n/a: nothing the slice changes |
| legal-repository-import.add-from-connection.k.same-time | part-6-vault/legal-repository-import/add-from-connection.md | not touched | a case row of a seed action; the card, window and notice change none of its answers | n/a: nothing the slice changes |
| legal-repository-import.add-from-connection.k.server-check | part-6-vault/legal-repository-import/add-from-connection.md | not touched | a case row of a seed action; the card, window and notice change none of its answers | n/a: nothing the slice changes |
| legal-repository-import.add-from-connection.k.time | part-6-vault/legal-repository-import/add-from-connection.md | not touched | a case row of a seed action; the card, window and notice change none of its answers | n/a: nothing the slice changes |
| legal-repository-import.add-from-connection.k.who-may | part-6-vault/legal-repository-import/add-from-connection.md | not touched | a case row of a seed action; the card, window and notice change none of its answers | n/a: nothing the slice changes |
| legal-repository-import.add-from-connection.r.a-file-that-cannot-be-copied | part-6-vault/legal-repository-import/add-from-connection.md | not touched | a rule of a seed action that the card, window and notice do not change | n/a: nothing the slice changes |
| legal-repository-import.add-from-connection.r.cancel-adds-nothing | part-6-vault/legal-repository-import/add-from-connection.md | not touched | cancelling the picker makes no import and starts no batch, so no card or notice | n/a: nothing the slice changes |
| legal-repository-import.add-from-connection.r.confirm-copies-each-accepted-file-in | part-6-vault/legal-repository-import/add-from-connection.md | not touched | a rule of a seed action that the card, window and notice do not change | n/a: nothing the slice changes |
| legal-repository-import.add-from-connection.r.the-picker-opens-on-the-company-connection | part-6-vault/legal-repository-import/add-from-connection.md | not touched | a rule of a seed action that the card, window and notice do not change | n/a: nothing the slice changes |
| legal-repository-import.add-from-connection.r.what-a-folders-other-files-show | part-6-vault/legal-repository-import/add-from-connection.md | not touched | a rule of a seed action that the card, window and notice do not change | n/a: nothing the slice changes |
| legal-repository-import.add-from-connection.t.google-drive | part-6-vault/legal-repository-import/add-from-connection.md | not touched | screen words of a seed action that this slice does not change | n/a: nothing the slice changes |
| legal-repository-import.add-from-connection.t.sharepoint | part-6-vault/legal-repository-import/add-from-connection.md | not touched | screen words of a seed action that this slice does not change | n/a: nothing the slice changes |
| legal-repository-import.add-from-connection.t.started | part-6-vault/legal-repository-import/add-from-connection.md | not touched | screen words of a seed action that this slice does not change | n/a: nothing the slice changes |
| legal-repository-import.add-from-connection~legal-repository-import.l.started-by | part-6-vault/legal-repository-import/add-from-connection.md | not touched | a link the slice does not change | n/a: nothing the slice changes |
| legal-repository-import.add-from-device | part-6-vault/legal-repository-import/add-from-device.md | reads | starts a batch, and so the card the × hides and the notice follows | t.04, t.05 |
| legal-repository-import.add-from-device.k.call-fails | part-6-vault/legal-repository-import/add-from-device.md | not touched | a case row of a seed action; the card, window and notice change none of its answers | n/a: nothing the slice changes |
| legal-repository-import.add-from-device.k.copy | part-6-vault/legal-repository-import/add-from-device.md | not touched | a case row of a seed action; the card, window and notice change none of its answers | n/a: nothing the slice changes |
| legal-repository-import.add-from-device.k.deleted-link | part-6-vault/legal-repository-import/add-from-device.md | not touched | a case row of a seed action; the card, window and notice change none of its answers | n/a: nothing the slice changes |
| legal-repository-import.add-from-device.k.empty-input | part-6-vault/legal-repository-import/add-from-device.md | not touched | a case row of a seed action; the card, window and notice change none of its answers | n/a: nothing the slice changes |
| legal-repository-import.add-from-device.k.input-while-busy | part-6-vault/legal-repository-import/add-from-device.md | not touched | a case row of a seed action; the card, window and notice change none of its answers | n/a: nothing the slice changes |
| legal-repository-import.add-from-device.k.outside | part-6-vault/legal-repository-import/add-from-device.md | not touched | a case row of a seed action; the card, window and notice change none of its answers | n/a: nothing the slice changes |
| legal-repository-import.add-from-device.k.part-done | part-6-vault/legal-repository-import/add-from-device.md | not touched | a case row of a seed action; the card, window and notice change none of its answers | n/a: nothing the slice changes |
| legal-repository-import.add-from-device.k.same-time | part-6-vault/legal-repository-import/add-from-device.md | not touched | a case row of a seed action; the card, window and notice change none of its answers | n/a: nothing the slice changes |
| legal-repository-import.add-from-device.k.server-check | part-6-vault/legal-repository-import/add-from-device.md | not touched | a case row of a seed action; the card, window and notice change none of its answers | n/a: nothing the slice changes |
| legal-repository-import.add-from-device.k.time | part-6-vault/legal-repository-import/add-from-device.md | not touched | a case row of a seed action; the card, window and notice change none of its answers | n/a: nothing the slice changes |
| legal-repository-import.add-from-device.k.who-may | part-6-vault/legal-repository-import/add-from-device.md | not touched | a case row of a seed action; the card, window and notice change none of its answers | n/a: nothing the slice changes |
| legal-repository-import.add-from-device.r.a-second-upload-while-one-runs | part-6-vault/legal-repository-import/add-from-device.md | not touched | a rule of a seed action that the card, window and notice do not change | n/a: nothing the slice changes |
| legal-repository-import.add-from-device.r.each-chosen-file-becomes-an-import | part-6-vault/legal-repository-import/add-from-device.md | not touched | a rule of a seed action that the card, window and notice do not change | n/a: nothing the slice changes |
| legal-repository-import.add-from-device.r.leaving-while-files-are-sent | part-6-vault/legal-repository-import/add-from-device.md | not touched | a rule of a seed action that the card, window and notice do not change | n/a: nothing the slice changes |
| legal-repository-import.add-from-device.r.one-file-reads-uploading-1-file | part-6-vault/legal-repository-import/add-from-device.md | not touched | a rule of a seed action that the card, window and notice do not change | n/a: nothing the slice changes |
| legal-repository-import.add-from-device.r.the-start-message | part-6-vault/legal-repository-import/add-from-device.md | not touched | a rule of a seed action that the card, window and notice do not change | n/a: nothing the slice changes |
| legal-repository-import.add-from-device.t.started-one | part-6-vault/legal-repository-import/add-from-device.md | not touched | screen words of a seed action that this slice does not change | n/a: nothing the slice changes |
| legal-repository-import.add-from-device.t.upload-files | part-6-vault/legal-repository-import/add-from-device.md | not touched | screen words of a seed action that this slice does not change | n/a: nothing the slice changes |
| legal-repository-import.add-from-device~legal-repository-import.l.started-by | part-6-vault/legal-repository-import/add-from-device.md | not touched | a link the slice does not change | n/a: nothing the slice changes |
| legal-repository-import.c.accepted-type | part-6-vault/legal-repository-import/00-about.md | not touched | a check condition; the slice does not change the checks | n/a: nothing the slice changes |
| legal-repository-import.c.readable | part-6-vault/legal-repository-import/00-about.md | not touched | a check condition; the slice does not change the checks | n/a: nothing the slice changes |
| legal-repository-import.c.signed-by-all | part-6-vault/legal-repository-import/00-about.md | not touched | a check condition; the slice does not change the checks | n/a: nothing the slice changes |
| legal-repository-import.history.none | part-6-vault/legal-repository-import/00-about.md | not touched | no history row; the slice writes none | n/a: nothing the slice changes |
| legal-repository-import.keep.until-checked-then-with-its-document | part-6-vault/legal-repository-import/00-about.md | reads | the Timer sweeps a file stuck a day, which can end a batch (h.01) | t.05 |
| legal-repository-import.l.document | part-6-vault/legal-repository-import/00-about.md | not touched | a link the slice does not change | n/a: nothing the slice changes |
| legal-repository-import.l.envelope | part-6-vault/legal-repository-import/00-about.md | not touched | a link the slice does not change | n/a: nothing the slice changes |
| legal-repository-import.l.started-by | part-6-vault/legal-repository-import/00-about.md | reads | the uploader the card and notice belong to; cleared at the batch's end, so the notice stays in the page | t.05 |
| legal-repository-import.r.hiding-the-card | part-6-vault/legal-repository-import/00-about.md | changes | the × hides the card until the batch ends; not built | t.03 |
| legal-repository-import.r.progress-is-one-card-per-batch | part-6-vault/legal-repository-import/00-about.md | changes | the running card: time-left words, the round × and its tooltip | t.01, t.02, t.03 |
| legal-repository-import.r.the-card-shows-on-the-list-only | part-6-vault/legal-repository-import/00-about.md | changes | the card on the list only, unless hidden; and what counts as a page of the app | t.03, t.04, t.07 |
| legal-repository-import.r.the-failed-files-summary-words | part-6-vault/legal-repository-import/00-about.md | changes | Upload details: fixed height, centred, failures first, five then View all, label, subtitle, marks | t.08, t.09, t.10, t.11, t.12, t.13, t.14, t.15, t.16, t.17 |
| legal-repository-import.r.the-finished-card | part-6-vault/legal-repository-import/00-about.md | changes | the all-added tick the card must show | t.17, t.18, t.21 |
| legal-repository-import.r.the-upload-notice | part-6-vault/legal-repository-import/00-about.md | changes | the top-right notice when a batch ends out of the card's sight; not built | t.05, t.06, t.23 |
| legal-repository-import.retry | part-6-vault/legal-repository-import/retry.md | reads | a footer Retry run is a batch of its own on the same card, so the × and the notice apply to it | t.22 |
| legal-repository-import.retry.k.call-fails | part-6-vault/legal-repository-import/retry.md | not touched | a case row of a seed action; the card, window and notice change none of its answers | n/a: nothing the slice changes |
| legal-repository-import.retry.k.changed-while-open | part-6-vault/legal-repository-import/retry.md | not touched | a case row of a seed action; the card, window and notice change none of its answers | n/a: nothing the slice changes |
| legal-repository-import.retry.k.copy | part-6-vault/legal-repository-import/retry.md | not touched | a case row of a seed action; the card, window and notice change none of its answers | n/a: nothing the slice changes |
| legal-repository-import.retry.k.deleted-link | part-6-vault/legal-repository-import/retry.md | not touched | a case row of a seed action; the card, window and notice change none of its answers | n/a: nothing the slice changes |
| legal-repository-import.retry.k.empty-input | part-6-vault/legal-repository-import/retry.md | not touched | a case row of a seed action; the card, window and notice change none of its answers | n/a: nothing the slice changes |
| legal-repository-import.retry.k.input-while-busy | part-6-vault/legal-repository-import/retry.md | not touched | a case row of a seed action; the card, window and notice change none of its answers | n/a: nothing the slice changes |
| legal-repository-import.retry.k.outside | part-6-vault/legal-repository-import/retry.md | not touched | a case row of a seed action; the card, window and notice change none of its answers | n/a: nothing the slice changes |
| legal-repository-import.retry.k.outside-must-not-hold | part-6-vault/legal-repository-import/retry.md | not touched | a case row of a seed action; the card, window and notice change none of its answers | n/a: nothing the slice changes |
| legal-repository-import.retry.k.outside-value | part-6-vault/legal-repository-import/retry.md | not touched | a case row of a seed action; the card, window and notice change none of its answers | n/a: nothing the slice changes |
| legal-repository-import.retry.k.part-done | part-6-vault/legal-repository-import/retry.md | not touched | a case row of a seed action; the card, window and notice change none of its answers | n/a: nothing the slice changes |
| legal-repository-import.retry.k.same-time | part-6-vault/legal-repository-import/retry.md | not touched | a case row of a seed action; the card, window and notice change none of its answers | n/a: nothing the slice changes |
| legal-repository-import.retry.k.server-check | part-6-vault/legal-repository-import/retry.md | not touched | a case row of a seed action; the card, window and notice change none of its answers | n/a: nothing the slice changes |
| legal-repository-import.retry.k.time | part-6-vault/legal-repository-import/retry.md | not touched | a case row of a seed action; the card, window and notice change none of its answers | n/a: nothing the slice changes |
| legal-repository-import.retry.k.who-may | part-6-vault/legal-repository-import/retry.md | not touched | a case row of a seed action; the card, window and notice change none of its answers | n/a: nothing the slice changes |
| legal-repository-import.retry.r.a-reason-retry | part-6-vault/legal-repository-import/retry.md | not touched | a rule of a seed action that the card, window and notice do not change | n/a: nothing the slice changes |
| legal-repository-import.retry.r.a-retry-that-fails-again | part-6-vault/legal-repository-import/retry.md | not touched | a rule of a seed action that the card, window and notice do not change | n/a: nothing the slice changes |
| legal-repository-import.retry.r.a-second-press-starts-nothing | part-6-vault/legal-repository-import/retry.md | not touched | a rule of a seed action that the card, window and notice do not change | n/a: nothing the slice changes |
| legal-repository-import.retry.r.focus-after-a-retry | part-6-vault/legal-repository-import/retry.md | not touched | a rule of a seed action that the card, window and notice do not change | n/a: nothing the slice changes |
| legal-repository-import.retry.r.no-retry-for-a-file-not-signed | part-6-vault/legal-repository-import/retry.md | not touched | a rule of a seed action that the card, window and notice do not change | n/a: nothing the slice changes |
| legal-repository-import.retry.r.one-file-in-the-window | part-6-vault/legal-repository-import/retry.md | not touched | a rule of a seed action that the card, window and notice do not change | n/a: nothing the slice changes |
| legal-repository-import.retry.r.only-the-uploader-retries | part-6-vault/legal-repository-import/retry.md | reads | only the uploader sees the card, so only they see the notice | t.05 |
| legal-repository-import.retry.r.passed-files-do-not-wait | part-6-vault/legal-repository-import/retry.md | not touched | a rule of a seed action that the card, window and notice do not change | n/a: nothing the slice changes |
| legal-repository-import.retry.r.retry-all | part-6-vault/legal-repository-import/retry.md | reads | the footer Retry moves the same card to a new batch | t.22 |
| legal-repository-import.retry.r.retry-is-a-new-attempt-from-the-start | part-6-vault/legal-repository-import/retry.md | not touched | a rule of a seed action that the card, window and notice do not change | n/a: nothing the slice changes |
| legal-repository-import.retry.r.the-message-after-a-retry | part-6-vault/legal-repository-import/retry.md | not touched | a rule of a seed action that the card, window and notice do not change | n/a: nothing the slice changes |
| legal-repository-import.retry.r.the-summary-follows-the-retries | part-6-vault/legal-repository-import/retry.md | not touched | a rule of a seed action that the card, window and notice do not change | n/a: nothing the slice changes |
| legal-repository-import.retry.t.added | part-6-vault/legal-repository-import/retry.md | not touched | screen words of a seed action that this slice does not change | n/a: nothing the slice changes |
| legal-repository-import.retry.t.failed-again | part-6-vault/legal-repository-import/retry.md | not touched | screen words of a seed action that this slice does not change | n/a: nothing the slice changes |
| legal-repository-import.retry.t.retry | part-6-vault/legal-repository-import/retry.md | not touched | screen words of a seed action that this slice does not change | n/a: nothing the slice changes |
| legal-repository-import.retry.t.retry-all | part-6-vault/legal-repository-import/retry.md | not touched | screen words of a seed action that this slice does not change | n/a: nothing the slice changes |
| legal-repository-import.retry~legal-repository-import.l.started-by | part-6-vault/legal-repository-import/retry.md | not touched | a link the slice does not change | n/a: nothing the slice changes |
| legal-repository-import.s.added | part-6-vault/legal-repository-import/00-about.md | not touched | a state; the slice does not change states | n/a: nothing the slice changes |
| legal-repository-import.s.in-process | part-6-vault/legal-repository-import/00-about.md | reads | the files Upload details lists with a spinner while the batch runs | t.10, t.11 |
| legal-repository-import.s.mid-check | part-6-vault/legal-repository-import/00-about.md | not touched | a state; the slice does not change states | n/a: nothing the slice changes |
| legal-repository-import.s.not-added | part-6-vault/legal-repository-import/00-about.md | reads | the failed files listed under their reason | t.14, t.17 |
| screen.repository-google-drive-picker.confirm | screens/part-6-vault.md | not touched | a control that starts or retries a batch; its own behaviour is not changed | n/a: nothing the slice changes |
| screen.repository-sharepoint-picker.confirm | screens/part-6-vault.md | not touched | a control that starts or retries a batch; its own behaviour is not changed | n/a: nothing the slice changes |
| screen.repository-upload-details | screens/part-6-vault.md | changes | the window's screen row: one fixed height, scrolling inside | t.08, t.09 |
| screen.repository-upload-details.close | screens/part-6-vault.md | reads | closes the window; the card stays | t.21 |
| screen.repository-upload-details.reason | screens/part-6-vault.md | changes | the reason heading's red or amber mark | t.15, t.16 |
| screen.repository-upload-details.retry-all | screens/part-6-vault.md | reads | the footer Retry: a new run on the same card | t.22 |
| screen.repository-upload-details.retry-file | screens/part-6-vault.md | not touched | a control that starts or retries a batch; its own behaviour is not changed | n/a: nothing the slice changes |
| screen.repository-upload-details.view-all | screens/part-6-vault.md | changes | View all N files / Show fewer; not built | t.11 |
| screen.repository-upload-menu.upload-files | screens/part-6-vault.md | reads | starts a batch, and so its card | t.04 |
| screen.repository-upload-notice | screens/part-6-vault.md | changes | the notice's screen row; not built | t.06 |
| screen.repository-upload-notice.close | screens/part-6-vault.md | changes | the notice's ×; not built | t.06 |
| screen.repository-upload-notice.status | screens/part-6-vault.md | changes | the notice's status link; not built | t.06 |
| screen.repository-upload-progress | screens/part-6-vault.md | changes | the card's screen row: hidden with its × until the batch ends | t.03, t.04 |
| screen.repository-upload-progress.cancel | screens/part-6-vault.md | changes | Cancel: the ask gives a border colour the book does not hold | t.20 |
| screen.repository-upload-progress.close | screens/part-6-vault.md | reads | Close on the finished card | t.21 |
| screen.repository-upload-progress.hide | screens/part-6-vault.md | changes | the round × control; not built | t.03 |
| screen.repository-upload-progress.show-progress | screens/part-6-vault.md | changes | Show progress: the ask gives a size and colour the book does not hold | t.19 |
| screen.repository-upload-progress.view-details | screens/part-6-vault.md | reads | opens Upload details on the finished card | t.21 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| be:entities/ENTITY_TYPE/legal_repository_document_3.json | 3 | 3 | no | skipped: the slice stores nothing; the hide and the notice are page state (t.05), and the import table's fields do not change |
| be:entities/ENTITY_TYPE/legal_repository_import_3.json | 3 | 3 | no | skipped: the slice stores nothing; the hide and the notice are page state (t.05), and the import table's fields do not change |
| be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json | 7 | 7 | no | skipped: an Intake, Document, DocuSign or Email automation reached because it writes legal_request, legal_document or legal_intake_settings, which Import reads; it draws no upload card, window or notice |
| be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_12.json | 12 | 12 | no | skipped: an Intake, Document, DocuSign or Email automation reached because it writes legal_request, legal_document or legal_intake_settings, which Import reads; it draws no upload card, window or notice |
| be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_30.json | 30 | 30 | no | skipped: an Intake, Document, DocuSign or Email automation reached because it writes legal_request, legal_document or legal_intake_settings, which Import reads; it draws no upload card, window or notice |
| be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_7.json | 7 | 7 | no | skipped: an Intake, Document, DocuSign or Email automation reached because it writes legal_request, legal_document or legal_intake_settings, which Import reads; it draws no upload card, window or notice |
| be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_7.json | 7 | 7 | no | skipped: an Intake, Document, DocuSign or Email automation reached because it writes legal_request, legal_document or legal_intake_settings, which Import reads; it draws no upload card, window or notice |
| be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_27.json | 27 | 27 | no | skipped: an Intake, Document, DocuSign or Email automation reached because it writes legal_request, legal_document or legal_intake_settings, which Import reads; it draws no upload card, window or notice |
| be:entities/WORKFLOW_DEFINITION/6add049d4c0e205463f2d4de_10.json | 10 | 10 | no | skipped: an Intake, Document, DocuSign or Email automation reached because it writes legal_request, legal_document or legal_intake_settings, which Import reads; it draws no upload card, window or notice |
| be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_2.json | 2 | 2 | no | skipped: an Intake, Document, DocuSign or Email automation reached because it writes legal_request, legal_document or legal_intake_settings, which Import reads; it draws no upload card, window or notice |
| be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_18.json | 18 | 18 | no | skipped: an Intake, Document, DocuSign or Email automation reached because it writes legal_request, legal_document or legal_intake_settings, which Import reads; it draws no upload card, window or notice |
| be:entities/WORKFLOW_DEFINITION/6addd575fabd1f57db8843f2_0.json | 0 | 0 | no | skipped: an Intake, Document, DocuSign or Email automation reached because it writes legal_request, legal_document or legal_intake_settings, which Import reads; it draws no upload card, window or notice |
| be:entities/WORKFLOW_DEFINITION/6adde3a9fabd1f57db8a6177_0.json | 0 | 0 | no | skipped: an Intake, Document, DocuSign or Email automation reached because it writes legal_request, legal_document or legal_intake_settings, which Import reads; it draws no upload card, window or notice |
| be:entities/WORKFLOW_DEFINITION/6adf4d0a923f9d23880fb640_0.json | 0 | 0 | no | skipped: an Intake, Document, DocuSign or Email automation reached because it writes legal_request, legal_document or legal_intake_settings, which Import reads; it draws no upload card, window or notice |
| be:entities/WORKFLOW_DEFINITION/6adf523fdc9159704c39f9f3_0.json | 0 | 0 | no | skipped: an Intake, Document, DocuSign or Email automation reached because it writes legal_request, legal_document or legal_intake_settings, which Import reads; it draws no upload card, window or notice |
| be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_3.json | 3 | 3 | no | skipped: an Intake, Document, DocuSign or Email automation reached because it writes legal_request, legal_document or legal_intake_settings, which Import reads; it draws no upload card, window or notice |
| be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json | 7 | 7 | no | skipped: an Intake, Document, DocuSign or Email automation reached because it writes legal_request, legal_document or legal_intake_settings, which Import reads; it draws no upload card, window or notice |
| be:entities/WORKFLOW_DEFINITION/6ae30f909f98372f255c3544_3.json | 3 | 3 | no | skipped: an Intake, Document, DocuSign or Email automation reached because it writes legal_request, legal_document or legal_intake_settings, which Import reads; it draws no upload card, window or notice |
| be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_4.json | 4 | 4 | no | skipped: an Intake, Document, DocuSign or Email automation reached because it writes legal_request, legal_document or legal_intake_settings, which Import reads; it draws no upload card, window or notice |
| be:entities/WORKFLOW_DEFINITION/6ae34f098ca2527ac107ac01_5.json | 5 | 5 | no | skipped: an Intake, Document, DocuSign or Email automation reached because it writes legal_request, legal_document or legal_intake_settings, which Import reads; it draws no upload card, window or notice |
| be:entities/WORKFLOW_DEFINITION/6ae378a375c9f421854882ed_1.json | 1 | 1 | no | skipped: an Intake, Document, DocuSign or Email automation reached because it writes legal_request, legal_document or legal_intake_settings, which Import reads; it draws no upload card, window or notice |
| be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_2.json | 2 | 2 | no | skipped: an Intake, Document, DocuSign or Email automation reached because it writes legal_request, legal_document or legal_intake_settings, which Import reads; it draws no upload card, window or notice |
| be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_10.json | 10 | 10 | no | skipped: an Intake, Document, DocuSign or Email automation reached because it writes legal_request, legal_document or legal_intake_settings, which Import reads; it draws no upload card, window or notice |
| be:entities/WORKFLOW_DEFINITION/6ae500e33687116aedcd57db_5.json | 5 | 5 | no | skipped: an Intake, Document, DocuSign or Email automation reached because it writes legal_request, legal_document or legal_intake_settings, which Import reads; it draws no upload card, window or notice |
| be:entities/WORKFLOW_DEFINITION/6ae5ad4f6db84f2d75f8c4c9_12.json | 12 | 12 | no | skipped: an Intake, Document, DocuSign or Email automation reached because it writes legal_request, legal_document or legal_intake_settings, which Import reads; it draws no upload card, window or notice |
| be:entities/WORKFLOW_DEFINITION/6ae5ad503687116aeda74a8d_5.json | 5 | 5 | no | skipped: an Intake, Document, DocuSign or Email automation reached because it writes legal_request, legal_document or legal_intake_settings, which Import reads; it draws no upload card, window or notice |
| be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_26.json | 26 | 26 | no | skipped: an Intake, Document, DocuSign or Email automation reached because it writes legal_request, legal_document or legal_intake_settings, which Import reads; it draws no upload card, window or notice |
| be:entities/WORKFLOW_DEFINITION/6ae729e1659a54485df3983a_3.json | 3 | 3 | no | skipped: an Intake, Document, DocuSign or Email automation reached because it writes legal_request, legal_document or legal_intake_settings, which Import reads; it draws no upload card, window or notice |
| be:entities/WORKFLOW_DEFINITION/6ae81b0ba34aee0d4eefa93d_7.json | 7 | 7 | no | skipped: an Intake, Document, DocuSign or Email automation reached because it writes legal_request, legal_document or legal_intake_settings, which Import reads; it draws no upload card, window or notice |
| be:entities/WORKFLOW_DEFINITION/6aea050cad938653b0dc1951_1.json | 1 | 1 | no | skipped: an Intake, Document, DocuSign or Email automation reached because it writes legal_request, legal_document or legal_intake_settings, which Import reads; it draws no upload card, window or notice |
| be:entities/WORKFLOW_DEFINITION/6aed7e12a3092015b2a682ee_0.json | 0 | 0 | no | skipped: an Intake, Document, DocuSign or Email automation reached because it writes legal_request, legal_document or legal_intake_settings, which Import reads; it draws no upload card, window or notice |
| be:entities/WORKFLOW_DEFINITION/6af2b44dbee3263b44ea6eed_7.json | 7 | 7 | no | skipped: an Intake, Document, DocuSign or Email automation reached because it writes legal_request, legal_document or legal_intake_settings, which Import reads; it draws no upload card, window or notice |
| be:entities/WORKFLOW_DEFINITION/6af2bb475a29e6a9be4f9408_7.json | 7 | 7 | no | skipped: an Intake, Document, DocuSign or Email automation reached because it writes legal_request, legal_document or legal_intake_settings, which Import reads; it draws no upload card, window or notice |
| be:entities/WORKFLOW_DEFINITION/6af2f21a5fccb60184f194bb_4.json | 4 | 4 | no | skipped: an Intake, Document, DocuSign or Email automation reached because it writes legal_request, legal_document or legal_intake_settings, which Import reads; it draws no upload card, window or notice |
| be:entities/WORKFLOW_DEFINITION/6af6f0d52b51f02afcc9084b_8.json | 8 | 8 | no | skipped: Legal Repository List draws the list's rows; when added files show is dec.2026-11-18.files-appear-together-at-the-end, not this slice |
| be:entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_8.json | 8 | 8 | no | skipped: Repository Update or Delete of a document; reached only because it writes a table Import reads; no card, window or notice |
| be:entities/WORKFLOW_DEFINITION/6af6f0ddf3a78544d06d13b3_11.json | 11 | 11 | no | skipped: Repository Update or Delete of a document; reached only because it writes a table Import reads; no card, window or notice |
| be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_13.json | 13 | 13 | yes | Legal Repository Import: its status op answers the title, result, summary (Not signed by all parties first) and detailsSubtitle the card and Upload details show; nothing for a hidden card or a notice |
| be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_14.json | 14 | 14 | no | skipped: Legal Repository Check runs the six checks; the slice changes only how the browser draws their progress and end |
| be:entities/WORKFLOW_DEFINITION/6af6f0ec2b51f02afcc911ad_7.json | 7 | 7 | yes | Legal Repository Timer: sweeps an import stuck In process or a not-added line unread for a day (h.01) |
| be:entities/WORKFLOW_DEFINITION/6afa18a6e8190f4d6232ac95_1.json | 1 | 1 | no | skipped: an Intake, Document, DocuSign or Email automation reached because it writes legal_request, legal_document or legal_intake_settings, which Import reads; it draws no upload card, window or notice |
| fe:data/callables.ts | n/a | n/a | yes | binds LEGAL_REPOSITORY_IMPORT to the Import automation; nothing else for this slice |
| fe:data/repositoryImport.ts | n/a | n/a | yes | the card's words: time left, the running subtitle, headings, the finished result; the calls |
| fe:data/signing.ts | n/a | n/a | no | skipped: names the DocuSign automation for signing; it does not draw the card, Upload details or a notice |
| fe:clavia/repository/UploadCornerCard.tsx | n/a | n/a | yes | added by reader: the corner card, running and finished (t.03, t.18, t.21) |
| fe:clavia/repository/UploadDetailsDialog.tsx | n/a | n/a | yes | added by reader: Upload details (t.10 to t.16) |
| fe:clavia/repository/RepositoryUploads.tsx | n/a | n/a | yes | added by reader: the provider and engine that keep the batch, poll it and end it (t.05, t.06, t.22 to t.24) |
| fe:clavia/repository/uploadsContext.ts | n/a | n/a | yes | added by reader: the UploadsApi the card calls; no hide (t.03) |
| fe:clavia/repository/RepositoryListScreen.tsx | n/a | n/a | yes | added by reader: the only screen that draws the card (t.04) |
| fe:clavia/Shell.tsx | n/a | n/a | yes | added by reader: holds the uploads provider around its pages (t.04, t.07) |
| fe:App.tsx | n/a | n/a | yes | added by reader: the routes inside and outside the Shell (t.07) |
| fe:clavia/repository/repository.css | n/a | n/a | yes | added by reader: the card and Upload details styles (t.08, t.09, t.18, t.19) |
| fe:clavia/clavia.css | n/a | n/a | yes | added by reader: the shared .pb-btn border Cancel uses (t.20) |
| fe:clavia/shared/WorkingCard.tsx | n/a | n/a | yes | added by reader: MARK.done, the tick glyph the finished card uses (t.18) |
| fe:clavia/tokens.css | n/a | n/a | yes | added by reader: the colour tokens the ask's values map to (t.18, t.19, t.20) |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The running card's time-left line still ends " · We'll notify you when it's done" after "Less than a minute left" or "About N min left". | legal-repository-import.r.progress-is-one-card-per-batch | fe:data/repositoryImport.ts "We'll notify you when it's done" | no |
| t.02 | The time left counts 15 seconds for each file still in process, rounded up to whole minutes. | legal-repository-import.r.progress-is-one-card-per-batch | fe:data/repositoryImport.ts "export const SECONDS_PER_FILE = 15" | yes |
| t.03 | The running card has no × and nothing can hide it: its title line holds the title and Cancel only, and the uploads api offers cancel, close, retry and retryAll, no hide. A grep of UploadCornerCard.tsx, uploadsContext.ts and RepositoryUploads.tsx for "hide", "hidden" and "notify once" finds none (only a spinner's aria-hidden). | legal-repository-import.r.hiding-the-card | fe:clavia/repository/UploadCornerCard.tsx "onClick={() => api.cancel(b.key)}" · fe:clavia/repository/uploadsContext.ts "cancel: (key: string) => void" | no |
| t.04 | Only the Repository list screen draws the card, while the batch is kept by a provider around all the Shell's pages, so processing goes on elsewhere and the card shows again, as it stands, back on the list. | legal-repository-import.r.the-card-shows-on-the-list-only | fe:clavia/repository/RepositoryListScreen.tsx "{uploads && <UploadCornerCard api={uploads}" · fe:clavia/Shell.tsx "import { RepositoryUploadsProvider } from '@/clavia/repository/RepositoryUploads'" | yes |
| t.05 | The upload engine mounts once the Repository screen first asks for it, then stays mounted on every Shell page and reads a batch's status every 3 s until it ends, so the page that started a batch sees it end wherever the uploader is in the Shell. | legal-repository-import.r.the-upload-notice | fe:clavia/repository/RepositoryUploads.tsx "{wanted && REPOSITORY_IMPORT && <UploadEngine publish={setApi} />}" · fe:clavia/repository/RepositoryUploads.tsx "keys.forEach((k) => void poll(k)), STATUS_POLL_MS)" | yes |
| t.06 | When a batch ends, the poll only turns the card's phase to done; no notice is drawn anywhere. A grep of app/src for "Upload process completed" and "Check status" finds none. | legal-repository-import.r.the-upload-notice | fe:clavia/repository/RepositoryUploads.tsx "phase: finished ? 'done' : x.phase" | no |
| t.07 | Joined: the uploads provider sits inside the Shell, and the playbook details page and the requester portal are routes outside it; opening one in the same tab unmounts the provider, so the batch's card state, its failed files and any notice it would raise are lost. A running batch's card comes back from the server on return (t.24); a finished one's failed files do not. | legal-repository-import.r.the-card-shows-on-the-list-only | fe:App.tsx "element={<PlaybookDetailsPage />}" · fe:App.tsx "element={<RequesterPortal />}" · fe:clavia/Shell.tsx "import { RepositoryUploadsProvider } from '@/clavia/repository/RepositoryUploads'" | not-in-book |
| t.08 | Upload details is one fixed height, 290 px, and its body scrolls inside it between the header and the footer. | legal-repository-import.r.the-failed-files-summary-words | fe:clavia/repository/repository.css "height: 290px; max-height: calc(100vh - 32px)" · fe:clavia/repository/repository.css "overflow-y: auto; }" | yes |
| t.09 | Short content is not centred: the body is a top-aligned column with no justify-content; a grep of repository.css for "justify-content: center" in any .rp-ud rule finds none. | legal-repository-import.r.the-failed-files-summary-words | fe:clavia/repository/repository.css ".rp-ud-body { flex: 1; min-height: 0; display: flex; flex-direction: column;" | no |
| t.10 | While the batch runs, the files still being checked are listed first and the failure sections after them. | legal-repository-import.r.the-failed-files-summary-words | fe:clavia/repository/UploadDetailsDialog.tsx "{queue.length > 0 && (" · fe:clavia/repository/UploadDetailsDialog.tsx "{sections.map((g, i) => (" | no |
| t.11 | Every file still being checked is listed at once: no cap of five, no "View all N files" and no "Show fewer" (a grep of app/src finds neither words in the upload files). | screen.repository-upload-details.view-all | fe:clavia/repository/UploadDetailsDialog.tsx "{queue.map((name, i) => (" | no |
| t.12 | The files being checked carry no visible label; their list has only the hidden name "Files in process", never "Uploading · N files". | legal-repository-import.r.the-failed-files-summary-words | fe:clavia/repository/UploadDetailsDialog.tsx "aria-label=\"Files in process\"" | no |
| t.13 | While the batch runs, the subtitle is only "N files upload in process", with no " · M failed" however many files failed. | legal-repository-import.r.the-failed-files-summary-words | fe:data/repositoryImport.ts "`${files(left)} upload in process`" | no |
| t.14 | While the batch runs, the failure sections come from the lines already Not added, one per reason, Not signed by all parties first, so each file shows under its reason as it fails. | legal-repository-import.r.the-failed-files-summary-words | fe:data/repositoryImport.ts "Number(b === NOT_SIGNED) - Number(a === NOT_SIGNED)" | yes |
| t.15 | A reason heading shows only its words and a chevron: no red mark for Not signed by all parties and no amber mark for Could not be read. | screen.repository-upload-details.reason | fe:clavia/repository/UploadDetailsDialog.tsx "<button className=\"rp-ud-tog\" type=\"button\" aria-expanded={isOpen}" | no |
| t.16 | Headings read "<Reason> · n document(s) failed", are folded at first, open and fold on a click, and the chevron turns up when open. | screen.repository-upload-details.reason | fe:data/repositoryImport.ts "count === 1 ? 'document' : 'documents'" · fe:clavia/repository/UploadDetailsDialog.tsx "setOpen((o) => ({ ...o, [g.label]: !o[g.label] }))" | yes |
| t.17 | Once the batch ends, Import's status answers the title "Processing completed", the result, the summary with Not signed by all parties before Could not be read, and the subtitle "Y of N files could not be added.". | legal-repository-import.r.the-finished-card | be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_13.json "title: done ? 'Processing completed' : ''" · be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_13.json "['not-signed', 'unreadable'].indexOf(a.reason)" · be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_13.json "could not be added.')" | yes |
| t.18 | Joined: the all-added icon shows no tick. The card paints a 16 px green disc and sets the glyph's colour to white, but MARK.done fills its own circle with that colour and strokes the tick in --surface, which is white too, so a white tick sits on a white disc inside a thin green ring. | legal-repository-import.r.the-finished-card | fe:clavia/repository/repository.css ".rp-up-ic.is-ok { background: #2F7D4F; }" · fe:clavia/repository/repository.css "margin: 0; color: #fff; }" · fe:clavia/shared/WorkingCard.tsx "<circle cx=\"9\" cy=\"9\" r=\"8\" fill=\"currentColor\" />" · fe:clavia/tokens.css "--cv-surface: #FFFFFF;" | no |
| t.19 | Show progress is 12 px in the main text colour (#1A1A18), underlined. The ask's 11.5 px #6B6862 is the --text-soft token; no book row gives a size or colour. | screen.repository-upload-progress.show-progress | fe:clavia/repository/repository.css "font: inherit; font-size: 12px; line-height: 16px; color: var(--text);" · fe:clavia/tokens.css "--cv-text-soft: #6B6862;" | not-in-book |
| t.20 | Cancel takes the shared .pb-btn border, --line-strong #D8D3CC. The ask's #E8E4DF is the --line token; no book row gives a border colour. | screen.repository-upload-progress.cancel | fe:clavia/repository/UploadCornerCard.tsx "className=\"pb-btn rp-up-btn\" disabled" · fe:clavia/clavia.css "border: 1px solid var(--line-strong); background: var(--surface); color: var(--text);" · fe:clavia/tokens.css "--cv-line: #E8E4DF;" | not-in-book |
| t.21 | The finished card shows View details only when a file failed, and Close drops the card and its failed files. | legal-repository-import.r.the-finished-card | fe:clavia/repository/UploadCornerCard.tsx "{failed && (" · fe:clavia/repository/RepositoryUploads.tsx "if (b?.phase === 'done') drop(key, b.batch)" | yes |
| t.22 | The footer's Retry moves the same card, with the same page key, to the new batch it starts; the corner holds one card at a time. | legal-repository-import.retry.r.retry-all | fe:clavia/repository/RepositoryUploads.tsx "batch: answer.batch," · fe:clavia/repository/RepositoryUploads.tsx "const card = batches[0] ?? null" | yes |
| t.23 | Cancel drops the card and shows the cancel message as a passing toast; it raises no upload notice. | legal-repository-import.r.the-upload-notice | fe:clavia/repository/RepositoryUploads.tsx "const answer = await calls.cancel(batch)" · fe:data/repositoryImport.ts "export const CANCELLED = 'Upload cancelled. Nothing was added.'" | yes |
| t.24 | After a reload, status with no batch answers the uploader's own running batch, and its card comes back in the corner at the step reached; anything held only in the page is gone. | legal-repository-import.r.the-card-shows-on-the-list-only | fe:clavia/repository/RepositoryUploads.tsx "if (a.batch && !now.current.length) {" · fe:clavia/repository/RepositoryUploads.tsx "phase: a.done ? 'done' : 'checking'," | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json lists no JSON id paths; grepped Import v13 and the import entity for a stored hidden flag or notice field: none, the hide and the notice are page state (t.05) | 0 |
| used-by | grepped app/src for callers of UploadCornerCard, UploadDetailsDialog, useRepositoryUploads and timeLeft: only RepositoryListScreen.tsx draws the card; nothing else reads a hide | 0 |
| history | legal-repository-import.history.none; grepped Import v13 for history writes on status, cancel or ack: none; a hide or a notice writes nothing | 0 |
| timer | read Legal Repository Timer v7: it sweeps an import stuck In process a day, which can end a batch without its checks | 1 |
| shared-code | grepped app/src for MARK.done, .pb-btn and ClaviaDialog users: MARK is shared by 8 places, .pb-btn by 27 files | 2 |
| copy | grepped app/src tests and prototype/src/repository.js for the time-left words and the finished icon class | 1 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | timer | Legal Repository Timer | a running batch | n/a: legal_repository_import rows, no JSON path | a batch whose stuck file the Timer sweeps after a day ends that way; if the page that started it is still open, the notice rule fires for it too | legal-repository-import.keep.until-checked-then-with-its-document | be:entities/WORKFLOW_DEFINITION/6af6f0ec2b51f02afcc911ad_7.json "(x.state == 'in-process' && (now - ((num(x.createdOn) ?: now) as long)) > dayMs)" |
| h.02 | shared-code | the finished card | MARK.done (WorkingCard) | n/a: code | fixing the white-on-white tick in MARK.done itself would change the step marks of every working card; the fix belongs on the card's own icon | legal-repository-import.r.the-finished-card | fe:clavia/repository/UploadCornerCard.tsx "import { MARK } from '@/clavia/shared/WorkingCard'" |
| h.03 | shared-code | Cancel on the card | .pb-btn (clavia.css) | n/a: code | changing the .pb-btn border to #E8E4DF would change every button of the app; the card's Cancel needs its own rule (rp-up-btn) | screen.repository-upload-progress.cancel | fe:clavia/clavia.css "border: 1px solid var(--line-strong); background: var(--surface); color: var(--text);" |
| h.04 | copy | timeLeft | repositoryImport.test.ts, UploadCornerCard.test.ts and the prototype's rpUpPaint | n/a: code | the unit tests and the prototype still pin "· We'll notify you when it's done"; the build changes the tests with the words, and the prototype is the team's to change | legal-repository-import.r.progress-is-one-card-per-batch | fe:data/repositoryImport.ts "We'll notify you when it's done" |

JSON paths from touched.json: none.

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | legal-repository-import.r.progress-is-one-card-per-batch | time left "Less than a minute left" or "About N min left", and a round × with its tooltip | the old line with " · We'll notify you when it's done", and no × | wrong-fact |
| d.02 | t.03 | legal-repository-import.r.hiding-the-card | the × hides the card until the batch ends, on the list and after coming back | no × and no way to hide the card | wrong-fact |
| d.03 | t.06 | legal-repository-import.r.the-upload-notice | a top-right notice "Upload process completed · Check status" when a batch ends away from the list or with the card hidden | no notice; only the card turns to Processing completed | wrong-fact |
| d.04 | t.07 | legal-repository-import.r.the-card-shows-on-the-list-only | any other page or tab of the app keeps the batch, and the card shows again | pages outside the Shell (playbook details, requester portal) unmount the upload; a finished batch's card and failed files are lost | missing-in-book |
| d.05 | t.09 | legal-repository-import.r.the-failed-files-summary-words | content that fits sits centred in the fixed height | content sits at the top | wrong-fact |
| d.06 | t.10 | legal-repository-import.r.the-failed-files-summary-words | the reasons come first, then the files still being checked | the files being checked first, then the reasons | wrong-fact |
| d.07 | t.11 | screen.repository-upload-details.view-all | the first five files, then View all N files and Show fewer | every file at once, no control | wrong-fact |
| d.08 | t.12 | legal-repository-import.r.the-failed-files-summary-words | the label "Uploading · N files" when a reason sits above | no visible label | wrong-fact |
| d.09 | t.13 | legal-repository-import.r.the-failed-files-summary-words | "N files upload in process · M failed" once any file failed | "N files upload in process" only | wrong-fact |
| d.10 | t.15 | screen.repository-upload-details.reason | a red × mark for Not signed by all parties, an amber ! mark for Could not be read | no mark | wrong-fact |
| d.11 | t.18 | legal-repository-import.r.the-finished-card | "All N files added" with a tick | a white tick on a white disc in a green ring: no tick shows | wrong-fact |
| d.12 | t.19 | screen.repository-upload-progress.show-progress | no size or colour | 12 px, #1A1A18; the ask wants 11.5 px #6B6862 | missing-in-book |
| d.13 | t.20 | screen.repository-upload-progress.cancel | no border colour | #D8D3CC; the ask wants #E8E4DF | missing-in-book |

## 7. Already true?
Answer: part
- True today: the card shows on the list only and comes back (t.04), the time is counted per file (t.02), Upload details has one fixed height and scrolls inside (t.08), failures show under their reason as they fail (t.14), the headings' words and folding (t.16), the finished words and View details (t.17, t.21).
- Not true: the × and hiding (t.03), the notice (t.06), the time-left words (t.01), centring (t.09), failures first (t.10), five then View all (t.11), the label (t.12), " · M failed" (t.13), the reason marks (t.15), the all-added tick (t.18), and the ask's Show progress and Cancel styles (t.19, t.20).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | A card hidden with × and then a reload while the batch still runs: the page forgets the hide, and the card comes back from the server (t.24). The rule says hidden until the batch ends; its notice note says page state is lost on a reload. Should the card come back after a reload? | no | t.03, t.24 |
| o.02 | "Any page or tab of the app" (r.the-card-shows-on-the-list-only, r.the-upload-notice): pages outside the Shell, such as playbook details and the requester portal, unmount the upload (t.07). Do they count, or is the upload held above the Shell? | no | t.07 |
| o.03 | The ask's styles (Show progress 11.5 px #6B6862, Cancel border #E8E4DF, a solid green circle with a white tick) come from the design canvas, not book rows (t.19, t.20). Build them from the design, or have write-prd write them into the screen rows first? | no | t.18, t.19, t.20 |
| o.04 | A batch the Timer ends by sweeping a stuck file (h.01) raises the notice like any other end, if its page is still open. Is that wanted, or only a batch that ends by its checks? | no | t.05 |
