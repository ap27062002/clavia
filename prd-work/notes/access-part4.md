# Side and level roles: part 4 (Requests) and its screens

From dec.2026-11-19.side-and-level-roles-given-by-six-teams. Only how a person's side and level are
held and read changed; no ability was added or taken away, and no `who_may` actor id changed.
`prd/part-4-requests/legal-request/00-about.md` is another agent's and is not in this list.

Where a rule's old decision answers a question the rule waits on, or lists the rule in its
`changes`, the rule keeps that decision (K57, R17) and names dec.2026-11-19 in its sentence instead.
Those rows are marked "decision kept" below.

| row id | page | added/changed/removed | what (one line) |
|---|---|---|---|
| legal-activity.r.the-messages-column-shows-a-non-legal-reader-their-tags | prd/part-4-requests/legal-activity/00-about.md | changed | "on the Non-Legal / Legal team" now "on the Non-Legal / Legal side" (the side role, any level); 2026-11-19 source added; decision kept (dec.2026-11-01 lists it in changes) |
| legal-activity.legal-intake-add-note.r.legal-posts-a-note-from-the-box (prose) | prd/part-4-requests/legal-activity/legal-intake-add-note.md | changed | "somebody without a Legal role" now "somebody not on the Legal side, without the Legal access role" |
| legal-activity.legal-intake-add-note.r.a-note-reaches-the-people-it-names | prd/part-4-requests/legal-activity/legal-intake-add-note.md | changed | "a stakeholder who holds no Legal role" now "not on the Legal side (no Legal access role)"; decision now dec.2026-11-19; source added |
| legal-activity.legal-intake-add-note.x.a-note-reaches-the-people-it-names | prd/part-4-requests/legal-activity/legal-intake-add-note.md | changed | Priya and Tom "on the Non-Legal side" instead of "no Legal role" |
| legal-activity.legal-intake-add-note.x.roger-answers-legals-message | prd/part-4-requests/legal-activity/legal-intake-add-note.md | changed | Mei "on the Non-Legal side" instead of "no Legal role" |
| legal-activity.legal-intake-add-note.x.nothing-asks-who-is-posting | prd/part-4-requests/legal-activity/legal-intake-add-note.md | changed | Mia "on the Non-Legal side" instead of "holds no Legal role" |
| legal-activity.legal-intake-add-note.x.a-post-is-refused-from-anybody-not-on-the-request | prd/part-4-requests/legal-activity/legal-intake-add-note.md | changed | Dev "on the Non-Legal side" instead of "holds no Legal role" |
| legal-activity.legal-intake-update-field.r.status-done-and-due-are-the-assignees-and-assigning-is-an-admins | prd/part-4-requests/legal-activity/legal-intake-update-field.md | changed | 2026-11-19 source added; decision kept (answers its question) |
| legal-activity.legal-intake-update-field.r.status-done-and-due-are-the-assignees-and-assigning-is-an-admins (prose) | prd/part-4-requests/legal-activity/legal-intake-update-field.md | changed | legal admin redefined as Legal access + Admin level from `legalAccess`, Non-Legal Admin and share Admin excluded, empty setting refuses; the code's Legal team + Teams by Roles Admin ids read moved to a "gap" paragraph |
| legal-activity.legal-intake-update-field.x.a-lawyer-on-someone-elses-request | prd/part-4-requests/legal-activity/legal-intake-update-field.md | changed | Grace "a legal admin (Legal access + Admin level)" instead of "holds the Admin role" |
| legal-document.run-playbook.r.only-legal-runs | prd/part-4-requests/legal-document/run-playbook.md | changed | "without the Legal or Admin app role" now "not on the Legal side (Legal access role); Non-Legal Admin and share Admin do not count"; source added; decision kept |
| legal-document.run-playbook.r.no-results-for-non-legal | prd/part-4-requests/legal-document/run-playbook.md | changed | same rewording to the Legal side; source added; decision kept |
| legal-document.run-playbook.r.the-tab-for-non-legal | prd/part-4-requests/legal-document/run-playbook.md | changed | same rewording to the Legal side; source added; decision kept |
| legal-document.run-playbook.x.ana-runs-the-nda-playbook | prd/part-4-requests/legal-document/run-playbook.md | changed | Ana "holds the Legal access role" instead of "has the Legal app role" |
| legal-document.run-playbook.x.priya-cannot-run | prd/part-4-requests/legal-document/run-playbook.md | changed | Priya is now a Non-Legal Admin (Non-Legal access + Admin level), and is still refused |
| legal-document.undo-suggestion.r.only-legal-undoes | prd/part-4-requests/legal-document/undo-suggestion.md | changed | "without the Legal or Admin app role" now "not on the Legal side"; source added; decision kept |
| legal-document.undo-suggestion.x.ana-applies-without-tracking | prd/part-4-requests/legal-document/undo-suggestion.md | changed | Ana "holds the Legal access role" |
| legal-document.ask-in-pane.r.who-may-ask | prd/part-4-requests/legal-document/ask-in-pane.md | changed | "without the Legal or Admin app role" now "not on the Legal side"; source added; decision kept |
| legal-document.ask-in-pane.r.the-tab-for-non-legal | prd/part-4-requests/legal-document/ask-in-pane.md | changed | same rewording to the Legal side; source added; decision kept |
| legal-document.ask-in-pane.x.ana-asks-about-the-term | prd/part-4-requests/legal-document/ask-in-pane.md | changed | Ana "holds the Legal access role" |
| legal-document.apply-suggestion.x.ana-applies-fallback-1 | prd/part-4-requests/legal-document/apply-suggestion.md | changed | Ana "holds the Legal access role" |
| legal-document.apply-suggestion.x.ana-reads-what-each-apply-does | prd/part-4-requests/legal-document/apply-suggestion.md | changed | Ana "holds the Legal access role" |
| legal-document.open-in-editor.r.who-may | prd/part-4-requests/legal-document/open-in-editor.md | changed | lawyer or legal admin spelled out as the Legal side (any level); decision now dec.2026-11-19; source added |
| legal-document.open-in-editor.r.who-may (prose) | prd/part-4-requests/legal-document/open-in-editor.md | changed | "how a lawyer or legal admin is known" now the Legal access role from `legalSideRoleIds`, empty refuses; answers the old role-gated question for Open in Word; the 2026-11-01 Legal-or-Admin app role read is a gap |
| legal-document.edit-in-place.r.who-may | prd/part-4-requests/legal-document/edit-in-place.md | changed | "app role is Legal or Admin" now "on the Legal side (Legal access role, any level)"; source added; decision kept (dec.2026-11-03 lists it in changes) |
| legal-document.edit-in-place.x.a-lawyer-fixes-a-word | prd/part-4-requests/legal-document/edit-in-place.md | changed | Ana "holds the Legal access role" |
| legal-document.edit-in-place.x.a-requester-reads-why | prd/part-4-requests/legal-document/edit-in-place.md | changed | Priya "on the Non-Legal side, whatever her level" instead of "no Legal or Admin app role" |
| legal-document.edit-in-place.x.ana-fixes-a-word-in-v1 | prd/part-4-requests/legal-document/edit-in-place.md | changed | Ana "holds the Legal access role" |
| legal-document.edit-in-place.x.ana-reads-v2-and-edits-in-word | prd/part-4-requests/legal-document/edit-in-place.md | changed | Ana "holds the Legal access role" |
| legal-document.edit-in-place.x.ana-reads-a-redline-with-a-moved-clause | prd/part-4-requests/legal-document/edit-in-place.md | changed | Ana "holds the Legal access role" |
| legal-document.delete (section 1 prose) | prd/part-4-requests/legal-document/delete.md | changed | who may delete is now read as the Legal side from `legalSideRoleIds` (answers the old role-gated question for a document's Delete); the code's app Legal role read is a gap; screen offer "today" to app Legal role holders |
| legal-document.delete.r.only-legal-may-delete (prose) | prd/part-4-requests/legal-document/delete.md | changed | rule kept as `today`; added "what this rule means now, and the gap": Legal side, empty setting refuses, Non-Legal Admin / share Admin do not pass |
| legal-document.delete.r.a-delete-takes-the-threads-and-the-row | prd/part-4-requests/legal-document/delete.md | changed | "someone with a Legal role" now "someone who may delete it (r.only-legal-may-delete)" |
| legal-document.delete.r.a-delete-erases-every-versions-editable-doc | prd/part-4-requests/legal-document/delete.md | changed | "someone with a Legal role" now "someone who may delete it (r.only-legal-may-delete)" |
| legal-document.delete.r.goes-ahead-while-a-copy-cannot-be-erased | prd/part-4-requests/legal-document/delete.md | changed | "someone with a Legal role" now "someone who may delete it (r.only-legal-may-delete)" |
| legal-document.delete.x.a-requester-cannot-delete | prd/part-4-requests/legal-document/delete.md | changed | Nora "on the Non-Legal side (no Legal access role)" |
| legal-document.delete.x.delete-takes-the-row | prd/part-4-requests/legal-document/delete.md | changed | Ana "holds the Legal access role" |
| legal-document.delete.t.delete-item | prd/part-4-requests/legal-document/delete.md | changed | "offered only to a Legal role" now "offered only to the Legal side (r.only-legal-may-delete)" |
| legal-document.conflict.change-tests-nobody | prd/part-4-requests/legal-document/00-about.md | changed | "a Legal role's only" now "the Legal side's only", with the server's app Legal role read named as a gap |
| legal-document.add.r.who-may-add | prd/part-4-requests/legal-document/add.md | changed | "holds an app Legal role" now "on the Legal side (Legal access role, any level); Non-Legal Admin / share Admin do not count"; source added; decision kept |
| legal-document.add.x.only-legal-and-the-asker-at-submit-add | prd/part-4-requests/legal-document/add.md | changed | Ana "holding the Legal access role" |
| legal-document.propose-edits-by-chat.x.ana-asks-for-three-years | prd/part-4-requests/legal-document/propose-edits-by-chat.md | changed | Ana "holds the Legal access role" |
| legal-document.propose-edits-by-chat.x.a-requester-asks | prd/part-4-requests/legal-document/propose-edits-by-chat.md | changed | Priya "on the Non-Legal side (no Legal access role)" |
| legal-document.propose-edits-by-chat.x.ana-changes-the-date-again | prd/part-4-requests/legal-document/propose-edits-by-chat.md | changed | Ana "holds the Legal access role" |
| legal-document.propose-edits-by-chat.x.the-panel-opens-the-nda | prd/part-4-requests/legal-document/propose-edits-by-chat.md | changed | Ana "holds the Legal access role" |
| legal-document.propose-edits-by-chat.x.a-comparison-opens-beside-the-chat | prd/part-4-requests/legal-document/propose-edits-by-chat.md | changed | Ana "holds the Legal access role" |
| legal-document.propose-edits-by-chat.x.the-panel-shows-the-nda-read-only | prd/part-4-requests/legal-document/propose-edits-by-chat.md | changed | Ana "holds the Legal access role" |
| legal-document.track-changes.x.ana-changes-a-term | prd/part-4-requests/legal-document/track-changes.md | changed | Ana "holds the Legal access role" |
| legal-document.track-changes.x.a-requester-sees-the-marks | prd/part-4-requests/legal-document/track-changes.md | changed | Priya "on the Non-Legal side" |
| legal-document.accept-reject-change.x.reject-all | prd/part-4-requests/legal-document/accept-reject-change.md | changed | Priya "on the Non-Legal side" |
| legal-document.accept-reject-change.x.ana-settles-clavias-change-in-word | prd/part-4-requests/legal-document/accept-reject-change.md | changed | Ana "holds the Legal access role" |
| legal-document.download.r.the-copy-holds-only-threads-the-person-may-read (prose) | prd/part-4-requests/legal-document/download.md | changed | rule kept as `today`; prose adds that legal now means the Legal side from `legalSideRoleIds`, and the run's app Legal role read is a gap |
| legal-document.download.x.a-non-legal-assignee-gets-only-their-threads | prd/part-4-requests/legal-document/download.md | changed | Zoe "on the Non-Legal side (no Legal access role)" |
| legal-document.download.x.legal-gets-every-thread | prd/part-4-requests/legal-document/download.md | changed | the lawyer "holds the Legal access role" |
| legal-document.download.x.someone-not-on-the-request-gets-none | prd/part-4-requests/legal-document/download.md | changed | "holds no Legal access role" |
| q.legal-request-channel-who-may-lift-out | prd/part-4-requests/legal-request/lift-out-joined-ask.md | changed | open question's option "anybody on the Legal team" now "anybody on the Legal side (Legal access role, any level)"; still open |
| legal-request.delete (section 1 prose) | prd/part-4-requests/legal-request/delete.md | changed | adds: legal admin read as Legal access + Admin level from `legalAccess`; both ends still test the Legal team id, a gap |
| legal-request.delete.r.only-a-legal-admin-may-delete (prose) | prd/part-4-requests/legal-request/delete.md | changed | rule kept as `today`; added "the decided reading, and the gap" (Legal access + Admin level, empty refuses, Non-Legal Admin / share Admin do not pass) |
| legal-request.delete.x.a-lawyer-sees-no-delete | prd/part-4-requests/legal-request/delete.md | changed | Tom "Legal access + Senior level, not Admin" instead of "Legal team, without the Teams by Roles Admin role" |
| legal-comment.r.a-comment-is-legals-own-unless-you-are-mentioned (prose) | prd/part-4-requests/legal-comment/00-about.md | changed | "Legal is the Legal or Admin app role" now history; legal is the Legal side from `legalAccess`, the app roles read is a gap |
| legal-comment.r.legal-reads-every-comment-and-non-legal-reads-their-tags | prd/part-4-requests/legal-comment/00-about.md | changed | "everyone on the Legal team, whatever their role" now "everyone on the Legal side, whatever their level"; source added; decision kept (dec.2026-11-01 lists it in changes) |
| legal-comment.r.legal-reads-every-comment-and-non-legal-reads-their-tags (prose) | prd/part-4-requests/legal-comment/00-about.md | changed | "a Senior on the Legal team" now "on the Legal side"; the code's app Legal role read named as a gap; "nothing stores" now "nothing reads" a Senior or Junior |
| legal-comment.r.a-non-legal-assignee-may-read-and-reply (prose) | prd/part-4-requests/legal-comment/00-about.md | changed | the v18 lookup of the app Legal role kept as today's code and named a gap against the Legal access side role |
| legal-comment.sync-comment.r.only-legal-reads-who-a-word-tag-left-off-the-deal-team | prd/part-4-requests/legal-comment/sync-comment.md | changed | legal admin "an Admin role, or the Legal team's Admin" now Legal access + Admin level; says Non-Legal Admin and share Admin are no longer asked (old wording let any Admin through); source added; code gap paragraph; decision kept (dec.2026-11-14 lists it in changes) |
| legal-comment.sync-comment.x.a-word-tag-of-a-lawyer-off-the-deal-team-is-listed | prd/part-4-requests/legal-comment/sync-comment.md | changed | Mia "(the Legal access role)" instead of "(the Legal role)" |
| obj-lb-request.assign.r.only-the-legal-side-may-be-picked | prd/part-4-requests/obj-lb-request/assign.md | changed | "on the legal side of the team" now "on the Legal side (Legal access role, any level)"; resolver's app Legal role read named a gap; decision now dec.2026-11-19; source added |
| obj-lb-request.delete.r.only-an-admin-deletes | prd/part-4-requests/obj-lb-request/delete.md | changed | legal admin defined as Legal access + Admin level, Non-Legal Admin / share Admin excluded; decision now dec.2026-11-19; source added |
| legal-email.create.r.who-may | prd/part-4-requests/legal-email/create.md | changed | legal admin now Legal access + Admin level; says Non-Legal Admin and share Admin no longer pass (old reading by either Admin app role let them); decision now dec.2026-11-19 (dec.2026-11-01 named in the sentence); source added |
| legal-email.create.r.who-may (prose) | prd/part-4-requests/legal-email/create.md | changed | "Who is a legal admin" rewritten to the two roles from `legalAccess`; the code's two Admin app role ids moved to a "gap" paragraph |
| book.screens-part-4-requests (Who sees the three as controls) | prd/screens/part-4-requests.md | changed | legal admin now Legal access + Admin level from `legalAccess`; the Legal team + Teams by Roles Admin ids named as today's code, a gap |
| screen.intake-list.status-button | prd/screens/part-4-requests.md | changed | who column "(Legal team and Admin role)" now "(Legal access and Admin level roles)" |
| screen.intake-list.status-option | prd/screens/part-4-requests.md | changed | who column "(Legal team and Admin role)" now "(Legal access and Admin level roles)" |
| screen.intake-list.assignee-button | prd/screens/part-4-requests.md | changed | who column "(Legal team and Admin role)" now "(Legal access and Admin level roles)" |
| screen.intake-list.assignee-option | prd/screens/part-4-requests.md | changed | who column "(Legal team and Admin role)" now "(Legal access and Admin level roles)" |
| screen.intake-list.due-button | prd/screens/part-4-requests.md | changed | who column "(Legal team and Admin role)" now "(Legal access and Admin level roles)" |
| screen.request-page.status-button | prd/screens/part-4-requests.md | changed | who column "(Legal team and Admin role)" now "(Legal access and Admin level roles)" |
| screen.request-page.assignee-button | prd/screens/part-4-requests.md | changed | who column "(Legal team and Admin role)" now "(Legal access and Admin level roles)" |
| screen.request-page.assignee-option | prd/screens/part-4-requests.md | changed | who column "(Legal team and Admin role)" now "(Legal access and Admin level roles)" |
| screen.request-page.status-option-cancelled | prd/screens/part-4-requests.md | changed | who column "(Legal team and Admin role)" now "(Legal access and Admin level roles)" |
| screen.request-page.email-outlook | prd/screens/part-4-requests.md | changed | "legal admin (the Admin app role)" now "Legal access and Admin level roles (legal-email.create.r.who-may)"; the Admin app role read named a gap |
| screen.request-document-artifact.email-outlook | prd/screens/part-4-requests.md | changed | same as screen.request-page.email-outlook |
| screen.request-page.comment-add | prd/screens/part-4-requests.md | changed | "legal only (the Legal or Admin app role)" now the Legal side (Legal access role); the 2026-11-01 app role read named a gap |
| screen.requester-portal.exit | prd/screens/part-4-requests.md | changed | "a person on the Legal team" now "on the Legal side (Legal access role)"; the code's Legal team id test (`onLegalTeam`) named a gap |

## Left as they are, on purpose

- Answered question blocks (q.legal-document-playbook-who-may-run-and-apply, q.legal-document-delete-who-may,
  q.legal-document-download-invited-legal, q.app-role-ids-are-the-apps-own) keep their words: they record what
  was asked and answered then.
- `pm:answers.md` source quotes that say "the Legal or Admin app role" or "a Legal role" stay word for word.
- legal-document.save-version.r.who-may and its example are `status: removed`.
- The legal-comment conflict row on resolve/reopen and q.legal-comment-resolve-reopen-gate-now-shipped describe
  Change Comment version 12's code as history.
- legal-document.delete.r.only-legal-may-delete, legal-document.download.r.the-copy-holds-only-threads-the-person-may-read
  and legal-request.delete.r.only-a-legal-admin-may-delete stay `today` with their code words; each has a gap paragraph.
