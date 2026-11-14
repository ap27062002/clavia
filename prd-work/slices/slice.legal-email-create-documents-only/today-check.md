---
slice: slice.legal-email-create-documents-only
kind: today-check
checker: today-checker-1
made_at: 2026-11-14T11:15:53Z
status: done
---

# Today check: Email with Outlook becomes one page of documents, and the draft opens with only the attachments

Sample from `check.py --sample`: t.01, t.02, t.03, t.04, t.05, t.06, t.07, t.08, t.09, t.10, t.13, t.14, t.15, t.20 (14 claims).

Code read on main's code in this worktree (app/src/clavia/intake/EmailWithOutlook.tsx, 596 lines, unmodified; RequestPage.tsx;
shared/ClaviaDialog.tsx; backend/entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_3.json, the only version of
Legal Email | Create on disk).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.01 | yes | yes | yes | RequestPage.tsx:3565 the icon sets emailing; :3906 renders EmailWithOutlook with docId=doc.id; useState<'compose' \| 'review'>('compose') at :196, and :334 branches on it |
| t.02 | yes | yes | yes | the panel div at :400 has no condition (only its body hides with nothing ticked); the effect at :223 re-runs on `ticked` (id:version keys); on open the on-screen document is pre-ticked (:189), so it asks on open; with nothing ticked it sets an empty panel without asking |
| t.03 | yes | yes | yes | :257 text = body ?? draftBody(..., draftOf); draftOf (:249) takes the panel block's bullets; the textarea at :455 sets body on first keystroke, Redraft sets it back to null |
| t.04 | yes | yes | yes | :256 subj = subject ?? draftSubject(cpName, items, ...); onChange at :354 sets subject, after which it no longer follows the ticks |
| t.05 | yes | yes | yes | :261 canReview; footer :475-481 is Cancel (leave) and Review disabled={!canReview}; stale = staleMentions of the typed body only |
| t.06 | yes | yes | yes | Open in Outlook only in the review branch footer (:576), beside Back (:573); disabled also while asking or once draftLink is set; addressesOf (:36) splits on comma, semicolon, space and puts non-addresses in bad |
| t.07 | yes | yes | yes | openInOutlook (:287) calls create with to from typed.to, subject: subj, message: text, attachments; RequestPage :3917 passes it through as emailCreate({ requestId, documentId, ...m }) |
| t.08 | yes | yes | yes | :553-557 alert "<words> is/are not an email address." when typed.bad is non-empty, review step only |
| t.09 | yes | yes | yes | × and Cancel call leave (:333): discard confirm when edited (subject, body or To typed, :258) and no draftLink; onEscape (:330) on review goes to compose unless draftLink; ClaviaConfirm title "Discard this email?" at :588 |
| t.10 | yes | yes | yes | not only the comment: ClaviaDialog.tsx:57 closes on backdrop click only when `backdrop` is true, and EmailWithOutlook passes backdrop={false} at :328 |
| t.13 | yes | yes | yes | :359 Attach hint `${items.length} of ${docs.length}`, docs is every document of the request; "0 of 2" with two documents and none ticked |
| t.14 | yes | yes | yes | version 3 is the only one on disk; check node: to = p.to filtered to entries with an email or name, then if (!to) fail; runs after the assignee and Outlook-connected checks |
| t.15 | yes | yes | yes | same node, after the To and no-email checks: if (!str(p.subject)) fail('The subject is empty.'); str trims, so a blank subject is refused too |
| t.20 | yes | yes | yes | finish node line 40: names = to ? ... : '' (empty for nobody), lines 42/46 always append ' to ' + names; no branch for an empty To; today t.14 stops an empty To before this node |
