---
id: book.screens-part-6-vault
kind: screens
title: Screens index: Repository
status: draft
old_ids: [screen.repository-upload-progress.retry -> screen.repository-upload-progress.retry-reason]
---

# Screens index: Repository

Every control on the Repository's screens, with the one action it calls. Find the words you see in
the app, then follow the action id. A control that calls nothing says why. Behaviour is never
written here; it is on the action page or the thing page.

Nothing of the Repository is built yet, so every `where` cell starts `ours:` and every source quotes
the request. The Repository replaces the Vault, at `/repository`, and an old `/vault` or
`/vault/:id` link opens its list (legal-repository-document.r.where-the-repository-sits). Part 1's
two Vault Ask Clavia controls are not redefined here; they go with the Vault. No connect dialog is
listed: no person connects SharePoint or Google Drive in the app
(legal-repository-import.r.files-come-through-the-one-company-connection).

Where the list behaves as Intake's does, a control's cell says `see <Intake id>` and the Repository's
own rule is legal-repository-document.r.the-list-loads-as-the-intake-list-does.

<!-- made by build.py: start. Do not edit by hand. -->
**What happens when you press it.** Each control's action has one answer page.

| control | words shown | answer page |
|---|---|---|
| screen.bot-turn.artifact-card | the carded thing's name, with a line under it | [answers/canvas-open-playbook.md](../answers/canvas-open-playbook.md) or [answers/canvas-open-request.md](../answers/canvas-open-request.md) |
| screen.bot-turn.suggestion | the suggested question, in its own words, under the heading Suggestions | [answers/chat-thread-ask.md](../answers/chat-thread-ask.md) |
| screen.canvas.back | Back to Playbooks (the aria-label and the title) | [answers/canvas-close.md](../answers/canvas-close.md) |
| screen.canvas.close | Close (the aria-label and the title) | [answers/canvas-close.md](../answers/canvas-close.md) |
| screen.canvas.edit-with-chat | Edit with chat | [answers/chat-thread-playbook-thread.md](../answers/chat-thread-playbook-thread.md) or [answers/canvas-open-playbook.md](../answers/canvas-open-playbook.md) |
| screen.canvas.escape | Escape | [answers/canvas-close.md](../answers/canvas-close.md) or [answers/canvas-set-expanded.md](../answers/canvas-set-expanded.md) |
| screen.canvas.full-screen | Full screen, or Exit full screen once it is (the aria-label and the title) | [answers/canvas-set-expanded.md](../answers/canvas-set-expanded.md) |
| screen.canvas.resize | Resize artifact panel (the aria-label); it shows no words | [answers/canvas-set-width.md](../answers/canvas-set-width.md) |
| screen.canvas.route-change | no words: nobody presses it | [answers/canvas-close.md](../answers/canvas-close.md) |
| screen.canvas.version-pick | one version: v<n>, its own title, and the day and time it was taken, or Latest on the newest | [answers/canvas-set-version.md](../answers/canvas-set-version.md) |
| screen.composer.enter | Enter, without Shift | [answers/chat-thread-ask.md](../answers/chat-thread-ask.md) |
| screen.composer.send | Send (the aria-label), and it is off until there is something to send | [answers/chat-thread-ask.md](../answers/chat-thread-ask.md) |
| screen.confirm-delete-clause.delete | Delete | [answers/obj-lb-playbook-clause-remove.md](../answers/obj-lb-playbook-clause-remove.md) |
| screen.confirm-delete-playbook.delete | Delete, under This will permanently delete “<name>” with its clauses and versions, even if it was published or a contract uses it. | [answers/obj-lb-playbook-lb-playbook-archive-delete.md](../answers/obj-lb-playbook-lb-playbook-archive-delete.md) |
| screen.confirm-delete-section.delete | Delete, under This will delete “<section>” and the <n> clauses in it. | [answers/obj-lb-playbook-clause-remove.md](../answers/obj-lb-playbook-clause-remove.md) |
| screen.intake-list.assignee-option | one app user's name | [answers/legal-activity-legal-intake-update-field.md](../answers/legal-activity-legal-intake-update-field.md) |
| screen.intake-list.assignee-reroute | Run the routing rules again | [answers/obj-lb-request-lb-intake-route-request.md](../answers/obj-lb-request-lb-intake-route-request.md) |
| screen.intake-list.due-button | the due date, for example 20 Nov 2026, or Set a date | [answers/legal-activity-legal-intake-update-field.md](../answers/legal-activity-legal-intake-update-field.md) |
| screen.intake-list.row-delete | Delete (the request page's own menu keeps Delete Request) | [answers/legal-request-delete.md](../answers/legal-request-delete.md) |
| screen.intake-list.row-follow | Follow, or Unfollow on a request you follow | [answers/legal-activity-legal-intake-update-field.md](../answers/legal-activity-legal-intake-update-field.md) |
| screen.intake-list.row-mark-completed | Mark as Completed | [answers/legal-activity-legal-intake-update-field.md](../answers/legal-activity-legal-intake-update-field.md) |
| screen.intake-list.row-reopen | Reopen | [answers/legal-activity-legal-intake-update-field.md](../answers/legal-activity-legal-intake-update-field.md) |
| screen.intake-list.status-option | New, Drafting, Negotiation, Waiting, Out for signature, Signed or Cancelled, the finished one named in the request's own ladder's word: Answered on an advice ask, Sent on a notice, Signed on everything else (LB-324) | [answers/legal-activity-legal-intake-update-field.md](../answers/legal-activity-legal-intake-update-field.md) |
| screen.new-playbook-menu.build-manually | Build manually, with the line An empty playbook. Add sections and clauses yourself. | [answers/obj-lb-playbook-create.md](../answers/obj-lb-playbook-create.md) |
| screen.playbook-artifact.archive | Archive, and Archiving… while it runs | [answers/obj-lb-playbook-lb-playbook-archive-archive.md](../answers/obj-lb-playbook-lb-playbook-archive-archive.md) |
| screen.playbook-artifact.archived-banner-restore | Restore, in a band that says "Archived · read-only. Restore it to edit or publish it." | [answers/obj-lb-playbook-lb-playbook-archive-unarchive.md](../answers/obj-lb-playbook-lb-playbook-archive-unarchive.md) |
| screen.playbook-artifact.change-owner | Change owner | [answers/obj-lb-playbook-change-owner.md](../answers/obj-lb-playbook-change-owner.md) |
| screen.playbook-artifact.name | the playbook's name, typed over where it is written (Rename, the tooltip) | [answers/obj-lb-playbook-rename.md](../answers/obj-lb-playbook-rename.md) |
| screen.playbook-artifact.rename | Rename | [answers/obj-lb-playbook-rename.md](../answers/obj-lb-playbook-rename.md) |
| screen.playbook-artifact.restore-to-drafts | Restore, and Restoring… while it runs | [answers/obj-lb-playbook-lb-playbook-archive-unarchive.md](../answers/obj-lb-playbook-lb-playbook-archive-unarchive.md) |
| screen.playbook-artifact.restore-version | Restore version, and Restoring… while it runs | [answers/obj-lb-playbook-lb-playbook-restore-version.md](../answers/obj-lb-playbook-lb-playbook-restore-version.md) |
| screen.playbook-artifact.versions | Versions, opening the list of versions, newest first | [answers/canvas-set-version.md](../answers/canvas-set-version.md) |
| screen.playbook-chat-gate.clone | Clone, then Cloning… | [answers/obj-lb-playbook-lb-playbook-duplicate.md](../answers/obj-lb-playbook-lb-playbook-duplicate.md) |
| screen.playbook-chat.first-turn | Autosave: the first turn | [answers/obj-lb-playbook-save-chat-id.md](../answers/obj-lb-playbook-save-chat-id.md) |
| screen.playbook-chat.reply-card | the playbook's card under a reply | [answers/obj-lb-playbook-lb-playbook-import-from-eb.md](../answers/obj-lb-playbook-lb-playbook-import-from-eb.md) or [answers/canvas-open-playbook.md](../answers/canvas-open-playbook.md) |
| screen.playbook-chat.reply-done | Autosave: a reply ends | [answers/obj-lb-playbook-lb-playbook-import-from-eb.md](../answers/obj-lb-playbook-lb-playbook-import-from-eb.md) |
| screen.playbook-details-page.home | Home, or Back when the list opened it | [answers/canvas-close.md](../answers/canvas-close.md) |
| screen.playbook-view.add-clause-after | Add Clause | [answers/obj-lb-playbook-clause-add.md](../answers/obj-lb-playbook-clause-add.md) |
| screen.playbook-view.add-fallback | Add Fallback; today gone at four, though the product has no ceiling (obj-lb-playbook-clause.r.any-number-of-fallbacks), a gap | [answers/obj-lb-playbook-clause-edit.md](../answers/obj-lb-playbook-clause-edit.md) |
| screen.playbook-view.add-section | Add New Section | [answers/obj-lb-playbook-clause-add.md](../answers/obj-lb-playbook-clause-add.md) |
| screen.playbook-view.clause-title | the clause's title; Untitled clause when empty | [answers/obj-lb-playbook-clause-edit.md](../answers/obj-lb-playbook-clause-edit.md) |
| screen.playbook-view.delete-clause | Delete Clause (the tooltip), a bin | [answers/obj-lb-playbook-clause-remove.md](../answers/obj-lb-playbook-clause-remove.md) |
| screen.playbook-view.description | When should this playbook be used? Clavia reads this to pick it for a contract. (the placeholder) | [answers/obj-lb-playbook-edit-description.md](../answers/obj-lb-playbook-edit-description.md) |
| screen.playbook-view.drag | Drag to Reorder (the grip's tooltip); a row or heading of the clause list carries too | [answers/obj-lb-playbook-clause-reorder.md](../answers/obj-lb-playbook-clause-reorder.md) |
| screen.playbook-view.empty-add-clause | Add a clause | [answers/obj-lb-playbook-clause-add.md](../answers/obj-lb-playbook-clause-add.md) |
| screen.playbook-view.empty-add-section | Add a section | [answers/obj-lb-playbook-clause-add.md](../answers/obj-lb-playbook-clause-add.md) |
| screen.playbook-view.fallback | Fallback when the clause has one; Fallback 1, Fallback 2 and on when it has two or more: What we can concede to. | [answers/obj-lb-playbook-clause-edit.md](../answers/obj-lb-playbook-clause-edit.md) |
| screen.playbook-view.fallback-remove | Delete Fallback, or Delete Fallback 1, Delete Fallback 2 and on (the tooltip, with the card's own name), a bin | [answers/obj-lb-playbook-clause-edit.md](../answers/obj-lb-playbook-clause-edit.md) |
| screen.playbook-view.not-acceptable | Not acceptable: What we will not accept. | [answers/obj-lb-playbook-clause-edit.md](../answers/obj-lb-playbook-clause-edit.md) |
| screen.playbook-view.section-add-clause | Add Clause (the tooltip), a + | [answers/obj-lb-playbook-clause-add.md](../answers/obj-lb-playbook-clause-add.md) |
| screen.playbook-view.section-name | the section's name, typed over; Rename Section (the pencil's tooltip) in the clause list | [answers/obj-lb-playbook-clause-rename-section.md](../answers/obj-lb-playbook-clause-rename-section.md) |
| screen.playbook-view.starting-position | Starting Position: Our ideal position, in plain words. | [answers/obj-lb-playbook-clause-edit.md](../answers/obj-lb-playbook-clause-edit.md) |
| screen.playbook-view.title | the title, typed into; Untitled playbook when empty | [answers/obj-lb-playbook-rename.md](../answers/obj-lb-playbook-rename.md) |
| screen.playbook-view.undo-delete | Undo | [answers/obj-lb-playbook-clause-add.md](../answers/obj-lb-playbook-clause-add.md) |
| screen.playbooks-list-screen.duplicate | Duplicate | [answers/obj-lb-playbook-lb-playbook-duplicate.md](../answers/obj-lb-playbook-lb-playbook-duplicate.md) |
| screen.playbooks-list-screen.edit-with-chat | Edit with Chat | [answers/chat-thread-playbook-thread.md](../answers/chat-thread-playbook-thread.md) or [answers/canvas-open-playbook.md](../answers/canvas-open-playbook.md) |
| screen.playbooks-list-screen.open-playbook | no words: nobody presses it | [answers/canvas-open-playbook.md](../answers/canvas-open-playbook.md) |
| screen.playbooks-list-screen.row | the playbook's name, and the rest of its row | [answers/canvas-open-playbook.md](../answers/canvas-open-playbook.md) |
| screen.playbooks-list-screen.view | View | [answers/canvas-open-playbook.md](../answers/canvas-open-playbook.md) |
| screen.project-page.chat | the chat's own title | [answers/chat-thread-seed.md](../answers/chat-thread-seed.md) |
| screen.project-page.open-playbook | the item's own name | [answers/canvas-open-playbook.md](../answers/canvas-open-playbook.md) |
| screen.publish-playbook-dialog.link-name | the link name after /playbooks/; fixed after the first publish | [answers/obj-lb-playbook-set-link-name.md](../answers/obj-lb-playbook-set-link-name.md) |
| screen.publish-playbook-dialog.publish-changes-publish | Publish, Publish Changes, Publishing… while it runs | [answers/obj-lb-playbook-set-link-name.md](../answers/obj-lb-playbook-set-link-name.md) or [answers/obj-lb-playbook-set-audience.md](../answers/obj-lb-playbook-set-audience.md) or [answers/obj-lb-playbook-version-lb-playbook-publish.md](../answers/obj-lb-playbook-version-lb-playbook-publish.md) |
| screen.rename-chat.enter | Enter | [answers/chat-thread-rename.md](../answers/chat-thread-rename.md) |
| screen.rename-chat.update | Update, drawn off while the field is empty or a save is running | [answers/chat-thread-rename.md](../answers/chat-thread-rename.md) |
| screen.rename-playbook-dialog.name | Playbook name (the aria-label); Untitled playbook when empty | [answers/obj-lb-playbook-rename.md](../answers/obj-lb-playbook-rename.md) |
| screen.rename-playbook-dialog.rename | Rename | [answers/obj-lb-playbook-rename.md](../answers/obj-lb-playbook-rename.md) |
| screen.rename-playbook-dialog.undo | Undo, on Renamed to “<name>” | [answers/obj-lb-playbook-rename.md](../answers/obj-lb-playbook-rename.md) |
| screen.repository-delete-dialog.delete | Delete, shown as a dangerous action | [answers/legal-repository-document-delete.md](../answers/legal-repository-document-delete.md) |
| screen.repository-details.counterparty-name-input | the name in a text input; Enter saves | [answers/legal-repository-document-set-counterparty.md](../answers/legal-repository-document-set-counterparty.md) |
| screen.repository-details.counterparty-name-save | Save, off until the text has changed and is not empty | [answers/legal-repository-document-set-counterparty.md](../answers/legal-repository-document-set-counterparty.md) |
| screen.repository-details.counterparty-remove | × (Remove counterparty) | [answers/legal-repository-document-set-counterparty.md](../answers/legal-repository-document-set-counterparty.md) |
| screen.repository-details.custom-date-clear | Clear | [answers/legal-repository-field-edit.md](../answers/legal-repository-field-edit.md) |
| screen.repository-details.custom-date-day | a day of the month | [answers/legal-repository-field-edit.md](../answers/legal-repository-field-edit.md) |
| screen.repository-details.custom-date-today | Today | [answers/legal-repository-field-edit.md](../answers/legal-repository-field-edit.md) |
| screen.repository-details.custom-text-input | the value in a text input; Enter saves | [answers/legal-repository-field-edit.md](../answers/legal-repository-field-edit.md) |
| screen.repository-details.custom-text-save | Save, off while the text matches the saved value; on for an emptied box, which clears the value | [answers/legal-repository-field-edit.md](../answers/legal-repository-field-edit.md) |
| screen.repository-details.download | Download | [answers/legal-repository-document-download.md](../answers/legal-repository-document-download.md) |
| screen.repository-details.end-date-clear | Clear | [answers/legal-repository-document-set-end-date.md](../answers/legal-repository-document-set-end-date.md) |
| screen.repository-details.end-date-day | a day of the month | [answers/legal-repository-document-set-end-date.md](../answers/legal-repository-document-set-end-date.md) |
| screen.repository-details.end-date-today | Today | [answers/legal-repository-document-set-end-date.md](../answers/legal-repository-document-set-end-date.md) |
| screen.repository-details.renewal-option | Auto, Manual or None | [answers/legal-repository-document-set-renewal.md](../answers/legal-repository-document-set-renewal.md) |
| screen.repository-details.status-option | Active or Expired, as worked out, and Terminated | [answers/legal-repository-document-set-terminated.md](../answers/legal-repository-document-set-terminated.md) |
| screen.repository-details.type-option | Mutual NDA, One-way NDA, MSA, DPA, SoW, Order Form, Notice of Non-renewal or Other | [answers/legal-repository-document-set-type.md](../answers/legal-repository-document-set-type.md) |
| screen.repository-google-drive-picker.confirm | the picker's own confirm button, in Google's words | [answers/legal-repository-import-add-from-connection.md](../answers/legal-repository-import-add-from-connection.md) |
| screen.repository-list.group-download-zip | Download ZIP | [answers/legal-repository-document-download-group.md](../answers/legal-repository-document-download-group.md) |
| screen.repository-list.row-download | Download | [answers/legal-repository-document-download.md](../answers/legal-repository-document-download.md) |
| screen.repository-share-dialog.general-access | Restricted, or Everyone at <workspace> | [answers/legal-repository-document-share.md](../answers/legal-repository-document-share.md) |
| screen.repository-share-dialog.invite | Invite | [answers/legal-repository-document-share.md](../answers/legal-repository-document-share.md) |
| screen.repository-share-dialog.remove-access | Remove access, under a person's Viewer | [answers/legal-repository-document-share.md](../answers/legal-repository-document-share.md) |
| screen.repository-sharepoint-picker.confirm | the picker's own confirm button, in Microsoft's words | [answers/legal-repository-import-add-from-connection.md](../answers/legal-repository-import-add-from-connection.md) |
| screen.repository-upload-details.retry-all | Retry, off while the batch is processing or when nothing is left to retry; pointing at it while a file failed as not signed by all parties shows Documents with signing errors cannot be retried. Re-upload with all signs. | [answers/legal-repository-import-retry.md](../answers/legal-repository-import-retry.md) |
| screen.repository-upload-details.retry-file | a muted retry icon (Retry <file name>); then a spinner, then a tick, Added, or a cross, Failed again | [answers/legal-repository-import-retry.md](../answers/legal-repository-import-retry.md) |
| screen.repository-upload-menu.upload-files | Upload Files | [answers/legal-repository-import-add-from-device.md](../answers/legal-repository-import-add-from-device.md) |
| screen.request-artifact.edit-row | the row's own value, opening a choice list, our calendar or a text box | [answers/legal-request-legal-intake-update-draft.md](../answers/legal-request-legal-intake-update-draft.md) |
| screen.request-artifact.submit | Submit Request, or Open <request key> once it is sent | [answers/chat-thread-ask.md](../answers/chat-thread-ask.md) |
| screen.request-doc-ask.card-apply | Apply, with the same menu as a suggestion card | [answers/legal-document-apply-suggestion.md](../answers/legal-document-apply-suggestion.md) |
| screen.request-doc-ask.card-undo | Undo | [answers/legal-document-undo-suggestion.md](../answers/legal-document-undo-suggestion.md) |
| screen.request-doc-ask.send | the composer, sent with Send or Enter | [answers/legal-document-ask-in-pane.md](../answers/legal-document-ask-in-pane.md) |
| screen.request-doc-playbook.apply | Apply as tracked change, with a menu of Apply as tracked change, Apply without tracking and Apply with comment | [answers/legal-document-apply-suggestion.md](../answers/legal-document-apply-suggestion.md) |
| screen.request-doc-playbook.edit-with-ai | Edit with AI | [answers/legal-document-refine-suggestion.md](../answers/legal-document-refine-suggestion.md) |
| screen.request-doc-playbook.rerun | Re-run playbook, and Re-run in the tab's head | [answers/legal-document-run-playbook.md](../answers/legal-document-run-playbook.md) |
| screen.request-doc-playbook.run | Run | [answers/legal-document-run-playbook.md](../answers/legal-document-run-playbook.md) |
| screen.request-doc-playbook.undo | Undo | [answers/legal-document-undo-suggestion.md](../answers/legal-document-undo-suggestion.md) |
| screen.request-document-artifact.close | Close (the aria-label and the title) | [answers/canvas-close.md](../answers/canvas-close.md) |
| screen.request-document-artifact.download | Download (aria-label) | [answers/legal-document-download.md](../answers/legal-document-download.md) |
| screen.request-document-artifact.email-outlook | Email with Outlook (aria-label) | [answers/legal-email-create.md](../answers/legal-email-create.md) |
| screen.request-document-artifact.full-screen | Full screen, or Exit full screen once it is (the aria-label and the title) | [answers/canvas-set-expanded.md](../answers/canvas-set-expanded.md) |
| screen.request-document-artifact.latest-edits-line | "Updating to the latest edits…", or "The latest edits couldn’t be shown: <reason>" with Try again | [answers/legal-document-download.md](../answers/legal-document-download.md) |
| screen.request-document-artifact.open-in-word | Open in Word, or Open in Word (read only) on a locked document | [answers/legal-document-open-in-editor.md](../answers/legal-document-open-in-editor.md) |
| screen.request-document-artifact.show-changes | Show changes, on from the start, and the list of Clavia's proposed changes, each with Accept and Reject | [answers/legal-document-accept-reject-change.md](../answers/legal-document-accept-reject-change.md) |
| screen.request-form.submit | Submit Request, with Uploading… while the chosen files go up and Submitting… while it runs | [answers/legal-intake-settings-legal-intake-create-request.md](../answers/legal-intake-settings-legal-intake-create-request.md) |
| screen.request-page.add-stakeholder | Add a stakeholder, over a searchable picker of people | [answers/legal-activity-legal-intake-change-deal-team.md](../answers/legal-activity-legal-intake-change-deal-team.md) |
| screen.request-page.assignee-option | one app user's name | [answers/legal-activity-legal-intake-update-field.md](../answers/legal-activity-legal-intake-update-field.md) |
| screen.request-page.check-again | Check again, and Checking… while it runs | [answers/obj-lb-request-lb-intake-check-details.md](../answers/obj-lb-request-lb-intake-check-details.md) |
| screen.request-page.comment-add-to-deal-team | Add to the deal team?, naming each person, with Add and post (a comment or a reply) or Add and assign (the thread's Assigned to menu), and Cancel | [answers/legal-activity-legal-intake-change-deal-team.md](../answers/legal-activity-legal-intake-change-deal-team.md) |
| screen.request-page.delete-document | Delete | [answers/legal-document-delete.md](../answers/legal-document-delete.md) |
| screen.request-page.download | Download (aria-label), and Download on the document's ⋯ menu for the newest version | [answers/legal-document-download.md](../answers/legal-document-download.md) |
| screen.request-page.email-review-open-in-outlook | Open in Outlook, with the Outlook mark | [answers/legal-email-create.md](../answers/legal-email-create.md) |
| screen.request-page.follow | Follow, and Unfollow once it is on | [answers/legal-activity-legal-intake-update-field.md](../answers/legal-activity-legal-intake-update-field.md) |
| screen.request-page.live-doc | the newest version's paragraphs and headings (once every version is editable, those of the version on show), typed into where they stand in the Word file's own look, with Saving… / Saved in the pane's header | [answers/legal-document-edit-in-place.md](../answers/legal-document-edit-in-place.md) |
| screen.request-page.live-doc-clash | Someone else changed a paragraph you were editing., with Use theirs and Keep mine | [answers/legal-document-edit-in-place.md](../answers/legal-document-edit-in-place.md) |
| screen.request-page.live-doc-more | ⋯: Accept all Clavia changes, Reject all Clavia changes, Accept all tracked edits, Reject all tracked edits, Show clean copy (Show all markup once on) | [answers/legal-document-accept-reject-change.md](../answers/legal-document-accept-reject-change.md) |
| screen.request-page.live-doc-names | the names of the others editing a paragraph | [answers/legal-document-edit-in-place.md](../answers/legal-document-edit-in-place.md) |
| screen.request-page.live-doc-show-changes | Show changes, and the list of Clavia's proposed changes it opens, each with Accept and Reject | [answers/legal-document-accept-reject-change.md](../answers/legal-document-accept-reject-change.md) |
| screen.request-page.live-doc-toolbar | Undo, Redo, Bold, Italic, Underline, Strikethrough, Highlight, Decrease indent, Increase indent, Align left, Align centre, Align right | [answers/legal-document-edit-in-place.md](../answers/legal-document-edit-in-place.md) |
| screen.request-page.live-doc-track-changes | Track changes, pressed while on | [answers/legal-document-track-changes.md](../answers/legal-document-track-changes.md) |
| screen.request-page.live-doc-word-clash | Changed in Word by <name>, with Use Word's and Keep this | [answers/legal-document-edit-in-place.md](../answers/legal-document-edit-in-place.md) |
| screen.request-page.more-check | Check what is missing | [answers/obj-lb-request-lb-intake-check-details.md](../answers/obj-lb-request-lb-intake-check-details.md) |
| screen.request-page.more-delete | Delete Request | [answers/legal-request-delete.md](../answers/legal-request-delete.md) |
| screen.request-page.more-mark-completed | Mark as Completed | [answers/legal-activity-legal-intake-update-field.md](../answers/legal-activity-legal-intake-update-field.md) |
| screen.request-page.more-message | Message <the requester's first name> | [answers/legal-activity-legal-intake-add-note.md](../answers/legal-activity-legal-intake-add-note.md) or [answers/legal-activity-legal-intake-update-field.md](../answers/legal-activity-legal-intake-update-field.md) |
| screen.request-page.more-reroute | Run the routing rules again | [answers/obj-lb-request-lb-intake-route-request.md](../answers/obj-lb-request-lb-intake-route-request.md) |
| screen.request-page.open-in-word | Open in Word, or Open in Word (read only) on a locked document | [answers/legal-document-open-in-editor.md](../answers/legal-document-open-in-editor.md) |
| screen.request-page.reconnect-editor | Check again, in the "Word sync is paused" popup | [answers/legal-document-reconnect-editor.md](../answers/legal-document-reconnect-editor.md) |
| screen.request-page.remove-stakeholder | Remove, inside a ⋯ menu (More for <name>) | [answers/legal-activity-legal-intake-change-deal-team.md](../answers/legal-activity-legal-intake-change-deal-team.md) or [answers/legal-activity-legal-intake-update-field.md](../answers/legal-activity-legal-intake-update-field.md) |
| screen.request-page.rename-document | Rename (the document's title) | [answers/legal-document-update.md](../answers/legal-document-update.md) |
| screen.request-page.rename-version | Rename, which opens Rename v<n> with a Version name field holding the name, then Cancel and Rename | [answers/legal-document-update.md](../answers/legal-document-update.md) |
| screen.request-page.restart-approval-prompt | v<n> is waiting for approval from <names>. You edited it. Restart the approval?, with Restart approval and Keep it | [answers/legal-document-edit-in-place.md](../answers/legal-document-edit-in-place.md) |
| screen.request-page.say-box | Add a comment for legal (an internal note); Write to <first name> for anybody else on the page | [answers/legal-activity-legal-intake-add-note.md](../answers/legal-activity-legal-intake-add-note.md) |
| screen.request-page.say-send | Send the reply, or Post it (aria-label) | [answers/legal-activity-legal-intake-add-note.md](../answers/legal-activity-legal-intake-add-note.md) |
| screen.request-page.status-option-cancelled | Cancelled | [answers/legal-activity-legal-intake-update-field.md](../answers/legal-activity-legal-intake-update-field.md) |
| screen.request-page.upload-document | Upload a document, with Uploading… while the file goes up and Adding… while it is put on the request | [answers/legal-document-add.md](../answers/legal-document-add.md) |
| screen.request-page.version-docx-behind | a line above the version's Word file: "Updating to the latest edits…" while the Word file with the latest words is made on its own; "The latest edits couldn’t be shown: <reason>" with Try again when that fails; a line saying the file on show lacks edits, with Show with edits (a version typed into before the next upload) or Show with latest edits (a live doc whose revision cannot be read) | [answers/legal-document-download.md](../answers/legal-document-download.md) |
| screen.request-page.version-upload-dialog | Upload v<n>: the file, its size and v<n> of <document>; Version name, filled with Our revision or <counterparty's first name>’s markup; Comment, optional; Cancel and Upload | [answers/legal-document-add.md](../answers/legal-document-add.md) or [answers/legal-activity-legal-intake-add-note.md](../answers/legal-activity-legal-intake-add-note.md) |
| screen.requester-portal.line-reply | Reply, under a message line; it opens the Your reply box with Cancel and Send Reply (Sending… while it runs) | [answers/legal-activity-legal-intake-add-note.md](../answers/legal-activity-legal-intake-add-note.md) |
| screen.requester-portal.send-answer | Send Answer, and Sending… while it runs | [answers/legal-activity-legal-intake-add-note.md](../answers/legal-activity-legal-intake-add-note.md) |
| screen.settings.general-call-me | What should Clavia call you?, a box holding the saved name, or the platform username when none is saved; Enter preferred name when empty | [answers/ai-agent-user-setting-save-profile-field.md](../answers/ai-agent-user-setting-save-profile-field.md) |
| screen.settings.general-company-name | Company name, a box holding the company name the environment's settings row holds; Enter company name when empty. Greyed and disabled, with a not-allowed pointer, for anyone who is not a legal admin | [answers/legal-intake-settings-save-company.md](../answers/legal-intake-settings-save-company.md) |
| screen.settings.general-full-name | Full Name, a box holding the saved full name, or the platform username when none is saved; Enter  full name when empty | [answers/ai-agent-user-setting-save-profile-field.md](../answers/ai-agent-user-setting-save-profile-field.md) |
| screen.settings.general-instructions | Instructions for Clavia, with Clavia will keep these instructions in mind across all chats under it, and a box holding the saved instructions | [answers/ai-agent-user-setting-save-profile-field.md](../answers/ai-agent-user-setting-save-profile-field.md) |
| screen.settings.get-app-add-in | Download, on the Add-In card | [answers/office-add-in-download-file.md](../answers/office-add-in-download-file.md) |
| screen.settings.skills-add-upload | Upload Skill, Add .md, .zip, or .skill file under it | [answers/skill-create-skill.md](../answers/skill-create-skill.md) |
| screen.settings.skills-create-submit | Create a skill, Give your skill a name and help agents understand when to use it.; Skill name (with the hint `e.g. Lead Qualifier`) and Description, each label followed by a red required mark *, Cancel and Create skill, off until both boxes hold text; Creating… while it saves; a refusal in red under the boxes | [answers/skill-create-skill.md](../answers/skill-create-skill.md) |
| screen.settings.skills-delete-confirm | Delete Skill, Are you sure you want to delete this skill?, Cancel and Delete in red; Deleting… while it runs; a refusal in red | [answers/skill-delete-skill.md](../answers/skill-delete-skill.md) |
| screen.settings.skills-editor-save | Cancel, and Save, off until the SKILL.md changed; Saving… while it saves; a refusal in red under SKILL.md. Save is not shown for someone else's skill | [answers/skill-edit-skill.md](../answers/skill-edit-skill.md) |
| screen.share-playbook-dialog.general-access | Restricted, or Everyone at the workspace | [answers/obj-lb-playbook-set-audience.md](../answers/obj-lb-playbook-set-audience.md) |
| screen.share-playbook-dialog.invite | Invite, after Invite people | [answers/obj-lb-playbook-set-audience.md](../answers/obj-lb-playbook-set-audience.md) |
| screen.share-playbook-dialog.remove-access | Remove access, under a person's Viewer | [answers/obj-lb-playbook-set-audience.md](../answers/obj-lb-playbook-set-audience.md) |
| screen.template-page.create-draft | Create Draft | [answers/chat-thread-seed.md](../answers/chat-thread-seed.md) |
| screen.templates-list.edit-template | "Edit" | [answers/legal-template-update.md](../answers/legal-template-update.md) |
| screen.templates-list.new-template | "New Template" | [answers/legal-template-create.md](../answers/legal-template-create.md) |
| screen.templates-list.open-in-word | "Open in Word" | [answers/legal-template-open-in-editor.md](../answers/legal-template-open-in-editor.md) |
| screen.templates-list.publish | "Publish" | [answers/legal-template-update.md](../answers/legal-template-update.md) |
| screen.thread-screen.artifact-shortcut | Open <the thing's name> (the aria-label) | [answers/canvas-open-playbook.md](../answers/canvas-open-playbook.md) or [answers/canvas-open-request.md](../answers/canvas-open-request.md) |
| screen.thread-screen.request-canvas | no words: nobody presses it | [answers/canvas-open-request.md](../answers/canvas-open-request.md) |
| screen.title.delete | Delete, with D as its key hint, drawn as a danger item | [answers/chat-thread-remove.md](../answers/chat-thread-remove.md) |
| screen.web-review.accept-all | Accept all | [answers/obj-lb-contract-review-clause-accept-all.md](../answers/obj-lb-contract-review-clause-accept-all.md) |
| screen.web-review.clause-edit-save | Save | [answers/obj-lb-contract-review-clause-edit-clause.md](../answers/obj-lb-contract-review-clause-edit-clause.md) |
| screen.web-review.finish-review | Finish review | [answers/obj-lb-document-version-finish-review.md](../answers/obj-lb-document-version-finish-review.md) |
| screen.web-review.reject-all | Reject all | [answers/obj-lb-contract-review-clause-reject-all.md](../answers/obj-lb-contract-review-clause-reject-all.md) |
| screen.web-review.restore-original | Restore original | [answers/obj-lb-contract-review-clause-restore-original.md](../answers/obj-lb-contract-review-clause-restore-original.md) |
| screen.web-review.suggestion-accept | Accept | [answers/obj-lb-contract-review-clause-accept-suggestion.md](../answers/obj-lb-contract-review-clause-accept-suggestion.md) |
| screen.web-review.suggestion-reject | Reject | [answers/obj-lb-contract-review-clause-reject-suggestion.md](../answers/obj-lb-contract-review-clause-reject-suggestion.md) |

<!-- made by build.py: end -->

## Screens

| id | screen | where | source |
|---|---|---|---|
| screen.repository-list | Repository list | ours: the Repository item in the nav rail, after Intake, route /repository; Legal roles only | pm:request-2026-11-12-repository.md "is added to the navigation as a new top-level item. Choosing it opens the list page." · pm:request-2026-11-12-repository.md "/repository; /vault and /vault/:id open the Repository list; the item sits after Intake, where Vault was" |
| screen.repository-upload-menu | Upload menu | ours: a menu that opens under the Upload button of the list | pm:request-2026-11-12-repository.md "the page's only primary button. It opens a menu:" |
| screen.repository-sharepoint-picker | Microsoft's SharePoint picker | ours: Microsoft's own file picker, opened over the list on the company connection; an outside screen | pm:request-2026-11-12-repository.md "Clavia opens the source's" |
| screen.repository-google-drive-picker | Google's Google Drive picker | ours: Google's own file picker, opened over the list on the company connection; an outside screen | pm:request-2026-11-12-repository.md "Clavia opens the source's" |
| screen.repository-end-date-calendar | End date custom range calendar | ours: in place of the option list, inside the End date chip's menu, after Custom range…; a line under it reads Pick a start date, then <start> – pick an end, then <start> – <end>; built like Intake's own date picker (see screen.intake-list.due-button) in look and keys, but with no Today link: the request gives the range calendar only its arrows, its days, Back and Apply | pm:request-2026-11-12-repository.md "swaps the option list for a calendar inside the same menu." · pm:request-2026-11-12-repository.md "A line under the calendar reads" · pm:request-2026-11-12-repository.md "but make sure this calendar picker and all is same as it is for the intake fields" |
| screen.repository-upload-progress | Upload progress card | ours: one card floating in the bottom-right corner of the Repository list, moving nothing; on the list only, and shown again on coming back while or after a batch runs; the uploader only | pm:request-2026-11-15-repository-upload-corner.md "Position: bottom-right corner of the Repository list, floating over it. It doesn’t move the list." · pm:request-2026-11-15-repository-upload-corner.md "Where it shows: on the Repository list only." |
| screen.repository-upload-details | Upload details | ours: a centred dialog over a dimmed page, from View details on the finished card, or from Show progress while the batch runs; the uploader only | pm:request-2026-11-15-repository-upload-corner.md "Placement: a centred dialog over a dimmed page." · pm:request-2026-11-17-repository-upload-one-by-one.md "Show progress opens it while the upload runs." |
| screen.repository-delete-dialog | Delete dialog | ours: a dialog over the list, from Delete on a row's ⋯ menu | pm:request-2026-11-12-repository.md "A confirmation dialog:" |
| screen.repository-share-dialog | Share dialog | ours: a dialog over the list, from Share on a row's ⋯ menu, for the owner and Legal Admins; a copy of Playbook Share (screen.share-playbook-dialog) in design and flow, with no Publish band | pm:request-2026-11-15-repository-share.md "Please copy the design and flow same as the share option in playbook (although there's no publish button here, but yeah flow and design similar)" |
| screen.repository-toast | Short messages: the deleted message with Undo, and "Upload cancelled. Nothing was added." | ours: the app's one message area, at Intake's place and for as long as Intake's message with Undo stays (conv.messages.r.repository-messages-copy-intakes) | pm:request-2026-11-12-repository.md "removes the row and shows" · pm:request-2026-11-12-repository.md "Copy the same behaviour as intake" · pm:request-2026-11-15-repository-upload-corner.md "Cancel: stops processing, closes the card and shows “Upload cancelled. Nothing was added.” Nothing from that upload is added." |
| screen.repository-retention-warning | Erase warning | ours: a dialog over the details page, before an End date, Renewal or Status change that would make the document due for the retention erase is saved; it says the document will be erased in 24 hours | pm:request-2026-11-12-repository.md "Warn before saving" · pm:request-2026-11-12-repository.md "24 hours, like uploads" |
| screen.repository-details | Document details page | ours: in place of the list in the main area, the nav rail kept; details on the left, the signed file on the right | pm:request-2026-11-12-repository.md "It replaces the list in the main area; the navigation stays." |

## Controls

There are 110 controls in all. The list has 28, the Share dialog 11, Upload details 5, one of them gone since 2026-11-17, the Upload
menu 3, each picker 2, the End date calendar 5, the progress card 8, four of them gone since 2026-11-15, the delete dialog 2, the deleted
message 1, the erase warning 2 and the details page 41, three of them gone since 2026-11-15. Of the 110, 26 name an action.

Two controls go beyond the request's own list. The Counterparty dropdown, its options and its typing
box are gone since 2026-11-15: each counterparty name is free text, edited in a box as custom text is
(screen.repository-details.counterparty-name, dec.2026-11-15.counterparty-is-free-text-on-each-document). **screen.repository-details.end-date-today**
is the End date calendar's Today link: the End date calendar works as the custom date editor does,
and that one has a Today link, which saves today as Intake's does.
**screen.repository-details.end-date-clear** empties the End date (pm:request-2026-11-12-repository.md "Yes, a Clear link").
**screen.repository-details.custom-date-clear** empties a custom date the same way (pm:answers.md "Custom date fields still don't have any clear option.").
Every calendar and date picker here is Intake's own (see screen.intake-list.due-button), in full,
not only the controls listed: its heading zooms out to months and then years
(fe:clavia/shared/DatePicker.tsx "onClick={() => setView(view === 'day' ? 'month' : 'year')}"),
and its arrows step a month, a year or a span of years by the view shown.

What a row or a control does in a state the cell cannot hold is on its rule:
- Leaving the page, opening a document or closing the browser while the deleted message shows
  deletes the document for good, and the message goes
  (legal-repository-document.delete.r.leaving-the-page-sends-it).
- A second Download ZIP on a group while its .zip is still being built starts nothing
  (legal-repository-document.download-group.r.the-zip-reads-the-whole-group).
- A file still being checked has no row in the list, so nothing opens, downloads or deletes it
  (legal-repository-import.r.a-file-in-process-shows-in-no-row).
- A picked folder's other files are not counted in "Uploading N files", and a warning on the
  corner card says they were skipped because they were not PDF, DOC or DOCX
  (legal-repository-import.add-from-connection.r.what-a-folders-other-files-show).

### Repository list

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.repository-list.upload | Upload | ours: the header row, on the right; the page's only primary button; off while the person's own upload is processing (legal-repository-import.add-from-device.r.a-second-upload-while-one-runs) | no action: opens screen.repository-upload-menu | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "the page's only primary button. It opens a menu:" |
| screen.repository-list.all | All N, N the number of documents the person can see | ours: the toolbar, first on the left | no action: clears every filter and keeps search, grouping and sort (legal-repository-document.r.all-n-clears-filters-only) | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "followed by the number of documents the person can see." |
| screen.repository-list.filter-counterparty | Counterparty, or Counterparty: the first value +N | ours: the toolbar, first of the five chips | no action: opens its menu of names in use, then No counterparty last when some document has none (legal-repository-document.r.the-counterparty-chip-offers-no-counterparty; see screen.intake-list.filter-status) | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "Five chips, in this order:" · proto:src/repository.js "none: 'No counterparty', order: (v) => v ? 0 : 1" |
| screen.repository-list.filter-type | Type, or Type: the first value +N | ours: the toolbar, second chip | no action: opens its menu of the types in use, Other among them (see screen.intake-list.filter-status) | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "Five chips, in this order:" · pm:request-2026-11-12-repository.md "It becomes 'Other'" |
| screen.repository-list.filter-status | Status, or Status: the first value +N | ours: the toolbar, third chip | no action: opens its menu of Active, Expired and Terminated, those in use, each with its icon and count (see screen.intake-list.filter-status) | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "Five chips, in this order:" · pm:request-2026-11-12-repository.md "each with its icon and count" |
| screen.repository-list.filter-end-date | End date, or End date: the first value +N | ours: the toolbar, fourth chip | no action: opens its menu of windows and Custom range… (legal-repository-document.r.end-date-windows-count-from-today) | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "Five chips, in this order:" |
| screen.repository-list.filter-source | Source, or Source: the first value +N | ours: the toolbar, fifth chip | no action: opens its menu of the sources in use, each with its icon and count (see screen.intake-list.filter-status) | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "Five chips, in this order:" · pm:request-2026-11-12-repository.md "each with its icon and count" |
| screen.repository-list.filter-option-tick | a value and its count, with a tick box | ours: each chip's menu, one row per value | no action: applies or removes that value at once (see screen.intake-list.filter-option-tick) | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "Ticking an option applies it at once; there is no Apply button." |
| screen.repository-list.filter-end-date-custom | Custom range…, or the chosen range, from which reopening starts | ours: the last row of the End date chip's menu | no action: opens screen.repository-end-date-calendar | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "swaps the option list for a calendar inside the same menu." · pm:request-2026-11-12-repository.md "reopening it starts from that range" |
| screen.repository-list.clear-filters | Clear filters | ours: the toolbar, after the chips, only while anything is ticked | no action: empties all five chips (see screen.intake-list.clear-filters) | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "appears once anything is ticked and empties all five chips." |
| screen.repository-list.group | a stack picture (two rounded boxes, one over the other), then Group, Group: Counterparty or Group: Type; a filled light button while grouped | ours: the toolbar, on the right | no action: opens the Group menu | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "A button on the right of the toolbar." · pm:answers.md "a small stack picture before the word Group and a filled light button while grouped" · pm:answers.md "two rounded boxes of one size, one over the other, before the word Group" |
| screen.repository-list.group-counterparty | Counterparty, marked while it is the current choice; a plain list item, no check box | ours: the Group menu, first item | no action: groups the table by counterparty (legal-repository-document.r.one-level-of-grouping) | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "Picking one groups the table" · pm:answers.md "the Group menu is a plain list with the current choice marked and its ×" |
| screen.repository-list.group-type | Type, marked while it is the current choice; a plain list item, no check box | ours: the Group menu, second item | no action: groups the table by type (legal-repository-document.r.one-level-of-grouping) | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "Picking one groups the table" · pm:answers.md "the Group menu is a plain list with the current choice marked and its ×" |
| screen.repository-list.group-remove | × (Remove grouping) | ours: the Group menu, beside the current choice | no action: turns grouping off | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "that turns grouping off." |
| screen.repository-list.collapse-all | Collapse all (two V marks pointing in to the middle) or Expand all (two V marks pointing out), an icon button with no filled square until the pointer is on it; its name shows in the app's dark tooltip a moment after the pointer rests, not a browser title | ours: the toolbar, next to Group, only while the table is grouped | no action: closes every group, or opens them all if any is closed | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "An icon button shown next to Group only while the table is grouped." · pm:answers.md "Collapse all is two V marks pointing in to the middle" · pm:answers.md "name themselves in the app's own tooltip, the dark bubble the other icon buttons use" |
| screen.repository-list.search | Search documents (the placeholder) | ours: the toolbar, at the right end | no action: searches name, counterparty and type after a pause in typing (see screen.intake-list.search) | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "A box at the right of the toolbar with the placeholder" |
| screen.repository-list.column-sort | a column heading: Name, Counterparty, Type, Status, End date, Source | ours: the heading row | no action: sorts by that column (see screen.intake-list.column-sort) | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "Every column heading sorts." |
| screen.repository-list.list-end | the end of the rows read so far (scrolling) | ours: the bottom of the table | no action: reads the next batch (see screen.intake-list.list-end) | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "how it loads and scrolls" |
| screen.repository-list.row-open | a row: a document icon and the name, the first counterparty name and " +N" for more, type, a status icon and word, End date, a source icon and name; text that does not fit is cut with … and shows in full on hover | ours: the table, anywhere on a row but its ⋯ | no action: opens screen.repository-details | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "Clicking anywhere on a row (except the ⋯ button) opens its details page." · pm:request-2026-11-12-repository.md "Text that does not fit is cut with" |
| screen.repository-list.row-more | ⋯ | ours: the last cell of each row | no action: opens the row menu: View details, Share, Download, a divider, Delete, as the prototype orders it (proto:src/repository.js "label: 'Share', icon: 'share', run: () => rpShare(d)"); Share and Delete for the owner and Legal Admins only. Share was added by Atlas LB-789 | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "actions button on each row." · pm:request-2026-11-14-repository-hitansh-answers.md "add a Share option in the three-dot menu of each row in the Repository list." |
| screen.repository-list.row-view-details | View details | ours: the row menu, first item | no action: opens screen.repository-details | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "opens the details page." |
| screen.repository-list.row-download | Download | ours: the row menu, third item | legal-repository-document.download | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "downloads the file (12.1)." |
| screen.repository-list.row-share | Share | ours: the row menu, second item, added by Atlas LB-789 | no action: opens screen.repository-share-dialog | actor.lawyer, actor.legal-admin, the document's owner and Legal Admins only (legal-repository-document.share.r.only-the-owner-and-legal-admin-share) | pm:request-2026-11-14-repository-hitansh-answers.md "A document can be shared from the Repository with other Legal roles, but they do not automatically get access to the Intake request." |
| screen.repository-list.row-delete | Delete | ours: the row menu, last item, after a divider | no action: opens screen.repository-delete-dialog | actor.lawyer, actor.legal-admin, as an Editor of the document only (legal-repository-document.r.viewer-and-editor); a Viewer sees a value as plain words and no Delete | pm:request-2026-11-12-repository.md "asks for confirmation first (12.2)." |
| screen.repository-list.group-header | a chevron, a building (by Counterparty) or layers (by Type), the group's name in semibold and its number of documents; screen readers hear the name and count, for example Birch Labs, 1 document | ours: a header row over each group, while grouped | no action: closes or opens the group | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "collapses or opens the group." · pm:request-2026-11-12-repository.md "Screen readers hear the name and count, for example" · pm:answers.md "a building before each counterparty group and layers before each type group" |
| screen.repository-list.group-more | ⋯ | ours: the right end of each group header | no action: opens the group menu, which holds Download ZIP | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "and a ⋯ button on the right." |
| screen.repository-list.group-download-zip | Download ZIP | ours: the group menu, its only item | legal-repository-document.download-group | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "downloads every document in that group as one .zip file (12.1)." |
| screen.repository-list.empty-clear-filters | Clear filters | ours: under "No documents match these filters", in place of the rows | no action: empties all five chips | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "Take a filter off, or clear them all to see every document in this view." |

### Upload menu

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.repository-upload-menu.upload-files | Upload Files | ours: the Upload menu, first item | legal-repository-import.add-from-device | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "opens the computer's own file chooser straight away." |
| screen.repository-upload-menu.sharepoint | SharePoint; greyed SharePoint isn’t available when the organization's connection gives no token or its state could not be read | ours: the Upload menu, under the label Add from | no action: with the organization's SharePoint connected, opens screen.repository-sharepoint-picker on that one connection; with none, opens Settings › Connectors on the SharePoint row (screen.settings.connectors-not-connected) and never a connect page (dec.2026-11-16.connector-levels) | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "then one item per connected source:" · pm:request-2026-11-16-connector-levels.md "Whenever I click on connect SharePoint, I should be instead navigated to that settings page" · fe:clavia/repository/RepositoryListScreen.tsx "if (sp.row === 'connect') sp.connect()" |
| screen.repository-upload-menu.google-drive | Google Drive | ours: the Upload menu, under the label Add from, only while the platform has Google Drive connected | no action: opens screen.repository-google-drive-picker | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "then one item per connected source:" |

### SharePoint and Google Drive pickers

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.repository-sharepoint-picker.confirm | the picker's own confirm button, in Microsoft's words | ours: Microsoft's picker | legal-repository-import.add-from-connection | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "confirming in the picker starts the transfer." |
| screen.repository-sharepoint-picker.cancel | the picker's own cancel button, in Microsoft's words | ours: Microsoft's picker | no action: closes the picker and adds nothing | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "Cancelling closes the picker and adds nothing." |
| screen.repository-google-drive-picker.confirm | the picker's own confirm button, in Google's words | ours: Google's picker | legal-repository-import.add-from-connection | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "confirming in the picker starts the transfer." |
| screen.repository-google-drive-picker.cancel | the picker's own cancel button, in Google's words | ours: Google's picker | no action: closes the picker and adds nothing | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "Cancelling closes the picker and adds nothing." |

### End date custom range calendar

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.repository-end-date-calendar.prev-month | Previous month arrow | ours: beside the month title | no action: shows the month before | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "Previous month / Next month arrows and the month title; weekdays start on Monday; today is marked." |
| screen.repository-end-date-calendar.next-month | Next month arrow | ours: beside the month title | no action: shows the month after | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "Previous month / Next month arrows and the month title; weekdays start on Monday; today is marked." |
| screen.repository-end-date-calendar.day | a day of the month | ours: the calendar grid | no action: picks the start, then the end, of the range (legal-repository-document.r.a-custom-range-includes-both-ends) | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "First click picks the start, second click the end" |
| screen.repository-end-date-calendar.back | Back | ours: under the calendar | no action: returns to the option list and drops the picks | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "returns to the option list and drops the picks." |
| screen.repository-end-date-calendar.apply | Apply, off until both days are picked | ours: under the calendar | no action: adds the range as a filter, replacing an earlier one | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "Apply adds the range as a filter" |

### Upload progress card

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.repository-upload-progress.cancel | Cancel | ours: the card's title line, while the batch is processing | no action: stops the batch, closes the card and shows "Upload cancelled. Nothing was added." (legal-repository-import.r.cancel-adds-nothing) | actor.lawyer, actor.legal-admin, the uploader only | pm:request-2026-11-15-repository-upload-corner.md "Cancel button on the title line." |
| screen.repository-upload-progress.show-progress | Show progress | ours: the card, beside the current step's name, while the batch is processing | no action: opens screen.repository-upload-details, with the files still in process (legal-repository-import.r.the-failed-files-summary-words) | actor.lawyer, actor.legal-admin, the uploader only | pm:request-2026-11-17-repository-upload-one-by-one.md "Then the bar, then the current step's name with a Show progress link that opens Upload details." |
| screen.repository-upload-progress.view-details | View details | ours: the finished card, beside Close, only when at least one file failed | no action: opens screen.repository-upload-details | actor.lawyer, actor.legal-admin, the uploader only | pm:request-2026-11-15-repository-upload-corner.md "View details opens the Upload details window. It is shown only when at least one file failed." |
| screen.repository-upload-progress.close | Close | ours: the finished card | no action: dismisses the card; the files that failed are dropped and cannot be retried after (legal-repository-import.r.the-finished-card) | actor.lawyer, actor.legal-admin, the uploader only | pm:request-2026-11-15-repository-upload-corner.md "Close dismisses the card." |
| screen.repository-upload-progress.reason-group | "X files couldn't be uploaded: <reason>", with a dropdown of the files that failed for that reason ("1 file" for one) | ours: the card's summary, one group per reason; the heading is our reading of "X files couldn't be uploaded for abc reason" | no action: gone: the failed files moved to Upload details on 2026-11-15 (dec.2026-11-15.upload-in-the-corner-with-upload-details) | actor.lawyer, actor.legal-admin | pm:request-2026-11-13-repository-failed-files.md "For the same reason just show X files couldn't be uploaded for abc reason and then a drop down to see the files that failed, and retry would be at the reason level and then bottom right we would have retry all and skip" |
| screen.repository-upload-progress.retry-reason | Retry | ours: on the Could not be read group only, while it holds a file not yet retried; never on the Not signed by all parties group; pressing it closes the card for good, drops the files not retried, and a message reports the result once the retried files are checked | no action: gone: the failed files moved to Upload details on 2026-11-15 (dec.2026-11-15.upload-in-the-corner-with-upload-details) | actor.lawyer, actor.legal-admin | pm:request-2026-11-13-repository-failed-files.md "For the same reason just show X files couldn't be uploaded for abc reason and then a drop down to see the files that failed, and retry would be at the reason level and then bottom right we would have retry all and skip" · pm:request-2026-11-13-repository-failed-files.md "No Retry" · pm:request-2026-11-13-repository-failed-files.md "Card closes, message after" |
| screen.repository-upload-progress.skip | Skip | ours: the card's bottom right, beside Retry all, once the batch is done | no action: gone: the failed files moved to Upload details on 2026-11-15 (dec.2026-11-15.upload-in-the-corner-with-upload-details) | actor.lawyer, actor.legal-admin | pm:request-2026-11-13-repository-failed-files.md "Drop failed files, close card" |
| screen.repository-upload-progress.retry-all | Retry all | ours: the card's bottom right, whenever any file can still be retried; pressing it closes the card for good, and a message reports the result once the retried files are checked | no action: gone: the failed files moved to Upload details on 2026-11-15 (dec.2026-11-15.upload-in-the-corner-with-upload-details) | actor.lawyer, actor.legal-admin | pm:request-2026-11-13-repository-failed-files.md "Always, if anything can retry" · pm:request-2026-11-13-repository-failed-files.md "For the same reason just show X files couldn't be uploaded for abc reason and then a drop down to see the files that failed, and retry would be at the reason level and then bottom right we would have retry all and skip" · pm:request-2026-11-13-repository-failed-files.md "Card closes, message after" |

### Upload details

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.repository-upload-details.reason | "<Reason> · n document(s) failed", with a chevron, down when folded and up when open | ours: one heading per failure reason, folded at first | no action: shows or hides that reason's failed files | actor.lawyer, actor.legal-admin, the uploader only | pm:request-2026-11-15-repository-upload-corner.md "Collapsed by default. Clicking the heading shows that reason’s files; clicking again hides them. The chevron points down when closed and up when open." |
| screen.repository-upload-details.retry-reason | Retry | ours: on the heading of Could not be read only; off once nothing in the reason is left to retry | no action: gone: a reason's heading has no Retry since 2026-11-17 (dec.2026-11-17.upload-adds-files-one-by-one) | actor.lawyer, actor.legal-admin, the uploader only | pm:request-2026-11-15-repository-upload-corner.md "One reason: a Retry button on the heading of a retryable reason." |
| screen.repository-upload-details.retry-file | a muted retry icon (Retry <file name>); then a spinner, then a tick, Added, or a cross, Failed again | ours: the end of each row under Could not be read, until that file is retried | legal-repository-import.retry | actor.lawyer, actor.legal-admin, the uploader only | pm:request-2026-11-15-repository-upload-corner.md "One file: each retryable file has a retry icon at the end of its row. It looks muted but works." |
| screen.repository-upload-details.retry-all | Retry, off while the batch is processing or when nothing is left to retry; pointing at it while a file failed as not signed by all parties shows Documents with signing errors cannot be retried. Re-upload with all signs. | ours: the window's footer, after Close | legal-repository-import.retry | actor.lawyer, actor.legal-admin, the uploader only | pm:request-2026-11-15-repository-upload-corner.md "Retry all, in the window’s footer:" · pm:request-2026-11-17-repository-upload-one-by-one.md "The button is called Retry and works as Retry all did. It is also off while the upload is still running." |
| screen.repository-upload-details.close | Close | ours: the window's footer | no action: closes the window; the card stays with its updated summary | actor.lawyer, actor.legal-admin, the uploader only | pm:request-2026-11-15-repository-upload-corner.md "After Close, the progress card stays in the corner with its updated summary, until the person closes it." |

### Share dialog

Each control copies the Playbook Share control named in its cell, in words, place and look.

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.repository-share-dialog.invite-people | Invite people (the placeholder), with a caret | ours: the first step, under the title, as screen.share-playbook-dialog's Invite people; in the invite step it holds the picked people as chips | no action: opens the list of Legal users to pick from, narrowed as the person types, without those who already have access | actor.lawyer, actor.legal-admin, the owner and Legal Admins only | pm:request-2026-11-15-repository-share.md "Please copy the design and flow same as the share option in playbook" |
| screen.repository-share-dialog.person-option | a Legal user's name and email, with a tick once picked | ours: the list under Invite people | no action: picks or unpicks that person and opens the invite step | actor.lawyer, actor.legal-admin, the owner and Legal Admins only | pm:request-2026-11-15-repository-share.md "Please copy the design and flow same as the share option in playbook" |
| screen.repository-share-dialog.chip-remove | × on a picked person's chip (Remove <name>) | ours: each chip in the invite step | no action: unpicks that person | actor.lawyer, actor.legal-admin, the owner and Legal Admins only | pm:request-2026-11-15-repository-share.md "Please copy the design and flow same as the share option in playbook" |
| screen.repository-share-dialog.invite | Invite | ours: the invite step's foot, at its right, after Cancel, as screen.share-playbook-dialog.invite; beside the chips the level reads Viewer, with no choice | legal-repository-document.share | actor.lawyer, actor.legal-admin, the owner and Legal Admins only | pm:request-2026-11-15-repository-share.md "Viewer - can be added & removed by owner and legal admin only" |
| screen.repository-share-dialog.cancel | Cancel | ours: the invite step's foot, before Invite | no action: closes the dialog and adds nobody | actor.lawyer, actor.legal-admin, the owner and Legal Admins only | pm:request-2026-11-15-repository-share.md "Please copy the design and flow same as the share option in playbook" |
| screen.repository-share-dialog.back | Back (the aria-label), an arrow | ours: the invite step's header, as screen.share-playbook-dialog.back | no action: leaves the invite step and adds nobody | actor.lawyer, actor.legal-admin, the owner and Legal Admins only | pm:request-2026-11-15-repository-share.md "Please copy the design and flow same as the share option in playbook" |
| screen.repository-share-dialog.viewer | Viewer, with a caret | ours: the right of each Viewer's row in People with access; the owner's row reads Owner and has none | no action: opens a menu of Viewer, ticked, and Remove access | actor.lawyer, actor.legal-admin, the owner and Legal Admins only | pm:request-2026-11-15-repository-share.md "Viewer - can be added & removed by owner and legal admin only" |
| screen.repository-share-dialog.remove-access | Remove access, under a person's Viewer | ours: the Viewer menu, as screen.share-playbook-dialog.remove-access | legal-repository-document.share | actor.lawyer, actor.legal-admin, the owner and Legal Admins only | pm:request-2026-11-15-repository-share.md "can be removed by Owner and legal admins" |
| screen.repository-share-dialog.general-access | Restricted, or Everyone at <workspace> | ours: General access, under People with access, as screen.share-playbook-dialog.general-access | legal-repository-document.share | actor.lawyer, actor.legal-admin, the owner and Legal Admins only | pm:request-2026-11-15-repository-share.md "Both, like Playbook" |
| screen.repository-share-dialog.copy-link | Copy Link, with a link icon; a tick once copied | ours: the dialog's foot on both steps, as screen.share-playbook-dialog.copy-link | no action: puts the document's address on the clipboard and writes nothing | actor.lawyer, actor.legal-admin, the owner and Legal Admins only | pm:request-2026-11-15-repository-share.md "Both, like Playbook" |
| screen.repository-share-dialog.close | Close (the aria-label), an × | ours: the dialog's header, as screen.share-playbook-dialog.close | no action: closes the dialog; what was changed is already written | actor.lawyer, actor.legal-admin, the owner and Legal Admins only | pm:request-2026-11-15-repository-share.md "Please copy the design and flow same as the share option in playbook" |

### Delete dialog and the deleted message

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.repository-delete-dialog.delete | Delete, shown as a dangerous action | ours: the dialog's buttons, second | legal-repository-document.delete | actor.lawyer, actor.legal-admin, as an Editor of the document only (legal-repository-document.r.viewer-and-editor); a Viewer sees a value as plain words and no Delete | pm:request-2026-11-12-repository.md "(shown as a dangerous action)." |
| screen.repository-delete-dialog.cancel | Cancel | ours: the dialog's buttons, first | no action: closes the dialog and changes nothing | actor.lawyer, actor.legal-admin, as an Editor of the document only (legal-repository-document.r.viewer-and-editor); a Viewer sees a value as plain words and no Delete | pm:request-2026-11-12-repository.md "closes the dialog and changes nothing." |
| screen.repository-toast.undo | Undo | ours: on the message "<name> deleted.", only while it shows | no action: keeps the document; the delete is never sent (legal-repository-document.delete.r.the-row-goes-and-undo-shows) | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "Undo, while the message is on screen, puts the document back." |

### Erase warning

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.repository-retention-warning.save | the button that confirms the save | ours: the dialog's buttons, second | no action: saves the change already picked, through the control that opened the warning (screen.repository-details.end-date-day, screen.repository-details.renewal-option or screen.repository-details.status-option) | actor.lawyer, actor.legal-admin, as an Editor of the document only (legal-repository-document.r.viewer-and-editor); a Viewer sees a value as plain words and no Delete | pm:request-2026-11-12-repository.md "Warn before saving" |
| screen.repository-retention-warning.cancel | Cancel | ours: the dialog's buttons, first | no action: closes the warning and saves nothing (legal-repository-document.erase-after-retention.r.a-hand-edit-into-retention-asks-first) | actor.lawyer, actor.legal-admin, as an Editor of the document only (legal-repository-document.r.viewer-and-editor); a Viewer sees a value as plain words and no Delete | pm:request-2026-11-12-repository.md "Warn before saving" |

### Document details page

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.repository-details.back | ← Repository | ours: the top left of the details pane | no action: brings the list back as it was (legal-repository-document.r.the-details-page-opens-in-place) | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "at the top left" · pm:request-2026-11-12-repository.md "The list comes back exactly as it was" |
| screen.repository-details.close | × (Close document) | ours: the top right of the document pane | no action: brings the list back as it was | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "at the top right of the document pane" |
| screen.repository-details.escape | Keyboard: Escape (event: auto) | ours: anywhere on the details page | no action: closes an open menu, editor, calendar or dialog first; else brings the list back | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "If a menu, an editor, a calendar or a dialog is open, Escape closes that first; the next Escape goes back to the list." |
| screen.repository-details.divider | the divider between the panes, no tooltip | ours: between the details pane and the document pane | no action: resizes the panes, screen state only (legal-repository-document.r.the-divider-keeps-25-to-75-percent) | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "A divider between them can be" |
| screen.repository-details.counterparty | the Counterparty value with a chevron | ours: Document Fields, first line | no action: gone: the Counterparty field is free text since 2026-11-15 (dec.2026-11-15.counterparty-is-free-text-on-each-document); see screen.repository-details.counterparty-name | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "the value is a button with a chevron." |
| screen.repository-details.counterparty-option | a counterparty name | ours: the Counterparty dropdown, one row per stored name, the current one ticked | no action: gone: the Counterparty field is free text since 2026-11-15 (dec.2026-11-15.counterparty-is-free-text-on-each-document); see screen.repository-details.counterparty-name | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "Picking another value closes the list, saves at once and shows" |
| screen.repository-details.counterparty-input | a box to type a name; as the person types, matching stored names show in the dropdown to click, and Enter or a click outside the box saves what was typed | ours: the top of the Counterparty dropdown | no action: gone: the Counterparty field is free text since 2026-11-15 (dec.2026-11-15.counterparty-is-free-text-on-each-document); see screen.repository-details.counterparty-name | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "Also if user edits and writes a new name then add that in the list" · pm:request-2026-11-12-repository.md "When user is typing the relevant search option from the list dropdown appear, then user can click if they find the relevant OR press enter / click outside the box to save the value (if exact match in this cas then dont create new duplicate, if approx match then create a new)" |
| screen.repository-details.counterparty-name | one of the document's counterparty names, shown as a small button, one per line | ours: Document Fields, the Counterparty line, one row per name in the document's order | no action: opens its box with the name, Cancel and Save | actor.lawyer, actor.legal-admin, as an Editor of the document only (legal-repository-document.r.viewer-and-editor); a Viewer sees a value as plain words and no Delete | pm:request-2026-11-15-repository-counterparty-free-text.md "Click the name to open a box with Cancel and Save." · pm:request-2026-11-15-repository-counterparty-free-text.md "show all of them in list and eaxh editable free from" |
| screen.repository-details.counterparty-name-input | the name in a text input; Enter saves | ours: the box under the name, or the empty box "Add counterparty" opens | legal-repository-document.set-counterparty | actor.lawyer, actor.legal-admin, as an Editor of the document only (legal-repository-document.r.viewer-and-editor); a Viewer sees a value as plain words and no Delete | pm:request-2026-11-15-repository-counterparty-free-text.md "Enter saves; Escape, Cancel or a click outside drops the change." |
| screen.repository-details.counterparty-name-save | Save, off until the text has changed and is not empty | ours: the box, beside Cancel, as a custom text field's (see screen.repository-details.custom-text-save) | legal-repository-document.set-counterparty | actor.lawyer, actor.legal-admin, as an Editor of the document only (legal-repository-document.r.viewer-and-editor); a Viewer sees a value as plain words and no Delete | pm:request-2026-11-15-repository-counterparty-free-text.md "Same as custom text fields today." |
| screen.repository-details.counterparty-name-cancel | Cancel | ours: the box, beside Save | no action: closes the box and drops the change | actor.lawyer, actor.legal-admin, as an Editor of the document only (legal-repository-document.r.viewer-and-editor); a Viewer sees a value as plain words and no Delete | pm:request-2026-11-15-repository-counterparty-free-text.md "Enter saves; Escape, Cancel or a click outside drops the change." |
| screen.repository-details.counterparty-remove | × (Remove counterparty) | ours: the end of each counterparty name's line | legal-repository-document.set-counterparty | actor.lawyer, actor.legal-admin, as an Editor of the document only (legal-repository-document.r.viewer-and-editor); a Viewer sees a value as plain words and no Delete | pm:request-2026-11-15-repository-counterparty-free-text.md "Each name is an editable text field with a remove ×" |
| screen.repository-details.counterparty-add | Add counterparty | ours: under the last counterparty name, or alone when the document has none | no action: opens an empty box with Cancel and Save; Save adds the name at the end | actor.lawyer, actor.legal-admin, as an Editor of the document only (legal-repository-document.r.viewer-and-editor); a Viewer sees a value as plain words and no Delete | pm:request-2026-11-15-repository-counterparty-free-text.md "plus an 'Add counterparty' link" |
| screen.repository-details.type | the Type value with a chevron | ours: Document Fields, second line | no action: opens the Type dropdown | actor.lawyer, actor.legal-admin, as an Editor of the document only (legal-repository-document.r.viewer-and-editor); a Viewer sees a value as plain words and no Delete | pm:request-2026-11-12-repository.md "the value is a button with a chevron." |
| screen.repository-details.type-option | Mutual NDA, One-way NDA, MSA, DPA, SoW, Order Form, Notice of Non-renewal or Other | ours: the Type dropdown, the eight values, the current one ticked | legal-repository-document.set-type | actor.lawyer, actor.legal-admin, as an Editor of the document only (legal-repository-document.r.viewer-and-editor); a Viewer sees a value as plain words and no Delete | pm:request-2026-11-12-repository.md "For Template we would have seven hard coded for now, Mutual NDA, One-way NDA, MSA, DPA, SoW, Order Form, Notice of Non-renewal." · pm:request-2026-11-12-repository.md "It becomes 'Other'" |
| screen.repository-details.status | the Status value with a chevron; a terminated document reads Terminated · its date | ours: Document Fields, third line | no action: opens the Status dropdown | actor.lawyer, actor.legal-admin, as an Editor of the document only (legal-repository-document.r.viewer-and-editor); a Viewer sees a value as plain words and no Delete | pm:request-2026-11-12-repository.md "from the Status field on the details page." |
| screen.repository-details.status-option | Active or Expired, as worked out, and Terminated | ours: the Status dropdown, two choices | legal-repository-document.set-terminated | actor.lawyer, actor.legal-admin, as an Editor of the document only (legal-repository-document.r.viewer-and-editor); a Viewer sees a value as plain words and no Delete | pm:request-2026-11-12-repository.md "Any Legal role can set this" |
| screen.repository-details.end-date | the End date, or blank | ours: Document Fields, fourth line | no action: opens the End date calendar | actor.lawyer, actor.legal-admin, as an Editor of the document only (legal-repository-document.r.viewer-and-editor); a Viewer sees a value as plain words and no Delete | pm:request-2026-11-12-repository.md "same as the date editor in 11.6." |
| screen.repository-details.end-date-day | a day of the month | ours: the End date calendar's grid; Intake's own date picker (see screen.intake-list.due-button) | legal-repository-document.set-end-date | actor.lawyer, actor.legal-admin, as an Editor of the document only (legal-repository-document.r.viewer-and-editor); a Viewer sees a value as plain words and no Delete | pm:request-2026-11-12-repository.md "Picking a day saves at once and shows" |
| screen.repository-details.end-date-today | Today | ours: the End date calendar, under the grid; Intake's own date picker (see screen.intake-list.due-button) | legal-repository-document.set-end-date | actor.lawyer, actor.legal-admin, as an Editor of the document only (legal-repository-document.r.viewer-and-editor); a Viewer sees a value as plain words and no Delete | pm:request-2026-11-12-repository.md "same as the date editor in 11.6." · pm:request-2026-11-12-repository.md "the current date marked, and a" · pm:request-2026-11-12-repository.md "Match Intake exactly" |
| screen.repository-details.end-date-clear | Clear | ours: the End date calendar, under the grid, beside Today; Intake's own date picker (see screen.intake-list.due-button) | legal-repository-document.set-end-date | actor.lawyer, actor.legal-admin, as an Editor of the document only (legal-repository-document.r.viewer-and-editor); a Viewer sees a value as plain words and no Delete | pm:request-2026-11-12-repository.md "Yes, a Clear link" |
| screen.repository-details.end-date-prev-month | Previous month | ours: the End date calendar, beside the month title; Intake's own date picker (see screen.intake-list.due-button) | no action: shows the month before | actor.lawyer, actor.legal-admin, as an Editor of the document only (legal-repository-document.r.viewer-and-editor); a Viewer sees a value as plain words and no Delete | pm:request-2026-11-12-repository.md "with Previous month / Next month, weekdays Monday first" |
| screen.repository-details.end-date-next-month | Next month | ours: the End date calendar, beside the month title; Intake's own date picker (see screen.intake-list.due-button) | no action: shows the month after | actor.lawyer, actor.legal-admin, as an Editor of the document only (legal-repository-document.r.viewer-and-editor); a Viewer sees a value as plain words and no Delete | pm:request-2026-11-12-repository.md "with Previous month / Next month, weekdays Monday first" |
| screen.repository-details.renewal | the Renewal value with a chevron, or blank | ours: Document Fields, fifth line | no action: opens the Renewal dropdown | actor.lawyer, actor.legal-admin, as an Editor of the document only (legal-repository-document.r.viewer-and-editor); a Viewer sees a value as plain words and no Delete | pm:request-2026-11-12-repository.md "the value is a button with a chevron." |
| screen.repository-details.renewal-option | Auto, Manual or None | ours: the Renewal dropdown, the current one ticked | legal-repository-document.set-renewal | actor.lawyer, actor.legal-admin, as an Editor of the document only (legal-repository-document.r.viewer-and-editor); a Viewer sees a value as plain words and no Delete | pm:request-2026-11-12-repository.md "A Legal user can set the agreement's Renewal to None by hand" |
| screen.repository-details.custom-field | a custom field's label and value | ours: Custom Fields, one line each, in document order | no action: view only; highlights where the value was read (legal-repository-field.r.a-click-highlights-the-source-passage) | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "Clicking a custom field highlights, in the document on the right," |
| screen.repository-details.custom-text | a text value, shown as a small button | ours: Custom Fields, the value side of a text field | no action: opens its box with the value, Cancel and Save | actor.lawyer, actor.legal-admin, as an Editor of the document only (legal-repository-document.r.viewer-and-editor); a Viewer sees a value as plain words and no Delete | pm:request-2026-11-12-repository.md "the value is shown as a small button." |
| screen.repository-details.custom-text-input | the value in a text input; Enter saves | ours: the box under the value | legal-repository-field.edit | actor.lawyer, actor.legal-admin, as an Editor of the document only (legal-repository-document.r.viewer-and-editor); a Viewer sees a value as plain words and no Delete | pm:request-2026-11-12-repository.md "Enter or Save keeps it and shows" |
| screen.repository-details.custom-text-save | Save, off while the text matches the saved value; on for an emptied box, which clears the value | ours: the box under the value, beside Cancel | legal-repository-field.edit | actor.lawyer, actor.legal-admin, as an Editor of the document only (legal-repository-document.r.viewer-and-editor); a Viewer sees a value as plain words and no Delete | pm:request-2026-11-12-repository.md "Save is off until the text has changed and is not empty." · pm:answers.md "Save turns on for an emptied box, saving it clears the value" |
| screen.repository-details.custom-text-cancel | Cancel | ours: the box under the value | no action: closes the box and drops the change | actor.lawyer, actor.legal-admin, as an Editor of the document only (legal-repository-document.r.viewer-and-editor); a Viewer sees a value as plain words and no Delete | pm:request-2026-11-12-repository.md "Escape, Cancel or a click outside drops the change." |
| screen.repository-details.custom-date | a date value | ours: Custom Fields, the value side of a date field | no action: opens a small calendar on the month of the current value | actor.lawyer, actor.legal-admin, as an Editor of the document only (legal-repository-document.r.viewer-and-editor); a Viewer sees a value as plain words and no Delete | pm:request-2026-11-12-repository.md "clicking opens a small calendar on the month of the current date" |
| screen.repository-details.custom-date-day | a day of the month | ours: the custom date calendar's grid; Intake's own date picker (see screen.intake-list.due-button) | legal-repository-field.edit | actor.lawyer, actor.legal-admin, as an Editor of the document only (legal-repository-document.r.viewer-and-editor); a Viewer sees a value as plain words and no Delete | pm:request-2026-11-12-repository.md "Picking a day saves at once and shows" |
| screen.repository-details.custom-date-today | Today | ours: the custom date calendar, under the grid; Intake's own date picker (see screen.intake-list.due-button) | legal-repository-field.edit | actor.lawyer, actor.legal-admin, as an Editor of the document only (legal-repository-document.r.viewer-and-editor); a Viewer sees a value as plain words and no Delete | pm:request-2026-11-12-repository.md "the current date marked, and a" · pm:request-2026-11-12-repository.md "Match Intake exactly" |
| screen.repository-details.custom-date-clear | Clear | ours: the custom date calendar, under the grid, beside Today, only while the field holds a day; the same link as End date's calendar (see screen.repository-details.end-date-clear) | legal-repository-field.edit | actor.lawyer, actor.legal-admin, as an Editor of the document only (legal-repository-document.r.viewer-and-editor); a Viewer sees a value as plain words and no Delete | pm:answers.md "Custom date fields still don't have any clear option." |
| screen.repository-details.custom-date-prev-month | Previous month | ours: the custom date calendar, beside the month title; Intake's own date picker (see screen.intake-list.due-button) | no action: shows the month before | actor.lawyer, actor.legal-admin, as an Editor of the document only (legal-repository-document.r.viewer-and-editor); a Viewer sees a value as plain words and no Delete | pm:request-2026-11-12-repository.md "with Previous month / Next month, weekdays Monday first" |
| screen.repository-details.custom-date-next-month | Next month | ours: the custom date calendar, beside the month title; Intake's own date picker (see screen.intake-list.due-button) | no action: shows the month after | actor.lawyer, actor.legal-admin, as an Editor of the document only (legal-repository-document.r.viewer-and-editor); a Viewer sees a value as plain words and no Delete | pm:request-2026-11-12-repository.md "with Previous month / Next month, weekdays Monday first" |
| screen.repository-details.switcher | the document's name with a chevron | ours: the document pane's header, on the left | no action: opens the switcher with its search box and its list of added documents | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "opens a switcher with a" |
| screen.repository-details.switcher-search | Search documents | ours: the top of the switcher | no action: narrows the switcher's list, searched on the server (legal-repository-document.r.what-the-switcher-lists) | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "the search narrows it." |
| screen.repository-details.switcher-item | a document's name, then its counterparty · type; the open document's row ends in a tick | ours: the switcher's list | no action: opens that document's details page in place | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "Picking one opens that document's details page in place." · pm:answers.md "just a tick mark at the end of selected document would suffice" |
| screen.repository-details.download | Download | ours: the document pane's header, before × | legal-repository-document.download | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "downloads the file (12.1)." |
| screen.repository-details.document | the signed file, every page as it is | ours: the document pane's body, scrolling down | no action: read-only (legal-repository-document.r.the-viewer-shows-the-signed-file-as-it-is) | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "nothing in it can be edited." |

## Screen cases

A screen case cell holds one id. The four keyboard rows of the Upload menu, the End date calendar,
the delete dialog and the details page name legal-repository-document.r.the-keys-the-request-does-not-give
for the keys the request leaves out; the keys it does give (Escape first closes what is open, the
divider's arrows, Home and End) stay legal-repository-document.r.the-keyboard-way, which the list's
row names.

| id | case | rule, example or reason |
|---|---|---|
| screen.repository-list.k.figures | figures | legal-repository-document.r.a-chip-offers-only-values-in-use |
| screen.repository-list.k.before-first-answer | before-first-answer | legal-repository-document.r.the-list-loads-as-the-intake-list-does |
| screen.repository-list.k.loads-in-pieces | loads-in-pieces | legal-repository-document.r.the-list-loads-as-the-intake-list-does |
| screen.repository-list.k.direct-link | direct-link | legal-repository-document.x.a-shared-repository-link |
| screen.repository-list.k.filter-cleared | filter-cleared | legal-repository-document.x.all-keeps-the-search |
| screen.repository-list.k.partly-loaded | partly-loaded | legal-repository-document.r.the-list-loads-as-the-intake-list-does |
| screen.repository-list.k.piece-fails | piece-fails | legal-repository-document.r.the-list-loads-as-the-intake-list-does |
| screen.repository-list.k.speed | speed | n/a: no Repository load target is set yet; the list reads 25 documents a time as the Intake list does under target.intake-list-page, and the Repository's own targets wait on the four feature pages' load and cost questions |
| screen.repository-list.k.how-records-open | how-records-open | legal-repository-document.r.the-details-page-opens-in-place |
| screen.repository-list.k.keyboard | keyboard | legal-repository-document.r.the-keyboard-way |
| screen.repository-upload-menu.k.figures | figures | n/a: the menu shows no number or total |
| screen.repository-upload-menu.k.before-first-answer | before-first-answer | n/a: the menu draws Upload Files at once; the SharePoint row under Add from shows greyed while the organization's SharePoint connection is read, which starts when the menu opens |
| screen.repository-upload-menu.k.loads-in-pieces | loads-in-pieces | n/a: the menu holds at most three items and nothing in it comes in pieces |
| screen.repository-upload-menu.k.speed | speed | n/a: no load target is set; opening the menu reads the organization's connection status once, and its SharePoint token only when it is connected |
| screen.repository-upload-menu.k.how-records-open | how-records-open | n/a: the menu names no record |
| screen.repository-upload-menu.k.keyboard | keyboard | legal-repository-document.r.the-keys-the-request-does-not-give |
| screen.repository-sharepoint-picker.k.figures | figures | n/a: Microsoft's own screen; the app draws nothing in it |
| screen.repository-sharepoint-picker.k.before-first-answer | before-first-answer | n/a: Microsoft's own screen; what it shows while it loads is Microsoft's |
| screen.repository-sharepoint-picker.k.loads-in-pieces | loads-in-pieces | n/a: Microsoft's own screen; the app reads nothing in pieces for it |
| screen.repository-sharepoint-picker.k.speed | speed | n/a: Microsoft's own screen; the app sets no target on another company's picker |
| screen.repository-sharepoint-picker.k.how-records-open | how-records-open | n/a: it names SharePoint files, which are not records of this app until they are copied in |
| screen.repository-sharepoint-picker.k.keyboard | keyboard | n/a: Microsoft's own picker; its keys are Microsoft's |
| screen.repository-google-drive-picker.k.figures | figures | n/a: Google's own screen; the app draws nothing in it |
| screen.repository-google-drive-picker.k.before-first-answer | before-first-answer | n/a: Google's own screen; what it shows while it loads is Google's |
| screen.repository-google-drive-picker.k.loads-in-pieces | loads-in-pieces | n/a: Google's own screen; the app reads nothing in pieces for it |
| screen.repository-google-drive-picker.k.speed | speed | n/a: Google's own screen; the app sets no target on another company's picker |
| screen.repository-google-drive-picker.k.how-records-open | how-records-open | n/a: it names Google Drive files, which are not records of this app until they are copied in |
| screen.repository-google-drive-picker.k.keyboard | keyboard | n/a: Google's own picker; its keys are Google's |
| screen.repository-end-date-calendar.k.figures | figures | n/a: the calendar shows dates and the picked range, no count |
| screen.repository-end-date-calendar.k.before-first-answer | before-first-answer | n/a: the calendar reads nothing; it draws at once |
| screen.repository-end-date-calendar.k.loads-in-pieces | loads-in-pieces | n/a: the calendar reads nothing |
| screen.repository-end-date-calendar.k.speed | speed | n/a: the calendar reads nothing |
| screen.repository-end-date-calendar.k.how-records-open | how-records-open | n/a: the calendar names no record |
| screen.repository-end-date-calendar.k.keyboard | keyboard | legal-repository-document.r.the-keys-the-request-does-not-give |
| screen.repository-upload-progress.k.figures | figures | legal-repository-import.r.the-finished-card |
| screen.repository-upload-progress.k.before-first-answer | before-first-answer | legal-repository-import.r.choosing-files-shows-the-card-at-once |
| screen.repository-upload-progress.k.loads-in-pieces | loads-in-pieces | legal-repository-import.r.progress-is-one-card-per-batch |
| screen.repository-upload-progress.k.direct-link | direct-link | n/a: the card has no address of its own and no link opens it |
| screen.repository-upload-progress.k.filter-cleared | filter-cleared | n/a: the card has no filter |
| screen.repository-upload-progress.k.partly-loaded | partly-loaded | legal-repository-import.x.away-and-back |
| screen.repository-upload-progress.k.piece-fails | piece-fails | legal-repository-import.check.r.a-step-that-fails |
| screen.repository-upload-progress.k.speed | speed | n/a: no target is set for how fast a file is checked yet; it waits on the Add feature's load and cost question |
| screen.repository-upload-progress.k.how-records-open | how-records-open | n/a: the card names no record; added files are rows in the list, opened from there |
| screen.repository-upload-progress.k.keyboard | keyboard | legal-repository-document.r.the-keys-the-request-does-not-give |
| screen.repository-upload-details.k.figures | figures | legal-repository-import.r.the-failed-files-summary-words |
| screen.repository-upload-details.k.before-first-answer | before-first-answer | n/a: the window reads nothing; it shows the files the card already holds, in process or failed |
| screen.repository-upload-details.k.loads-in-pieces | loads-in-pieces | legal-repository-import.r.the-failed-files-summary-words |
| screen.repository-upload-details.k.direct-link | direct-link | n/a: the window has no address of its own and no link opens it |
| screen.repository-upload-details.k.filter-cleared | filter-cleared | n/a: the window has no filter |
| screen.repository-upload-details.k.partly-loaded | partly-loaded | legal-repository-import.x.details-while-it-runs |
| screen.repository-upload-details.k.piece-fails | piece-fails | legal-repository-import.check.r.a-step-that-fails |
| screen.repository-upload-details.k.speed | speed | n/a: the window reads nothing; a retry's time is the checks' |
| screen.repository-upload-details.k.how-records-open | how-records-open | n/a: it names files, not documents; a file added on retry is a row in the list |
| screen.repository-upload-details.k.keyboard | keyboard | legal-repository-import.retry.r.focus-after-a-retry |
| screen.repository-upload-details.k.where-items-show | where-items-show | legal-repository-import.r.the-failed-files-summary-words |
| screen.repository-upload-details.k.dialogs | dialogs | legal-repository-import.r.upload-details-closes-only-by-close-or-retry |
| screen.repository-share-dialog.k.figures | figures | legal-repository-document.share.r.the-dialog-lists-who-has-access |
| screen.repository-share-dialog.k.before-first-answer | before-first-answer | legal-repository-document.share.r.the-dialog-lists-who-has-access |
| screen.repository-share-dialog.k.loads-in-pieces | loads-in-pieces | n/a: one read of the document fills the people with access; the picker searches Legal users as Playbook Share's does |
| screen.repository-share-dialog.k.speed | speed | n/a: no load target is set for the dialog yet; it reads one document |
| screen.repository-share-dialog.k.how-records-open | how-records-open | n/a: it names people, who are not records of this app, and the document already open behind it |
| screen.repository-share-dialog.k.keyboard | keyboard | legal-repository-document.r.the-keys-the-request-does-not-give |
| screen.repository-share-dialog.k.where-items-show | where-items-show | legal-repository-document.share.r.the-dialog-lists-who-has-access |
| screen.repository-share-dialog.k.dialogs | dialogs | n/a: it is itself the dialog and opens none; each change is written when pressed, and Close shows the list behind as it was, as Playbook Share does |
| screen.repository-delete-dialog.k.figures | figures | n/a: the dialog shows no number |
| screen.repository-delete-dialog.k.before-first-answer | before-first-answer | n/a: the dialog reads nothing; it names the row already on screen |
| screen.repository-delete-dialog.k.loads-in-pieces | loads-in-pieces | n/a: the dialog reads nothing |
| screen.repository-delete-dialog.k.speed | speed | n/a: the dialog reads nothing |
| screen.repository-delete-dialog.k.how-records-open | how-records-open | n/a: it names the document being deleted, whose row is behind it on the list |
| screen.repository-delete-dialog.k.keyboard | keyboard | legal-repository-document.r.the-keys-the-request-does-not-give |
| screen.repository-retention-warning.k.figures | figures | n/a: the warning shows no number |
| screen.repository-retention-warning.k.before-first-answer | before-first-answer | n/a: the warning reads nothing; it names the change already made on the page |
| screen.repository-retention-warning.k.loads-in-pieces | loads-in-pieces | n/a: the warning reads nothing |
| screen.repository-retention-warning.k.speed | speed | n/a: the warning reads nothing |
| screen.repository-retention-warning.k.how-records-open | how-records-open | n/a: it names the document already open behind it |
| screen.repository-retention-warning.k.keyboard | keyboard | legal-repository-document.r.the-keys-the-request-does-not-give |
| screen.repository-toast.k.figures | figures | n/a: the message shows no number |
| screen.repository-toast.k.before-first-answer | before-first-answer | n/a: the message reads nothing |
| screen.repository-toast.k.loads-in-pieces | loads-in-pieces | n/a: the message reads nothing |
| screen.repository-toast.k.speed | speed | n/a: the message reads nothing; how long it stays is conv.messages.r.repository-messages-copy-intakes |
| screen.repository-toast.k.how-records-open | how-records-open | n/a: it names the document just deleted, which has no row to open |
| screen.repository-toast.k.keyboard | keyboard | n/a: the message's one control is Undo, a plain button |
| screen.repository-details.k.figures | figures | n/a: the page shows words and dates, no count or total |
| screen.repository-details.k.before-first-answer | before-first-answer | legal-repository-document.r.the-details-page-opens-in-place |
| screen.repository-details.k.loads-in-pieces | loads-in-pieces | legal-repository-document.r.what-the-switcher-lists |
| screen.repository-details.k.direct-link | direct-link | legal-repository-document.r.a-document-has-its-own-address |
| screen.repository-details.k.filter-cleared | filter-cleared | legal-repository-document.r.the-switcher-opens-another-document-in-place |
| screen.repository-details.k.partly-loaded | partly-loaded | legal-repository-document.x.switcher-past-25 |
| screen.repository-details.k.piece-fails | piece-fails | conv.deleted-link.r.a-deleted-link-reads-as-deleted |
| screen.repository-details.k.speed | speed | n/a: no load target is set for the details page yet; the switcher reads 25 documents at a time (legal-repository-document.r.what-the-switcher-lists) |
| screen.repository-details.k.how-records-open | how-records-open | legal-repository-document.r.the-switcher-opens-another-document-in-place |
| screen.repository-details.k.keyboard | keyboard | legal-repository-document.r.the-keys-the-request-does-not-give |
