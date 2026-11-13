---
slice: slice.obj-lb-playbook-lb-playbook-archive-delete
bug: bug.playbook-delete-archives-instead
finder: a
angle: by finding
kind_of_miss: a PM answer changed a decided rule, and the book wrote the code gap only as a finding, with no gap row or ticket carrying it to the code, so the old behaviour stayed live until a person reported it
---

| place | why it may be the same miss |
|---|---|
| obj-lb-playbook-clause.r.any-number-of-fallbacks | f.clause-store-has-four-fallback-columns: the PM ruled on 2026-11-09 that a clause carries any number of fallbacks, but `fe:data/playbooks.ts "export const MAX_FALLBACKS = 4"`; also f.import-still-folds-the-fifth-fallback. This rule has no gap row |
| obj-lb-playbook.lb-playbook-archive-unarchive.r.the-owner-or-a-legal-admin-restores | f.playbook-delete-still-conditioned-and-owner-only, the same finding and ruling as the bug; restore has no gap row |
| obj-lb-playbook.lb-playbook-archive-archive.r.the-owner-or-a-legal-admin-archives | f.playbook-delete-still-conditioned-and-owner-only: the same owner-only guard on archive, which the 2026-11-09 ruling opened to a legal admin; no gap row carries it |
| legal-document.r.the-signing-lock-covers-the-version-sent | f.2026-11-09-the-signing-lock-locks-every-version-in-code: the PM ruled the lock covers the version sent alone, but `fe:data/intakeRecords.ts "opens in Word read only: the server's own test (lockedOf)"`; no gap row |
| legal-document.edit-in-place.r.every-version-added-since-is-typed-into | f.2026-11-09-old-versions-have-no-editable-doc: every version is editable by the ruling, but `fe:data/intakeRecords.ts "empty when none was made"`; no gap row |
| legal-document.reclaim-as-version.r.a-closed-or-idle-session-becomes-a-version | f.2026-11-05-idle-is-still-10-minutes: the answer changed idle to 30 seconds; the open gap row still says 10 minutes |
| legal-document.add.r.the-first-version-is-named-for-the-document | f.2026-11-05-first-version-stored-with-a-shared-name: ruled "<document name> v1"; the add gap rows are all dropped |
| legal-document.r.a-comparison-is-born-as-tracked-changes | f.2026-11-05-comparison-redline-is-ink-not-tracked-changes: ruled tracked changes on 2026-11-05; no gap row |
| legal-email.create.r.the-modal-picks-documents-and-a-summary | f.2026-11-11-the-email-modal-still-composes-and-addresses: the ruling picks documents and a summary, the modal still composes; its gap rows are dropped |
| legal-email.create.r.the-handoff-opens-a-draft-in-outlook | f.2026-11-11-the-handoff-carries-no-ai-summary; the gap rows are dropped |
| chat-thread.r.chat-does-what-the-ai-flows-do | f.2026-11-11-chat-cannot-reach-build-with-ai: the parity ruling has no way in for playbooks; no gap row |
| legal-comment.r.a-tag-in-legals-reply-is-a-mention | f.a-non-legal-reply-tag-is-dropped: the PM said on 2026-11-01 Non-Legal people may tag in replies; no gap row |
| legal-request.r.legal-closes-a-signed-request-by-hand | f.the-signing-run-auto-moves-a-request-to-done: the answer switched the auto-move off; its gap rows are all dropped |
| legal-request.r.an-edit-inside-docusign-voids-the-envelope | f.2026-11-04-edit-inside-docusign-is-not-detected; its gap rows are all dropped |
| legal-request.legal-intake-update-draft.r.a-hand-change-wins-and-clavia-asks-first | f.2026-11-06-hand-edit-guard-covers-seven-fields: widened to every row of the card; no gap row carries the rule |
