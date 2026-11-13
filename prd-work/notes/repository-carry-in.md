# repository-carry-in, 2026-11-13

Carried in the "Question cards in chat, round 3, 2026-11-13" lines of
prd-work/pm/request-2026-11-12-repository.md (Hitansh Chandra), quoted as
`pm:request-2026-11-12-repository.md "<words>"`.

## Answered (rule decided under dec.2026-10-27.pm-is-the-reference unless named)
- q.legal-counterparty-name-a-persons-name (one-way): decision page dec.2026-11-13.a-persons-counterparty-name-is-kept. The name field stays not marked personal, as Intake's legal-request.f.counterparty-name.
- q.legal-repository-document-counterparty-how-small-a-spelling-difference: written into legal-repository-document.c.names-match (a condition row, so no status).
- q.legal-counterparty-name-add-spaces, q.legal-counterparty-name-add-from-a-draft.
- q.legal-repository-document-duplicate-number-is-kept.
- q.legal-repository-document-delete-when-the-page-is-left: NOT the recommended option. A closed browser now deletes the document too. New open question for a crashed or cut-off browser: q.legal-repository-document-delete-when-the-browser-is-cut-off (engineering), on new rule legal-repository-document.delete.r.a-browser-cut-off-while-the-message-shows.
- q.legal-repository-document-a-gone-document-on-an-open-page, q.legal-repository-document-delete-an-in-process-row.
- q.legal-repository-document-nothing-to-download-yet, q.legal-repository-document-zip-file-names.
- q.legal-repository-field-edit-spaces, q.legal-repository-field-edit-document-gone.
- q.legal-repository-import-connection-copy-fails, q.legal-repository-import-leaving-mid-upload.
- q.conv-messages-position-and-timing: every message stays 5 to 7 seconds, place stays the library default. Not the recommended option (at least 10 seconds for Undo). This makes the Undo window 5 to 7 seconds.
- q.legal-repository-document-a-hand-edit-puts-it-past-retention (one-way, "Warn before saving"): decision page dec.2026-11-13.warn-before-an-edit-makes-it-due. New screen screen.repository-retention-warning with .save and .cancel (both `no action:`; sharing one start across set-end-date, set-renewal and set-terminated fails K12), plus a `t.erase-warning` screen text row on each of the three set-* pages.

## Still open, moved
- q.legal-repository-import-what-the-ai-keeps: stays open, `who: [engineering]`, the person's line noted under it.

## Added quote
- legal-repository-import.r.one-import-per-signed-document and dec.2026-11-12.one-repository-document-per-signed-document now quote "Without the certificate: DocuSign's signed copy only".

## For the Intake owner (part-4-requests)
- legal-request.legal-intake-update-draft no longer starts legal-counterparty-name.add: a chat draft's counterparty joins the list only on submit (legal-intake-settings.legal-intake-create-request). It was dropped from the add page's `started_by`, and the old rule id moved to old_ids (`a-draft-requests-name-joins -> a-drafts-name-joins-on-submit`). If the Intake update-draft page names the counterparty list anywhere, it should stop.

## Not run
- build.py: not run, because another agent is writing prd/journeys.md at the same time. K36 stays until the integrator builds.
- carry_in.py check: not run; this brief carried request-file lines, not an answers.md batch.
