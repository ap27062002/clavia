---
id: book.screens-part-7-contracts
kind: screens
title: Screens index: Contracts
status: draft
---

# Screens index: Contracts

Every redline control on the web Review screen, with the one action it calls. Behaviour is never written here; it is on the action page.

**This page holds only the redline targets.** Review is at route `/review`, opened with the contract's key (fe:App.tsx "element={<ReviewScreen />}"). Its controls today, Start review, Apply, Grade and Complete review, call actions that are not-written rows on [features.md](../part-0-front/features.md), so they get rows here when their pages are written. Every row below is a target with no code yet. Its words come from the request of 2026-11-01, never from code. The prototype artifact the request names is not saved in this repo, so no `proto` quote is possible. The Word add-in's pane is another session's, and is not indexed here.

**The Clavia sidebar in Google Docs (feat.contract-review-in-editor) is indexed here too.** It is a target with no code yet. Its words follow the Word pane's, which is the recommended reference (q.google-docs-add-on-run-playbook-same-as-word); Google draws the add-on menu and the sidebar's frame.

**The Contracts item is hidden from the nav rail for this phase (Atlas LB-573).** The routes `/requests` and `/review` stay, for links from other screens and a typed address.

<!-- made by build.py: start. Do not edit by hand. -->
**What happens when you press it.** Each control's action has one answer page.

| control | words shown | answer page |
|---|---|---|
| screen.bot-turn.artifact-card | the carded thing's name, with a line under it | [answers/canvas-open-playbook.md](../answers/canvas-open-playbook.md) or [answers/canvas-open-request.md](../answers/canvas-open-request.md) or [answers/canvas-open-template.md](../answers/canvas-open-template.md) or [answers/legal-review-chat-open-a-table.md](../answers/legal-review-chat-open-a-table.md) |
| screen.bot-turn.clause-chip | a small clause chip, such as §3 or Preamble | [answers/canvas-open-the-clause-a-chip-cites.md](../answers/canvas-open-the-clause-a-chip-cites.md) |
| screen.bot-turn.follow-up | one follow-up, in its own words, in the Suggestions list | [answers/chat-turn-press-a-suggestion.md](../answers/chat-turn-press-a-suggestion.md) or [answers/legal-template-start-describing.md](../answers/legal-template-start-describing.md) or [answers/legal-template-start-editing-with-chat.md](../answers/legal-template-start-editing-with-chat.md) |
| screen.bot-turn.output-card | the output's icon, title, type and formats, with an Open or Close toggle | [answers/canvas-open-an-output-from-its-card.md](../answers/canvas-open-an-output-from-its-card.md) |
| screen.bot-turn.suggestion | the suggested question, in its own words, under the heading Suggestions | [answers/chat-thread-ask.md](../answers/chat-thread-ask.md) |
| screen.canvas.back | Back to Playbooks (the aria-label and the title) | [answers/canvas-close.md](../answers/canvas-close.md) |
| screen.canvas.close | Close (the aria-label and the title) | [answers/canvas-close.md](../answers/canvas-close.md) |
| screen.canvas.edit-with-chat | Edit with chat | [answers/chat-thread-playbook-thread.md](../answers/chat-thread-playbook-thread.md) or [answers/canvas-open-playbook.md](../answers/canvas-open-playbook.md) |
| screen.canvas.escape | Escape | [answers/canvas-close.md](../answers/canvas-close.md) or [answers/canvas-set-expanded.md](../answers/canvas-set-expanded.md) |
| screen.canvas.full-screen | Full screen, or Exit full screen once it is (the aria-label and the title) | [answers/canvas-set-expanded.md](../answers/canvas-set-expanded.md) |
| screen.canvas.resize | Resize artifact panel (the aria-label); it shows no words | [answers/canvas-set-width.md](../answers/canvas-set-width.md) |
| screen.canvas.route-change | no words: nobody presses it | [answers/canvas-close.md](../answers/canvas-close.md) |
| screen.canvas.version-pick | one version: v<n>, its own title, the day and time it was taken or Latest on the newest, and who wrote it | [answers/canvas-set-version.md](../answers/canvas-set-version.md) |
| screen.composer.add | Add files (the tooltip; the control is a + with no label); until Atlas LB-1562 the tooltip said Add (pm:answers.md "the + reads Add files and the @ control reads Add context") | [answers/chat-thread-attach-context.md](../answers/chat-thread-attach-context.md) |
| screen.composer.at-menu | @ typed at the start of a word: a menu at the cursor with headings Playbooks, Templates, Review tables and Artifacts, two items each, newest first, the typed words as a search line, and View all at its foot; no Web; no people in the New Chat box, where Clavia's agent answers, and the thread's people first in every other chat box | [answers/chat-thread-tag-in-an-ask.md](../answers/chat-thread-tag-in-an-ask.md) |
| screen.composer.enter | Enter, without Shift | [answers/chat-thread-ask.md](../answers/chat-thread-ask.md) |
| screen.composer.improve | Improve Prompt (the tooltip; the control is a pencil with no label), never disabled, and Cmd+J does the same | [answers/chat-thread-improve-an-ask.md](../answers/chat-thread-improve-an-ask.md) |
| screen.composer.prompt-delete | Delete “<name>”?, its body, Cancel (focused) and a red Delete prompt | [answers/chat-thread-use-the-prompt-library.md](../answers/chat-thread-use-the-prompt-library.md) |
| screen.composer.prompt-people | Restricted (the title), Add people by name or email, WHO HAS ACCESS with the owner's row first and each person by name and email, and Only you can use this prompt for now. Add the people who should have it. while nobody is added | [answers/chat-thread-use-the-prompt-library.md](../answers/chat-thread-use-the-prompt-library.md) |
| screen.composer.prompt-row | one prompt's name on one line, pinned rows above a hairline; edit, delete and pin show on hover | [answers/chat-thread-use-the-prompt-library.md](../answers/chat-thread-use-the-prompt-library.md) |
| screen.composer.prompt-save | New prompt or Edit prompt (the title), Name, the prompt box with Write with AI or Edit with AI, Cancel, and Create or Save, greyed until the Name holds text | [answers/chat-thread-use-the-prompt-library.md](../answers/chat-thread-use-the-prompt-library.md) |
| screen.composer.prompt-share | Only me ⌄ (the scope and a chevron), then Who can use this prompt? with Only me, Restricted and Everyone at <the workspace> | [answers/chat-thread-use-the-prompt-library.md](../answers/chat-thread-use-the-prompt-library.md) |
| screen.composer.prompts | Prompts ⌄, plain words with a chevron, under the box (proto:chat-input-v1/chat-input.html "Search prompts" is its list's search); on the docked line it keeps its mark | [answers/chat-thread-use-the-prompt-library.md](../answers/chat-thread-use-the-prompt-library.md) |
| screen.composer.save-as-prompt | Save as prompt (the tooltip; the control has no label) | [answers/chat-thread-use-the-prompt-library.md](../answers/chat-thread-use-the-prompt-library.md) |
| screen.composer.send | Send (the aria-label), and it is off until there is something to send, and, in a template's chat, while Clavia is still working (chat-thread.ask.r.a-template-chat-keeps-a-typed-message-in-the-box) | [answers/chat-thread-ask.md](../answers/chat-thread-ask.md) or [answers/legal-template-start-describing.md](../answers/legal-template-start-describing.md) or [answers/legal-template-start-editing-with-chat.md](../answers/legal-template-start-editing-with-chat.md) or [answers/legal-review-answer-change-from-chat.md](../answers/legal-review-answer-change-from-chat.md) or [answers/legal-review-chat-answer-a-non-legal-person.md](../answers/legal-review-chat-answer-a-non-legal-person.md) or [answers/legal-review-chat-answer-dates-and-order.md](../answers/legal-review-chat-answer-dates-and-order.md) or [answers/legal-review-chat-answer-from-the-table.md](../answers/legal-review-chat-answer-from-the-table.md) or [answers/legal-review-chat-answer-on-home.md](../answers/legal-review-chat-answer-on-home.md) or [answers/legal-review-chat-answer-one-document.md](../answers/legal-review-chat-answer-one-document.md) or [answers/legal-review-chat-answer-review-questions.md](../answers/legal-review-chat-answer-review-questions.md) or [answers/legal-review-chat-answer-which-ones.md](../answers/legal-review-chat-answer-which-ones.md) or [answers/legal-review-chat-ask-for-documents.md](../answers/legal-review-chat-ask-for-documents.md) or [answers/legal-review-chat-draft.md](../answers/legal-review-chat-draft.md) or [answers/legal-review-chat-home-small-talk.md](../answers/legal-review-chat-home-small-talk.md) or [answers/legal-review-chat-list-instructions.md](../answers/legal-review-chat-list-instructions.md) or [answers/legal-review-chat-point-to-the-control.md](../answers/legal-review-chat-point-to-the-control.md) or [answers/legal-review-chat-say-who-is-not-in-the-table.md](../answers/legal-review-chat-say-who-is-not-in-the-table.md) or [answers/legal-review-chat-small-talk.md](../answers/legal-review-chat-small-talk.md) or [answers/legal-review-chat-summarise-and-compare.md](../answers/legal-review-chat-summarise-and-compare.md) or [answers/legal-review-column-add-from-chat.md](../answers/legal-review-column-add-from-chat.md) or [answers/legal-review-column-change-from-chat.md](../answers/legal-review-column-change-from-chat.md) or [answers/legal-review-instruction-change.md](../answers/legal-review-instruction-change.md) or [answers/legal-review-instruction-remove.md](../answers/legal-review-instruction-remove.md) or [answers/legal-review-instruction-save.md](../answers/legal-review-instruction-save.md) or [answers/legal-review-reading-rerun-from-chat.md](../answers/legal-review-reading-rerun-from-chat.md) or [answers/legal-review-row-add-from-chat.md](../answers/legal-review-row-add-from-chat.md) or [answers/legal-review-row-assign-from-chat.md](../answers/legal-review-row-assign-from-chat.md) or [answers/legal-review-row-remove-from-chat.md](../answers/legal-review-row-remove-from-chat.md) or [answers/legal-review-table-rename.md](../answers/legal-review-table-rename.md) or [answers/legal-review-table-start-from-sent-documents.md](../answers/legal-review-table-start-from-sent-documents.md) or [answers/legal-review-view-change-from-chat.md](../answers/legal-review-view-change-from-chat.md) |
| screen.composer.source-confirm | Add to chat, greyed while nothing is picked; Add <n> to chat once n is 2 or more; <n> selected at the left of the foot, empty while none | [answers/chat-thread-tag-in-an-ask.md](../answers/chat-thread-tag-in-an-ask.md) |
| screen.composer.source-window | Add context, the window's title, with Search your playbooks, templates and documents, the tabs All, Playbooks, Templates, Review tables and Artifacts, each with its count; no Web and no Projects tab | [answers/chat-thread-tag-in-an-ask.md](../answers/chat-thread-tag-in-an-ask.md) |
| screen.composer.tag | Add context (the tooltip) in the box where Clavia's agent answers, drawn as the chat input prototype's context mark, and Tag drawn as an @ in every other box; the control has no label, and until Atlas LB-1562 it was an @ with the tooltip Tag everywhere (pm:answers.md "the + reads Add files and the @ control reads Add context") | [answers/chat-thread-tag-in-an-ask.md](../answers/chat-thread-tag-in-an-ask.md) |
| screen.composer.upload-file | Upload files | [answers/chat-thread-attach-context.md](../answers/chat-thread-attach-context.md) |
| screen.confirm-delete-clause.delete | Delete | [answers/obj-lb-playbook-clause-remove.md](../answers/obj-lb-playbook-clause-remove.md) |
| screen.confirm-delete-playbook.delete | Delete, under This will permanently delete “<name>” with its clauses and versions, even if it was published or a contract uses it. | [answers/obj-lb-playbook-lb-playbook-archive-delete.md](../answers/obj-lb-playbook-lb-playbook-archive-delete.md) |
| screen.confirm-delete-section.delete | Delete, under This will delete “<section>” and the <n> clauses in it. | [answers/obj-lb-playbook-clause-remove.md](../answers/obj-lb-playbook-clause-remove.md) |
| screen.create-template-page.send | Send, on once there is text or a file | [answers/legal-template-start-describing.md](../answers/legal-template-start-describing.md) |
| screen.deployments.disconnect | Disconnect | [answers/legal-intake-settings-disconnect-channel.md](../answers/legal-intake-settings-disconnect-channel.md) |
| screen.deployments.gmail-connect | Connect, and Connect Gmail to set the intake inbox and choose who is always copied on replies. above it | [answers/legal-intake-settings-connect-gmail-mailbox.md](../answers/legal-intake-settings-connect-gmail-mailbox.md) |
| screen.deployments.slack-connect | Finish setup | [answers/legal-intake-settings-connect-slack.md](../answers/legal-intake-settings-connect-slack.md) |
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
| screen.extract-contracts-dialog.continue-in-chat | Continue in Chat, off with no files | [answers/legal-template-start-extracting.md](../answers/legal-template-start-extracting.md) |
| screen.google-docs-sidebar.add-comment | Add comment | [answers/google-docs-add-on-apply-suggestion.md](../answers/google-docs-add-on-apply-suggestion.md) |
| screen.google-docs-sidebar.add-missing | Add as tracked change, Add without tracking, Add with comment | [answers/google-docs-add-on-apply-suggestion.md](../answers/google-docs-add-on-apply-suggestion.md) |
| screen.google-docs-sidebar.apply-tracked | Apply as tracked change | [answers/google-docs-add-on-apply-suggestion.md](../answers/google-docs-add-on-apply-suggestion.md) |
| screen.google-docs-sidebar.apply-untracked | Apply without tracking | [answers/google-docs-add-on-apply-suggestion.md](../answers/google-docs-add-on-apply-suggestion.md) |
| screen.google-docs-sidebar.apply-with-comment | Apply with comment | [answers/google-docs-add-on-apply-suggestion.md](../answers/google-docs-add-on-apply-suggestion.md) |
| screen.google-docs-sidebar.ask-card-apply | Apply, with the same menu as a Playbook card | [answers/google-docs-add-on-apply-suggestion.md](../answers/google-docs-add-on-apply-suggestion.md) |
| screen.google-docs-sidebar.ask-card-undo | Undo | [answers/google-docs-add-on-undo-suggestion.md](../answers/google-docs-add-on-undo-suggestion.md) |
| screen.google-docs-sidebar.ask-send | the composer, sent with Send or Enter | [answers/google-docs-add-on-ask-clavia.md](../answers/google-docs-add-on-ask-clavia.md) |
| screen.google-docs-sidebar.edit-with-ai | Edit with AI | [answers/google-docs-add-on-refine-suggestion.md](../answers/google-docs-add-on-refine-suggestion.md) |
| screen.google-docs-sidebar.rerun | Re-run playbook | [answers/google-docs-add-on-run-playbook.md](../answers/google-docs-add-on-run-playbook.md) |
| screen.google-docs-sidebar.run | Run | [answers/google-docs-add-on-run-playbook.md](../answers/google-docs-add-on-run-playbook.md) |
| screen.google-docs-sidebar.run-another | Run another playbook | [answers/google-docs-add-on-run-playbook.md](../answers/google-docs-add-on-run-playbook.md) |
| screen.google-docs-sidebar.sign-in | Sign in | [answers/google-docs-add-on-sign-in.md](../answers/google-docs-add-on-sign-in.md) |
| screen.google-docs-sidebar.their-accept | Accept changes, on the other side's suggestions, turning into Undo once pressed | [answers/google-docs-add-on-settle-their-suggestion.md](../answers/google-docs-add-on-settle-their-suggestion.md) |
| screen.google-docs-sidebar.undo | Undo, after an apply | [answers/google-docs-add-on-undo-suggestion.md](../answers/google-docs-add-on-undo-suggestion.md) |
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
| screen.playbook-chat-gate.close-canvas | Close (the aria-label and the title) | [answers/canvas-close.md](../answers/canvas-close.md) |
| screen.playbook-chat.first-turn | Autosave: the first turn | [answers/obj-lb-playbook-save-chat-id.md](../answers/obj-lb-playbook-save-chat-id.md) |
| screen.playbook-chat.open-playbook | Open \<the playbook's name\> (the aria-label) | [answers/canvas-open-playbook.md](../answers/canvas-open-playbook.md) |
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
| screen.question-card.key | 1 to 4 pick an option, Enter moves on | [answers/chat-thread-ask.md](../answers/chat-thread-ask.md) |
| screen.question-card.next | Next, or on the last question the flow's own word: Draft It in Describe, Next in Upload and Extract (conv.template-drafting.r.the-last-button-says-draft-it-or-next) | [answers/chat-thread-ask.md](../answers/chat-thread-ask.md) or [answers/legal-review-column-offer-from-a-question.md](../answers/legal-review-column-offer-from-a-question.md) |
| screen.question-card.option | the option's label, its number from 1 to 4, and Recommended on the recommended one | [answers/legal-review-answer-change-from-chat.md](../answers/legal-review-answer-change-from-chat.md) or [answers/legal-review-chat-answer-which-ones.md](../answers/legal-review-chat-answer-which-ones.md) or [answers/legal-review-chat-open-a-table.md](../answers/legal-review-chat-open-a-table.md) or [answers/legal-review-column-add-first-columns-from-the-card.md](../answers/legal-review-column-add-first-columns-from-the-card.md) or [answers/legal-review-column-change-from-chat.md](../answers/legal-review-column-change-from-chat.md) or [answers/legal-review-reading-rerun-after-an-instruction.md](../answers/legal-review-reading-rerun-after-an-instruction.md) or [answers/legal-review-row-add-from-chat.md](../answers/legal-review-row-add-from-chat.md) or [answers/legal-review-row-assign-from-chat.md](../answers/legal-review-row-assign-from-chat.md) or [answers/legal-review-row-remove-from-chat.md](../answers/legal-review-row-remove-from-chat.md) or [answers/legal-review-table-start-from-found-documents.md](../answers/legal-review-table-start-from-found-documents.md) or [answers/legal-review-view-change-from-chat.md](../answers/legal-review-view-change-from-chat.md) |
| screen.question-card.skip | Skip | [answers/chat-thread-ask.md](../answers/chat-thread-ask.md) |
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
| screen.review-add-columns-dialog.add-n-columns | Add N columns, off with none in the list | [answers/legal-review-column-add-several.md](../answers/legal-review-column-add-several.md) |
| screen.review-add-columns-dialog.generate | Generate | [answers/legal-review-column-generate-drafts.md](../answers/legal-review-column-generate-drafts.md) |
| screen.review-add-columns-dialog.preview-on-5 | Preview on 5 (Answer the first 5 documents, then run from the table) | [answers/legal-review-column-preview.md](../answers/legal-review-column-preview.md) |
| screen.review-add-files-menu.google-drive | Google Drive; with no company connection the item is off, reading Connect Google Drive in Settings, its hover saying the platform team connects it until Settings can | [answers/legal-review-row-add-from-a-folder-service.md](../answers/legal-review-row-add-from-a-folder-service.md) |
| screen.review-add-files-menu.sharepoint | SharePoint; with no company connection the item is off, reading Connect SharePoint in Settings, its hover saying the platform team connects it until Settings can | [answers/legal-review-row-add-from-a-folder-service.md](../answers/legal-review-row-add-from-a-folder-service.md) |
| screen.review-add-files-menu.upload-files | Upload files | [answers/legal-review-row-add-from-the-computer.md](../answers/legal-review-row-add-from-the-computer.md) |
| screen.review-assign-menu.give-review-confirm | Give Review and assign | [answers/legal-review-row-assign.md](../answers/legal-review-row-assign.md) |
| screen.review-assign-menu.person | a person, with (you); for one row the current assignee ticked | [answers/legal-review-row-assign.md](../answers/legal-review-row-assign.md) |
| screen.review-assign-menu.unassign | Unassign | [answers/legal-review-row-unassign.md](../answers/legal-review-row-unassign.md) |
| screen.review-better-copy-dialog.choose-file | Choose a file (PDF, DOC, DOCX) | [answers/legal-review-row-upload-a-better-copy.md](../answers/legal-review-row-upload-a-better-copy.md) |
| screen.review-cell-card.accept | Accept ✓, under Re-run found a different answer | [answers/legal-review-answer-accept-rerun.md](../answers/legal-review-answer-accept-rerun.md) |
| screen.review-cell-card.edit-field | the answer's field, by its type; Enter or clicking away saves, Escape cancels | [answers/legal-review-answer-edit.md](../answers/legal-review-answer-edit.md) |
| screen.review-cell-card.flag | Flag | [answers/legal-review-answer-flag.md](../answers/legal-review-answer-flag.md) |
| screen.review-cell-card.flagged | Flagged (Flagged · click to remove the flag) | [answers/legal-review-answer-remove-flag.md](../answers/legal-review-answer-remove-flag.md) |
| screen.review-cell-card.not-applicable | Not applicable | [answers/legal-review-answer-edit.md](../answers/legal-review-answer-edit.md) |
| screen.review-cell-card.not-found | Not found | [answers/legal-review-answer-edit.md](../answers/legal-review-answer-edit.md) |
| screen.review-cell-card.reject | Reject ✕ | [answers/legal-review-answer-reject-rerun.md](../answers/legal-review-answer-reject-rerun.md) |
| screen.review-cell-card.rerun | Re-run; not on an unreadable row | [answers/legal-review-answer-rerun-one.md](../answers/legal-review-answer-rerun-one.md) |
| screen.review-cell-card.send | Send, or Enter | [answers/legal-review-comment-add.md](../answers/legal-review-comment-add.md) |
| screen.review-cell-card.use | Use, under each of two possible answers with its clause and page | [answers/legal-review-answer-choose-an-answer.md](../answers/legal-review-answer-choose-an-answer.md) |
| screen.review-cell-card.verified | Verified (Verified · click to unverify) | [answers/legal-review-answer-unverify.md](../answers/legal-review-answer-unverify.md) |
| screen.review-cell-card.verify | Verify; off on a cell with two possible answers (Pick one of the two answers first.) | [answers/legal-review-answer-verify.md](../answers/legal-review-answer-verify.md) |
| screen.review-chat-reading-row.read-the-rest | Read the other N, in Added the <A> column. Reading stopped after N of M. | [answers/legal-review-reading-read-the-rest.md](../answers/legal-review-reading-read-the-rest.md) |
| screen.review-chat-reading-row.stop | Stop, beside Reading N of M and its bar | [answers/legal-review-reading-stop.md](../answers/legal-review-reading-stop.md) |
| screen.review-column-card.add | Add, off until there is a prompt | [answers/legal-review-column-add.md](../answers/legal-review-column-add.md) |
| screen.review-column-card.close | × Close; on a preview column it removes the preview column and its answers | [answers/legal-review-column-discard-preview.md](../answers/legal-review-column-discard-preview.md) |
| screen.review-column-card.name | Column name (for example Liability cap) | [answers/legal-review-column-rename.md](../answers/legal-review-column-rename.md) |
| screen.review-column-card.preview | Preview (Answer the first 5 documents in the table), off until there is a prompt | [answers/legal-review-column-preview.md](../answers/legal-review-column-preview.md) |
| screen.review-column-card.preview-again | Preview again | [answers/legal-review-column-preview-again.md](../answers/legal-review-column-preview-again.md) |
| screen.review-column-card.run | Run, after a preview | [answers/legal-review-column-run-preview.md](../answers/legal-review-column-run-preview.md) |
| screen.review-column-card.save | Save, when only the name or colours changed | [answers/legal-review-column-edit.md](../answers/legal-review-column-edit.md) |
| screen.review-column-card.save-and-rerun | Save and re-run, when the prompt, type or options changed | [answers/legal-review-column-edit.md](../answers/legal-review-column-edit.md) |
| screen.review-column-menu.clear-sort | Clear sort | [answers/legal-review-view-sort.md](../answers/legal-review-view-sort.md) |
| screen.review-column-menu.hide | Hide | [answers/legal-review-view-hide-column.md](../answers/legal-review-view-hide-column.md) |
| screen.review-column-menu.move-left | Move left | [answers/legal-review-column-move.md](../answers/legal-review-column-move.md) |
| screen.review-column-menu.move-right | Move right | [answers/legal-review-column-move.md](../answers/legal-review-column-move.md) |
| screen.review-column-menu.remove | Remove; on a column not in preview it opens screen.review-remove-column-dialog first, and on a preview column it removes the preview at once (Removed the preview of <name>) | [answers/legal-review-column-discard-preview.md](../answers/legal-review-column-discard-preview.md) |
| screen.review-column-menu.rerun-column | Re-run column | [answers/legal-review-reading-rerun.md](../answers/legal-review-reading-rerun.md) |
| screen.review-column-menu.show-hidden | Show hidden columns (N) | [answers/legal-review-view-show-column.md](../answers/legal-review-view-show-column.md) |
| screen.review-column-menu.sort-ascending | Sort ascending | [answers/legal-review-view-sort.md](../answers/legal-review-view-sort.md) |
| screen.review-column-menu.sort-descending | Sort descending | [answers/legal-review-view-sort.md](../answers/legal-review-view-sort.md) |
| screen.review-create-page.send | Send, on once there is text or a chip | [answers/legal-review-chat-send-from-the-create-page.md](../answers/legal-review-chat-send-from-the-create-page.md) or [answers/legal-review-table-start-from-a-template.md](../answers/legal-review-table-start-from-a-template.md) or [answers/legal-review-row-add-as-rows.md](../answers/legal-review-row-add-as-rows.md) |
| screen.review-delete-comment-dialog.delete | Delete, under It is removed for everyone. Replies stay in the thread. | [answers/legal-review-comment-delete.md](../answers/legal-review-comment-delete.md) |
| screen.review-delete-dialog.delete | Delete table, under Delete <name>? and This deletes the table, its answers, comments and history for everyone. It can’t be undone. The documents stay where they came from. | [answers/legal-review-table-delete.md](../answers/legal-review-table-delete.md) |
| screen.review-document-view.entry-accept | Accept ✓ | [answers/legal-review-answer-accept-rerun.md](../answers/legal-review-answer-accept-rerun.md) |
| screen.review-document-view.entry-edit | Edit, then the answer's field | [answers/legal-review-answer-edit.md](../answers/legal-review-answer-edit.md) |
| screen.review-document-view.entry-flag | Flag, on hover of a closed entry or in an open one | [answers/legal-review-answer-flag.md](../answers/legal-review-answer-flag.md) |
| screen.review-document-view.entry-flagged | Flagged | [answers/legal-review-answer-remove-flag.md](../answers/legal-review-answer-remove-flag.md) |
| screen.review-document-view.entry-reject | Reject ✕ | [answers/legal-review-answer-reject-rerun.md](../answers/legal-review-answer-reject-rerun.md) |
| screen.review-document-view.entry-verified | Verified | [answers/legal-review-answer-unverify.md](../answers/legal-review-answer-unverify.md) |
| screen.review-document-view.entry-verify | Verify, on hover of a closed entry or in an open one | [answers/legal-review-answer-verify.md](../answers/legal-review-answer-verify.md) |
| screen.review-document-view.verify-all | Verify all, while any answer here can be verified; All verified, a state, once none is left | [answers/legal-review-answer-verify-all.md](../answers/legal-review-answer-verify-all.md) |
| screen.review-filter-builder.apply | Apply | [answers/legal-review-view-filter.md](../answers/legal-review-view-filter.md) |
| screen.review-filter-builder.clear-all | Clear all | [answers/legal-review-view-filter.md](../answers/legal-review-view-filter.md) |
| screen.review-remove-column-dialog.remove | Remove column, under Remove <name>? | [answers/legal-review-column-remove.md](../answers/legal-review-column-remove.md) |
| screen.review-remove-rows-dialog.remove | Remove, under Remove this document from the table? or Remove N documents from the table? | [answers/legal-review-row-remove.md](../answers/legal-review-row-remove.md) |
| screen.review-rename-dialog.rename | Rename, or Enter | [answers/legal-review-table-rename.md](../answers/legal-review-table-rename.md) |
| screen.review-repository-picker.add | Add N rows, off with nothing ticked or when the table would go over 10,000 | [answers/legal-review-row-add-from-the-repository.md](../answers/legal-review-row-add-from-the-repository.md) |
| screen.review-save-template-dialog.save | Save template, or Enter | [answers/legal-review-template-create.md](../answers/legal-review-template-create.md) |
| screen.review-selection-bar.export | Export | [answers/legal-review-table-export.md](../answers/legal-review-table-export.md) |
| screen.review-selection-bar.rerun | Re-run | [answers/legal-review-reading-rerun.md](../answers/legal-review-reading-rerun.md) |
| screen.review-share-box.done | Done | [answers/legal-review-table-share.md](../answers/legal-review-table-share.md) |
| screen.review-share-box.export | Export | [answers/legal-review-table-export.md](../answers/legal-review-table-export.md) |
| screen.review-share-mention-dialog.share-and-send | Share and send | [answers/legal-review-comment-add.md](../answers/legal-review-comment-add.md) |
| screen.review-side-panel.edit | Edit | [answers/legal-review-comment-edit.md](../answers/legal-review-comment-edit.md) |
| screen.review-side-panel.reopen | Resolved, which reopens | [answers/legal-review-comment-reopen.md](../answers/legal-review-comment-reopen.md) |
| screen.review-side-panel.reply-send | Send, or Enter, in the reply box | [answers/legal-review-comment-reply.md](../answers/legal-review-comment-reply.md) |
| screen.review-side-panel.resolve | the resolve tick | [answers/legal-review-comment-resolve.md](../answers/legal-review-comment-resolve.md) |
| screen.review-side-panel.restore | Restore this answer | [answers/legal-review-answer-restore.md](../answers/legal-review-answer-restore.md) |
| screen.review-side-panel.send | Send, or Enter, in the comment box | [answers/legal-review-comment-add.md](../answers/legal-review-comment-add.md) |
| screen.review-table.archived-restore | Restore | [answers/legal-review-table-restore.md](../answers/legal-review-table-restore.md) |
| screen.review-table.cell-edit-in-place | no words: a double-click on an answer cell | [answers/legal-review-answer-edit.md](../answers/legal-review-answer-edit.md) |
| screen.review-table.clear-the-filters | Clear the filters, in Nothing matches these filters. | [answers/legal-review-view-filter.md](../answers/legal-review-view-filter.md) |
| screen.review-table.column-drag | no words: a header dragged to another place | [answers/legal-review-column-move.md](../answers/legal-review-column-move.md) |
| screen.review-table.column-resize | no words: a header's right edge | [answers/legal-review-view-resize-column.md](../answers/legal-review-view-resize-column.md) |
| screen.review-table.divider | no words: the divider between the chat and the table | [answers/canvas-set-width.md](../answers/canvas-set-width.md) |
| screen.review-table.drop-files | no words: files dragged onto the table | [answers/legal-review-row-add-from-the-computer.md](../answers/legal-review-row-add-from-the-computer.md) |
| screen.review-table.hidden-column-item | a hidden column's name | [answers/legal-review-view-show-column.md](../answers/legal-review-view-show-column.md) |
| screen.review-table.preview-box-discard | Discard, in N columns in preview · Discard · Run all; off while the 5 are read | [answers/legal-review-column-discard-preview.md](../answers/legal-review-column-discard-preview.md) |
| screen.review-table.preview-box-run-all | Run all, in N columns in preview · Discard · Run all | [answers/legal-review-column-run-preview.md](../answers/legal-review-column-run-preview.md) |
| screen.review-table.progress-assigned-to-you | N assigned to you | [answers/legal-review-view-filter.md](../answers/legal-review-view-filter.md) |
| screen.review-table.progress-flagged | N flagged | [answers/legal-review-view-filter.md](../answers/legal-review-view-filter.md) |
| screen.review-table.progress-need-review | N need review | [answers/legal-review-view-filter.md](../answers/legal-review-view-filter.md) |
| screen.review-table.row-rerun | Re-run row | [answers/legal-review-reading-rerun.md](../answers/legal-review-reading-rerun.md) |
| screen.review-table.run-under-preview | Run (Read the other N documents for <name>) | [answers/legal-review-column-run-preview.md](../answers/legal-review-column-run-preview.md) |
| screen.review-table.show-all | Show all | [answers/legal-review-view-show-column.md](../answers/legal-review-view-show-column.md) |
| screen.review-table.switcher-item | one of the chat's tables, by name | [answers/legal-review-chat-open-a-table.md](../answers/legal-review-chat-open-a-table.md) |
| screen.review-table.watched-bar-add | Add and read them, in N new files in the folders this table uses. | [answers/legal-review-row-add-from-watched-folders.md](../answers/legal-review-row-add-from-watched-folders.md) |
| screen.review-table.watched-bar-update | Update, in 1 file has changed. | [answers/legal-review-reading-update-changed-files.md](../answers/legal-review-reading-update-changed-files.md) |
| screen.review-table.wrap-text | Wrap text | [answers/legal-review-view-set-wrap.md](../answers/legal-review-view-set-wrap.md) |
| screen.review-tables-list.row-archive | Archive | [answers/legal-review-table-archive.md](../answers/legal-review-table-archive.md) |
| screen.review-tables-list.row-duplicate | Duplicate | [answers/legal-review-table-duplicate.md](../answers/legal-review-table-duplicate.md) |
| screen.review-tables-list.row-edit-with-chat | Edit with Chat | [answers/legal-review-chat-open-a-table.md](../answers/legal-review-chat-open-a-table.md) |
| screen.review-tables-list.row-mark-changed | 1 changed, beside the name | [answers/legal-review-chat-open-a-table.md](../answers/legal-review-chat-open-a-table.md) |
| screen.review-tables-list.row-mark-new | 3 new, beside the name (hover: New files in the folders this table uses since it was last updated) | [answers/legal-review-chat-open-a-table.md](../answers/legal-review-chat-open-a-table.md) |
| screen.review-tables-list.row-open | a row of the list (not its ⋯ or a new or changed mark), or Enter on a focused row | [answers/legal-review-chat-open-a-table.md](../answers/legal-review-chat-open-a-table.md) |
| screen.review-tables-list.row-open-item | Open | [answers/legal-review-chat-open-a-table.md](../answers/legal-review-chat-open-a-table.md) |
| screen.review-tables-list.row-restore | Restore | [answers/legal-review-table-restore.md](../answers/legal-review-table-restore.md) |
| screen.review-template-picker.add | Add N templates, off with none ticked | [answers/legal-review-column-add-from-templates.md](../answers/legal-review-column-add-from-templates.md) |
| screen.review-toast.open | Open, in <table> is ready. | [answers/legal-review-chat-open-a-table.md](../answers/legal-review-chat-open-a-table.md) |
| screen.review-toast.undo | Undo | [answers/legal-review-answer-verify.md](../answers/legal-review-answer-verify.md) or [answers/legal-review-answer-unverify.md](../answers/legal-review-answer-unverify.md) or [answers/legal-review-answer-edit.md](../answers/legal-review-answer-edit.md) or [answers/legal-review-answer-choose-an-answer.md](../answers/legal-review-answer-choose-an-answer.md) or [answers/legal-review-answer-restore.md](../answers/legal-review-answer-restore.md) or [answers/legal-review-answer-verify-all.md](../answers/legal-review-answer-verify-all.md) or [answers/legal-review-answer-change-from-chat.md](../answers/legal-review-answer-change-from-chat.md) or [answers/legal-review-answer-reread.md](../answers/legal-review-answer-reread.md) or [answers/legal-review-answer-accept-rerun.md](../answers/legal-review-answer-accept-rerun.md) or [answers/legal-review-row-remove.md](../answers/legal-review-row-remove.md) or [answers/legal-review-row-remove-from-chat.md](../answers/legal-review-row-remove-from-chat.md) or [answers/legal-review-row-assign.md](../answers/legal-review-row-assign.md) or [answers/legal-review-row-assign-from-chat.md](../answers/legal-review-row-assign-from-chat.md) or [answers/legal-review-row-unassign.md](../answers/legal-review-row-unassign.md) or [answers/legal-review-column-remove.md](../answers/legal-review-column-remove.md) or [answers/legal-review-column-add-first-columns-from-the-request.md](../answers/legal-review-column-add-first-columns-from-the-request.md) or [answers/legal-review-column-add-first-columns-from-the-card.md](../answers/legal-review-column-add-first-columns-from-the-card.md) or [answers/legal-review-column-add-from-chat.md](../answers/legal-review-column-add-from-chat.md) or [answers/legal-review-column-change-from-chat.md](../answers/legal-review-column-change-from-chat.md) or [answers/legal-review-view-hide-column.md](../answers/legal-review-view-hide-column.md) or [answers/legal-review-view-change-from-chat.md](../answers/legal-review-view-change-from-chat.md) or [answers/legal-review-comment-resolve.md](../answers/legal-review-comment-resolve.md) or [answers/legal-review-comment-reopen.md](../answers/legal-review-comment-reopen.md) or [answers/legal-review-comment-delete.md](../answers/legal-review-comment-delete.md) or [answers/legal-review-table-archive.md](../answers/legal-review-table-archive.md) or [answers/legal-review-table-rename.md](../answers/legal-review-table-rename.md) or [answers/legal-review-template-create.md](../answers/legal-review-template-create.md) |
| screen.settings.deck-template | Deck template, the name of the PowerPoint file set, and Upload .pptx; who may press it waits on q.chat-turn-upload-the-deck-template-who-and-where | [answers/chat-turn-upload-the-deck-template.md](../answers/chat-turn-upload-the-deck-template.md) |
| screen.settings.general-call-me | What should Clavia call you?, a box holding the saved name, or the platform username when none is saved; Enter preferred name when empty | [answers/ai-agent-user-setting-save-profile-field.md](../answers/ai-agent-user-setting-save-profile-field.md) |
| screen.settings.general-company-name | Company name, a box holding the company name the environment's settings row holds; Enter company name when empty. Greyed and disabled, with a not-allowed pointer, for anyone who is not a legal admin | [answers/legal-intake-settings-save-company.md](../answers/legal-intake-settings-save-company.md) |
| screen.settings.general-full-name | Full Name, a box holding the saved full name, or the platform username when none is saved; Enter  full name when empty | [answers/ai-agent-user-setting-save-profile-field.md](../answers/ai-agent-user-setting-save-profile-field.md) |
| screen.settings.general-instructions | Instructions for Clavia, with Clavia will keep these instructions in mind across all chats under it, and a box holding the saved instructions | [answers/ai-agent-user-setting-save-profile-field.md](../answers/ai-agent-user-setting-save-profile-field.md) |
| screen.settings.get-app-add-in | Download, on the Add-In card | [answers/office-add-in-download-file.md](../answers/office-add-in-download-file.md) |
| screen.settings.notifications-digest | two switches, each on until the person turns it off: Daily digest, with the time it arrives, a time of day the person picks to the minute, 9:00 until they pick one; and the assignment message | [answers/ai-agent-user-setting-set-digest-time.md](../answers/ai-agent-user-setting-set-digest-time.md) |
| screen.settings.skills-add-upload | Upload Skill, Add .md, .zip, or .skill file under it | [answers/skill-create-skill.md](../answers/skill-create-skill.md) |
| screen.settings.skills-create-submit | Create a skill, Give your skill a name and help agents understand when to use it.; Skill name (with the hint `e.g. Lead Qualifier`) and Description, each label followed by a red required mark *; under Skill name, from 90 characters, and under Description, from 920, a small line reading `<what the box holds> of <its limit>`, such as 100 of 100, tied to the box for a screen reader; Cancel and Create skill, off until both boxes hold text; Creating… while it saves; a refusal in red under the boxes | [answers/skill-create-skill.md](../answers/skill-create-skill.md) |
| screen.settings.skills-delete-confirm | Delete Skill, Are you sure you want to delete this skill?, Cancel and Delete in red; Deleting… while it runs; a refusal in red | [answers/skill-delete-skill.md](../answers/skill-delete-skill.md) |
| screen.settings.skills-editor-save | Cancel, and Save, off until the SKILL.md changed; Saving… while it saves; a refusal in red under SKILL.md. Save is not shown for someone else's skill | [answers/skill-edit-skill.md](../answers/skill-edit-skill.md) |
| screen.settings.templates-edit-mode | Where templates are edited: Edit in Word · Edit in Clavia, one picked; greyed and disabled for anyone who is not a Legal Admin | [answers/legal-intake-settings-set-template-edit-mode.md](../answers/legal-intake-settings-set-template-edit-mode.md) |
| screen.share-playbook-dialog.general-access | Restricted, or Everyone at the workspace | [answers/obj-lb-playbook-set-audience.md](../answers/obj-lb-playbook-set-audience.md) |
| screen.share-playbook-dialog.invite | Invite, after Invite people | [answers/obj-lb-playbook-set-audience.md](../answers/obj-lb-playbook-set-audience.md) |
| screen.share-playbook-dialog.remove-access | Remove access, under a person's Viewer | [answers/obj-lb-playbook-set-audience.md](../answers/obj-lb-playbook-set-audience.md) |
| screen.template-clone-dialog.clone | Clone, off while the name is empty; Enter clones | [answers/legal-template-clone.md](../answers/legal-template-clone.md) |
| screen.template-comments.comment-send | Send, or Enter, on a new comment | [answers/legal-template-comment-add.md](../answers/legal-template-comment-add.md) |
| screen.template-comments.reply-send | Enter in the Reply box, or its send arrow | [answers/legal-template-comment-reply.md](../answers/legal-template-comment-reply.md) |
| screen.template-comments.thread-reopen | Reopen thread | [answers/legal-template-comment-reopen.md](../answers/legal-template-comment-reopen.md) |
| screen.template-comments.thread-resolve | Resolve thread | [answers/legal-template-comment-resolve.md](../answers/legal-template-comment-resolve.md) |
| screen.template-delete-dialog.delete | Delete, shown as dangerous | [answers/legal-template-delete.md](../answers/legal-template-delete.md) |
| screen.template-page.archive | Archive | [answers/legal-template-archive.md](../answers/legal-template-archive.md) |
| screen.template-page.create-draft | Create Draft | [answers/chat-thread-seed.md](../answers/chat-thread-seed.md) |
| screen.template-page.detail-jurisdiction-option | a jurisdiction or a region, with its flag | [answers/legal-template-set-detail.md](../answers/legal-template-set-detail.md) |
| screen.template-page.detail-language-option | a language | [answers/legal-template-set-detail.md](../answers/legal-template-set-detail.md) |
| screen.template-page.detail-status-option | Draft, Published or Archived, as the changes the row offers | [answers/legal-template-archive.md](../answers/legal-template-archive.md) or [answers/legal-template-restore.md](../answers/legal-template-restore.md) |
| screen.template-page.detail-type-option | a contract type | [answers/legal-template-set-detail.md](../answers/legal-template-set-detail.md) |
| screen.template-page.download | Download, shown only while the company edits templates in Clavia (legal-template.download.r.the-header-download-in-clavia-mode) | [answers/legal-template-download.md](../answers/legal-template-download.md) |
| screen.template-page.edit-with-chat | Edit with Chat | [answers/chat-thread-template-thread.md](../answers/chat-thread-template-thread.md) |
| screen.template-page.field-list-create | Create “<words>” | [answers/legal-template-field-add.md](../answers/legal-template-field-add.md) |
| screen.template-page.field-menu-delete | Delete | [answers/legal-template-field-delete.md](../answers/legal-template-field-delete.md) |
| screen.template-page.field-menu-rename | Rename | [answers/legal-template-field-rename.md](../answers/legal-template-field-rename.md) |
| screen.template-page.field-rename | a pencil (Rename) | [answers/legal-template-field-rename.md](../answers/legal-template-field-rename.md) |
| screen.template-page.open-in-word | Open in Word, shown only while the company edits templates in Word; in Clavia mode there is no Open in Word button at all (legal-template.open-in-editor.r.open-in-word-follows-the-edit-mode) | [answers/legal-template-open-in-editor.md](../answers/legal-template-open-in-editor.md) or [answers/legal-template-download.md](../answers/legal-template-download.md) |
| screen.template-page.placeholder-delete | Delete Placeholder | [answers/legal-template-field-delete-placeholder.md](../answers/legal-template-field-delete-placeholder.md) |
| screen.template-page.placeholder-rename | the field's name, in a box | [answers/legal-template-field-rename.md](../answers/legal-template-field-rename.md) |
| screen.template-page.placeholder-style-option | Square brackets (default), Parentheses, Curly braces, Double braces or Merge fields, each with how it looks | [answers/legal-template-set-placeholder-style.md](../answers/legal-template-set-placeholder-style.md) |
| screen.template-page.publish | Publish, or Published, with its hover line | [answers/legal-template-version-open-publish-box.md](../answers/legal-template-version-open-publish-box.md) |
| screen.template-page.rename | Rename | [answers/legal-template-update.md](../answers/legal-template-update.md) |
| screen.template-page.restore | Restore | [answers/legal-template-restore.md](../answers/legal-template-restore.md) |
| screen.template-page.suggestion-accept | Accept, on a suggestion's mark, or for all of one author's | [answers/legal-template-suggestion-accept.md](../answers/legal-template-suggestion-accept.md) |
| screen.template-page.suggestion-reject | Reject, on a suggestion's mark, or for all of one author's | [answers/legal-template-suggestion-reject.md](../answers/legal-template-suggestion-reject.md) |
| screen.template-page.title | the template's name, as the title of the document | [answers/legal-template-update.md](../answers/legal-template-update.md) |
| screen.template-page.version-band-restore | Restore this version | [answers/legal-template-restore-a-version.md](../answers/legal-template-restore-a-version.md) |
| screen.template-page.wording | the wording, laid out as its Word file; read only for everyone while the company edits templates in Word (legal-template.update.r.the-wording-follows-the-edit-mode) | [answers/legal-template-update.md](../answers/legal-template-update.md) |
| screen.template-publish-box.publish | Publish v1, or Publish v5 (the version Publish puts in use: the newest Clavia saved, or the next number) | [answers/legal-template-version-publish.md](../answers/legal-template-version-publish.md) |
| screen.template-share-dialog.add-person | a box to add people by name | [answers/legal-template-share.md](../answers/legal-template-share.md) |
| screen.template-share-dialog.remove | remove | [answers/legal-template-share.md](../answers/legal-template-share.md) |
| screen.template-share-dialog.role-option | Editor or Commenter | [answers/legal-template-share.md](../answers/legal-template-share.md) |
| screen.template-thread-delete-dialog.delete | Delete | [answers/legal-template-comment-delete.md](../answers/legal-template-comment-delete.md) |
| screen.template-toast.undo | Undo | [answers/legal-template-archive.md](../answers/legal-template-archive.md) or [answers/legal-template-delete.md](../answers/legal-template-delete.md) or [answers/legal-template-field-delete-placeholder.md](../answers/legal-template-field-delete-placeholder.md) or [answers/legal-template-field-delete.md](../answers/legal-template-field-delete.md) or [answers/legal-template-comment-resolve.md](../answers/legal-template-comment-resolve.md) or [answers/legal-template-comment-reopen.md](../answers/legal-template-comment-reopen.md) or [answers/legal-template-comment-delete.md](../answers/legal-template-comment-delete.md) |
| screen.templates-list.row-archive | Archive | [answers/legal-template-archive.md](../answers/legal-template-archive.md) |
| screen.templates-list.row-download | Download | [answers/legal-template-download.md](../answers/legal-template-download.md) |
| screen.templates-list.row-restore | Restore | [answers/legal-template-restore.md](../answers/legal-template-restore.md) |
| screen.templates-list.status-cell-option | Draft, Published or Archived, as the status changes the cell offers | [answers/legal-template-archive.md](../answers/legal-template-archive.md) or [answers/legal-template-restore.md](../answers/legal-template-restore.md) |
| screen.thread-screen.artifact-shortcut | Open <the thing's name> (the aria-label) | [answers/canvas-open-playbook.md](../answers/canvas-open-playbook.md) or [answers/canvas-open-request.md](../answers/canvas-open-request.md) |
| screen.thread-screen.request-canvas | no words: nobody presses it | [answers/canvas-open-request.md](../answers/canvas-open-request.md) |
| screen.thread-screen.share | Share, with Restricted · only the people with access can open this chat, Shared with people, or Shared via link as the tooltip | [answers/legal-template-share.md](../answers/legal-template-share.md) |
| screen.thread-screen.share-warning-share | Share, under Sharing this chat also shares <names>, made in it. | [answers/legal-template-share.md](../answers/legal-template-share.md) |
| screen.title.delete | Delete, with D as its key hint, drawn as a danger item | [answers/chat-thread-remove.md](../answers/chat-thread-remove.md) |
| screen.trace.try-again | Try again | [answers/legal-template-start-describing.md](../answers/legal-template-start-describing.md) or [answers/legal-template-start-uploading.md](../answers/legal-template-start-uploading.md) or [answers/legal-template-start-extracting.md](../answers/legal-template-start-extracting.md) or [answers/legal-template-start-editing-with-chat.md](../answers/legal-template-start-editing-with-chat.md) or [answers/legal-template-start-reworking-with-chat.md](../answers/legal-template-start-reworking-with-chat.md) |
| screen.upload-templates-dialog.upload | Upload, or Upload N Files; off with no files | [answers/legal-template-start-uploading.md](../answers/legal-template-start-uploading.md) |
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
| screen.web-review | Review (web) | one contract read against its playbook, route /review?contract=<key> | fe:clavia/screens/ReviewScreen.tsx "const contractKey = params.get('contract') ?? undefined" |
| screen.google-docs-sidebar | Clavia sidebar in Google Docs | target, no code yet: Google's add-on sidebar beside the open Google Doc, opened from Clavia's entry in the add-on menu | pm:request-2026-11-26-google-docs-add-in.md "Create google doc add - in" |

## Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.web-review.suggestion-accept | Accept | target, no code yet: on each suggestion card | obj-lb-contract-review-clause.accept-suggestion | actor.lawyer | pm:request-2026-11-01-web-review-redline.md "Suggestion cards with Accept and Reject." |
| screen.web-review.suggestion-reject | Reject | target, no code yet: on each suggestion card, beside Accept | obj-lb-contract-review-clause.reject-suggestion | actor.lawyer | pm:request-2026-11-01-web-review-redline.md "Suggestion cards with Accept and Reject." |
| screen.web-review.accept-all | Accept all | target, no code yet: above the suggestion cards | obj-lb-contract-review-clause.accept-all | actor.lawyer | pm:request-2026-11-01-web-review-redline.md "Accept all and Reject all." |
| screen.web-review.reject-all | Reject all | target, no code yet: beside Accept all | obj-lb-contract-review-clause.reject-all | actor.lawyer | pm:request-2026-11-01-web-review-redline.md "Accept all and Reject all." |
| screen.web-review.show-changes | Show changes, on or off | target, no code yet: above the contract text | no action: it changes only what is drawn, the marked-up text or the clean text, and saves nothing | actor.lawyer | pm:request-2026-11-01-web-review-redline.md "Show changes on or off: the marked-up text or the clean text." |
| screen.web-review.track-changes | Track changes, on or off | target, no code yet: above the contract text | no action: it sets how the next saved edit is kept; see obj-lb-contract-review-clause.edit-clause.r.track-changes-decides-what-an-edit-becomes | actor.lawyer | pm:request-2026-11-01-web-review-redline.md "Track changes on or off" |
| screen.web-review.clause-edit | Edit | target, no code yet: on each clause, off while the clause has open changes | no action: it opens the clause's words for editing; see obj-lb-contract-review-clause.edit-clause.r.edit-waits-for-open-changes | actor.lawyer | pm:request-2026-11-01-web-review-redline.md "Edit per clause, disabled while that clause has open changes." |
| screen.web-review.clause-edit-save | Save | target, no code yet: under a clause being edited | obj-lb-contract-review-clause.edit-clause | actor.lawyer | pm:request-2026-11-01-web-review-redline.md "Edit per clause" |
| screen.web-review.history | History | target, no code yet: beside the suggestion cards | no action: it opens the list of every accept, reject, edit and restore, newest first, which obj-lb-contract-review-clause.history.redline-line describes | actor.lawyer | pm:request-2026-11-01-web-review-redline.md "History of decisions." |
| screen.web-review.restore-original | Restore original | target, no code yet: where it sits waits on q.obj-lb-contract-review-clause-what-restore-original-undoes | obj-lb-contract-review-clause.restore-original | actor.lawyer | pm:request-2026-11-01-web-review-redline.md "Restore original." |
| screen.web-review.finish-review | Finish review | target, no code yet: the screen's header | obj-lb-document-version.finish-review | actor.lawyer | pm:request-2026-11-01-web-review-redline.md "Finish review." |
| screen.google-docs-sidebar.open-clavia | Clavia, in Google Docs' add-on menu | target, no code yet: Google Docs' add-on menu | no action: it opens the sidebar and writes nothing; see google-docs-add-on.r.opens-from-the-add-on-menu | actor.lawyer | pm:request-2026-11-26-google-docs-add-in.md "Create google doc add - in" |
| screen.google-docs-sidebar.sign-in | Sign in | target, no code yet: the sidebar, while nobody is signed in | google-docs-add-on.sign-in | actor.lawyer | fe:word/WordSignIn.tsx "Signing in is the login page's own (routes/Login.tsx): the same" |
| screen.google-docs-sidebar.playbook-pick | one published playbook's name | target, no code yet: the top of the Playbook pane | no action: it picks the playbook the next Run uses, and writes nothing | actor.lawyer | pm:request-2026-11-26-google-docs-add-in.md "Playbook first, Ask later" |
| screen.google-docs-sidebar.run | Run | target, no code yet: under the picked playbook | google-docs-add-on.run-playbook | actor.lawyer | pm:request-2026-11-26-google-docs-add-in.md "Playbook first, Ask later" |
| screen.google-docs-sidebar.rerun | Re-run playbook | target, no code yet: the pane, after a run or when a run failed | google-docs-add-on.run-playbook | actor.lawyer | fe:review/PlaybookReviewScreen.tsx "Couldn't run the playbook" |
| screen.google-docs-sidebar.go-to-clause | Go to clause, on each clause card | target, no code yet: on each clause card | no action: it moves Google Docs' selection to the clause and writes nothing; see google-docs-add-on.run-playbook.r.go-to-clause | actor.lawyer | pm:request-2026-11-26-google-docs-add-in.md "we have build word add in for sharepoint check from there how can this be achived" |
| screen.google-docs-sidebar.position-pick | Starting Position, or Fallback 1 to N | target, no code yet: on each clause card | no action: it picks the wording the next Apply or Edit with AI uses, and writes nothing | actor.lawyer | pm:request-2026-11-26-google-docs-add-in.md "we have build word add in for sharepoint check from there how can this be achived" |
| screen.google-docs-sidebar.apply-tracked | Apply as tracked change | target, no code yet: the card's Apply menu | google-docs-add-on.apply-suggestion | actor.lawyer | fe:review/labels.ts "tracked: 'Apply as tracked change'," |
| screen.google-docs-sidebar.apply-with-comment | Apply with comment | target, no code yet: the card's Apply menu | google-docs-add-on.apply-suggestion | actor.lawyer | fe:review/labels.ts "comment: 'Apply with comment'," |
| screen.google-docs-sidebar.apply-untracked | Apply without tracking | target, no code yet: the card's Apply menu | google-docs-add-on.apply-suggestion | actor.lawyer | fe:review/labels.ts "untracked: 'Apply without tracking'," |
| screen.google-docs-sidebar.undo | Undo, after an apply | target, no code yet: on a card the person applied | google-docs-add-on.undo-suggestion | actor.lawyer | fe:review/labels.ts "Without tracking writes the wording straight in, and offers no Undo once applied." |
| screen.google-docs-sidebar.their-accept | Accept changes, on the other side's suggestions, turning into Undo once pressed | target, no code yet: on a clause card that holds the other side's suggestions | google-docs-add-on.settle-their-suggestion | actor.lawyer | fe:review/parts/AcceptChangesButton.tsx "Takes the other side's tracked changes on this clause, or puts them back." |
| screen.google-docs-sidebar.edit-with-ai | Edit with AI | target, no code yet: on each clause card | google-docs-add-on.refine-suggestion | actor.lawyer | fe:data/wordPlaybooks.ts "Edit with AI. Data source" |
| screen.google-docs-sidebar.add-missing | Add as tracked change, Add without tracking, Add with comment | target, no code yet: the Add menu on a missing clause's card | google-docs-add-on.apply-suggestion | actor.lawyer | fe:review/labels.ts "/** The same three choices on a missing clause's card, which adds the clause (LB-632). */" |
| screen.google-docs-sidebar.add-comment | Add comment | target, no code yet: on a card already applied | google-docs-add-on.apply-suggestion | actor.lawyer | pm:answers.md "in, all of them, as the Word pane has them" |
| screen.google-docs-sidebar.run-another | Run another playbook | target, no code yet: the pane, after a run or when a run failed | google-docs-add-on.run-playbook | actor.lawyer | pm:answers.md "in, all of them, as the Word pane has them" |
| screen.google-docs-sidebar.filter | the risk bar, the filter and search over the clause list | target, no code yet: above the clause list | no action: it narrows what the list shows and writes nothing; see google-docs-add-on.run-playbook.r.the-word-panes-list-extras | actor.lawyer | pm:answers.md "in, all of them, as the Word pane has them" |
| screen.google-docs-sidebar.dismiss | dismiss a proposal, and bring it back | target, no code yet: on each clause card | no action: it changes only what the sidebar shows and writes nothing; see google-docs-add-on.run-playbook.r.the-word-panes-list-extras | actor.lawyer | pm:answers.md "in, all of them, as the Word pane has them" |
| screen.google-docs-sidebar.tab-playbook | Playbook, with the open book | target, no code yet: the tab bar at the foot of the sidebar, on the left, as the Word pane has it | no action: switches the sidebar to the Playbook pane, and writes nothing | actor.lawyer, actor.legal-admin | fe:word/WordPane.tsx "Playbook on the left, Ask Clavia on the right" |
| screen.google-docs-sidebar.tab-ask | Ask Clavia, with the Clavia quill | target, no code yet: the tab bar at the foot of the sidebar, on the right, as the Word pane has it | no action: switches the sidebar to the Ask Clavia tab, and writes nothing | actor.lawyer, actor.legal-admin | fe:word/WordPane.tsx "Playbook on the left, Ask Clavia on the right" |
| screen.google-docs-sidebar.ask-send | the composer, sent with Send or Enter | target, no code yet: the foot of the Ask Clavia tab | google-docs-add-on.ask-clavia | actor.lawyer, actor.legal-admin | pm:request-2026-11-26-google-docs-add-in.md "has all features supported in teh microsoft word add in" |
| screen.google-docs-sidebar.ask-skill-library | / at the start of a word, then a skill's own name from the menu under the box | target, no code yet: typed into the Ask Clavia composer; the menu opens under it (google-docs-add-on.ask-clavia.r.the-word-ask-tabs-way) | no action: opens the skill library and puts the picked skill in the box as one chip. It is not pressed: typing opens it | actor.lawyer, actor.legal-admin | pm:request-2026-11-26-google-docs-add-in.md "has all features supported in teh microsoft word add in" |
| screen.google-docs-sidebar.ask-card-apply | Apply, with the same menu as a Playbook card | target, no code yet: the foot of one of Clavia's clause cards in the Ask Clavia chat | google-docs-add-on.apply-suggestion | actor.lawyer, actor.legal-admin | pm:request-2026-11-26-google-docs-add-in.md "has all features supported in teh microsoft word add in" |
| screen.google-docs-sidebar.ask-card-undo | Undo | target, no code yet: on an Ask Clavia clause card once it is applied | google-docs-add-on.undo-suggestion | actor.lawyer, actor.legal-admin | pm:request-2026-11-26-google-docs-add-in.md "has all features supported in teh microsoft word add in" |

## Screen cases
| id | case | rule, example or reason |
|---|---|---|
| screen.web-review.k.figures | figures | q.obj-lb-contract-review-clause-where-redline-work-is-saved |
| screen.web-review.k.before-first-answer | before-first-answer | n/a: today the screen shows the ring with the words "Loading the review…" beside it, until the contract answers, and the redline adds no read of its own until q.obj-lb-contract-review-clause-where-redline-work-is-saved is answered |
| screen.web-review.k.loads-in-pieces | loads-in-pieces | obj-lb-contract-review-clause.r.the-text-is-the-newest-counterparty-version |
| screen.web-review.k.partly-loaded | partly-loaded | n/a: the contract pane shows the ring with the words Loading the contract… beside it only while both the text and the clauses are out, and the clause panel shows the ring with the words Loading the review… beside it until its clauses answer |
| screen.web-review.k.piece-fails | piece-fails | n/a: failed clauses show their own error line in the clause panel while the text still shows, and a failed text read is not said: the pane draws the clauses one by one instead |
| screen.web-review.k.direct-link | direct-link | obj-lb-contract-review-clause.x.theirs-v3-is-shown |
| screen.web-review.k.filter-cleared | filter-cleared | n/a: the Review screen has no filter to clear |
| screen.google-docs-sidebar.k.figures | figures | google-docs-add-on.run-playbook.r.a-run-checks-the-document-as-word-does |
| screen.google-docs-sidebar.k.before-first-answer | before-first-answer | google-docs-add-on.run-playbook.r.a-run-checks-the-document-as-word-does |
| screen.google-docs-sidebar.k.loads-in-pieces | loads-in-pieces | google-docs-add-on.run-playbook.r.a-run-checks-the-document-as-word-does |
| screen.google-docs-sidebar.k.direct-link | direct-link | n/a: the sidebar opens from the add-on menu only, never from a link to one item |
| screen.google-docs-sidebar.k.filter-cleared | filter-cleared | google-docs-add-on.run-playbook.r.the-word-panes-list-extras |
| screen.google-docs-sidebar.k.partly-loaded | partly-loaded | google-docs-add-on.run-playbook.r.a-run-checks-the-document-as-word-does |
| screen.google-docs-sidebar.k.piece-fails | piece-fails | google-docs-add-on.run-playbook.r.the-document-cannot-be-read |
| screen.google-docs-sidebar.k.speed | speed | n/a: the sidebar carries target.google-docs-sidebar-load, and a run is heard clause by clause (google-docs-add-on.run-playbook.r.a-long-run-is-heard-clause-by-clause) |
| screen.google-docs-sidebar.k.how-records-open | how-records-open | n/a: the sidebar names no record of the app that a person opens; a card's Go to clause moves the Google Doc, google-docs-add-on.run-playbook.r.go-to-clause |
| screen.google-docs-sidebar.k.where-items-show | where-items-show | google-docs-add-on.run-playbook.r.a-run-checks-the-document-as-word-does |
| screen.google-docs-sidebar.k.keyboard | keyboard | google-docs-add-on.run-playbook.r.a-run-checks-the-document-as-word-does |
| screen.google-docs-sidebar.k.dialogs | dialogs | google-docs-add-on.run-playbook.r.a-run-checks-the-document-as-word-does |
