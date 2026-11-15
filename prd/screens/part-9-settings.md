---
id: book.screens-part-9-settings
kind: screens
title: "Screens index: Settings"
status: draft
---

# Screens index: Settings

Every control of the Settings modal, with the one action it calls. Find the words you see in the app,
then follow the action id. A control that calls nothing says why. Behaviour is never written here.

**Settings is one modal of six tabs since Atlas LB-780.** The account menu's Settings
(screen.rail.account-settings) opens it over the page the person is on, on General
(fe:clavia/RailUser.tsx "key === 'settings' ? openSettings() : askSignOut()"), and an old `/settings`
address opens it over Home (fe:clavia/settings/OpenSettings.tsx "An old /settings link: Settings is a modal now (LB-780), so it opens over Home.").
Its frame and the layout of each tab are copied from the enterprise chat app's Settings, as the
developer Harshal Baban Kotti chose on LB-780; the words say Clavia where that app says its own name.
The tabs are what the PM gave as phase 1 (feat.settings-app), and Usage is drawn as a screen only,
while q.settings-app-what-the-third-tab-is is open.

**Phase 1 is the screens only.** No box, switch or list on the modal is saved, and no button does
anything yet (fe:clavia/settings/SettingsTabs.tsx "Phase 1 is the screens only: nothing here is saved yet").
What each one will do is not written: feat.settings-app.work.none-yet waits on the feature's three open
questions, and q.settings-app-who-may-change-each-tab is the one that decides who changes each tab.
So every control row below says "no action".

**The Settings pages before LB-780 are gone from the code.** Settings was a page of its own at
`/settings`, with a side list of General and Members (Workspace), Channels, Request details and Routing
rules (Intake), and Connectors with a page per connector (Connections). This book never indexed them
(feat.settings-intake.scope.settings-screens), so no control row here marks them; the scope rows of
feat.settings-intake that described them say they are gone.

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
| screen.repository-details.custom-date-day | a day of the month | [answers/legal-repository-field-edit.md](../answers/legal-repository-field-edit.md) |
| screen.repository-details.custom-date-today | Today | [answers/legal-repository-field-edit.md](../answers/legal-repository-field-edit.md) |
| screen.repository-details.custom-text-input | the value in a text input; Enter saves | [answers/legal-repository-field-edit.md](../answers/legal-repository-field-edit.md) |
| screen.repository-details.custom-text-save | Save, off until the text has changed and is not empty | [answers/legal-repository-field-edit.md](../answers/legal-repository-field-edit.md) |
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
| screen.repository-upload-details.retry-all | Retry all, off when nothing is left to retry | [answers/legal-repository-import-retry.md](../answers/legal-repository-import-retry.md) |
| screen.repository-upload-details.retry-file | a muted retry icon (Retry <file name>); then a spinner, then a tick, Added, or a cross, Failed again | [answers/legal-repository-import-retry.md](../answers/legal-repository-import-retry.md) |
| screen.repository-upload-details.retry-reason | Retry | [answers/legal-repository-import-retry.md](../answers/legal-repository-import-retry.md) |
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
| screen.settings | Settings | a modal over the page the person was on, opened by screen.rail.account-settings or by an old `/settings` address, which opens it over Home. On the left a side list titled Settings with six tabs, General, Usage, Memory, Connectors, Skills and Get App & Extension, each with its icon; beside it the open tab, with a close button at its top right. It opens on General. Until Atlas LB-780 Settings was its own page at `/settings` | fe:clavia/settings/SettingsModal.tsx "export default function SettingsModal({ name }: { name: string }) {" · fe:clavia/settings/settingsStore.ts "open: (tab = 'general') => set({ tab })" · fe:App.tsx "element={<OpenSettings />}" |

## Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.settings.tab | General, Usage, Memory, Connectors, Skills, Get App & Extension, each with its icon | the side list on the left of screen.settings; the open tab is marked | no action: shows that tab beside the list, and saves nothing. What was typed on a tab is not kept when another tab is shown | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/SettingsModal.tsx "onClick={() => open(key)}" · fe:clavia/settings/settingsStore.ts "export const SETTINGS_TABS = ['general', 'usage', 'memory', 'connectors', 'skills', 'get-app'] as const" |
| screen.settings.close | Close (the aria-label), a cross | the top right of the open tab | no action: closes the modal and leaves the page behind it as it was. Escape and a click outside the modal close it too | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/SettingsModal.tsx "onClick={fade}" · fe:clavia/shared/ClaviaDialog.tsx "on Escape or a click outside, and fades out as it goes." |
| screen.settings.general-avatar | Avatar, and the first letter of the signed-in person's name in a circle | General, under Profile | no action: a picture only. It shows no letter until the session's name is known | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/SettingsTabs.tsx "{initial(known)}" |
| screen.settings.general-full-name | Full Name, a box that starts with the signed-in person's name | General, under Profile | no action: holds what is typed, and saves nothing (q.settings-app-who-may-change-each-tab) | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/SettingsTabs.tsx "value={fullName ?? known}" |
| screen.settings.general-call-me | What should Clavia call you?, a box that starts with the signed-in person's name | General, under Profile, below Full Name | no action: holds what is typed, and saves nothing (q.settings-app-who-may-change-each-tab) | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/SettingsTabs.tsx "value={callMe ?? known}" |
| screen.settings.general-instructions | Instructions for Clavia, with Clavia will keep these instructions in mind across all chats under it, and an empty box | General, at the foot of Profile | no action: holds what is typed, saves nothing, and no chat reads it (q.settings-app-who-may-change-each-tab) | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/SettingsTabs.tsx "Clavia will keep these instructions in mind across all chats" |
| screen.settings.general-language | App language, a list showing English | General, under Preferences | no action: English is the only choice, and the app's words do not change (q.settings-app-who-may-change-each-tab) | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/SettingsTabs.tsx ">English</option>" |
| screen.settings.general-workspace-name | Workspace name, an empty box | General, under Workspace | no action: holds what is typed, and saves nothing (q.settings-app-who-may-change-each-tab) | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/SettingsTabs.tsx "value={workspace}" |
| screen.settings.general-company-name | Company name, a box that starts with the company name the environment's intake settings row holds | General, under Workspace, below Workspace name | no action: holds what is typed, and saves nothing; the requester view still shows the stored name (legal-request.r.the-requester-view-names-the-company, q.settings-app-who-may-change-each-tab) | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/SettingsTabs.tsx "value={companyDraft ?? company}" |
| screen.settings.usage-summary | Your usage, and No usage yet under it | Usage, the whole tab | no action: words only. It is drawn as a screen only while the PM has not said what the third tab holds (q.settings-app-what-the-third-tab-is) | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/SettingsTabs.tsx "No usage yet" |
| screen.settings.memory-generate | Generate memory from chats, a switch that starts on | Memory, the first row | no action: the switch flips on the screen and back, and saves nothing; nothing reads it (q.settings-app-who-may-change-each-tab) | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/SettingsTabs.tsx "onClick={() => setRemember((on) => !on)}" |
| screen.settings.memory-start-import | Start Import | Memory, beside Import memory from other AI providers | no action: the button does nothing yet (q.settings-app-who-may-change-each-tab) | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/SettingsTabs.tsx "Start Import" |
| screen.settings.memory-list | No memories yet | Memory, below Start Import | no action: words only; the list is always empty | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/SettingsTabs.tsx "No memories yet" |
| screen.settings.memory-ask | Tell Clavia what to change or remove, an empty box | Memory, at the foot of the tab | no action: holds what is typed, and nothing reads it (q.settings-app-who-may-change-each-tab) | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/SettingsTabs.tsx "Tell Clavia what to change or remove" |
| screen.settings.memory-ask-go | Send message (the aria-label), an arrow that points up | the right end of screen.settings.memory-ask | no action: the button is always off | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/SettingsTabs.tsx "Send message" |
| screen.settings.connectors-connected | Microsoft SharePoint Graph, with Access SharePoint data via Microsoft Graph. under it and a tick, Connected (the aria-label) | Connectors, the first row under Connect with apps | no action: a mark only. It is drawn as connected whatever the workspace holds (q.settings-app-the-other-eight-connectors) | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/SettingsTabs.tsx "Access SharePoint data via Microsoft Graph." |
| screen.settings.connectors-connect | Connect | Connectors, on the rows Outlook, SharePoint and DocuSign | no action: the button does nothing yet. Which of the twelve the PM named are kept is q.settings-app-the-other-eight-connectors | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/SettingsTabs.tsx "{ name: 'DocuSign', icon: 'docusign' }," |
| screen.settings.skills-search | Search skills (the aria-label), a magnifier | Skills, at the top right | no action: the button does nothing yet (q.settings-app-who-may-change-each-tab) | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/SettingsTabs.tsx "Search skills" |
| screen.settings.skills-add | + Add Skill | Skills, at the top right, beside the search | no action: the button does nothing yet (q.settings-app-who-may-change-each-tab) | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/SettingsTabs.tsx "Add Skill" |
| screen.settings.skills-list | Skills with a count of 0; a table with Skill, Last Updated and Author, and No skills yet in it | Skills, the whole tab under its title | no action: words only; the table is always empty | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/SettingsTabs.tsx "No skills yet" |
| screen.settings.get-app-chrome | Install, on the Chrome Extension card | Get App & Extension, the first card | no action: the button does nothing yet (q.settings-app-who-may-change-each-tab) | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/SettingsTabs.tsx "name: 'Chrome Extension'," |
| screen.settings.get-app-desktop | Download for MacOS, on the Desktop App card | Get App & Extension, the second card | no action: the button does nothing yet (q.settings-app-who-may-change-each-tab) | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/SettingsTabs.tsx "action: 'Download for MacOS'," |
| screen.settings.get-app-add-in | Install, on the Add-In card | Get App & Extension, the third card | no action: the button does nothing yet (q.settings-app-who-may-change-each-tab) | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/SettingsTabs.tsx "name: 'Add-In'," |

## Screen cases

| id | case | rule, example or reason |
|---|---|---|
| screen.settings.k.figures | figures | n/a: the one number it shows, the 0 beside Skills, is written into the screen and counts nothing |
| screen.settings.k.before-first-answer | before-first-answer | n/a: the modal and every tab draw at once; the avatar letter and the two name boxes fill in when the session's name is known, and the Company name box when the intake settings row answers |
| screen.settings.k.loads-in-pieces | loads-in-pieces | n/a: the modal makes no read of its own; it shows the session's name and the company name, which the app has already read |
| screen.settings.k.speed | speed | n/a: no load target is set for Settings; opening it makes no call |
| screen.settings.k.how-records-open | how-records-open | n/a: the modal names no record that opens; the connectors, memories and skills it lists are words only |
| screen.settings.k.keyboard | keyboard | n/a: the modal has buttons, boxes, one switch and one list of languages, and no menu, popover or grid; Tab moves through them, and Escape closes the modal |
| screen.settings.k.where-items-show | where-items-show | n/a: the six tabs sit in the side list in the order General, Usage, Memory, Connectors, Skills, Get App & Extension; the connectors in the order Microsoft SharePoint Graph, Outlook, SharePoint, DocuSign; and the three install cards in the order Chrome Extension, Desktop App, Add-In |
| screen.settings.k.dialogs | dialogs | n/a: the modal is itself a dialog and opens none over it; it makes no call, so it has no running or refused state, and when it closes the page behind it is as it was |
