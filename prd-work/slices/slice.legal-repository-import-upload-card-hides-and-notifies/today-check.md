---
slice: slice.legal-repository-import-upload-card-hides-and-notifies
kind: today-check
checker: today-checker-lb-906-fresh
made_at: 2026-11-19T07:16:20Z
status: done
skill_version: git:746d10f06 files:882d9a07
---

# Today check: the upload card's ×, the upload notice, and Upload details' new layout

Sample from `check.py --sample`: t.01, t.03, t.04, t.05, t.06, t.07, t.09, t.10, t.11, t.12, t.13, t.15, t.18, t.19, t.20, t.22 (16 of 24 claims).
Read in worktree lb-906-design at HEAD 508bd125. All sampled claims are fe (app/src); no be automation is cited, so no version can be stale.

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.01 | yes | yes | yes | data/repositoryImport.ts timeLeft (l.95-98) returns both time-left forms, each followed by " · We'll notify you when it's done"; UploadCornerCard.tsx l.73 draws timeLeft(left) on the running card |
| t.03 | yes | yes | yes | UploadCornerCard.tsx running branch: title span and Cancel only in .rp-up-top; UploadsApi has ready, card, sources, choose, importFrom, cancel, close, retry, retryAll; grep hide/hidden/notify once in the 3 files: only the spinner's aria-hidden (l.79) |
| t.04 | yes | yes | yes | grep app/src: UploadCornerCard is drawn only at RepositoryListScreen.tsx l.879; Shell.tsx l.243-245 wraps <Outlet /> in RepositoryUploadsProvider, so the batch lives across every Shell page |
| t.05 | yes | yes | yes | RepositoryUploads.tsx: wanted is set by useRepositoryUploads' want() and never reset, so UploadEngine stays mounted under the Shell; setInterval polls each wantsStatus batch every STATUS_POLL_MS = 3000 (data/repositoryImport.ts l.39) |
| t.06 | yes | yes | yes | poll (l.255-280) only patches status, pending and phase 'done'; no toast or notice on finish; grep app/src for "Upload process completed" and "Check status": 0 hits |
| t.07 | yes | yes | yes | App.tsx l.94 RequesterPortal and l.97 PlaybookDetailsPage are routes before the Shell layout route (l.147-153); the provider exists only in Shell.tsx, so leaving the Shell unmounts it; RequestPage.tsx l.4328 navigate()s to the requester view in the same tab. Note for d.04: /assistant/draft, /word/* and the /intake/:id/<what> opening pages are also outside the Shell |
| t.09 | yes | yes | yes | repository.css l.146 .rp-ud-body is a top-aligned flex column; grep for justify-content: center in .rp-ud rules: none (only .rp-ud-foot has justify-content: flex-end); pb-dim--center centres the dialog on the page, not its content |
| t.10 | yes | yes | yes | UploadDetailsDialog.tsx l.58-73 renders the queue list before l.74 sections.map inside .rp-ud-body |
| t.11 | yes | yes | yes | queue.map renders every name; filesInProcess (data/repositoryImport.ts l.107-111) filters in-process/sending lines with no slice or cap; grep app/src for "View all" finds only Shell rail, chatCase and RequestPage, "Show fewer" none |
| t.12 | yes | yes | yes | the queue <ul> has only aria-label="Files in process"; no heading or text before it; grep "Uploading ·" 0 hits (the row's "Uploading" is a spinner's aria-label) |
| t.13 | yes | yes | yes | dialog l.54 uses inProcessSubtitle while running, which is `${files(left)} upload in process` with no failed count |
| t.15 | yes | yes | yes | Section l.137-142: the toggle holds only g.heading and the Chev svg; sectionHeading is words only; no ::before mark in repository.css .rp-ud-tog/.rp-ud-h rules |
| t.18 | yes | yes | yes | joined claim checked: .rp-up-ic is 16px, is-ok bg #2F7D4F, colour #fff; .rp-up-ic .wc-ic sets color #fff and size 12px; MARK.done (WorkingCard.tsx l.21-32) fills its r=8 circle with currentColor (white) and strokes the tick in var(--surface) = --cv-surface #FFFFFF (no other override in app css except review.css, also #ffffff). White tick on a white ~10.7px disc inside a ~2.7px green ring |
| t.19 | yes | yes | yes | repository.css l.133 .rp-up-link: 12px, color var(--text) = --cv-text #1A1A18, underlined; no other rule overrides it; tokens.css --cv-text-soft #6B6862 |
| t.20 | yes | yes | yes | Cancel is class "pb-btn rp-up-btn"; clavia.css l.2288 .pb-btn border var(--line-strong) = #D8D3CC; .pb-btn.rp-up-btn (repository.css l.120) sets no border; only is-primary (Close) changes border-color; tokens.css --cv-line #E8E4DF |
| t.22 | yes | yes | yes | the footer's Retry calls api.retryAll (dialog l.99); retryAll patches the same key with batch: answer.batch (RepositoryUploads.tsx l.446-453); card = batches[0] ?? null (l.460) |
