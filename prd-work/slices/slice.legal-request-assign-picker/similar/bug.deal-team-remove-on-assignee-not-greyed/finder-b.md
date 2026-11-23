---
slice: slice.legal-request-assign-picker
bug: bug.deal-team-remove-on-assignee-not-greyed
finder: finder-b
angle: by screen
kind_of_miss: a second control that writes a gated field stays live for people the gate refuses
---

| place | why it may be the same miss |
|---|---|
| screen.request-page.doc-signing-warning | its Change signer link opens the same Change signer as screen.request-page.doc-menu-change-signer (assignee or legal admin, legal-request.r.the-assignee-and-legal-admins-send-and-manage), but its who-sees column is "actor.lawyer, actor.legal-admin, anyone who can see the request" |
| screen.request-page.more-message | a second way to write status (a question moves the request to Waiting through Update Field) beside screen.request-page.status-button; its who-sees column is "actor.lawyer, actor.legal-admin", wider than the assignee-or-legal-admin gate on status |
| screen.repository-details.status | opens the Status dropdown for any Editor, but its option screen.repository-details.status-option is owner or Legal Admin only (legal-repository-document.set-terminated.r.only-the-owner-or-a-legal-admin-sets-it) |
| screen.repository-status-warning.save | "clears the status set by hand", a second write of the Status field, yet its who-sees column is any Editor, wider than set-terminated's owner-or-Legal-Admin gate |
| screen.repository-details.end-date-day | picking an End date opens the warning that clears a hand-set Status; who-sees is any Editor while the Status field is owner or Legal Admin only |
| screen.repository-details.end-date-clear | the same: clearing the End date reaches the warning that drops the hand-set Status, live for any Editor |
| screen.confirm-delete-playbook.delete | the write control of the playbook delete; who-sees is "actor.lawyer, actor.legal-admin" while obj-lb-playbook.lb-playbook-archive-delete.r.only-a-legal-admin-deletes is decided |
| screen.playbooks-list-screen.delete | the where column narrows to "a Legal Admin alone" but the who-sees column is still "actor.lawyer, actor.legal-admin"; one of two Delete entries (with screen.playbook-artifact.delete) for one gated write |
| screen.playbook-artifact.delete | second Delete entry for the same playbook delete; who-sees "actor.lawyer, actor.legal-admin" against only-a-legal-admin-deletes |
| screen.playbooks-list-screen.archive | one of two Archive entries; who-sees "actor.lawyer, actor.legal-admin" while obj-lb-playbook.lb-playbook-archive-archive.r.only-a-legal-admin-archives is decided |
| screen.playbook-artifact.archive | the other Archive entry, same wider who-sees against only-a-legal-admin-archives |
| screen.playbook-artifact.archived-banner-restore | one of three Restore entries (with screen.playbooks-list-screen.restore and screen.playbook-artifact.restore-to-drafts); who-sees "actor.lawyer, actor.legal-admin" against obj-lb-playbook.lb-playbook-archive-unarchive.r.the-owner-or-a-legal-admin-restores |
| screen.publish-playbook-dialog.who-can-view | the publish dialog writes who can view (obj-lb-playbook.set-audience) for the owner or a Legal Admin, while the Share dialog's entry is owner-only and set-audience.r.only-the-owner-sets-who-can-view says the owner alone; who-sees is "actor.lawyer, actor.legal-admin" |
| screen.request-page.email-review-open-in-outlook | the modal's write control for legal-email.create; screen.request-page.email-outlook is drawn only for the assignee or a legal admin (legal-email.create.r.who-may), but this second control's who-sees is "actor.lawyer, actor.legal-admin" |
