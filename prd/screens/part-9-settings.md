---
id: book.screens-part-9-settings
kind: screens
title: "Screens index: Settings"
status: draft
---

# Screens index: Settings

Every control of the Settings modal, with the one action it calls. Find the words you see in the app,
then follow the action id. A control that calls nothing says why. Behaviour is never written here.

**Settings is one modal since Atlas LB-780, of four tabs since Atlas LB-629.** The account menu's Settings
(screen.rail.account-settings) opens it over the page the person is on, on General
(fe:clavia/RailUser.tsx "key === 'settings' ? openSettings() : askSignOut()"), and an old `/settings`
address opens it over Home (fe:clavia/settings/OpenSettings.tsx "An old /settings link: Settings is a modal now (LB-780), so it opens over Home.").
Its frame and the layout of each tab are copied from the enterprise chat app's Settings, as the
developer Harshal Baban Kotti chose on LB-780; the words say Clavia where that app says its own name.
The tabs are what the PM gave as phase 1 (feat.settings-app), less what Harshal Kotti took out on
2026-11-16: the app language row, the Usage and Memory tabs, the workspace name, and the Chrome
extension and desktop app cards (feat.settings-app.scope.what-is-ours-to-change). Their rows below
say gone and keep their ids.

**General saves since the Atlas LB-629 follow-up of 2026-11-16.** Full Name, What should Clavia call
you? and Instructions for Clavia save on the person's own profile row when a box is left with a
change (ai-agent-user-setting.save-profile-field), and Company name saves on the settings row for a
legal admin only, greyed and disabled for everyone else (legal-intake-settings.save-company). Both go
through `Legal Intake | Save Settings` (fe:data/saveSettings.ts "Saves one Settings › General field through `Legal Intake | Save Settings` (LB-629)."). Since 2026-11-16 a person adds skills on the Skills tab, and changes or deletes their own (skill). On Connectors each
row tells its connection's real state: SharePoint and DocuSign are the organization's, with no button,
and Connect on the person's own Outlook opens the platform's connect page (dec.2026-11-16.connector-levels). Since
2026-11-16 Download, on the Add-In card of Get App & Extension, saves the Word add-in's file for this app
(office-add-in.download-file); off https it is turned off and a line says why.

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
| screen.bot-turn.clause-chip | a small clause chip, such as §3 or Preamble | [answers/canvas-open-the-clause-a-chip-cites.md](../answers/canvas-open-the-clause-a-chip-cites.md) |
| screen.bot-turn.follow-up | one follow-up, in its own words, in the Suggestions list | [answers/chat-turn-press-a-suggestion.md](../answers/chat-turn-press-a-suggestion.md) |
| screen.bot-turn.output-card | the output's icon, title, type and formats, with an Open or Close toggle | [answers/canvas-open-an-output-from-its-card.md](../answers/canvas-open-an-output-from-its-card.md) |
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
| screen.document-editor.change-accept | Accept | [answers/canvas-settle-a-change.md](../answers/canvas-settle-a-change.md) |
| screen.document-editor.change-reject | Reject | [answers/canvas-settle-a-change.md](../answers/canvas-settle-a-change.md) |
| screen.document-editor.change-undo | Undo, on the folded line Accepted · §<n> · Undo | [answers/canvas-settle-a-change.md](../answers/canvas-settle-a-change.md) |
| screen.document-editor.change-use-fallback | Use fallback | [answers/canvas-settle-a-change.md](../answers/canvas-settle-a-change.md) |
| screen.document-editor.export-pdf | PDF | [answers/canvas-export-a-document.md](../answers/canvas-export-a-document.md) |
| screen.document-editor.export-word-clean | Word, clean | [answers/canvas-export-a-document.md](../answers/canvas-export-a-document.md) |
| screen.document-editor.export-word-tracked | Word, with the tracked changes | [answers/canvas-export-a-document.md](../answers/canvas-export-a-document.md) |
| screen.document-editor.more-accept-all | Accept all | [answers/canvas-settle-every-change.md](../answers/canvas-settle-every-change.md) |
| screen.document-editor.more-copy-clean-draft | Copy clean draft | [answers/canvas-copy-or-show-a-clean-copy.md](../answers/canvas-copy-or-show-a-clean-copy.md) |
| screen.document-editor.more-copy-issues-summary | Copy issues summary | [answers/canvas-copy-or-show-a-clean-copy.md](../answers/canvas-copy-or-show-a-clean-copy.md) |
| screen.document-editor.more-reject-all | Reject all | [answers/canvas-settle-every-change.md](../answers/canvas-settle-every-change.md) |
| screen.document-editor.more-reset-review | Reset review | [answers/canvas-settle-every-change.md](../answers/canvas-settle-every-change.md) |
| screen.document-editor.more-show-clean-copy | Show clean copy | [answers/canvas-copy-or-show-a-clean-copy.md](../answers/canvas-copy-or-show-a-clean-copy.md) |
| screen.document-editor.proposals-apply | Apply | [answers/chat-turn-show-proposals-on-a-document.md](../answers/chat-turn-show-proposals-on-a-document.md) |
| screen.document-editor.proposals-apply-all | Apply all, in the bar N proposed changes | [answers/chat-turn-show-proposals-on-a-document.md](../answers/chat-turn-show-proposals-on-a-document.md) |
| screen.document-editor.proposals-skip | Skip | [answers/chat-turn-show-proposals-on-a-document.md](../answers/chat-turn-show-proposals-on-a-document.md) |
| screen.document-editor.proposals-skip-all | Skip all, in the bar N proposed changes | [answers/chat-turn-show-proposals-on-a-document.md](../answers/chat-turn-show-proposals-on-a-document.md) |
| screen.document-editor.show-changes | Show changes, a toggle | [answers/canvas-switch-show-or-track-changes.md](../answers/canvas-switch-show-or-track-changes.md) |
| screen.document-editor.tag-pick | one Intake request, with the likely matches first | [answers/canvas-tag-a-document-to-a-request.md](../answers/canvas-tag-a-document-to-a-request.md) |
| screen.document-editor.track-changes | Track changes, a toggle | [answers/canvas-switch-show-or-track-changes.md](../answers/canvas-switch-show-or-track-changes.md) |
| screen.document-editor.view-playbook-clause | View playbook clause | [answers/canvas-open-the-clause-a-chip-cites.md](../answers/canvas-open-the-clause-a-chip-cites.md) |
| screen.intake-list.assignee-option | one Legal-side user's name | [answers/legal-activity-legal-intake-update-field.md](../answers/legal-activity-legal-intake-update-field.md) |
| screen.intake-list.assignee-reroute | Run the routing rules again | [answers/obj-lb-request-lb-intake-route-request.md](../answers/obj-lb-request-lb-intake-route-request.md) |
| screen.intake-list.due-button | the due date, for example 20 Nov 2026, or Set a date | [answers/legal-activity-legal-intake-update-field.md](../answers/legal-activity-legal-intake-update-field.md) |
| screen.intake-list.row-delete | Delete (the request page's own menu keeps Delete Request) | [answers/legal-request-delete.md](../answers/legal-request-delete.md) |
| screen.intake-list.row-follow | Follow, or Unfollow on a request you follow | [answers/legal-activity-legal-intake-update-field.md](../answers/legal-activity-legal-intake-update-field.md) |
| screen.intake-list.row-mark-completed | Mark as Completed | [answers/legal-activity-legal-intake-update-field.md](../answers/legal-activity-legal-intake-update-field.md) |
| screen.intake-list.row-reopen | Reopen | [answers/legal-activity-legal-intake-update-field.md](../answers/legal-activity-legal-intake-update-field.md) |
| screen.intake-list.status-option | New, Drafting, Negotiation, Waiting, Out for signature, Signed or Cancelled, the finished one named in the request's own ladder's word: Answered on an advice ask, Sent on a notice, Signed on everything else (LB-324) | [answers/legal-activity-legal-intake-update-field.md](../answers/legal-activity-legal-intake-update-field.md) |
| screen.new-playbook-menu.build-manually | Build manually, with the line An empty playbook. Add sections and clauses yourself. | [answers/obj-lb-playbook-create.md](../answers/obj-lb-playbook-create.md) |
| screen.output-panel.close | Close | [answers/canvas-lay-out-the-chat-and-the-panel.md](../answers/canvas-lay-out-the-chat-and-the-panel.md) |
| screen.output-panel.expand | Expand, or the way back once the panel is full width | [answers/canvas-lay-out-the-chat-and-the-panel.md](../answers/canvas-lay-out-the-chat-and-the-panel.md) |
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
| screen.publish-playbook-dialog.publish-changes-publish | Publish, Publish Changes, Publishing… while it runs; held back with a reason in its tooltip, left out when the line under the URL already gives the same reason | [answers/obj-lb-playbook-set-link-name.md](../answers/obj-lb-playbook-set-link-name.md) or [answers/obj-lb-playbook-set-audience.md](../answers/obj-lb-playbook-set-audience.md) or [answers/obj-lb-playbook-version-lb-playbook-publish.md](../answers/obj-lb-playbook-version-lb-playbook-publish.md) |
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
| screen.repository-details.download-certificate | Download certificate | [answers/legal-repository-document-download.md](../answers/legal-repository-document-download.md) |
| screen.repository-details.download-document | Download document | [answers/legal-repository-document-download.md](../answers/legal-repository-document-download.md) |
| screen.repository-details.end-date-clear | Clear | [answers/legal-repository-document-set-end-date.md](../answers/legal-repository-document-set-end-date.md) |
| screen.repository-details.end-date-day | a day of the month | [answers/legal-repository-document-set-end-date.md](../answers/legal-repository-document-set-end-date.md) |
| screen.repository-details.end-date-today | Today | [answers/legal-repository-document-set-end-date.md](../answers/legal-repository-document-set-end-date.md) |
| screen.repository-details.status-option | Active, Expired or Terminated, no Undo | [answers/legal-repository-document-set-terminated.md](../answers/legal-repository-document-set-terminated.md) |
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
| screen.request-page.lift-out-joined-ask | Lift out into its own request | [answers/legal-request-lift-out-joined-ask.md](../answers/legal-request-lift-out-joined-ask.md) |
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
| screen.request-page.say-tag-requester | @Requester | [answers/legal-activity-legal-intake-add-note.md](../answers/legal-activity-legal-intake-add-note.md) |
| screen.request-page.status-option-cancelled | Cancelled | [answers/legal-activity-legal-intake-update-field.md](../answers/legal-activity-legal-intake-update-field.md) |
| screen.request-page.upload-document | Upload a document, with Uploading… while the file goes up and Adding… while it is put on the request | [answers/legal-document-add.md](../answers/legal-document-add.md) |
| screen.request-page.version-docx-behind | a line above the version's Word file: "Updating to the latest edits…" while the Word file with the latest words is made on its own; "The latest edits couldn’t be shown: <reason>" with Try again when that fails; a line saying the file on show lacks edits, with Show with edits (a version typed into before the next upload) or Show with latest edits (a live doc whose revision cannot be read) | [answers/legal-document-download.md](../answers/legal-document-download.md) |
| screen.request-page.version-upload-dialog | Upload v<n>: the file, its size and v<n> of <document>; Version name, filled with Our revision or <counterparty's first name>’s markup; Comment, optional; Cancel and Upload | [answers/legal-document-add.md](../answers/legal-document-add.md) or [answers/legal-activity-legal-intake-add-note.md](../answers/legal-activity-legal-intake-add-note.md) |
| screen.requester-portal.line-reply | Reply, under a message line; it opens the Your reply box with Cancel and Send Reply (Sending… while it runs) | [answers/legal-activity-legal-intake-add-note.md](../answers/legal-activity-legal-intake-add-note.md) |
| screen.requester-portal.send-answer | Send Answer, and Sending… while it runs | [answers/legal-activity-legal-intake-add-note.md](../answers/legal-activity-legal-intake-add-note.md) |
| screen.settings.deck-template | Deck template, the name of the PowerPoint file set, and Upload .pptx; who may press it waits on q.chat-turn-upload-the-deck-template-who-and-where | [answers/chat-turn-upload-the-deck-template.md](../answers/chat-turn-upload-the-deck-template.md) |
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
| screen.settings | Settings | a modal over the page the person was on, opened by screen.rail.account-settings or by an old `/settings` address, which opens it over Home. On the left a side list titled Settings with four tabs, General, Connectors, Skills and Get App & Extension, each with its icon; beside it the open tab, with a close button at its top right. It opens on General. Until Atlas LB-629 the list had six tabs, with Usage and Memory; until Atlas LB-780 Settings was its own page at `/settings` | fe:clavia/settings/SettingsModal.tsx "export default function SettingsModal({ name }: { name: string }) {" · fe:clavia/settings/settingsStore.ts "open: (tab = 'general', row) => set({ tab, row: row ?? null })" · fe:App.tsx "element={<OpenSettings />}" |

## Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.settings.tab | General, Connectors, Skills, Get App & Extension, each with its icon | the side list on the left of screen.settings; the open tab is marked | no action: shows that tab beside the list. A click on it takes the focus off a General box first, so a box left with a change saves as it would on any other click | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/SettingsModal.tsx "onClick={() => open(key)}" · fe:clavia/settings/settingsStore.ts "export const SETTINGS_TABS = ['general', 'connectors', 'skills', 'get-app'] as const" |
| screen.settings.close | Close (the aria-label), a cross | the top right of the open tab | no action: closes the modal and leaves the page behind it as it was. Escape and a click outside the modal close it too | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/SettingsModal.tsx "onClick={fade}" · fe:clavia/shared/ClaviaDialog.tsx "on Escape or a click outside, and fades out as it goes." |
| screen.settings.general-avatar | Avatar, and the first letter of the full name in the Full Name box, or of the session's name while that box is empty, in a circle | General, under Profile | no action: a picture only. It shows no letter until a name is known | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/SettingsTabs.tsx "{initial(fullName.value" |
| screen.settings.general-full-name | Full Name, a box holding the saved full name, or the platform username when none is saved; Enter  full name when empty | General, under Profile; it saves when left with a change, and is off while the profile row is read | ai-agent-user-setting.save-profile-field | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/SettingsTabs.tsx "const fullName = useSavedBox('fullName', profile.fullName, save)" · fe:clavia/settings/SettingsTabs.tsx "Enter  full name" |
| screen.settings.general-call-me | What should Clavia call you?, a box holding the saved name, or the platform username when none is saved; Enter preferred name when empty | General, under Profile, below Full Name; it saves when left with a change, and is off while the profile row is read | ai-agent-user-setting.save-profile-field | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/SettingsTabs.tsx "const callMe = useSavedBox('alias', profile.alias, save)" |
| screen.settings.general-instructions | Instructions for Clavia, with Clavia will keep these instructions in mind across all chats under it, and a box holding the saved instructions | General, at the foot of Profile; it saves when left with a change, and is off while the profile row is read. No chat reads the instructions yet, so the line under the label promises more than happens (ai-agent-user-setting.save-profile-field.t.instructions-promise) | ai-agent-user-setting.save-profile-field | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/SettingsTabs.tsx "const notes = useSavedBox('instructions', profile.instructions, save)" · fe:clavia/settings/SettingsTabs.tsx "Clavia will keep these instructions in mind across all chats" |
| screen.settings.general-language | App language, a list showing English | General, under Preferences | no action: gone: Harshal Kotti took the row out on 2026-11-16 (Atlas LB-629), with the Preferences section | actor.lawyer, actor.legal-admin, actor.requester | pm:request-2026-11-16-settings-general.md "remove the preference that app language field also from the settings" |
| screen.settings.general-workspace-name | Workspace name, an empty box | General, under Workspace | no action: gone: Harshal Kotti took the box out on 2026-11-16 (Atlas LB-629); nothing used the name | actor.lawyer, actor.legal-admin, actor.requester | pm:request-2026-11-16-settings-general.md "If this is true, then remove the workspace name" |
| screen.settings.general-company-name | Company name, a box holding the company name the environment's settings row holds; Enter company name when empty. Greyed and disabled, with a not-allowed pointer, for anyone who is not a legal admin | General, under Workspace, the one row there; it saves when a legal admin leaves it with a change | legal-intake-settings.save-company | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/SettingsTabs.tsx "disabled={!admin} {...companyBox}" · fe:clavia/settings/settings.css ".sm-in input:disabled, .sm-area textarea:disabled { color: var(--sm-text-3); cursor: not-allowed;" |
| screen.settings.deck-template | Deck template, the name of the PowerPoint file set, and Upload .pptx; who may press it waits on q.chat-turn-upload-the-deck-template-who-and-where | ours: General, under Workspace, below Company name, as the recommended option of q.chat-turn-upload-the-deck-template-who-and-where | chat-turn.upload-the-deck-template | actor.lawyer, actor.legal-admin | pm:request-2026-11-18-chat-prd.md "R-2.1 Build four artifacts from the redline as it stands: issues table, 5-slide deck, summary memo, email to the counterparty contact." |
| screen.settings.usage-summary | Your usage, and No usage yet under it | Usage, the whole tab | no action: gone: Harshal Kotti took the Usage tab out on 2026-11-16 (Atlas LB-629) | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/settingsStore.ts "Usage and Memory" |
|  screen.settings.memory-generate | Generate memory from chats, a switch that starts on | Memory, the first row | no action: gone: Harshal Kotti took the Memory tab out on 2026-11-16 (Atlas LB-629) | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/settingsStore.ts "Usage and Memory" |
|  screen.settings.memory-start-import | Start Import | Memory, beside Import memory from other AI providers | no action: gone: Harshal Kotti took the Memory tab out on 2026-11-16 (Atlas LB-629) | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/settingsStore.ts "Usage and Memory" |
|  screen.settings.memory-list | No memories yet | Memory, below Start Import | no action: gone: Harshal Kotti took the Memory tab out on 2026-11-16 (Atlas LB-629) | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/settingsStore.ts "Usage and Memory" |
|  screen.settings.memory-ask | Tell Clavia what to change or remove, an empty box | Memory, at the foot of the tab | no action: gone: Harshal Kotti took the Memory tab out on 2026-11-16 (Atlas LB-629) | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/settingsStore.ts "Usage and Memory" |
|  screen.settings.memory-ask-go | Send message (the aria-label), an arrow that points up | the right end of screen.settings.memory-ask | no action: gone: Harshal Kotti took the Memory tab out on 2026-11-16 (Atlas LB-629) | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/settingsStore.ts "Usage and Memory" |
| screen.settings.connectors-connected | Connected (the aria-label), a tick | Connectors, at the right end of the row SharePoint or DocuSign when the organization's connection exists and is active, as `LB \| Organization connection status` answers; and of the row Outlook when the signed-in person has an active Outlook connection of their own. Until 2026-11-16 the tab had a first row, Microsoft SharePoint Graph, drawn as connected whatever was there; it is gone | no action: a mark only | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/SettingsTabs.tsx "aria-label={CONNECTOR_TEXT.connected}" · fe:data/connectors.ts "return read.answer[key] === true ? 'connected' : 'ask-admin'" |
| screen.settings.connectors-not-connected | Not connected, and Ask your admin to set this up. under the name | Connectors, on the row SharePoint or DocuSign when the organization's connection is missing or not active, for a legal admin as for everyone. No button: nobody connects these from the app (q.settings-app-connector-levels, q.settings-app-connectors-what-an-admin-sees). The row is pointed at, shaded, when Settings was opened from a Connect SharePoint elsewhere (screen.playbook-create-screen.add-from-sharepoint, screen.repository-upload-menu.sharepoint) | no action: words only | actor.lawyer, actor.legal-admin, actor.requester | fe:data/connectors.ts "askAdmin: 'Ask your admin to set this up.'," · fe:clavia/settings/SettingsTabs.tsx "aria-current={isPointed ? 'true' : undefined}" |
| screen.settings.connectors-connect | Connect | Connectors, on the row Outlook, only when the lookup answered that the signed-in person has no active Outlook connection of their own; a lookup that failed offers no Connect, so no second connection is made. SharePoint and DocuSign never show it | no action: opens the platform's connect page for Outlook, on the app's own route (the page Atlas LB-478 built); it makes the connection on the platform and writes nothing of this app's. Once made, the row reads Connected and Email with Outlook turns on | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/SettingsTabs.tsx "onConnect={c.key === 'outlook' ? outlook.connect : undefined}" · fe:data/connectors.ts "if (own === 'none') return 'connect'" |
| screen.settings.connectors-checking | a small spinner where the mark or button goes (its label for a screen reader is Checking…), then the row's state; or Couldn’t check this connection. Try again later. under the name, with no mark and no button, when the read fails | Connectors, on each row while its state is read, and when it could not be read | no action: words only | actor.lawyer, actor.legal-admin, actor.requester | pm:request-2026-11-16-settings-connectors.md "shouldn't I just show an loader there" · fe:data/connectors.ts "failed: 'Couldn’t check this connection. Try again later.'," |
| screen.settings.skills-search | Search skills (the aria-label), a magnifier; once clicked, a box Search skills | Skills, at the top right | no action: filters the list as the person types, every word in any order in a skill's name or description; No skills match your search when none does. Escape empties the box | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/SkillsTab.tsx "No skills match your search" · fe:data/skills.ts "The search box: every word, in any order, in the name or the description." |
| screen.settings.skills-add | + Add Skill | Skills, at the top right, beside the search | no action: opens a menu of screen.settings.skills-add-upload and screen.settings.skills-add-create | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/SkillsTab.tsx "Add Skill" |
| screen.settings.skills-list | Skills with the count of skills listed; Reusable instructions that teach us how you work — added by you or shared by your workspace. on one line, cut with … when long; a table with Skill, Last Updated (3h ago, 12d ago, 1mo ago) and Author (You, or Admin for someone else's), newest change first. A spinner while it loads; No skills yet when there are none; The skills could not be loaded. Close Settings and open it again. when the read fails | Skills, the whole tab under its title | no action: lists Clavia's skills people added (skill.r.kept-on-the-enterprise-chat-object-scoped-to-clavia), never Clavia's own (skill.r.built-in-skills-are-never-listed) | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/SkillsTab.tsx "No skills yet" · fe:data/skills.ts "/** Clavia's skills people added, as the Skills tab lists them. */" |
| screen.settings.skills-add-upload | Upload Skill, Add .md, .zip, or .skill file under it | the first item of screen.settings.skills-add's menu | skill.create-skill | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/SkillsTab.tsx "Add .md, .zip, or .skill file" |
| screen.settings.skills-add-create | Create Skill Manually, Write it from scratch under it, a pencil | the second item of screen.settings.skills-add's menu | no action: opens Create a skill, whose Create skill is screen.settings.skills-create-submit | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/SkillsTab.tsx "Create Skill Manually" |
| screen.settings.skills-create-submit | Create a skill, Give your skill a name and help agents understand when to use it.; Skill name (with the hint `e.g. Lead Qualifier`) and Description, each label followed by a red required mark *, Cancel and Create skill, off until both boxes hold text; Creating… while it saves; a refusal in red under the boxes | a dialog over Settings | skill.create-skill | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/SkillsTab.tsx "Give your skill a name and help agents understand when to use it." · pm:answers.md "they should surely have the asterisk mark" |
| screen.settings.skills-row | a skill's name, in the Skill column | each row of screen.settings.skills-list; a click anywhere on the row opens it too | no action: opens the skill in screen.settings.skills-editor, read-only when someone else added it | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/SkillsTab.tsx "onClick={() => setDialog({ kind: 'edit', skill: s })}" |
| screen.settings.skills-row-edit | Edit, a pencil | the ⋮ menu (Actions for <name>) at the end of a row the person added; someone else's row has no ⋮ | no action: opens the skill in screen.settings.skills-editor | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/SkillsTab.tsx "Edit" |
| screen.settings.skills-row-delete | Delete, a bin, in red | the ⋮ menu of a row the person added, below Edit | no action: asks screen.settings.skills-delete-confirm | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/SkillsTab.tsx "setDialog({ kind: 'delete', skill: s })" |
| screen.settings.skills-delete-confirm | Delete Skill, Are you sure you want to delete this skill?, Cancel and Delete in red; Deleting… while it runs; a refusal in red | a question over Settings | skill.delete-skill | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/SkillsTab.tsx "Are you sure you want to delete this skill?" |
| screen.settings.skills-editor | the skill's name with a back arrow and a close cross; Files with an off +, SKILL.md and the folders assets, references and scripts (each opens to No files); SKILL.md with a ⋯ menu holding Copy contents, and Preview and Code buttons. Preview shows the front matter's name and description, then the body drawn as markdown; Code shows the whole SKILL.md, read-only for someone else's skill | a large dialog over Settings | no action: shows the skill; the save is screen.settings.skills-editor-save | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/SkillsTab.tsx "The skill editor: Files on the left, SKILL.md on the right with a preview and a code view." |
| screen.settings.skills-editor-save | Cancel, and Save, off until the SKILL.md changed; Saving… while it saves; a refusal in red under SKILL.md. Save is not shown for someone else's skill | the foot of screen.settings.skills-editor | skill.edit-skill | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/SkillsTab.tsx "{busy ? 'Saving…' : 'Save'}" |
| screen.settings.get-app-chrome | Install, on the Chrome Extension card | Get App & Extension, the first card | no action: gone: Harshal Kotti took the card out on 2026-11-16 (Atlas LB-629) | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/SettingsTabs.tsx "// only the Office add-in: the Chrome extension and the desktop app were dropped (LB-629)" |
| screen.settings.get-app-desktop | Download for MacOS, on the Desktop App card | Get App & Extension, the second card | no action: gone: Harshal Kotti took the card out on 2026-11-16 (Atlas LB-629) | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/SettingsTabs.tsx "// only the Office add-in: the Chrome extension and the desktop app were dropped (LB-629)" |
| screen.settings.get-app-add-in | Download, on the Add-In card | Get App & Extension, the only card since Atlas LB-629. It saves clavia-word-add-in.xml, the Word add-in's Office manifest made for this app's own address; on a page that is not https it is turned off (screen.settings.get-app-add-in-not-https). Until 2026-11-16 it read Install and did nothing | office-add-in.download-file | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/SettingsTabs.tsx "onClick={() => downloadAddInFile()}" · fe:clavia/settings/addInDownload.ts "download: 'Download'," |
| screen.settings.get-app-add-in-not-https | The add-in file can only be made from the deployed app. | Get App & Extension, under Download on the Add-In card, only when the page is not served over https; Download is then turned off | no action: words only (office-add-in.download-file.r.not-https-makes-no-file) | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/addInDownload.ts "notHttps: 'The add-in file can only be made from the deployed app.'," |

## Screen cases

| id | case | rule, example or reason |
|---|---|---|
| screen.settings.k.figures | figures | n/a: the one number it shows, beside Skills, counts the skills listed, Clavia's own left out; a search does not change it |
| screen.settings.k.before-first-answer | before-first-answer | n/a: the modal and every tab draw at once; on General the three profile boxes are off until the profile row and the session have answered, and the Company name box is empty until the settings row answers |
| screen.settings.k.loads-in-pieces | loads-in-pieces | n/a: General reads two things, the person's profile row and the settings row the app has usually read already; each box fills in when its own read answers, and the profile boxes stay off until theirs does |
| screen.settings.k.direct-link | direct-link | n/a: the modal opens no single item; an old `/settings` address opens it on General, which reads the same two things |
| screen.settings.k.filter-cleared | filter-cleared | n/a: the modal has no filter |
| screen.settings.k.partly-loaded | partly-loaded | n/a: General shows no loading sign; a box that has not had its answer is empty or off |
| screen.settings.k.piece-fails | piece-fails | ai-agent-user-setting.r.a-blank-name-shows-the-platform-name |
| screen.settings.k.speed | speed | n/a: no load target is set for Settings; opening it reads one profile row, and the settings row the app has already read |
| screen.settings.k.how-records-open | how-records-open | n/a: a skill opens in the skill editor, over Settings, from a click on its row; and the one thing Connectors opens is the platform's connect page for Outlook (screen.settings.connectors-connect) |
| screen.settings.k.keyboard | keyboard | n/a: the modal has buttons and boxes, and no menu, popover or grid; Tab moves through them, leaving a box with Tab saves it, and Escape closes the modal |
| screen.settings.k.where-items-show | where-items-show | n/a: the four tabs sit in the side list in the order General, Connectors, Skills, Get App & Extension; on General, Profile comes first and Workspace, holding only Company name, below it; the connectors in the order Outlook, SharePoint, DocuSign; and the one install card is Add-In |
| screen.settings.k.dialogs | dialogs | n/a: the modal is itself a dialog; Skills opens three over it, Create a skill, the skill editor and Delete Skill, each of which Escape closes without closing Settings, and none of which closes while its save runs; on General a save runs with no running sign and says a refusal under its box; when the modal closes the page behind it is as it was, with the rail showing a saved full name |
