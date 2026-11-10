---
slice: slice.playbook-comments-pane-not-ok-answer
bug: bug.playbook-comments-pane-not-in-book
finder: finder-c
angle: by automation
kind_of_miss: a built screen or automation the app runs today has no book row, because its change note went to done with no rows
---

| place | why it may be the same miss |
|---|---|
| legal-comment | the 7 actions of `Legal Playbook \| Comments` (legal-comment.legal-playbook-comments-add, -delete, -delete-reply, -edit, -edit-reply, -reply, -resolve) are the known gap this slice is about; already tracked, listed here for completeness, not a new place |
| book.features | automation `Legal Intake \| Show Request` has no action page and no not-written row for `e-artifact-detail.legal-intake-show-request`; the thing's not-written reason on features.md only covers the playbook-import and master-chat readers, not this writer |
| legal-activity | automation `Legal Intake \| DocuSign` has no page and no not-written row for its 3 actions (legal-activity.legal-intake-docusign-remind, -send, -sync) |
| legal-activity | automation `Legal Intake \| Mask at completion` has no page and no not-written row for legal-activity.legal-intake-mask-at-completion |
| legal-activity | automation `Legal Intake \| QA test records (test only)` has no page and no not-written row for its 4 actions (legal-activity.legal-intake-qa-test-records-test-only-activity, -cleanup, -draft, -dropeditorfile) |
| legal-comment | automation `Legal Document \| Word Comments` has no page and no not-written row for legal-comment.legal-document-word-comments-sweep |
| legal-comment | automation `Legal Intake \| Delete Request` has no page and no not-written row for legal-comment.legal-intake-delete-request |
| legal-document | automation `Legal Document \| Editor Sync` has no page and no not-written row for legal-document.editor-sync, though two decisions (dec.2026-11-01.editor-sync-who-may-is-the-developers-call, dec.2026-11-02.editor-sync-runs-for-the-timer-or-a-caller-who-may-act) settle who-may for it without a rule page existing |
| legal-document | automation `Legal Email \| What Changed` has no page and no not-written row for legal-document.legal-email-what-changed |
| legal-document | automation `Legal Document \| SharePoint` has no page and no not-written row for its 2 actions (legal-document.sharepoint-open, legal-document.sharepoint-push) |
| legal-email | automation `Legal Email \| Check` has no page and no not-written row for legal-email.check, while its sibling legal-email.create has a written page |
| legal-request | automation `Legal Intake \| Check Details` has no page and no not-written row for legal-request.legal-intake-check-details |
| legal-request | automation `Legal Intake \| Create Request (gated)` has no page and no not-written row for legal-request.legal-intake-create-request-gated |
| legal-request | automation `Legal Intake \| Refresh Summary` has no page and no not-written row for legal-request.legal-intake-refresh-summary |
| legal-request | automation `Legal Intake \| Route Request` has no page and no not-written row for legal-request.legal-intake-route-request |
