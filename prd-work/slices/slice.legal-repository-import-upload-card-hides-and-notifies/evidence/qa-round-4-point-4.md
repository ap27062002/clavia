---
slice: slice.legal-repository-import-upload-card-hides-and-notifies
ticket: LB-906
date: 2026-11-25
---

# QA round 4, point 4: a reload of the Repository list shows a hidden card again

Hitansh Chandra's QA comment on LB-906, 2026-11-24, point 4
(pm:request-2026-11-24-repository-upload-qa-round-4.md). The book came first:
legal-repository-import.r.hiding-the-card and r.the-card-shows-on-the-list-only now end a hide on a
reload of the Repository list (dec.2026-11-25.a-reload-of-the-repository-list-shows-a-hidden-card,
chg.2026-11-25.hidden-card-shows-on-reload). The slice's task for the hide
(task:card-has-a-round-x-that-hides-it) covers the code.

| leg | run on QA, signed in as legal_admin, localhost:5260 against qa.unifyapps.com | seen | result |
|---|---|---|---|
| hide, reload the list | 20 PDFs, × at Reading files, reload /repository | the card back: "Uploading 20 files · Cancel · Less than a minute left · Reading files · Show progress", with its ×; the tab's watch flipped to hidden false | pass |
| its end, card in sight | same batch | "Processing completed · 0 of 20 files added · 20 failed"; no notice | pass |
| hide, reload Intake | 20 PDFs, × at Reading files, reload /intake | the watch stayed hidden true, no card; at the end "Upload process completed · Check status" on Intake | pass |
| hide, stay on the list, no reload | 60 PDFs, × | no card while it ran; at the end the notice on the list; status opened "Processing completed · 0 of 60 files added · 60 failed" | pass |
| hide, reload the list, press Cancel | not run: 20 files ended before the reload landed, and a reload while 60 files were still being sent would raise the leave warning | none | not run; the resumed card's Cancel is proved by RepositoryListScreen.resume-upload.dom.test.ts |

Unit tests: RepositoryUploads.hide-notice.dom.test.ts, "reloaded on the list while hidden" (the
card back with × and Cancel, its end with no notice) and "reloaded on Intake while hidden" (hidden
on the list too, the notice at the end); the first fails on main's code.
