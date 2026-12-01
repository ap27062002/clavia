---
id: book.screens-part-1-chat
kind: screens
title: "Screens index: the master chat"
status: draft
---

# Screens index: the master chat

Every control of the master chat surface, with the one action it calls. Find the words you see in the
app, then follow the action id. A control that calls nothing says why. Behaviour is never written
here; it is on the action page.

The surface is four files and one panel: the greeting at `/` (fe:App.tsx "element={<HomeScreen />}"),
one conversation at `/chat/:threadId` (fe:App.tsx "element={<ThreadScreen />}"), the ask box both
of them render, the nav rail that wraps every screen, and the canvas beside the conversation. Since
the History parity pass of 2026-10-31 it also has the History page at `/history`
(fe:App.tsx "element={<HistoryScreen />}") and two dialogs every list of conversations shares:
Rename Chat and the Delete chat question.

**How a control is named here.** Two conventions, and a reader should know which is in force on each
row. **Where `prd-work/repoint/inventory.json` already names a control, this page keeps the
inventory's id, letter for letter**, so the row is never orphaned from the reader that found it. That
covers three: screen.user-turn.copy, screen.bot-turn.copy and screen.bot-turn.more. A fourth,
screen.playbook-artifact.restore-this-version, went on 2026-10-31 with the control it named. Everything else takes the id the plan of 2026-10-29
minted. The two conventions meet on the canvas and do not clash: it draws three
screens, and they split by what a control does rather than by which file it sits in — the canvas
**frame** is screen.canvas, which is this part's, while the playbook editor inside it is
screen.playbook-artifact and the publish bubble is screen.publish-pop, both of which are
part-2-playbooks'. Since 2026-10-31 the frame is `ArtifactPanel.tsx` and each kind's header is drawn
by its own viewer, `viewers/PlaybookArtifact.tsx` and `viewers/RequestDraftArtifact.tsx`, so the
frame's controls sit in all three files. This page carries no editor control: the one it did,
Restore this version, is gone from the code since the playbook parity pass of 2026-10-31.

**`other part:` rows.** Six controls start an action of this part from a screen that belongs to a
part nobody has written. Their rows are here, each with its own quote, marked `other part: <folder>`
in the where cell. They are here rather than nowhere because an action's `started_from` has to name a
control that exists, and a part with no screens page can define none. The id does not migrate when
that part is written: re-owning one needs an `old_ids:` rename. One of the six, the template page's
Create Draft, stays here under its own id: Use Template is the Intake part's, as it already stands
(Hitansh Chandra, 2026-11-27), so part 3 does not take its row.

One control that starts an action of this part is **already defined on
[part-4-requests.md](part-4-requests.md)** and is deliberately not repeated here:
screen.request-artifact.submit. Two more were, until the frontend changes of 2026-10-29 pointed both
away from this surface: screen.intake-list.new-with-ai opens the agent at `/assistant` and starts
nothing here (feat.chat-flows.scope.the-intake-flow-has-no-door), and screen.request-page.ask-clavia
goes to its request's own ask screen (chat-thread.start.r.a-request-page-ask-leaves-this-surface).
Both rows stay on part-4-requests.md, which is the part that owns what they do now.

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
| screen.composer.create-app | App, with its kind's mark | [answers/chat-thread-attach-context.md](../answers/chat-thread-attach-context.md) |
| screen.composer.create-document | Document, with its kind's mark | [answers/chat-thread-attach-context.md](../answers/chat-thread-attach-context.md) |
| screen.composer.create-presentation | Presentation, with its kind's mark | [answers/chat-thread-attach-context.md](../answers/chat-thread-attach-context.md) |
| screen.composer.create-sheet | Sheet, with its kind's mark | [answers/chat-thread-attach-context.md](../answers/chat-thread-attach-context.md) |
| screen.composer.drive-recent-file | RECENT IN and the drive's name as the heading, then up to 3 files, each with its file mark and name; with no recent file, no rows; when the list cannot be read, a one-line reason in their place | [answers/chat-thread-attach-context.md](../answers/chat-thread-attach-context.md) |
| screen.composer.enter | Enter, without Shift | [answers/chat-thread-ask.md](../answers/chat-thread-ask.md) |
| screen.composer.improve | Improve Prompt (the tooltip; the control is a pencil with no label), never disabled, and Cmd+J does the same | [answers/chat-thread-improve-an-ask.md](../answers/chat-thread-improve-an-ask.md) |
| screen.composer.model-choice | Auto with Picks the right one for each request, then each model the workspace has turned on, with its name and description; a tick on the current one | [answers/chat-thread-pick-a-model.md](../answers/chat-thread-pick-a-model.md) |
| screen.composer.model-chooser | the current choice's name, Auto to begin with, and a chevron (proto:chat-input-v1/chat-input.html "mdl2n") | [answers/chat-thread-pick-a-model.md](../answers/chat-thread-pick-a-model.md) |
| screen.composer.prompt-delete | Delete “<name>”?, its body, Cancel (focused) and a red Delete prompt | [answers/chat-thread-use-the-prompt-library.md](../answers/chat-thread-use-the-prompt-library.md) |
| screen.composer.prompt-people | Restricted (the title), Add people by name or email, WHO HAS ACCESS with the owner's row first and each person by name and email, and Only you can use this prompt for now. Add the people who should have it. while nobody is added | [answers/chat-thread-use-the-prompt-library.md](../answers/chat-thread-use-the-prompt-library.md) |
| screen.composer.prompt-row | one prompt's name on one line, pinned rows above a hairline; edit, delete and pin show on hover | [answers/chat-thread-use-the-prompt-library.md](../answers/chat-thread-use-the-prompt-library.md) |
| screen.composer.prompt-save | New prompt or Edit prompt (the title), Name, the prompt box with Write with AI or Edit with AI, Cancel, and Create or Save, greyed until the Name holds text | [answers/chat-thread-use-the-prompt-library.md](../answers/chat-thread-use-the-prompt-library.md) |
| screen.composer.prompt-share | Only me ⌄ (the scope and a chevron), then Who can use this prompt? with Only me, Restricted and Everyone at <the workspace> | [answers/chat-thread-use-the-prompt-library.md](../answers/chat-thread-use-the-prompt-library.md) |
| screen.composer.prompts | Prompts ⌄, plain words with a chevron, under the box (proto:chat-input-v1/chat-input.html "Search prompts" is its list's search); on the docked line it keeps its mark | [answers/chat-thread-use-the-prompt-library.md](../answers/chat-thread-use-the-prompt-library.md) |
| screen.composer.save-as-prompt | Save as prompt (the tooltip; the control has no label) | [answers/chat-thread-use-the-prompt-library.md](../answers/chat-thread-use-the-prompt-library.md) |
| screen.composer.send | Send (the aria-label), and it is off until there is something to send, and, in a template's chat, while Clavia is still working (chat-thread.ask.r.a-template-chat-keeps-a-typed-message-in-the-box) | [answers/chat-thread-ask.md](../answers/chat-thread-ask.md) or [answers/legal-template-start-describing.md](../answers/legal-template-start-describing.md) or [answers/legal-template-start-editing-with-chat.md](../answers/legal-template-start-editing-with-chat.md) or [answers/legal-review-answer-change-from-chat.md](../answers/legal-review-answer-change-from-chat.md) or [answers/legal-review-chat-answer-a-non-legal-person.md](../answers/legal-review-chat-answer-a-non-legal-person.md) or [answers/legal-review-chat-answer-dates-and-order.md](../answers/legal-review-chat-answer-dates-and-order.md) or [answers/legal-review-chat-answer-from-the-table.md](../answers/legal-review-chat-answer-from-the-table.md) or [answers/legal-review-chat-answer-on-home.md](../answers/legal-review-chat-answer-on-home.md) or [answers/legal-review-chat-answer-one-document.md](../answers/legal-review-chat-answer-one-document.md) or [answers/legal-review-chat-answer-review-questions.md](../answers/legal-review-chat-answer-review-questions.md) or [answers/legal-review-chat-answer-which-ones.md](../answers/legal-review-chat-answer-which-ones.md) or [answers/legal-review-chat-ask-for-documents.md](../answers/legal-review-chat-ask-for-documents.md) or [answers/legal-review-chat-draft.md](../answers/legal-review-chat-draft.md) or [answers/legal-review-chat-home-small-talk.md](../answers/legal-review-chat-home-small-talk.md) or [answers/legal-review-chat-list-instructions.md](../answers/legal-review-chat-list-instructions.md) or [answers/legal-review-chat-point-to-the-control.md](../answers/legal-review-chat-point-to-the-control.md) or [answers/legal-review-chat-say-who-is-not-in-the-table.md](../answers/legal-review-chat-say-who-is-not-in-the-table.md) or [answers/legal-review-chat-small-talk.md](../answers/legal-review-chat-small-talk.md) or [answers/legal-review-chat-summarise-and-compare.md](../answers/legal-review-chat-summarise-and-compare.md) or [answers/legal-review-column-add-from-chat.md](../answers/legal-review-column-add-from-chat.md) or [answers/legal-review-column-change-from-chat.md](../answers/legal-review-column-change-from-chat.md) or [answers/legal-review-instruction-change.md](../answers/legal-review-instruction-change.md) or [answers/legal-review-instruction-remove.md](../answers/legal-review-instruction-remove.md) or [answers/legal-review-instruction-save.md](../answers/legal-review-instruction-save.md) or [answers/legal-review-reading-rerun-from-chat.md](../answers/legal-review-reading-rerun-from-chat.md) or [answers/legal-review-row-add-from-chat.md](../answers/legal-review-row-add-from-chat.md) or [answers/legal-review-row-assign-from-chat.md](../answers/legal-review-row-assign-from-chat.md) or [answers/legal-review-row-remove-from-chat.md](../answers/legal-review-row-remove-from-chat.md) or [answers/legal-review-table-rename.md](../answers/legal-review-table-rename.md) or [answers/legal-review-table-start-from-sent-documents.md](../answers/legal-review-table-start-from-sent-documents.md) or [answers/legal-review-view-change-from-chat.md](../answers/legal-review-view-change-from-chat.md) |
| screen.composer.source-confirm | Add to chat, greyed while nothing is picked; Add <n> to chat once n is 2 or more; <n> selected at the left of the foot, empty while none | [answers/chat-thread-tag-in-an-ask.md](../answers/chat-thread-tag-in-an-ask.md) |
| screen.composer.source-window | no visible title: the top row is the search, Search your playbooks, templates and documents, with the close at its right, and the window is named Add context for screen readers only (pm:answers.md "Why do we have an add context header here that is not even present in prototype?"); under it the tabs All, Playbooks, Templates, Review tables and Artifacts, each with its count; no Web and no Projects tab. Until 2026-12-01 this row said Add context was the window's title, which the prototype never drew | [answers/chat-thread-tag-in-an-ask.md](../answers/chat-thread-tag-in-an-ask.md) |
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
| screen.review-share-mention-dialog.cancel | Cancel | [answers/legal-review-comment-add.md](../answers/legal-review-comment-add.md) |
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
| screen.home-screen | New Chat | route /. Since 2026-10-31 it is the Clavia agent through the platform's own copilot, which draws its own greeting and its own ask box (fe:clavia/home/HomeScreen.tsx "<ClaviaCopilot"). The same screen at /chat/c/<case> is the copilot resumed on that conversation, which is where History opens a conversation about no playbook (fe:App.tsx "/chat/c/:caseId"). A conversation started here moves to that address as soon as its first message has made it, on the same copilot, so the reply coming in is kept and New Chat opens an empty chat again (Atlas LB-485; fe:clavia/home/HomeScreen.tsx "navigate(to, { replace: true })") | fe:App.tsx "element={<HomeScreen />}" |
| screen.thread-screen | One conversation | route /chat/:threadId | fe:App.tsx "element={<ThreadScreen />}" |
| screen.rail | The nav rail | down the left of every screen inside the shell. Its menu entries, in order, are New Chat, Playbooks, Templates, Intake, Repository and Review Tables; Templates sits between Playbooks and Intake and is shown to everyone signed in (dec.2026-11-26.templates-is-in-the-menu-now); Repository comes after Intake and Review Tables after Repository, each shown to Legal roles only (dec.2026-11-12.repository-is-in-the-menu-now, dec.2026-11-30.review-tables-is-in-the-rail; ours: today Templates is still hidden and Review Tables is not built, see The nav rail below) | fe:clavia/Shell.tsx "aria-label=" · pm:request-2026-11-26-templates.md "is a top-level navigation item, between Playbooks and Intake, shown to **everyone** signed in." · pm:request-2026-11-12-repository.md "Yes, add it now" · pm:request-2026-11-30-review-tables.md "is a top-level item in the navigation, after the Repository, shown to Legal roles only." |
| screen.composer | The ask box | one row docked at the foot of screen.thread-screen. The greeting no longer draws it: screen.home-screen is the agent's copilot, with a box of its own | fe:clavia/chat/Composer.tsx "export default function Composer(" |
| screen.title | The conversation's name and its menu | top left of the thread header | fe:clavia/chat/ThreadScreen.tsx "function Title({" |
| screen.user-turn | One message you sent | the conversation, right-hand bubbles | fe:clavia/chat/ThreadScreen.tsx "function UserTurn({ m, agent }" |
| screen.bot-turn | One reply | the conversation, left-hand replies | fe:clavia/chat/ThreadScreen.tsx "function Turn({ m, onAsk, openMenu, agent }" |
| screen.trace | How it got there | folded into the top of every reply | fe:clavia/chat/Trace.tsx "<div className=" |
| screen.question-card | The question card | ours: not built yet. It rises above the chat box, in place over the foot of the conversation, while Clavia asks; one card at a time, and it goes once its answers are posted. The template flows use it (conv.template-drafting.r.questions-use-the-existing-card; the PM team kept the Chat part to creating and changing templates on 2026-11-27), and since 2026-11-30 the review-table flows, as it is (conv.review-table-chat.r.every-choice-uses-the-existing-question-card, kind.review-table-card), following the Intake Submit with AI card | pm:request-2026-11-26-templates.md "The card rises above the chat box. **One question at a time.**" · proto:src/template-new.js "h('span', { class: 'tpn-rec' }, 'Recommended')" |
| screen.canvas | The canvas | the panel beside the conversation, and the split line before it | fe:clavia/artifact/ArtifactPanel.tsx "export default function ArtifactPanel()" |
| screen.output-panel | The panel beside the chat, the target | ours: not built yet. The right of the chat, where an output a reply made opens: a document, a table, a deck, an email, a calendar or an inbox. Its header holds Expand and Close on every kind. It is not today's canvas frame, screen.canvas, which holds a playbook or a request | pm:request-2026-11-18-chat-prd.md "When an output opens, the chat narrows to about 38% (360 to 520 px) and the right panel takes the rest." |
| screen.document-editor | The document editor, the target | ours: not built yet. The kind of screen.output-panel that shows a document with tracked changes or proposals: its header holds Context, Tag, Export, More, Expand and Close, with the page, its change column and the Show changes and Track changes toggles below | pm:request-2026-11-18-chat-prd.md "R-1.3 Open the redline in the editor" |
| screen.history-screen | History | route /history, opened by See All and View all in the rail | fe:App.tsx "element={<HistoryScreen />}" |
| screen.rename-chat | The Rename Chat dialog | in the middle of the screen, over a dimmed page; opened by Rename in a conversation's title menu and in the menu of any listed conversation | fe:clavia/chat/RenameChatDialog.tsx "export default function RenameChatDialog({" |
| screen.delete-chat | The Delete chat question | in the middle of the screen, over a dimmed page; opened by Delete in the menu of a conversation listed in the rail or on screen.history-screen | fe:clavia/history/chatRowActions.tsx "<ClaviaConfirm" |
| screen.login | The sign-in page | route /login, drawn without the rail. Since Atlas LB-779 it is two halves: on the left the brand, over a photograph of a forest, and on the right one card that holds the sign-in. On a screen 980px wide or less the brand sits above the card. Inside the Word pane the pane's own sign-in screen is drawn instead, after a plain spinner while it loads, and LB-779 does not change it. The sign-in dialog Word opens is this same page with the provider named in its address; it starts that provider at once, and draws only the card, with no brand half, so its spinner and any reason are in view (dec.2026-11-14.word-dialog-shows-only-the-card). Until LB-779 the page was one white card in the middle of a grey page | fe:routes/Login.tsx "export default function Login()" · fe:routes/AuthLayout.tsx "export function AuthLayout({ children, cardOnly }" · fe:routes/Login.tsx "The Word pane keeps a plain spinner while it loads" |
| screen.forgot-password | Forgot your password | route /forgot-password, opened by screen.login.forgot-password. Since Atlas LB-779 it sits in the same two halves as screen.login, and its card speaks in the platform's own words, from unify-apps/www (its i18n common.json ForgotPassword.* strings and its ForgotPasswordPage): Forgot your password, with Enter your username and we will send a link to reset your password. under it. What it does is as before. Until LB-779 it was a plain card titled Forgot your password?, with Enter your username and we’ll send you reset instructions. | fe:routes/ForgotPassword.tsx "export default function ForgotPassword()" · fe:routes/ForgotPassword.tsx "with the platform's own words" · fe:routes/ForgotPassword.tsx "Enter your username and we will send a link to reset your password." |
| screen.update-password | Update password | route /update-password, where the platform sends a person whose password has to be changed before they go on. Since Atlas LB-779 it sits in the same two halves as screen.login, and its card speaks in the platform's own words, from unify-apps/www (its i18n common.json UpdatePassword.* strings and its update password page): Update password, with Please update your password on first sign-in under it. What it does is as before. Until LB-779 it was a plain card titled Set a new password, with Choose a new password to continue to your account. | fe:routes/UpdatePassword.tsx "export default function UpdatePassword()" · fe:routes/UpdatePassword.tsx "Please update your password on first sign-in" |
| screen.project-page | One project's own page | other part: part-8-projects, which is not written. Route /projects/:projectId. Projects is a section hidden this phase, so its address opens New Chat instead (chat-thread.r.a-hidden-section-address-opens-new-chat), and no person reaches the page. Its two controls on this page, screen.project-page.open-playbook and screen.project-page.chat, can only be pressed from a project. No page of the book says how a project is made, or how a playbook or a chat is put in one, so no test can set one up | fe:App.tsx "element={<ProjectPage />}" |

## Controls

One hundred and thirty-five rows: 129 this part's own, and 6 `other part:` rows. **Fifty-three reach an action**.
Every one of them reaches an action of this part, and three also reach a Templates action of
part-3 (screen.composer.send, screen.bot-turn.follow-up and screen.trace.try-again, since the
Templates request of 2026-11-26) — the master chat calls no automation at all, so not one row here
names one. The other 82 say `no action:` and give the reason: they navigate, open a
menu or a dialog, change only what is on screen, show a message and change nothing, cannot be picked,
or write the platform case behind an agent conversation, which no action page of this book describes.

The plan of 2026-10-29 put the figure at 65. It was 79, and on 2026-10-31 it became 81, because the
rail now lists the person's pinned and recent conversations with the agent, then 79 again the same
day, because the playbook parity pass took Back to latest and Restore this version off the canvas,
then 97, because the History parity pass added the History page (eight rows), the Rename Chat
dialog (six) in place of the name box (two), the Delete chat question (two) and the rail's row menu
and View all (five), and took this store's History rows away (one). The number that matters is not
65 or 97 but that no row here is a control the code does not have, except the rows marked `ours:`,
which are the target and say so. Later passes brought it to 127, and the Templates request of
2026-11-26 to 134: the question card's seven controls and a failed step's Try again were added, and
the template page's Create Draft left for part-3. **Eleven of the 97 do nothing**:
eight are stubs that say what they wait for (screen.thread-screen.more-view-files only while nothing
is carded), and three are drawn off with a reason in a conversation of the chat store. Those eleven
are written as what they are, under [conv.not-built-yet](../conventions/not-built-yet.md), and never
as working controls. Until 2026-10-31 there was a twelfth, screen.rail.history-see-all, with no
handler of any kind; it now opens the History page.

The hardest row to get right on this page was screen.title.rename, and it is worth saying why in the
open. A menu item called Rename, sitting in a menu beside Delete which really does delete, reads
like the control that renames a conversation. It is not: it opens the Rename Chat dialog and fills
it, and the name is written by the dialog's Update or Enter. An index that credited it with chat-thread.rename would
be telling a reader that a control performs an action it never reaches, which is the one failure
this kind of page exists to prevent. **The control that opens a box is not the control that commits
what is typed into it**, and where the two are separate this page gives the action to the second.

### The nav rail

The rail draws three nav entries today, New Chat, Playbooks and Intake, and this page takes one of
them, New Chat, because it is this part's own menu area; the other two open the parts they name and
their rows belong there. **A fourth entry, Templates, comes back to the menu**: it sits after Playbooks and
before Intake, and nobody signed in is left without it (dec.2026-11-26.templates-is-in-the-menu-now,
which lifts LB-573 for Templates only; ours: not built). Its entry is part-3's, as the Templates list screen.templates-list.
**After Intake come the Repository and Review Tables**, both for Legal roles only: the Repository
since 2026-11-12, where the Vault was (dec.2026-11-12.repository-is-in-the-menu-now), and Review
Tables after it from 30 November (dec.2026-11-30.review-tables-is-in-the-rail;
ours: not built). Their entries are part-6's and part-10's, and opening a review table never folds the
rail (pm:request-2026-11-30-review-tables.md "Opening a table never folds it."). **Since Atlas LB-573 the
other four are hidden for this phase:** Agents, Vault, Contracts and Projects leave the menu until
they come into scope (fe:clavia/railNav.ts "export const HIDDEN_THIS_PHASE"); the code's list still
holds Templates too, until the change is built. Only the menu entries go. Their routes,
pages and book parts stay, so a link from another screen or a typed address still opens them, and on
one of those pages no rail entry is marked as current. The rail's wordmark, which is also a link to `/`, is the same navigation as New Chat and gets
no row of its own. Collapse is rail chrome rather than this part's, and is defined here because no
part has claimed it yet.

**Since the History parity pass of 2026-10-31 the rail lists one kind of conversation.** A Pinned
section, drawn only when the person has pinned something, and the History fold hold their
conversations with the Clavia agent, read from the platform, whatever they are about; this part's
chat store has no row in either any more
(chat-thread.r.history-lists-only-the-agents-conversations). The rows show no time, the fold opens
expanded on every load, and each row has a ⋯ on hover for Pin, Rename and Delete
(fe:clavia/Shell.tsx "aria-label={`More options for ${c.title}`}").

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.rail.new-chat | New Chat | first entry of the rail, drawn primary | no action: navigates to /, opening screen.home-screen as an empty chat every time: no earlier message, no words left in the box, and the earlier chat's panel shut, also when pressed on New Chat itself (Atlas LB-485 asks for an empty chat). Until LB-485 a conversation started from New Chat stayed at /, so pressing New Chat there left its first message on screen. It starts no conversation — the greeting's ask box does that. The rail's wordmark does the same (fe:clavia/Shell.tsx "if (item.to === '/') startNewChat()") | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/railNav.ts "{ to: '/', label: 'New Chat', icon: 'plus', primary: true }" |
| screen.rail.collapse | Collapse sidebar, or Expand sidebar once it is narrow (the aria-label) | top right of the rail | no action: narrows the rail to its icons. Submit with AI (/assistant) folds it by itself while it is open, because its chat shares the width with the request beside it (Atlas LB-351), and leaving puts back the rail the person had; a fold or unfold they make there is kept. A playbook's chat does the same while the playbook is docked beside it, for the same reason (Atlas LB-576, fe:clavia/railStore.ts "open.artifact.props.entityId === playbookKey"); closing the panel gives the rail back, and Build with AI's chat folds nothing until it has a playbook. The person's own fold or unfold is remembered in this browser, so a reload draws the rail as they left it; until Atlas LB-511, where the PM reported that every reload expanded it, a reload always opened it wide. A fold a screen asks for is never remembered. Where the browser keeps nothing, or keeps something it cannot read, the rail opens folded to its icons on every screen, and only a person's own unfold draws it wide (fe:clavia/railStore.ts "return window.localStorage.getItem(STORAGE_KEY) !== 'expanded'"); until Atlas LB-562, where the PM asked for the side panel minimized by default because it opened full on each module, it opened wide. The prototype keeps it too, with the rest of its state in the browser (proto:src/app.js "state.rail = mode;"), but opens wide when nothing is kept (proto:src/app.js "setRail(state.rail === 'collapsed' ? 'collapsed' : 'expanded');"): here the app follows the PM's ticket, not the prototype. Rail chrome, not this part's, and claimed here only because no other part has | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/Shell.tsx "aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}" |
| screen.rail.history | History | the heading of the rail's conversation list, a button that fills the header row, so its empty space is the same control | no action: folds the conversation list open or shut (chat-thread.r.the-history-head-folds-the-list) | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/Shell.tsx "aria-expanded={historyOpen} onClick={() => setHistoryOpen((o) => !o)}" |
| screen.rail.history-chevron | no words: the chevron is hidden from screen readers and from the keyboard, which reach the fold through screen.rail.history | beside See All, at the end of the header row | no action: the same fold as screen.rail.history, for the mouse only | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/Shell.tsx "aria-hidden=" |
| screen.rail.history-see-all | See All | beside History | no action: navigates to /history, opening screen.history-screen (chat-thread.r.see-all-opens-the-history-page). Until 2026-10-31 nothing at all was bound to it; the History screen the PM settled on 2026-10-29 is now built | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/Shell.tsx "onClick={() => navigate('/history')}" |
| screen.rail.pinned-item | the conversation's name, and no time | the Pinned section, one per pinned conversation with the agent | no action: navigates to where the conversation lives, beside its playbook at /chat/pb-ses-<playbook>?case=<case> or in the home chat at /chat/c/<case> (chat-thread.r.a-history-row-opens-where-its-conversation-lives) | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/Shell.tsx "{conversations.pinned.map(row)}" |
| screen.rail.recent-item | the conversation's name, and no time | the History fold, one per conversation with the agent that is not pinned, the twenty with the newest last message, newest first | no action: the same navigation as screen.rail.pinned-item | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/Shell.tsx "{!conversations.loading && conversations.recent.map(row)}" |
| screen.rail.row-more | More options for <the conversation's name> (the aria-label); a ⋯ that shows on hover or focus | the right end of each Pinned and History row | no action: opens that row's menu | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/Shell.tsx "onClick={(e) => onMenu(e.currentTarget)}" |
| screen.rail.row-pin | Pin, or Unpin on a pinned row | the row's menu | no action: pins or unpins the platform case behind the conversation, which no action page of this book describes, and says Chat pinned. or Chat unpinned. (chat-thread.r.a-row-menu-pins-renames-and-deletes) | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/history/chatRowActions.tsx "label: 'Pin', icon: 'pin' as const" |
| screen.rail.row-rename | Rename | the row's menu | no action: opens screen.rename-chat with the conversation's name in it, and writes nothing (chat-thread.rename.r.the-menu-item-only-opens-the-box) | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/history/chatRowActions.tsx "[{ label: 'Rename', icon: 'rename' as const, run: () => setRenaming(row) }]" |
| screen.rail.row-delete | Delete, drawn as a danger item | the row's menu, under a rule | no action: opens screen.delete-chat, and deletes nothing yet | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/history/chatRowActions.tsx "{ label: 'Delete', icon: 'trash' as const, danger: true, run: () => setDeleting(row) }" |
| screen.rail.view-all | View all | the last row of the History fold, drawn only when the platform has more than the twenty listed | no action: navigates to /history, opening screen.history-screen | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/Shell.tsx "View all" |
| screen.rail.legal-admin | none: removed by Atlas LB-622 | none; it sat at the foot of the rail, above the signed-in person | no action: the control is gone. Until Atlas LB-622 it was a developer's switch, Legal admin with a pill reading On or Off, that made the screens treat the signed-in person as a legal admin in that tab; the server always checked the real session. What every screen shows now follows chat-thread.r.the-screens-follow-the-persons-own-access. Had no row until Atlas LB-573 | actor.lawyer, actor.legal-admin, actor.requester | pm:answers.md "Please remove this toggle and keep permissions according to assigned user role as was done before." |
| screen.rail.account | the signed-in person's face and name (the full name they saved on Settings › General, else their platform name, ai-agent-user-setting.r.a-blank-name-shows-the-platform-name), then a chevron that points down, and up while the menu is open; the face alone, with no chevron, when the rail is folded | the very foot of the rail | no action: opens a small menu just above the row, in the rail's own dark green, with the person's name on its first line and then screen.rail.account-settings and screen.rail.sign-out (Atlas LB-652, q.rail-account-menu-look). The prototype's account card (proto:src/app.js "function accountCard(anchor) {") also has a usage meter and a Connectors row, which this menu leaves out. Until LB-652 the menu was white, with no name on top and no chevron on the row. Until Atlas LB-573 the row went straight to Settings. It is off while a sign-out is running | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/RailUser.tsx "onClick={menu.toggle}" · fe:clavia/RailUser.tsx "head={name}" · fe:clavia/RailUser.tsx "rail-user-chev" · fe:clavia/Shell.tsx "The full name the person set on Settings › General comes first (LB-629)" |
| screen.rail.account-settings | Settings, with a cog | the first row of the menu screen.rail.account opens, under the person's name | no action: opens screen.settings, the Settings modal, over the page the person is on, on its General tab (Atlas LB-780). Until LB-780 it navigated to /settings. Until Atlas LB-652 its icon was sliders | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/RailUser.tsx "name: 'Settings'" · fe:clavia/RailUser.tsx "key === 'settings' ? openSettings() : key === 'deployments' ? openDeployments() : askSignOut()" · fe:clavia/icons.tsx "a cog, for Settings in the account menu (LB-652)" |
| screen.rail.account-deployments | Deployments | ours: the second row of the menu screen.rail.account opens, under Settings, as the design draws it. Until the deploy flow is finished it shows only where this tenant's settings row turns `features.deployments` on (legal-intake-settings.f.features), so on QA and nowhere else; missing, off, still loading or unreadable hides it (dec.2026-11-24.deployments-shows-only-where-the-tenant-turns-it-on). Whether it is there or a Channels tab in Settings, and who sees it, is q.legal-intake-settings-where-channels-are-connected | no action: opens screen.deployments on Slack | actor.legal-admin | pm:request-2026-11-21-channel-deploy.md "The account menu: Settings, Deployments." |
| screen.rail.sign-out | Log Out, with the exit icon | the last row of the menu screen.rail.account opens; the prototype calls it Sign out (proto:src/app.js "row('Sign out', 'out', () => toast('Signed out.'))"), and Atlas LB-652 names it Log Out | no action: saves what every open playbook and document holds unsaved (the request's document is view only since dec.2026-11-13.the-request-document-is-view-only, with the DOCUMENT_EDITING build switch off by default, so it holds nothing to save), and asks Log out with the words Are you sure you want to log out?, with Cancel and Log out, in the app's own dialog (q.rail-sign-out-landing-and-unsaved-work, dec.2026-11-14.sign-out-saves-then-always-asks-are-you-sure). Cancel stays, signed in, with the saves kept. Log out sends any playbook delete still in its Undo window, waits up to 5 seconds for the saves, asks the platform to end the session, and then loads the app's own sign-in page in place of the page, with no return address (Atlas LB-573 asks for logout). A save that fails stays on the page, signed in, and says Some changes could not be saved, so you are still logged in. Try again. A session that had already ended counts as signed out and lands the same way. Any other failure stays on the page, signed in, and says Could not log out. Try again. What the app keeps in the browser stays (q.rail-sign-out-browser-data, dec.2026-11-14.sign-out-keeps-every-browser-value). Until Atlas LB-652 the row, the dialog and both messages said sign out instead of log out | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/RailUser.tsx "name: 'Log Out'" · fe:clavia/RailUser.tsx "Are you sure you want to log out?" · fe:clavia/unsavedWork.ts "export async function saveAllUnsavedWork" · fe:clavia/signOut.ts "return `${base}/login`" |

```question
id: q.rail-account-menu-look
blocks: [screen.rail.account, screen.rail.account-settings, screen.rail.sign-out]
ask: The account menu at the foot of the rail is a white popover with Settings (a sliders icon) and Sign out, and the person's row shows only their face and name. Atlas LB-652 draws it in the rail's own dark green, above the person's row, with their name on top, Settings with a cog and Log Out, and a chevron on the row that points up while the menu is open. Should the menu look like that, and the dialog and messages say log out?
options: [yes: the dark menu above the row, the name on top, Settings with a cog and Log Out, the chevron, and log out in the dialog and messages; keep the white menu and Sign out]
recommended: yes: the dark menu above the row, the name on top, Settings with a cog and Log Out, the chevron, and log out in the dialog and messages
default_if_no_answer: keep the white menu and Sign out
door: two-way
level: main
who: the PM team, through Atlas LB-652
status: answered
answer: yes: the dark menu above the row, the name on top, Settings with a cog and Log Out, the chevron, and log out in the dialog and messages — pm:answers.md "For logout button we want diffferent UI."
```

```question
id: q.rail-sign-out-landing-and-unsaved-work
blocks: [screen.rail.sign-out]
ask: Sign out ends the session at once with no are-you-sure and lands on the app's own sign-in page; whoever signs in next starts at the app's first screen. A playbook delete still in its Undo window is sent first. The document editor is the only screen that warns about words not yet saved, and only for the last second or so of typing or a failed save; if the person presses Stay on that prompt the page has no session left and cannot save. Sign out also skips the question that asks them to restart an approval after editing. Is that what you want?
options: [yes: sign out at once and land on the sign-in page, as built; save what is unsaved first, then sign out and land on the sign-in page; always ask are you sure, then sign out; land somewhere else, and say where]
recommended: save what is unsaved first, then sign out and land on the sign-in page
default_if_no_answer: yes: sign out at once and land on the sign-in page, as built
door: one-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: save what is unsaved first, then always ask are you sure, then sign out and land on the sign-in page — pm:answers.md "save what is unsaved first, then always ask are you sure, then sign out and land on the sign-in page"
```

```question
id: q.rail-sign-out-browser-data
blocks: [screen.rail.sign-out]
ask: Sign out ends the session. On a successful sign-out the platform clears its own local copies of open documents; a session that had already ended does not get that clean-up. What this app keeps in the browser stays: which chat each playbook and document last opened, the Word add-in's undo copies (real contract text, kept up to 14 days), the rail's fold, the tracked-typing choice, the language and, until the tab closes, the Legal admin switch. It also keeps per-person marks that ask someone to restart an approval after editing a version waiting for approval; clearing those loses that ask. Other open tabs are not signed out on screen until their next call. Should signing out clear what the browser keeps?
options: [clear everything the app keeps in the browser about the person, including the approval marks; clear what is not kept per person and keep the per-person approval marks; clear only the Legal admin switch and leave the rest; keep them all as they are today]
recommended: clear what is not kept per person and keep the per-person approval marks
default_if_no_answer: keep them all as they are today
door: one-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: keep them all as they are today — pm:answers.md "keep them all as they are today: sign out clears nothing the app keeps in the browser"
```

The rows of this part's chat store are gone from the fold, and with them screen.rail.history-item,
which opened one at /chat/:threadId. The time beside each row went too: the agent's rows printed a
time today or a date before, and this store's printed its fixed word.

### The sign-in pages

Signing in belongs to the whole app, as the rail does, and no part owns it, so its rows are here,
beside screen.rail.sign-out, which lands on it. **Since Atlas LB-779 the three sign-in pages share
one frame**, from the PM's artifact Clavia Sign-in Pages (q.login-page-look): the brand on the left
and one card on the right. Only the look and the words changed. Which ways in the page offers still
comes from the providers the platform has turned on for the app: a button for each single sign-on
provider, a username and password, or a username alone for a provider that sends a one-time code.
Signing in is the platform's, and no action page of this book describes it, so every row here says
`no action:`. The prototype draws the same page (proto:src/login.js "function loginPage(onDone) {"),
and takes any name and password; what the app does is quoted from the app.

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.login.brand | Clavia, beside the quill the rail draws; then The Legal Brain, and under it Your AI legal team across the organization, bringing answers, reviews and signed contracts to every request. | the left half of screen.login, screen.forgot-password and screen.update-password, over the photograph | no action: words and a picture only (Atlas LB-779, q.login-page-look). Until LB-779 the pages had no brand at all | actor.lawyer, actor.legal-admin, actor.requester | fe:routes/AuthLayout.tsx "<h1>The Legal Brain</h1>" · proto:src/login.js "el('h1', null, 'The Legal Brain')," |
| screen.login.title | Ask Clavia, under the app's quill drawn on paper, and Your Legal Brain that gets work done under it | the top of the card on screen.login, on every view of it | no action: words only. The quill greets when the card's view opens and then rests, and writes while a sign-in is running; after a sign-in that did not go through it rests rather than greeting again. Turning to another view greets again (q.login-page-look). Until Atlas LB-779 the card said Log in to your account | actor.lawyer, actor.legal-admin, actor.requester | fe:routes/Login.tsx "greets on arrival and writes while a sign-in is running" · fe:routes/Login.tsx "failed attempt settles it back to idle rather than greeting again" · proto:src/login.js "'Your Legal Brain that gets work done'" |
| screen.login.error | the platform's own reason, in its words only, after a warning sign; Sorry, we could not fetch the login details. when the page cannot read how to sign in; No sign-in methods are configured for this application. when the app has none | across the card, under the tagline and above the boxes or the buttons | no action: says why a sign-in did not go through. The reason is the platform's words alone, for example Invalid username or password, never the name of the error, the address of the call or its id (Atlas LB-868). It goes as soon as the person types in a box again, tries again, or turns the card to another view with screen.login.via-username or screen.login.back-to-login (q.login-page-look, dec.2026-11-14.login-reason-clears-on-view-switch). Until Atlas LB-779 it sat under the boxes, just above Continue, and on the single sign-on view under the buttons. Until Atlas LB-868 it showed the whole message of the failed call, for example [UAFetchError] Invalid username or password, then the address of the call and its id; the Word pane's own sign-in screen showed it too, unless it read as a wrong password | actor.lawyer, actor.legal-admin, actor.requester | fe:routes/Login.tsx "Sorry, we could not fetch the login details." · fe:routes/AuthLayout.tsx "export function AuthError({ message }" · fe:routes/Login.tsx "Typing again clears what the last attempt said was wrong" · fe:routes/Login.tsx "platformReason(login.error) ?? dialogError" · fe:routes/platformReason.ts "The platform's own reason from a failed auth call" |
| screen.login.username | Username*, or the provider's own name for it followed by a star, with Enter your username in the empty box | the first box of the card when the provider takes a password, and the only box when it sends a one-time code | no action: holds what is typed. Continue with it empty, or only spaces, says Enter your username. under the box, puts the cursor in it, and sends nothing (q.login-page-look). It is off while a sign-in runs, and on again with what was typed when it ends; on the one-time-code view, where it is the only box, the cursor is put in it after a refusal (dec.2026-11-14.login-boxes-off-while-signing-in). Until Atlas LB-779 the box was marked as needed, so the browser stopped an empty Continue with its own bubble | actor.lawyer, actor.legal-admin, actor.requester | fe:routes/Login.tsx "An empty box is named on Continue" · proto:src/login.js "field('lg-username', 'Username*', 'text', 'Enter your username', 'Enter your username.')" |
| screen.login.password | Password*, with Enter your password in the empty box | the second box of the card, when the provider takes a password | no action: holds what is typed, shown as dots. Continue with it empty says Enter your password. under the box, puts the cursor in it, and sends nothing (q.login-page-look). It is off while a sign-in runs, and on again with what was typed when it ends; after a refusal the cursor is put in it (dec.2026-11-14.login-boxes-off-while-signing-in). Until Atlas LB-779 its empty box showed eight dots, and the browser stopped an empty Continue with its own bubble | actor.lawyer, actor.legal-admin, actor.requester | fe:routes/Login.tsx "if (!password) return document.getElementById" · proto:src/login.js "field('lg-password', 'Password*', 'password', 'Enter your password', 'Enter your password.')" |
| screen.login.show-password | Show password, or Hide password once it is shown (the aria-label); an eye, crossed through while the password is shown | the right end of each password box, on screen.login and screen.update-password | no action: shows what was typed, or hides it again. The box had the same control before Atlas LB-779 | actor.lawyer, actor.legal-admin, actor.requester | fe:routes/AuthLayout.tsx "aria-label={shown ? 'Hide password' : 'Show password'}" · proto:src/login.js "eye.setAttribute('aria-label', 'Show password');" |
| screen.login.forgot-password | Forgot password? | under the password box, on its left | no action: a link to /forgot-password, opening screen.forgot-password, as before Atlas LB-779. In the prototype it only shows a note (proto:src/login.js "const forgot = el('button', 'lg-forgot', 'Forgot password?');") | actor.lawyer, actor.legal-admin, actor.requester | fe:routes/Login.tsx "<Link to=" |
| screen.login.continue | Continue, and Signing in…, with a small pen writing beside it, while the sign-in runs | the foot of the card's form, full width and dark | no action: names an empty box first (screen.login.username, screen.login.password); otherwise asks the platform to sign the person in with what was typed, through the provider the box belongs to, which no action page of this book describes. While it runs the button and the boxes are off and the quill writes, as the PM's artifact draws it; after a refusal the boxes are on again with what was typed, and the cursor is in the Password box, or the Username box on the one-time-code view (dec.2026-11-14.login-boxes-off-while-signing-in). When it goes through the page is replaced by where the person was going, and until that page opens the button keeps Signing in… and stays off, with the boxes off, so it never shows Continue again on the way out (Atlas LB-868, asked by Harshal Baban Kotti on 2026-11-16); when it does not, screen.login.error says why and Continue is back. Until LB-779 it showed a spinning circle beside Continue instead of Signing in…. Until LB-868 Continue came back for a moment between a sign-in going through and the next page opening | actor.lawyer, actor.legal-admin, actor.requester | fe:routes/Login.tsx "<AuthButton pending={pending} disabled={pending}>" · proto:src/login.js "go.textContent = 'Signing in…';" · fe:routes/Login.tsx "with the artifact's pen writing beside it while a sign-in runs" · fe:routes/Login.tsx "until the next page opens, instead of flashing back (LB-868)" |
| screen.login.sso | the provider's own button words, or its name, after its icon | the card of screen.login when the app has single sign-on providers: one button each, the first drawn dark and the others outlined | no action: sends the person to that provider to sign in, and inside the Word pane opens it in an Office dialog, as before Atlas LB-779. They are off while a sign-in runs | actor.lawyer, actor.legal-admin, actor.requester | fe:routes/Login.tsx "alt={index > 0}" |
| screen.login.via-username | Login via Username | under the single sign-on buttons, outlined, when the app also takes a username | no action: turns the card to its username view, with the password box when the provider takes one, and clears the reason a refused sign-in showed (dec.2026-11-14.login-reason-clears-on-view-switch). Until Atlas LB-779 it had an envelope beside the words | actor.lawyer, actor.legal-admin, actor.requester | fe:routes/Login.tsx "Login via Username" |
| screen.login.back-to-login | ← Back to login | the foot of the username view, in the help line's place, when the app also has single sign-on providers | no action: turns the card back to the single sign-on buttons, and clears the reason a refused sign-in showed. It is off while a sign-in runs, as screen.login.via-username is (dec.2026-11-14.login-reason-clears-on-view-switch) | actor.lawyer, actor.legal-admin, actor.requester | fe:routes/Login.tsx "function BackToLogin({ onBack, disabled }" |
| screen.login.help | New to Clavia? Ask your legal operations admin for access. | the foot of the card: on the single sign-on view, and on the username view when there is no single sign-on provider | no action: words only; it names nobody and opens nothing. New in Atlas LB-779 | actor.lawyer, actor.legal-admin, actor.requester | fe:routes/Login.tsx "Ask your legal operations admin" · proto:src/login.js "'New to Clavia? Ask your legal operations admin for access.'" |
| screen.forgot-password.username | Username, with Enter your username in the empty box | the one box of screen.forgot-password | no action: holds what is typed. An empty box sends nothing, and the browser's own bubble asks for it | actor.lawyer, actor.legal-admin, actor.requester | fe:routes/ForgotPassword.tsx "No validation on the username field" |
| screen.forgot-password.send | Send Reset Link | under the box, full width and dark, with screen.forgot-password.back-to-login under it | no action: asks the platform to mail a link to reset the password for that username, which no action page of this book describes. It is off while that runs, and keeps its words. Then the card turns to Check your email, with We’ve sent reset instructions to your email., Haven’t received the email? followed by the screen.forgot-password.resend control, and If you don’t see the email in your inbox, please check your spam or junk folder. as plain words. A refusal shows the platform's reason above the box, in its words only, as screen.login.error does, or Couldn’t send reset link when it gives none, until the person types in the box again (dec.2026-11-14.reset-pages-reason-clears-on-typing). The words are the platform's own words, from unify-apps/www (its i18n common.json ForgotPassword.* strings and its ForgotPasswordPage). Until Atlas LB-779 it said Send reset instructions, and a refusal with no reason showed nothing. Until Atlas LB-868 a refusal showed the whole message of the failed call, with its address and id | actor.lawyer, actor.legal-admin, actor.requester | fe:routes/ForgotPassword.tsx "send.mutate({ username }, { onSuccess: () => setSent(true) })" · fe:routes/ForgotPassword.tsx "Send Reset Link" · fe:routes/ForgotPassword.tsx "platformReason(send.error, 'Couldn’t send reset link')" |
| screen.forgot-password.resend | Resend email | the Check your email card, in the same line as Haven’t received the email? | no action: asks the platform to send the reset mail again, to the same username the card was reached with, which no action page of this book describes. It is off while that call runs, and keeps its words (dec.2026-11-30.the-check-your-email-card-names-its-resend-control). The words are the platform's own words, from unify-apps/www (its i18n common.json ForgotPassword.* strings and its ForgotPasswordPage). It was on main before Atlas LB-779, which only restyled it, and it had no book row until Atlas LB-1251 | actor.lawyer, actor.legal-admin, actor.requester | fe:routes/ForgotPassword.tsx "disabled={send.isPending} onClick={() => submit()}>" · fe:routes/ForgotPassword.tsx "Resend email" |
| screen.forgot-password.back-to-login | Back to Login | under Send Reset Link, a link drawn as an outlined button, and at the foot of the Check your email card, drawn as a dark one | no action: a link to /login, opening screen.login. The words are the platform's own words, from unify-apps/www (its i18n common.json ForgotPassword.* strings and its ForgotPasswordPage). Until Atlas LB-779 the first card had a Back to login text link instead | actor.lawyer, actor.legal-admin, actor.requester | fe:routes/ForgotPassword.tsx "<Link to=" |
| screen.update-password.new-password | Password, with eight dots in the empty box, and the eye of screen.login.show-password | the first box of screen.update-password | no action: holds what is typed. Nothing is listed under the two boxes: not the rules of the app's password policy, and not whether the two boxes match. Both are still checked, and screen.update-password.update says what is wrong (q.update-password-rule-lines). The policy's notes, when it has any, are one line under the boxes. The label is the platform's own words, from unify-apps/www (its i18n common.json UpdatePassword.* strings and its update password page). Until Atlas LB-779 it was labelled New password. Until Atlas LB-868 a list under the boxes ticked each rule of the policy as it was met, for example At least 8 characters, One uppercase letter (A-Z) and One special character (!@#$%^), then Both passwords match | actor.lawyer, actor.legal-admin, actor.requester | fe:routes/UpdatePassword.tsx "const unmetRules = rules.filter((rule) => !rule.test(password))" · fe:routes/UpdatePassword.tsx "no checklist under the boxes (LB-868)" · fe:routes/UpdatePassword.tsx "notes.length > 0 &&" |
| screen.update-password.confirm-password | Confirm Password, with eight dots in the empty box, and the eye of screen.login.show-password | the second box of screen.update-password | no action: holds what is typed; screen.update-password.update checks it matches the first box. Until Atlas LB-868 a line under the boxes, Both passwords match, ticked once they did. The label is the platform's own words, from unify-apps/www (its i18n common.json UpdatePassword.* strings and its update password page). Until Atlas LB-779 it was labelled Confirm new password | actor.lawyer, actor.legal-admin, actor.requester | fe:routes/UpdatePassword.tsx "const passwordsMatch = password.length > 0 && password === confirm" |
| screen.update-password.update | Submit | the foot of the card, full width and dark | no action: with a rule of the app's password policy not met, says Your password needs, then each rule not met, as the app labels it in the list it used to show, starting lower case and joined by commas, for example Your password needs at least 8 characters, one uppercase letter (A-Z). (dec.2026-11-16.update-password-names-unmet-rules); with every rule met but the two boxes different, says Passwords do not match. Either shows above the boxes and sends nothing. Otherwise it asks the platform to set the new password, which no action page of this book describes, and then opens screen.login to sign in again. It is off, and keeps its words, while the call runs. A refusal shows the platform's reason, in its words only, as screen.login.error does, or Couldn’t update password when it gives none, until the person types in a box again (dec.2026-11-14.reset-pages-reason-clears-on-typing). The other words are the platform's own words, from unify-apps/www (its i18n common.json UpdatePassword.* strings and its update password page). Until Atlas LB-779 it said Update password, with a spinning circle while it ran; the mismatch said The two passwords do not match., and a refusal with no reason showed nothing. Until Atlas LB-868 a rule not met said Your password does not meet the requirements below., pointing at the list of rules, and a refusal showed the whole message of the failed call, with its address and id | actor.lawyer, actor.legal-admin, actor.requester | fe:routes/UpdatePassword.tsx "<AuthButton pending={busy} disabled={busy}>" · fe:routes/UpdatePassword.tsx "Passwords do not match" · fe:routes/UpdatePassword.tsx "Your password needs" · fe:routes/UpdatePassword.tsx "platformReason(update.error, 'Couldn’t update password')" |

```question
id: q.login-page-look
blocks: [screen.login, screen.forgot-password, screen.update-password, screen.login.brand, screen.login.title, screen.login.error, screen.login.username, screen.login.password, screen.login.continue, screen.login.sso, screen.login.via-username, screen.login.help]
ask: The sign-in page is one white card in the middle of a grey page, titled Log in to your account, and the browser stops an empty box with its own bubble. Atlas LB-779 and the PM's artifact Clavia Sign-in Pages draw it in two halves. On the left, a forest photograph with Clavia and the quill, The Legal Brain, the line Your AI legal team across the organization, bringing answers, reviews and signed contracts to every request., and Privacy and Terms of Service. On the right, the quill on paper, Ask Clavia and Your Legal Brain that gets work done; Username* and Password* with a show and hide eye; Continue naming an empty box under it instead of sending; Signing in… while it runs; the reason above the boxes; New to Clavia? Ask your legal operations admin for access. at the foot; and the single sign-on buttons with the first dark and the rest outlined. Should the sign-in page, and the forgot and new password pages around their own cards, look like that?
options: [yes: the two halves, the Ask Clavia card, the starred boxes that name an empty box, Signing in…, the reason above the boxes and the help line, on all three pages; keep the single white card]
recommended: yes: the two halves, the Ask Clavia card, the starred boxes that name an empty box, Signing in…, the reason above the boxes and the help line, on all three pages
default_if_no_answer: keep the single white card
door: two-way
level: main
who: the PM, Apoorva Ankit, through Atlas LB-779
status: answered
answer: yes: the two halves, the Ask Clavia card, the starred boxes that name an empty box, Signing in…, the reason above the boxes and the help line, on all three pages — pm:answers.md "App Login Page Re-Design"
```

```question
id: q.login-legal-links
blocks: [screen.login.brand]
ask: The PM's artifact ends the left half of the sign-in pages with Privacy and Terms of Service. No address is known for either page, so for now the left half leaves them off (Atlas LB-779). Where should each one open?
options: [show them as words with no action until the addresses are given; open each at an address the PM gives; leave them off the page]
recommended: show them as words with no action until the addresses are given
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Apoorva Ankit
status: open
```

```question
id: q.update-password-rule-lines
blocks: [screen.update-password.new-password, screen.update-password.update, screen.update-password.k.where-items-show]
ask: Under the two boxes of Update password a list ticks each rule of the app's password policy as it is met, At least 8 characters, One uppercase letter (A-Z) and One special character (!@#$%^), then Both passwords match. Atlas LB-868 shows that list and asks for the three rule lines to go. Should the list hold only Both passwords match? On 2026-11-16 Harshal Baban Kotti, who holds the ticket, asked for Both passwords match to go as well.
options: [yes: take every line off, the rules and Both passwords match; yes: take the rule lines off, and keep Both passwords match; keep the list of rules]
recommended: yes: take every line off, the rules and Both passwords match
default_if_no_answer: keep the list of rules
door: two-way
level: main
who: the PM, Apoorva Ankit, through Atlas LB-868
status: answered
answer: yes: take every line off, the rules and Both passwords match — pm:answers.md "remove these three lines while we are updating the password" · pm:answers.md "I also don't want to show that passwords, both passwords match line"
```

### The greeting

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.home-screen.send | no words of its own: this is what the ask box's send does on the greeting | screen.home-screen | no action: since 2026-10-31 the greeting's box is the platform copilot's, and what is typed in it goes to the Clavia agent, which is not this part's chat store. It starts no conversation here, so chat-thread.start no longer names it | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/home/HomeScreen.tsx "<ClaviaCopilot" |

The row is kept because it was the line chat-thread.start was started from until 2026-10-31, and two
feature pages still name it as a step. The greeting now hands what is typed to the agent through the
platform's copilot, which tells the platform the conversation came from New Chat, and the
conversation that follows is the agent's and not a row of the chat store. screen.composer.send is now
drawn only under a conversation, where it hands what was typed to chat-thread.ask.

### The ask box

Twenty-six rows, every one of them on one component. In this part the box is rendered once, one row
docked under the conversation, and gets **one set of ids**, because it is one component with one set
of controls and `mini` only changes its height. Other screens draw the same component for their own
work, and their rows are theirs. A third shape exists in the
code, `noModel`, which draws no model button; nothing in this part renders it.

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.composer.box | the placeholder, which the host sets: Write a message… in a conversation, and a picked Create entry's own hint while one is set. New Chat's greeting box asks Ask anything, or hand over a piece of work… (proto:src/app.js "Ask anything, or hand over a piece of work…"); once that chat is a conversation, sent or reopened from History, its box says Write a message… like every conversation's (proto:src/app.js "Write a message…"; Atlas LB-563; fe:clavia/chat/chatStart.ts "return home && !opening ? CONVERSATION_PLACEHOLDER : placeholder") | the box itself | no action: a text area. The words are held in it until it is sent, and nothing is stored on the way. It starts at one line, or at the height its host gives it (Projects, a new playbook); New Chat's greeting box starts 113 pixels tall, with a two-line (52 pixel) floor for its text (chat-thread.attach-context.r.the-new-chat-box-opens-two-lines-tall, dec.2026-12-01.the-new-chat-box-opens-two-lines-tall); every box grows with each line up to 168 pixels, then scrolls inside itself, in every place that draws it, the same as the request page's Ask about box (screen.request-page.ask-clavia) (Atlas LB-920); the cap stays the PM's 168 pixels (pm:answers.md "let it be kept similar to as PM."). Under Atlas LB-1409 the empty greeting box was one text line, 91 pixels; on 2026-12-01 it took the chat input prototype's 113 pixels (pm:answers.md "so please make it same as the prototype"). The box docked under a conversation still starts at one line. Until Atlas LB-920 only the box docked under a conversation grew; every other one kept its height and scrolled from the first extra line. For a while under Atlas LB-920 every box grew to 384 pixels or 40% of the window, whichever was smaller, which the PM found too tall | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/Composer.tsx "aria-label={ariaLabel}" · fe:clavia/chat/Composer.tsx "every box grows to fit what is typed, up to the stylesheet's cap" · fe:clavia/clavia.css "--ask-max: 168px;" |
| screen.composer.send | Send (the aria-label), and it is off until there is something to send, and, in a template's chat, while Clavia is still working (chat-thread.ask.r.a-template-chat-keeps-a-typed-message-in-the-box) | bottom right of the box; in a review table's chat, and on Home for review-table work, the message also starts the review-table flow its words fit (kind.review-table-message, kind.review-home-message) | chat-thread.ask, legal-template.start-describing or legal-template.start-editing-with-chat or legal-review-answer.change-from-chat or legal-review-chat.answer-a-non-legal-person or legal-review-chat.answer-dates-and-order or legal-review-chat.answer-from-the-table or legal-review-chat.answer-on-home or legal-review-chat.answer-one-document or legal-review-chat.answer-review-questions or legal-review-chat.answer-which-ones or legal-review-chat.ask-for-documents or legal-review-chat.draft or legal-review-chat.home-small-talk or legal-review-chat.list-instructions or legal-review-chat.point-to-the-control or legal-review-chat.say-who-is-not-in-the-table or legal-review-chat.small-talk or legal-review-chat.summarise-and-compare or legal-review-column.add-from-chat or legal-review-column.change-from-chat or legal-review-instruction.change or legal-review-instruction.remove or legal-review-instruction.save or legal-review-reading.rerun-from-chat or legal-review-row.add-from-chat or legal-review-row.assign-from-chat or legal-review-row.remove-from-chat or legal-review-table.rename or legal-review-table.start-from-sent-documents or legal-review-view.change-from-chat | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/Composer.tsx "disabled={!canSend" |
| screen.composer.add | Add files (the tooltip; the control is a + with no label); until Atlas LB-1562 the tooltip said Add (pm:answers.md "the + reads Add files and the @ control reads Add context") | first in the box's control row | chat-thread.attach-context | anyone who may chat | pm:request-2026-11-28-chat-composer-and-prompts.md "Controls from left to right: Add (+), Tag (@), Improve Prompt (pencil), a flexible gap, Dictate (mic), Send." |
| screen.composer.tag | Add context (the tooltip) in the box where Clavia's agent answers, drawn as the chat input prototype's context mark, and Tag drawn as an @ in every other box; the control has no label, and until Atlas LB-1562 it was an @ with the tooltip Tag everywhere (pm:answers.md "the + reads Add files and the @ control reads Add context") | second in the control row. In the box where Clavia's agent answers, Add context opens the Add context window (screen.composer.source-window), not the @ menu (pm:answers.md "Sixth one is correct."); in every other box Tag writes an @ at the caret, which opens the @ menu (screen.composer.at-menu) | chat-thread.tag-in-an-ask | anyone who may chat | pm:request-2026-11-28-chat-composer-and-prompts.md "Typing @ opens a menu at the cursor, opening downward and kept on screen." |
| screen.composer.improve | Improve Prompt (the tooltip; the control is a pencil with no label), never disabled, and Cmd+J does the same | third in the control row, and on the docked line once a conversation has started | chat-thread.improve-an-ask | anyone who may chat | pm:request-2026-11-28-chat-composer-and-prompts.md "Never disabled." |
| screen.composer.dictate | Dictate, which becomes Stop while it is on, with a green active state (the control is a mic with no label); not drawn: Dictate stays off every bar (pm:answers.md "off for now"); the model button came back under the box on 2026-12-01 (screen.composer.model-chooser) | would sit right of the gap, left of Send | no action: what dictation does with speech is out of scope, feat.chat-composer.scope.dictation | anyone who may chat | pm:request-2026-11-28-chat-composer-and-prompts.md "Dictation is a toggle with an active (green) state. The tooltip switches between Dictate and Stop." |
| screen.composer.prompts | Prompts ⌄, plain words with a chevron, under the box (proto:chat-input-v1/chat-input.html "Search prompts" is its list's search); on the docked line it keeps its mark | under the box, on the docked line once a conversation has started | chat-thread.use-the-prompt-library | anyone who may chat | pm:request-2026-11-28-chat-composer-and-prompts.md "Pinned prompts sit above a divider and the rest below it." |
| screen.composer.model-chooser | the current choice's name, Auto to begin with, and a chevron (proto:chat-input-v1/chat-input.html "mdl2n") | under the box at the right, opposite Prompts ⌄, in New Chat's greeting box and in the box docked under its conversation; not drawn when the workspace has no model turned on or the list cannot be read | chat-thread.pick-a-model | actor.lawyer, actor.legal-admin, actor.requester | pm:answers.md "picker under the box like the prototype (Auto + tenant's enabled models)" · proto:chat-input-v1/chat-input.html "mdl2n" |
| screen.composer.model-choice | Auto with Picks the right one for each request, then each model the workspace has turned on, with its name and description; a tick on the current one | the model menu, opened upward from screen.composer.model-chooser | chat-thread.pick-a-model | actor.lawyer, actor.legal-admin, actor.requester | pm:answers.md "(Auto + tenant's enabled models)" · proto:chat-input-v1/chat-input.html "Picks the right one for each request" |
| screen.composer.save-as-prompt | Save as prompt (the tooltip; the control has no label) | after Improve Prompt on the first-turn bar of the box where Clavia's agent answers, only while the box holds 20 characters or more that are not already a saved prompt's body; never on the docked bar | chat-thread.use-the-prompt-library | actor.lawyer, actor.legal-admin, actor.requester (every signed-in person since 2026-12-01, pm:answers.md "Prompts, Save as prompt and the save offer show for every signed-in user") | proto:chat-input-v1/chat-input.html "Save as prompt" · fe:clavia/chat/prompts/savePromptRules.ts "export const SAVE_AS_PROMPT_MIN_CHARS = 20" |
| screen.composer.at-menu | @ typed at the start of a word: a menu at the cursor with headings Playbooks, Templates, Review tables and Artifacts, two items each, newest first, the typed words as a search line, and View all at its foot; no Web; no people in the New Chat box, where Clavia's agent answers, and the thread's people first in every other chat box | at the cursor, opening downward | chat-thread.tag-in-an-ask | actor.lawyer, actor.legal-admin | pm:answers.md "at the rate menu should never have people. It is mistake in the prototype" · pm:answers.md "yes all tabs items sorted by newest first" · fe:clavia/chat/Composer.tsx "tagMenu(cp ? [] : tagReads.people, tagReads.kinds, q)" |
| screen.composer.source-window | no visible title: the top row is the search, Search your playbooks, templates and documents, with the close at its right, and the window is named Add context for screen readers only (pm:answers.md "Why do we have an add context header here that is not even present in prototype?"); under it the tabs All, Playbooks, Templates, Review tables and Artifacts, each with its count; no Web and no Projects tab. Until 2026-12-01 this row said Add context was the window's title, which the prototype never drew | a window over the chat, opened by Add context on the bar or View all in the @ menu | chat-thread.tag-in-an-ask | actor.lawyer, actor.legal-admin | proto:chat-input-v1/chat-input.html "Search your playbooks, templates and documents" · pm:answers.md "Don't have projects tab for now." · fe:clavia/chat/SourcePicker.tsx "placeholder=" |
| screen.composer.source-confirm | Add to chat, greyed while nothing is picked; Add <n> to chat once n is 2 or more; <n> selected at the left of the foot, empty while none | the foot of screen.composer.source-window | chat-thread.tag-in-an-ask | actor.lawyer, actor.legal-admin | proto:chat-input-v1/chat-input.html "addB.textContent=n>1?`Add ${n} to chat`:'Add to chat';sum.textContent=n?`${n} selected`:''" |
| screen.composer.prompt-row | one prompt's name on one line, pinned rows above a hairline; edit, delete and pin show on hover | the Prompts list, under Search prompts, with New prompt at its foot | chat-thread.use-the-prompt-library | actor.lawyer, actor.legal-admin, actor.requester (every signed-in person since 2026-12-01, pm:answers.md "Prompts, Save as prompt and the save offer show for every signed-in user") | proto:chat-input-v1/chat-input.html "Search prompts" |
| screen.composer.prompt-save | New prompt or Edit prompt (the title), Name, the prompt box with Write with AI or Edit with AI, Cancel, and Create or Save, greyed until the Name holds text | the prompt window, opened by Save as prompt, New prompt, the save offer or a row's edit | chat-thread.use-the-prompt-library | actor.lawyer, actor.legal-admin, actor.requester (every signed-in person since 2026-12-01, pm:answers.md "Prompts, Save as prompt and the save offer show for every signed-in user") | pm:answers.md "save button disabled if name not given" · fe:clavia/chat/prompts/sharing.ts "return creating ? 'New prompt' : 'Edit prompt'" |
| screen.composer.prompt-share | Only me ⌄ (the scope and a chevron), then Who can use this prompt? with Only me, Restricted and Everyone at <the workspace> | the foot of the prompt window, then the same window turned over | chat-thread.use-the-prompt-library | actor.lawyer, actor.legal-admin, actor.requester (every signed-in person since 2026-12-01, pm:answers.md "Prompts, Save as prompt and the save offer show for every signed-in user") | proto:chat-input-v1/chat-input.html "Who can use this prompt?" |
| screen.composer.prompt-people | Restricted (the title), Add people by name or email, WHO HAS ACCESS with the owner's row first and each person by name and email, and Only you can use this prompt for now. Add the people who should have it. while nobody is added | the prompt window, turned over from Who can use this prompt? | chat-thread.use-the-prompt-library | actor.lawyer, actor.legal-admin, actor.requester (every signed-in person since 2026-12-01, pm:answers.md "Prompts, Save as prompt and the save offer show for every signed-in user") | proto:chat-input-v1/chat-input.html "Add people by name or email" · fe:clavia/chat/prompts/sharing.ts "Only you can use this prompt for now. Add the people who should have it." |
| screen.composer.prompt-delete | Delete “<name>”?, its body, Cancel (focused) and a red Delete prompt | a card over the Prompts list, opened by a row's delete | chat-thread.use-the-prompt-library | actor.lawyer, actor.legal-admin, actor.requester (every signed-in person since 2026-12-01, pm:answers.md "Prompts, Save as prompt and the save offer show for every signed-in user") | proto:chat-input-v1/chat-input.html "It goes off your shelf for good. This cannot be undone." |
| screen.composer.enter | Enter, without Shift | the box | chat-thread.ask | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/Composer.tsx "if (e.key === 'Enter' && !e.shiftKey)" |
| screen.composer.backspace-eats-pill | Backspace, with the caret at the very start | the box, while at least one chip sits above it | no action: takes off only the chip added last in the row above the box, whatever its kind; a tag is a pill in the words, not a chip there, so the words and the pills in them are left as they are (chat-thread.attach-context.r.every-attachment-is-the-same-chip, dec.2026-11-29.backspace-takes-off-the-chip-added-last). Nothing is sent and nothing is stored | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/Composer.tsx "backspace at the very start takes off the last chip in the row" |
| screen.composer.pill-remove | Remove <the chip's own label> (the title) | the chip row above the box | no action: drops that chip from the row | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/Composer.tsx "onClick={() => removePill(p)}" |
| screen.composer.plus | Add files (the aria-label) in the box where Clavia's agent answers, Add in every other box (pm:answers.md "the + reads Add files") | bottom left of the box | no action: opens the add menu | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/Composer.tsx "setPlusOpen((o) => !o)" |
| screen.composer.upload-file | Upload files | first item of the add menu (dec.2026-11-29.the-add-menu-holds-the-pms-list) | chat-thread.attach-context | actor.lawyer, actor.legal-admin | pm:request-2026-11-28-chat-composer-and-prompts.md "Items: Upload files, Upload folder, Add from Repository, then SharePoint, Google Drive, OneDrive, Dropbox, then a Create section with Document, Presentation, Sheet and App." |
| screen.composer.web-search | Web search | the add menu, with a tick while it is on | no action: puts a chip on the row, which is joined onto the front of the message as words (chat-thread.ask.r.pills-are-flattened-into-the-text). Nothing searches the web | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/Composer.tsx "web: 'Web search'" |
| screen.composer.deep-research | Deep research | the add menu, with a tick while it is on | no action: the same chip behaviour as screen.composer.web-search, under the other of the two names | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/Composer.tsx "deep: 'Deep research'" |
| screen.composer.drive-row | SharePoint, Google Drive, OneDrive or Dropbox with a › at the right while that drive is connected; Connect and the drive's name, with no ›, while it is not | the add menu, after Web search and Deep research, one row per drive | no action: hovering it, or pressing the Right arrow on it, opens screen.composer.drive-recent-file's submenu beside it; Connect is the drive's existing connect step (chat-thread.attach-context.r.a-connected-drive-offers-its-recent-files-and-browse) | actor.lawyer, actor.legal-admin | proto:chat-input-v1/chat-input.html "['lgd','Google Drive','svc:gd']" |
| screen.composer.drive-recent-file | RECENT IN and the drive's name as the heading, then up to 3 files, each with its file mark and name; with no recent file, no rows; when the list cannot be read, a one-line reason in their place | the drive's submenu, beside screen.composer.drive-row | chat-thread.attach-context | actor.lawyer, actor.legal-admin | proto:chat-input-v1/chat-input.html "Recent in ${nm}" |
| screen.composer.drive-browse | Browse and the drive's name, under a divider | the foot of the drive's submenu | no action: opens that drive's picker | actor.lawyer, actor.legal-admin | proto:chat-input-v1/chat-input.html "Browse ${nm}" |
| screen.composer.apps | Apps, with <n> connected beside it | removed 2026-11-28 with the old composer; it was in the add menu, opening a cascade on hover | no action: opened the Apps cascade. The count beside it is the number of toggles that happen to be on in this one box | actor.lawyer, actor.legal-admin, actor.requester | pm:answers.md "the model picker and the Apps menu both come out with it" |
| screen.composer.app-toggle | one app's name — iManage, SharePoint, Box, Google Drive or Outlook — with a tick while it is on and Connect while it is off | removed 2026-11-28 with the old composer; it was in the Apps cascade; one row covers all five | no action: turns that one toggle over, which changes the count on screen.composer.apps and nothing else. It connects nothing and disconnects nothing (chat-thread.ask.r.the-apps-menu-connects-nothing), which is conv.not-built-yet.r.a-control-that-changes-only-what-is-on-screen | actor.lawyer, actor.legal-admin, actor.requester | pm:answers.md "the model picker and the Apps menu both come out with it" |
| screen.composer.skills | Skills | the Use group of the add menu, in the Projects ask box only; the box where Clavia's agent answers (New Chat and its conversations) has no Skills row, so its "/" skill library is the only door in (chat-thread.ask.r.slash-opens-the-skill-library) | no action: opens the Skills cascade of the Projects ask box's own written list | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/Composer.tsx "cascadeWrap('skills', 'skills', 'Skills'" |
| screen.composer.agents | Agents | the Use group of the add menu | no action: opens the Agents cascade | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/Composer.tsx "cascadeWrap('agents', 'agents', 'Agents'" |
| screen.composer.projects | Projects | the Use group of the add menu | no action: opens the Projects cascade | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/Composer.tsx "cascadeWrap('projects', 'project', 'Projects'" |
| screen.composer.cascade-search | Search skills, Search agents or Search projects (the placeholder, which takes the cascade's own name) | the top of any of the three cascades (the Skills cascade in the Projects ask box only); the Apps cascade has no search box | no action: narrows that cascade's list in the browser | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/Composer.tsx "placeholder={`Search ${kind}…`}" |
| screen.composer.cascade-pick | the skill's, agent's or project's own name | any row of the three cascades; one row covers all three | no action: adds one chip and shuts the menu | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/Composer.tsx "pick(kind, it.n)" |
| screen.composer.create-document | Document, with its kind's mark | the Create group at the foot of the add menu | chat-thread.attach-context | actor.lawyer, actor.legal-admin | proto:chat-input-v1/chat-input.html "['ft:edoc','Document','new:Document']" |
| screen.composer.create-presentation | Presentation, with its kind's mark | the Create group at the foot of the add menu | chat-thread.attach-context | actor.lawyer, actor.legal-admin | proto:chat-input-v1/chat-input.html "['ft:pres','Presentation','new:Presentation']" |
| screen.composer.create-sheet | Sheet, with its kind's mark | the Create group at the foot of the add menu | chat-thread.attach-context | actor.lawyer, actor.legal-admin | proto:chat-input-v1/chat-input.html "['ft:sheet','Sheet','new:Sheet']" |
| screen.composer.create-app | App, with its kind's mark | the Create group at the foot of the add menu | chat-thread.attach-context | actor.lawyer, actor.legal-admin | proto:chat-input-v1/chat-input.html "['ft:app','App','new:App']" |
| screen.composer.create-routine | Routine | the Create group of the Projects ask box's add menu only; the box where Clavia's agent answers has no Routine row (chat-thread.attach-context.r.the-add-menu-ends-with-a-create-section) | no action: adds the chip Create routine and its hint | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/Composer.tsx "c: 'Routine'" |
| screen.composer.model | the chosen model's name, Auto to begin with | removed 2026-11-28 with the old composer; it was at the bottom of the box, left of send | no action: opens the model menu | actor.lawyer, actor.legal-admin, actor.requester | pm:answers.md "the model picker and the Apps menu both come out with it" |
| screen.composer.model-pick | one of six: Auto, Claude Fable 5, Claude Sonnet 5, GPT-5, Qwen 3 or Luna, each with a line about it, and a tick on the chosen one | removed 2026-11-28 with the old composer; it was in the model menu | no action: recorded the choice inside this one box, where it changes the button's own label and nothing else. The message that is sent does not carry it (chat-thread.ask.r.the-model-choice-never-reaches-the-turn), which is conv.not-built-yet.r.a-control-that-changes-only-what-is-on-screen; whether the choice should reach the turn is q.chat-model-picker-does-nothing | actor.lawyer, actor.legal-admin, actor.requester. The picker goes with the old composer under dec.2026-11-28.the-new-composer-replaces-the-old-one, which answered q.chat-model-picker-does-nothing by removing the control | pm:answers.md "the model picker and the Apps menu both come out with it" |
| screen.composer.token-menu | @ for an agent, / for a skill, each at the start of a word | typed into the box | no action: opens the agent picker under the box for @, and the skill library for / (chat-thread.ask.r.slash-opens-the-skill-library, the 14 legal skills offered to people, narrowed as the person types). Neither is pressed: typing opens it | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/Composer.tsx "([@/])([^@/" |
| screen.composer.token-pick | the agent's or skill's own name, with Assistant first on the @ list | the picker under the box | no action: takes the trigger and what was typed after it back out of the words; for @ this adds one chip that joins the message's words later (chat-thread.ask.r.pills-are-flattened-into-the-text), except Assistant, which only clears the trigger; for / this adds one "/name" chip whose skill id rides with the message instead of joining those words (chat-thread.ask.r.a-picked-skill-is-loaded) | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/Composer.tsx "tokChoose(x)" |
| screen.composer.token-arrows | ArrowDown, ArrowUp, Enter, Tab and Escape | the box, while the picker is open | no action: moves the mark down or up and wraps at the ends; Enter and Tab take the marked one, as screen.composer.token-pick does; Escape shuts the picker and leaves the words alone | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/Composer.tsx "if (e.key === 'ArrowDown'" |

### The conversation's header

The header has one more element than it has controls. Between the name and the price sits an empty
slot, `fe:clavia/chat/ThreadScreen.tsx "<div className="`, which holds nothing, has no handler and
is given no rule in `clavia.css`, so it draws nothing on screen at all. It is **not** a control and
gets no row; who is meant to appear in it is q.chat-presence-is-empty.

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.thread-screen.cost | a dial and the running total in dollars, with This chat has cost $<n> as the tooltip | the header, right of the name | no action: it shows a figure and takes no press that leads anywhere. How the figure is shown is conv.money.r.a-money-figure-is-a-dollar-sign-and-two-decimals, and the figure itself is conv.money.r.nothing-meters-a-money-figure-in-the-chat | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/CostButton.tsx "This chat has cost ${usd(total)}" |
| screen.thread-screen.share | Share, with Restricted · only the people with access can open this chat, Shared with people, or Shared via link as the tooltip | the header, on a chat that has been saved; on a chat that is a template's conversation, a change there is written to the share list of every template made in that chat, after the warning (legal-template.share.r.the-shared-chat-warning). On any other chat the book has no share action page yet: it opens the Share Chat dialog, which grants and removes access to the chat through the platform with the Admin, Contributor and Commenter roles, and turns link access on or off. Its rules are written on chat-thread.r.only-the-starter-may-read-it and dec.2026-10-31.chat-sharing-follows-the-enterprise-chat; it shows only to someone the chat gives SHARE, and on New Chat's own conversations too | legal-template.share | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/ShareChat.tsx "{open && <ShareDialog caseId={caseId} ownerId={ownerId} onClose={() => setOpen(false)} />}" |
| screen.thread-screen.share-warning-share | Share, under Sharing this chat also shares <names>, made in it. | the Share Chat dialog, in place, only while the chat is the conversation of two or more templates and the change would add, remove or change someone (legal-template.share.r.the-shared-chat-warning, legal-template.share.r.the-warning-words-on-the-chats-share-and-for-a-removal); a chat that made one template shows no warning | legal-template.share | actor.lawyer, actor.legal-admin, actor.requester, as the template's owner, a chat Admin or a Legal Admin (legal-template.share.r.a-chat-admin-shares-the-templates-chat) | pm:answers.md "and even when sharing chat, we should tell that all templates within the chat would be shared as a warning" |
| screen.thread-screen.share-warning-cancel | Cancel; Escape cancels | beside Share on the warning in the Share Chat dialog | no action: closes the warning and writes nothing to the chat or to any template (legal-template.share.r.the-shared-chat-warning) | actor.lawyer, actor.legal-admin, actor.requester, as the template's owner, a chat Admin or a Legal Admin (legal-template.share.r.a-chat-admin-shares-the-templates-chat) | pm:answers.md "Yes (the dialog reads Sharing <name> also shares <other names>, made in the same chat. with Share and Cancel; Cancel writes nothing)" |
| screen.thread-screen.comment | Comment, the same comment-bubble-with-lines mark the playbook's and the request's Comment buttons draw (the prototype's round bubble with a plus read as nothing in particular, Slack 20 Nov) | the header, on a chat that has been saved, beside Share | no action: the book has no comment action page yet. It opens the Comments panel beside the conversation: the chat's members counted, every comment oldest first, and a box to add one that is shut for anyone the chat gives no COMMENT (dec.2026-10-31.chat-sharing-follows-the-enterprise-chat) | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/ChatComments.tsx "aria-pressed={open}" · fe:clavia/chat/ChatComments.tsx "the comment bubble with lines the playbook's and the request's Comment buttons draw; a" |
| screen.thread-screen.artifact-shortcut | Open <the thing's name> (the aria-label) | the header, and only while this conversation has carded something | canvas.open-playbook or canvas.open-request | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/ThreadScreen.tsx "onClick={() => openArtifact(a)}>" |
| screen.thread-screen.more | More actions (the aria-label) | the kebab at the top right | no action: opens the conversation's second menu | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/ThreadScreen.tsx "onClick={(e) => {" |
| screen.thread-screen.more-view-files | View files in chat | the More actions menu | no action: opens a second menu listing each thing this conversation has carded, once each and newest first, and each item opens it as its card does. With nothing carded it is a stub and shows `No files in this conversation yet.` | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/ThreadScreen.tsx "label: 'View files in chat'" |
| screen.thread-screen.more-pin-chat | Pin chat | the More actions menu | no action: in a conversation of the chat store it is shown, cannot be picked, and gives `Send a message first. A chat is saved, and can be pinned or archived, once it has one.` as its tooltip, which is not true there because nothing in this surface is kept (q.chat-thread-has-no-pin-unread-or-archive). In a conversation the agent answers it pins the platform case instead, which is not this part's record | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/ThreadScreen.tsx "{ label: 'Pin chat', icon: 'pin', disabled: true" |
| screen.thread-screen.more-archive | Archive | the More actions menu | no action: drawn off in a conversation of the chat store with the same reason as screen.thread-screen.more-pin-chat, and the conversation stays exactly where it was. In a conversation the agent answers it archives the platform case | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/ThreadScreen.tsx "{ label: 'Archive', icon: 'archive', disabled: true" |
| screen.thread-screen.more-move-to-project | Move to project | the More actions menu. **A control the PM has decided to take away** (2026-10-29): putting a chat in a project is dropped from every menu, in every wording, until the Projects part is written (pm:answers.md "drop it everywhere until the Projects part is written, so no menu offers it in any wording") | no action: a stub. It shows `Moving chats into projects comes with the project page.` — the same sentence screen.bot-turn.more-move-to-project shows. The name menu's Add to project, which showed a second wording, was taken out on 2026-11-04 (LB-354) | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/ThreadScreen.tsx "label: 'Move to project'" |
| screen.thread-screen.request-canvas | no words: nobody presses it | `event: auto`. It runs when a conversation whose handle begins rq-ses- is opened | canvas.open-request | actor.requester, actor.lawyer | fe:clavia/chat/ThreadScreen.tsx "if (draft) openArtifact(requestDraftArtifact(draft), { route: pathname })" |

### The conversation's name

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.title.menu | the conversation's own name | top left of the header | no action: opens the name menu, and a second press on the name closes it again, as Escape or a press outside the menu does (chat-thread.r.the-name-menu-closes-on-a-second-press, dec.2026-11-30.the-name-menu-closes-on-a-second-press). The same name in a chat the agent answers is drawn by the headers at /chat/c/<case> and /assistant, and the playbook's own name in the canvas closes its title menu the same way | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/ThreadScreen.tsx "thread-title" · fe:clavia/chat/CaseChatHeader.tsx "thread-title" · fe:clavia/assistant/AssistantScreen.tsx "thread-title" · fe:clavia/artifact/viewers/PlaybookArtifact.tsx "deck-title-btn" |
| screen.title.pin | Pin, with P as its key hint | the name menu | no action: drawn off in a conversation of the chat store, with the same reason as screen.thread-screen.more-pin-chat; see q.chat-thread-has-no-pin-unread-or-archive. In a conversation the agent answers it reads Pin or Unpin and acts on the platform case. A saved conversation reopened in the home chat at /chat/c/<case> has the same item in its name menu, with the same P key hint, and its Rename and Delete carry R and D with a rule above Delete, so the reopened menu is drawn as the first one is (LB-354, pm:answers.md "please make sure that this is consistent") and pinning survives a reload there too (chat-thread.r.pin-unread-and-archive-are-real) | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/ThreadScreen.tsx "{ label: 'Pin', icon: 'pin', keyHint: 'P', disabled: true" · fe:clavia/chat/CaseChatHeader.tsx "icon: 'pin', keyHint: 'P', run: chatCase.togglePin" · pm:answers.md "please make sure that this is consistent" |
| screen.title.mark-unread | Mark as unread, with U as its key hint | the name menu | no action: a stub. It shows `Marked unread.` and there is no read marker for it to turn over | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/ThreadScreen.tsx "run: () => toast('Marked unread.')" |
| screen.title.rename | Rename, with R as its key hint | the name menu | no action: it opens screen.rename-chat with the current name in it, and that is all it does. **It does not rename anything** — the name is saved by screen.rename-chat.update or screen.rename-chat.enter, the only two controls that reach chat-thread.rename | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/ThreadScreen.tsx "label: 'Rename'," |
| screen.title.delete | Delete, with D as its key hint, drawn as a danger item | the name menu, under a rule | chat-thread.remove | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/ThreadScreen.tsx "label: 'Delete'," · fe:clavia/chat/CaseChatHeader.tsx "[{ rule: true as const }, { label: 'Delete'" |

### The Rename Chat dialog

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.rename-chat.field | Chat name (the aria-label), under the title Rename Chat; it opens holding the name, focused, with the caret after it | the middle of the dialog | no action: a text field. What is typed is held in it until Update or Enter | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/RenameChatDialog.tsx "aria-label=" |
| screen.rename-chat.update | Update, drawn off while the field is empty or a save is running | the foot of the dialog, on the right. Opened from a conversation the agent answers, or from a listed conversation's menu, it renames the platform case behind it instead, which no action page of this book describes | chat-thread.rename | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/RenameChatDialog.tsx "disabled={!canSave} onClick={() => void save()}" |
| screen.rename-chat.enter | Enter | the field; the same save as screen.rename-chat.update, and nothing while the field is empty | chat-thread.rename | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/RenameChatDialog.tsx "if (e.key === 'Enter') void save()" |
| screen.rename-chat.cancel | Cancel | the foot of the dialog, on the left | no action: closes the dialog and saves nothing (chat-thread.rename.r.escape-leaves-the-name-alone) | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/RenameChatDialog.tsx "Cancel" |
| screen.rename-chat.close | Close (the aria-label and the title), an × | the top right of the dialog | no action: the same as screen.rename-chat.cancel | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/RenameChatDialog.tsx "<CloseX onClick={close} />" |
| screen.rename-chat.escape | Escape, or a click on the dimmed page outside the dialog | anywhere while the dialog is open | no action: the same as screen.rename-chat.cancel; neither works while a save is running | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/shared/ClaviaDialog.tsx "onClick={(e) => backdrop && e.target === e.currentTarget && close()}" |

Only Update and Enter save, and both are the same save, which is why they are the two starts of
chat-thread.rename. Every rename in the app is this one dialog: the conversation's title menu, the
rail's row menus and the History page's. Until 2026-10-31 a rename was a box in place of the title,
saved by Enter or by clicking away (chat-thread.rename.r.enter-or-clicking-away-saves, removed), and
its two rows, screen.thread-rename.commit and screen.thread-rename.escape, went with it.

### The Delete chat question

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.delete-chat.confirm | Delete, drawn as a danger button, under the title Delete chat and the line This will permanently delete this chat and its messages. This can’t be undone. | the foot of the question, on the right | no action: deletes the platform case behind the listed conversation for good, says Chat deleted. and reads the lists again, and, when the chat is already gone, says This chat is already gone., reads the lists again and moves off it, the same for a row's Delete and for the open conversation's own title-menu Delete (chat-thread.r.deleting-a-listed-chat-is-for-ever, dec.2026-11-30.a-delete-that-finds-the-chat-gone-says-so). No action page of this book describes the platform case's delete | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/history/chatRowActions.tsx "await actions.remove(caseId)" · fe:clavia/chat/caseControls.tsx "await actions.remove(caseId)" |
| screen.delete-chat.cancel | Cancel, which has the focus, so Enter is no; Escape and a click outside are no too | the foot of the question, on the left | no action: closes the question and deletes nothing | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/shared/ClaviaConfirm.tsx "<button className=" |

### The History page

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.history-screen.search | Search... (the placeholder), Search chats (the aria-label) | under the heading History and the line Find all your chat history here | no action: narrows both tables to what matches, once the typing has stopped (chat-thread.r.the-history-page-search) | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/history/HistoryScreen.tsx "aria-label=" |
| screen.history-screen.sort | the order in force, Most Recent when the page opens, with a sort glyph | under the search box | no action: opens the sort menu | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/history/HistoryScreen.tsx "{current.label}" |
| screen.history-screen.sort-option | Most Recent, Oldest First, A to Z or Z to A, with a tick on the one in force; one row covers all four | the sort menu | no action: lists both tables again in that order (chat-thread.r.the-history-page-sorts-four-ways) | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/history/HistoryScreen.tsx "items={HISTORY_SORTS.map((s) => ({ label: s.label, tick: s.key === sort, run: () => setSort(s.key) }))}" |
| screen.history-screen.row | the conversation's name, the words that matched under it while searching, and its age under TIME & DATE | one per conversation, in the Pinned table and in Recents | no action: navigates to where the conversation lives, as screen.rail.recent-item does; Enter on a focused row does the same | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/history/HistoryScreen.tsx "onClick={() => navigate(r.to)}" |
| screen.history-screen.row-more | More options for <the conversation's name> (the aria-label); a ⋮ that takes the age's place on hover or focus | the TIME & DATE cell of each row | no action: opens that row's menu | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/history/HistoryScreen.tsx "onClick={(e) => menu.toggle(r, e.currentTarget)}" |
| screen.history-screen.row-rename | Rename | the row's menu | no action: opens screen.rename-chat, as screen.rail.row-rename does | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/history/chatRowActions.tsx "[{ label: 'Rename', icon: 'rename' as const, run: () => setRenaming(row) }]" |
| screen.history-screen.row-delete | Delete, drawn as a danger item | the row's menu, under a rule | no action: opens screen.delete-chat, as screen.rail.row-delete does | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/history/chatRowActions.tsx "{ label: 'Delete', icon: 'trash' as const, danger: true, run: () => setDeleting(row) }" |
| screen.history-screen.more | no words: a mark at the foot of Recents that nobody presses, with Loading more… while the next thirty are read | the end of the Recents table | no action: `event: auto`. Reads the next thirty when it comes within reach of the screen (chat-thread.r.the-history-page-reads-thirty-at-a-time) | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/history/HistoryScreen.tsx "<div ref={end} aria-hidden=" |

The page's row menu has no Pin, as the enterprise chat's page has none; a conversation is pinned
from the rail or from its own header. The enterprise chat's menu also has Comment, which did nothing
visible there, and the code leaves it out (fe:clavia/history/HistoryScreen.tsx "The enterprise chat's menu also has Comment.").

### One message you sent

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.user-turn.copy | Copy | under your own bubble | no action: browser only. It puts that message's words on the clipboard. The inventory's id, kept as it found it | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/ThreadScreen.tsx "Copy" |
| screen.user-turn.edit | Edit | under your own bubble | no action: a stub. It shows `Editing a sent message comes with a live model.` A turn carries no id at all, so there is nothing to edit in place (chat-turn.r.a-turn-has-no-id) | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/ThreadScreen.tsx "Editing a sent message comes with a live model." |

### One reply

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.bot-turn.cost-chip | a small dial and that turn's price in dollars, with What this turn cost as the tooltip | under the reply | no action: it shows a figure and leads nowhere. See conv.money.r.a-money-figure-is-a-dollar-sign-and-two-decimals | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/ThreadScreen.tsx "{usd(costOf(m))}" |
| screen.bot-turn.copy | Copy | under the reply | no action: browser only. The inventory's id, kept as it found it | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/ThreadScreen.tsx "Copy" |
| screen.bot-turn.retry | Retry | under the reply | no action: a stub. It shows `Retry comes with a live model.` There is no model to ask again, and no turn id to ask again about | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/ThreadScreen.tsx "Retry comes with a live model." |
| screen.bot-turn.more | More | under the reply | no action: opens that reply's own menu. The inventory's id, kept as it found it | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/ThreadScreen.tsx "onClick={(e) => {" |
| screen.bot-turn.more-copy | Copy | that reply's menu | no action: browser only, and the same clipboard write as screen.bot-turn.copy from a second place | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/ThreadScreen.tsx "label: 'Copy', icon: 'copy'" |
| screen.bot-turn.more-move-to-project | Move to project | that reply's menu. **A control the PM has decided to take away** (2026-10-29), with the other two, under the same answer | no action: a stub. It shows `Moving chats into projects comes with the project page.` This is the only one of the three that offers to move a single turn, and a turn cannot be pointed at (chat-turn.r.a-turn-has-no-id), which is the strongest reason this one in particular was never going to work | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/ThreadScreen.tsx "label: 'Move to project'" |
| screen.bot-turn.cite | the citation's own label, or its title when it has none, with Source: <title> as the aria-label | inside the reply's words, where a bracketed number was written | no action: shows that citation's title as a message. It does not open the source it names | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/Markdown.tsx "aria-label={`Source: ${c.title}`}" |
| screen.bot-turn.artifact-card | the carded thing's name, with a line under it | at most one per reply, under the words, except in a template flow, where a reply carries one card for each template made (conv.template-drafting.r.one-card-per-template-and-the-first-opens-beside); a template card reads the template's name, Template · Draft and Open (ours: the template card is not built); a review table card reads <table name> · Review table · N documents · N columns, with · reading while it is read (legal-review-table.r.the-chat-shows-the-table-card; ours: not built) | canvas.open-playbook or canvas.open-request or canvas.open-template or legal-review-chat.open-a-table | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/ThreadScreen.tsx "onClick={() => openArtifact(a)}>" |
| screen.bot-turn.suggestion | the suggested question, in its own words, under the heading Suggestions | under the reply, until one of them is taken | chat-thread.ask | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/ThreadScreen.tsx "{m.suggest.map((t) => (" |
| screen.bot-turn.clause-chip | a small clause chip, such as §3 or Preamble | ours: not built yet. Inside the reply's words, after each claim, and inside a memo, a table or a deck the reply made. It is not today's screen.bot-turn.cite, which shows a title and opens nothing | canvas.open-the-clause-a-chip-cites | actor.lawyer, actor.legal-admin | pm:request-2026-11-18-chat-prd.md "with clause citations as small chips (§3, Preamble) that jump to that spot in the panel." |
| screen.bot-turn.output-card | the output's icon, title, type and formats, with an Open or Close toggle | ours: not built yet. One card per output, under the reply's words. It is not today's screen.bot-turn.artifact-card, which opens a playbook or a request | canvas.open-an-output-from-its-card | actor.lawyer, actor.legal-admin | pm:request-2026-11-18-chat-prd.md "One output card per artifact (icon, title, type and formats, Open/Close toggle)." |
| screen.bot-turn.follow-up | one follow-up, in its own words, in the Suggestions list | ours: not built yet. Two to six of them at the foot of the reply, and up to three under a template reply (conv.template-drafting.r.up-to-three-suggestions). It is not today's screen.bot-turn.suggestion, which asks the written-out planner | chat-turn.press-a-suggestion, legal-template.start-describing or legal-template.start-editing-with-chat | actor.lawyer, actor.legal-admin | pm:request-2026-11-18-chat-prd.md "list of 2 to 6 follow-ups. Clicking one sends it as a user message." |

A card's five kinds and the canvas's three do not line up: a playbook card, a request card and, since
the Templates request of 2026-11-26, a template card open beside the conversation
(canvas.r.it-takes-four-of-the-six-kinds-a-turn-can-card), and a contract or document card
navigates away instead (chat-turn.r.two-card-kinds-leave-the-chat). That is why one row carries
`a or b or c` and not five actions. A follow-up such as Turn it into a template starts
legal-template.start-describing, and one under a template reply asks for a change, legal-template.start-editing-with-chat;
a message sent in a template's chat is the same (screen.composer.send). screen.bot-turn.suggestion has one more way out: a suggestion whose words name a request
opens Intake rather than asking anything
(chat-thread.ask.r.a-suggestion-that-names-a-request-opens-it-instead).

### How it got there

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.trace.toggle | a line summing up what the reply says it did, for example the number of steps | the top of every reply that has a trace | no action: folds the steps open or shut | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/Trace.tsx "aria-expanded={open} onClick={() => onToggle(!open)}" |
| screen.trace.try-again | Try again | ours: not built yet. On a step of a template flow that failed, beside the reason it gives; none on a step that did not fail (chat-turn.r.a-failed-step-offers-try-again) | legal-template.start-describing or legal-template.start-uploading or legal-template.start-extracting or legal-template.start-editing-with-chat or legal-template.start-reworking-with-chat | actor.lawyer, actor.legal-admin, actor.requester | pm:request-2026-11-26-templates.md "If a step fails, it shows the reason and **Try again** (from that step); nothing half-made is left in the list." |

The flow that failed is the one Try again runs again, from the step that failed; it is the
person's press, never a retry by itself.

### The question card

Seven rows, all `ours: not built yet`. The card rises above the chat box while Clavia asks, one
question at a time and at most four to a card (chat-turn.r.question-card-one-question-at-a-time,
chat-turn.r.question-card-at-most-four-at-a-time). Nothing on it is sent until the last question:
then its answers go as the person's own message (chat-turn.r.question-card-answers-post-as-one-message),
which is why the three controls that can move on from the last question name chat-thread.ask and the
other four change only the card. Typing in the chat box while the card is up answers it too, through
screen.composer.send (chat-turn.r.question-card-typing-answers-the-current-question).

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.question-card.back | a Back arrow | ours: not built yet. Left of the question, on the card's top row, from the second question on | no action: shows the question before, with its answer kept (chat-turn.r.question-card-back-keeps-the-answer) | actor.lawyer, actor.legal-admin, actor.requester | pm:request-2026-11-26-templates.md "- Top: a **Back** arrow (from the second question), the question in bold, and one **step dot** per question when there is more than one." |
| screen.question-card.step-dot | one dot per question, the one on show marked | ours: not built yet. The card's top row, only when the card holds more than one question | no action: shows how many questions the card holds and which is on show; it is not pressed (chat-turn.r.question-card-top-row) | actor.lawyer, actor.legal-admin, actor.requester | pm:request-2026-11-26-templates.md "- Top: a **Back** arrow (from the second question), the question in bold, and one **step dot** per question when there is more than one." |
| screen.question-card.option | the option's label, its number from 1 to 4, and Recommended on the recommended one | ours: not built yet. One row per option, under the question; the recommended one starts selected. In a template flow an option only selects; nothing is sent until the last question (chat-turn.r.question-card-option-rows). On a review-table card (kind.review-table-card) the option picked is the answer, and once it posts it starts the flow that asked | legal-review-answer.change-from-chat or legal-review-chat.answer-which-ones or legal-review-chat.open-a-table or legal-review-column.add-first-columns-from-the-card or legal-review-column.change-from-chat or legal-review-reading.rerun-after-an-instruction or legal-review-row.add-from-chat or legal-review-row.assign-from-chat or legal-review-row.remove-from-chat or legal-review-table.start-from-found-documents or legal-review-view.change-from-chat | actor.lawyer, actor.legal-admin, actor.requester | pm:request-2026-11-26-templates.md "- Each option is a row with its label, a **Recommended** tag on the recommended one, and its number (1–4). The recommended option is selected from the start." · proto:src/template-new.js "h('span', { class: 'tpn-rec' }, 'Recommended')" |
| screen.question-card.something-else | Something else (the placeholder of a free-text row) | ours: not built yet. The last row, on every question that is not fixed choice | no action: takes the person's own words, and typing in it selects it (chat-turn.r.question-card-something-else, chat-turn.r.question-card-something-else-keeps-the-words) | actor.lawyer, actor.legal-admin, actor.requester | pm:request-2026-11-26-templates.md "a free-text row, on every question except those marked " · proto:src/template-new.js "placeholder: 'Something else'" |
| screen.question-card.skip | Skip | ours: not built yet. The footer, left of the main button, only on a question that can be skipped | chat-thread.ask | actor.lawyer, actor.legal-admin, actor.requester | pm:request-2026-11-26-templates.md "- Footer: **Skip** (only on questions that can be skipped) and the main button: **Next**, or on the last question the flow's own word" |
| screen.question-card.next | Next, or on the last question the flow's own word: Draft It in Describe, Next in Upload and Extract (conv.template-drafting.r.the-last-button-says-draft-it-or-next) | ours: not built yet. The footer's main button; on the review-table offer card (Add a <name> column?) it also starts the column offer | chat-thread.ask, legal-review-column.offer-from-a-question | actor.lawyer, actor.legal-admin, actor.requester | pm:request-2026-11-26-templates.md "- Footer: **Skip** (only on questions that can be skipped) and the main button: **Next**, or on the last question the flow's own word" · proto:src/template-new.js "last ? (s.go \|\| 'Draft It') : 'Next'" |
| screen.question-card.key | 1 to 4 pick an option, Enter moves on | ours: not built yet. Keys pressed on the keyboard, while the card is up and nobody is typing (chat-turn.r.question-card-keys) | chat-thread.ask | actor.lawyer, actor.legal-admin, actor.requester | pm:request-2026-11-26-templates.md "- Keys: 1–4 pick an option, Enter moves on, while nobody is typing." |

Skip, Next and Enter move on from one question to the next and send nothing; only on the card's last
question do they post its answers, which is the one moment each calls chat-thread.ask. Whoever may not
send in the conversation may not answer its card either: in a template's conversation that is
legal-template.start-editing-with-chat.r.who-may-send.

### The canvas

Nine rows, and they are the frame only. `ArtifactPanel.tsx` is now the frame alone, and most of
`viewers/PlaybookArtifact.tsx` is the live playbook editor: publish, clone, delete, rename, the
title menu and new clause are part-2-playbooks' and have no row here. A control earns a row on this page when what it writes is a
field of the canvas itself.

Two of the nine are drawn from two places each and are one control, not two: Close is the request
viewer's at fe:clavia/artifact/viewers/RequestDraftArtifact.tsx "onClick={close}>" and the playbook header's at fe:clavia/artifact/viewers/PlaybookArtifact.tsx "onClick={doClose}>",
and full screen is the request viewer's at fe:clavia/artifact/viewers/RequestDraftArtifact.tsx "onClick={() => setExpanded(!expanded)}" and the
playbook header's at fe:clavia/artifact/viewers/PlaybookArtifact.tsx "onClick={toggleFull}>".

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.canvas.close | Close (the aria-label and the title) | the canvas header, on both kinds | canvas.close | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/artifact/viewers/RequestDraftArtifact.tsx "onClick={close}>" |
| screen.canvas.full-screen | Full screen, or Exit full screen once it is (the aria-label and the title) | the canvas header, on both kinds, and not drawn at all on a playbook opened from a list | canvas.set-expanded | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/artifact/viewers/RequestDraftArtifact.tsx "onClick={() => setExpanded(!expanded)}" |
| screen.canvas.back | Back to Playbooks (the aria-label and the title) | top left of a playbook canvas, and only one opened from a list | canvas.close | actor.lawyer, actor.legal-admin | fe:clavia/artifact/viewers/PlaybookArtifact.tsx "onClick={doClose}>" |
| screen.canvas.edit-with-chat | Edit with chat | a playbook canvas's header, and only while it is full screen from a list. Only the owner sees it; for anyone else it is not drawn at all | chat-thread.playbook-thread, canvas.open-playbook | actor.lawyer, actor.legal-admin | fe:clavia/artifact/viewers/PlaybookArtifact.tsx "{full && canOpenChat && !renaming && (" · fe:clavia/artifact/viewers/PlaybookArtifact.tsx "onClick={editWithChat}>" |
| screen.canvas.version-history | Switch version (the aria-label), with v<n> on its face | a playbook canvas's header: beside a conversation, and on the full page for anyone but the owner, who reaches the same list from the name menu's Versions there. Drawn only once there are two versions, and never on the link page | no action: opens the version menu, whose items are screen.canvas.version-pick | actor.lawyer, actor.legal-admin | fe:clavia/artifact/viewers/PlaybookArtifact.tsx "const switcher = versions.length >= 2 && !open.published && (!full \|\| !owner)" · fe:clavia/artifact/viewers/PlaybookArtifact.tsx "setPop({ kind: 'ver', anchor: e.currentTarget })" |
| screen.canvas.version-pick | one version: v<n>, its own title, the day and time it was taken or Latest on the newest, and who wrote it | the version menu under screen.canvas.version-history, and the owner's name menu's Versions on the full page; newest first, with the one on screen marked | canvas.set-version | actor.lawyer, actor.legal-admin | fe:clavia/artifact/viewers/PlaybookArtifact.tsx "setVersion(owner && i === last ? null : i)" · fe:clavia/artifact/viewers/PlaybookArtifact.tsx "{v.by}" |
| screen.canvas.resize | Resize artifact panel (the aria-label); it shows no words | the split line between the conversation and the canvas | canvas.set-width | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/artifact/ArtifactPanel.tsx "tabIndex={0} onPointerDown={drag} />" |
| screen.canvas.escape | Escape | `event: auto`, keyboard. It answers only while a **playbook** canvas is drawn, and not while the caret is in a box or a menu is open. **A control the PM has decided to take away** (2026-10-29): Escape is to close nothing and to leave no full screen, and screen.canvas.close becomes the only way out, so that one key never does two different things (pm:answers.md "Escape closes nothing: the Close control is the only way out"). The action cell is what it reaches today; the settled answer is that it stops reaching anything | canvas.close or canvas.set-expanded | actor.lawyer, actor.legal-admin | fe:clavia/artifact/viewers/PlaybookArtifact.tsx "if (expanded && !open.fromList) setExpanded(false)" |
| screen.canvas.route-change | no words: nobody presses it | `event: auto`. It runs when the page the canvas was opened for is left | canvas.close | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/artifact/ArtifactPanel.tsx "if (o && pathname !== o.route) close()" |

screen.canvas.escape carries an `or` and not a `,`, and the difference is worth one sentence
because two other documents have it the other way. The plan of 2026-10-29 and
`prd-work/notes/canvas-writer.md` §3.2 both describe the key as writing close **and** set-expanded.
The code is an `if`/`else`, so exactly one of the two runs on any press. Which one, and under what
condition, is canvas.close.r.escape-closes-only-a-playbook and
canvas.set-expanded.r.escape-leaves-full-screen-on-a-playbook; this row only records that the cell
is a branch. Both rules are removed since 2026-11-20: the target is canvas.r.escape-answers-nothing,
and the key is to do nothing.

### The panel beside the chat and the document editor, the target

Twenty-seven rows, none built yet. They are the Chat PRD's panel (screen.output-panel) and its document editor (screen.document-editor), written from the PRD's words on 2026-11-19 (chg.2026-11-19.chat-panel-actions) so that each control has an action and a ticket. Four of them open a menu or a list and call nothing: Context, More, Export and Tag. Each row's where cell starts with `ours: not built yet`.

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.output-panel.expand | Expand, or the way back once the panel is full width | ours: not built yet. the panel's header, on every kind | canvas.lay-out-the-chat-and-the-panel | actor.lawyer, actor.legal-admin | pm:request-2026-11-18-chat-prd.md "The panel can expand to full width (chat hidden) or close." |
| screen.output-panel.close | Close | ours: not built yet. the panel's header, on every kind | canvas.lay-out-the-chat-and-the-panel | actor.lawyer, actor.legal-admin | pm:request-2026-11-18-chat-prd.md "The panel can expand to full width (chat hidden) or close." |
| screen.document-editor.context | Context | ours: not built yet. The editor's header | no action: opens the list of every playbook position and its status for this document, which chat-turn.show-tracked-changes-on-a-document.r.the-editor-says-what-every-playbook-position-did says | actor.lawyer, actor.legal-admin | pm:request-2026-11-18-chat-prd.md "R-1.6 Context menu lists every playbook position with its status for this document" |
| screen.document-editor.view-playbook-clause | View playbook clause | ours: not built yet. on each change card | canvas.open-the-clause-a-chip-cites | actor.lawyer, actor.legal-admin | pm:request-2026-11-18-chat-prd.md "(position, fallback with" |
| screen.document-editor.change-accept | Accept | ours: not built yet. on each change card | canvas.settle-a-change | actor.lawyer, actor.legal-admin | pm:request-2026-11-18-chat-prd.md "a card per change shows the edit" |
| screen.document-editor.change-reject | Reject | ours: not built yet. on each change card | canvas.settle-a-change | actor.lawyer, actor.legal-admin | pm:request-2026-11-18-chat-prd.md "a card per change shows the edit" |
| screen.document-editor.change-use-fallback | Use fallback | ours: not built yet. on a change card, inside View playbook clause, when the position has a fallback | canvas.settle-a-change | actor.lawyer, actor.legal-admin | pm:request-2026-11-18-chat-prd.md "(position, fallback with" |
| screen.document-editor.change-undo | Undo, on the folded line Accepted · §<n> · Undo | ours: not built yet. on a change card once it is accepted | canvas.settle-a-change | actor.lawyer, actor.legal-admin | pm:request-2026-11-18-chat-prd.md "Accepted cards collapse to" |
| screen.document-editor.more | More | ours: not built yet. the editor's header | no action: opens the More menu, whose items are the six rows below | actor.lawyer, actor.legal-admin | pm:request-2026-11-18-chat-prd.md "R-1.7 More menu: Accept all, Reject all, Copy clean draft, Copy issues summary, Show clean copy, Reset review." |
| screen.document-editor.more-accept-all | Accept all | ours: not built yet. the More menu | canvas.settle-every-change | actor.lawyer, actor.legal-admin | pm:request-2026-11-18-chat-prd.md "R-1.7 More menu: Accept all, Reject all, Copy clean draft, Copy issues summary, Show clean copy, Reset review." |
| screen.document-editor.more-reject-all | Reject all | ours: not built yet. the More menu | canvas.settle-every-change | actor.lawyer, actor.legal-admin | pm:request-2026-11-18-chat-prd.md "R-1.7 More menu: Accept all, Reject all, Copy clean draft, Copy issues summary, Show clean copy, Reset review." |
| screen.document-editor.more-copy-clean-draft | Copy clean draft | ours: not built yet. the More menu | canvas.copy-or-show-a-clean-copy | actor.lawyer, actor.legal-admin | pm:request-2026-11-18-chat-prd.md "R-1.7 More menu: Accept all, Reject all, Copy clean draft, Copy issues summary, Show clean copy, Reset review." |
| screen.document-editor.more-copy-issues-summary | Copy issues summary | ours: not built yet. the More menu | canvas.copy-or-show-a-clean-copy | actor.lawyer, actor.legal-admin | pm:request-2026-11-18-chat-prd.md "R-1.7 More menu: Accept all, Reject all, Copy clean draft, Copy issues summary, Show clean copy, Reset review." |
| screen.document-editor.more-show-clean-copy | Show clean copy | ours: not built yet. the More menu | canvas.copy-or-show-a-clean-copy | actor.lawyer, actor.legal-admin | pm:request-2026-11-18-chat-prd.md "R-1.7 More menu: Accept all, Reject all, Copy clean draft, Copy issues summary, Show clean copy, Reset review." |
| screen.document-editor.more-reset-review | Reset review | ours: not built yet. the More menu | canvas.settle-every-change | actor.lawyer, actor.legal-admin | pm:request-2026-11-18-chat-prd.md "R-1.7 More menu: Accept all, Reject all, Copy clean draft, Copy issues summary, Show clean copy, Reset review." |
| screen.document-editor.export | Export | ours: not built yet. the editor's header | no action: opens the Export menu, whose items are the three rows below | actor.lawyer, actor.legal-admin | pm:request-2026-11-18-chat-prd.md "R-1.8 Export: Word (tracked or clean), PDF, or Tag to an Intake request" |
| screen.document-editor.export-word-tracked | Word, with the tracked changes | ours: not built yet. the Export menu | canvas.export-a-document | actor.lawyer, actor.legal-admin | pm:request-2026-11-18-chat-prd.md "R-1.8 Export: Word (tracked or clean), PDF, or Tag to an Intake request" |
| screen.document-editor.export-word-clean | Word, clean | ours: not built yet. the Export menu | canvas.export-a-document | actor.lawyer, actor.legal-admin | pm:request-2026-11-18-chat-prd.md "R-1.8 Export: Word (tracked or clean), PDF, or Tag to an Intake request" |
| screen.document-editor.export-pdf | PDF | ours: not built yet. the Export menu | canvas.export-a-document | actor.lawyer, actor.legal-admin | pm:request-2026-11-18-chat-prd.md "R-1.8 Export: Word (tracked or clean), PDF, or Tag to an Intake request" |
| screen.document-editor.tag | Tag | ours: not built yet. the editor's header | no action: opens the searchable list of Intake requests, whose rows are screen.document-editor.tag-pick | actor.lawyer, actor.legal-admin | pm:request-2026-11-18-chat-prd.md "R-1.8 Export: Word (tracked or clean), PDF, or Tag to an Intake request" |
| screen.document-editor.tag-pick | one Intake request, with the likely matches first | ours: not built yet. the searchable list Tag opens | canvas.tag-a-document-to-a-request | actor.lawyer, actor.legal-admin | pm:request-2026-11-18-chat-prd.md "searchable list with suggested matches first" |
| screen.document-editor.show-changes | Show changes, a toggle | ours: not built yet. below the editor's header | canvas.switch-show-or-track-changes | actor.lawyer, actor.legal-admin | pm:request-2026-11-18-chat-prd.md "With Show changes on, a card per change shows the edit" |
| screen.document-editor.track-changes | Track changes, a toggle | ours: not built yet. below the editor's header | canvas.switch-show-or-track-changes | actor.lawyer, actor.legal-admin | pm:request-2026-11-18-chat-prd.md "R-1.5 The user's own edits with Track changes on appear in a second author colour (blue)" |
| screen.document-editor.proposals-apply | Apply | ours: not built yet. on each proposal card | chat-turn.show-proposals-on-a-document | actor.lawyer, actor.legal-admin | pm:request-2026-11-18-chat-prd.md "per-card Apply/Skip" |
| screen.document-editor.proposals-skip | Skip | ours: not built yet. on each proposal card | chat-turn.show-proposals-on-a-document | actor.lawyer, actor.legal-admin | pm:request-2026-11-18-chat-prd.md "per-card Apply/Skip" |
| screen.document-editor.proposals-apply-all | Apply all, in the bar N proposed changes | ours: not built yet. the bar above the proposals | chat-turn.show-proposals-on-a-document | actor.lawyer, actor.legal-admin | pm:request-2026-11-18-chat-prd.md "R-4.3 Proposals change nothing until applied." |
| screen.document-editor.proposals-skip-all | Skip all, in the bar N proposed changes | ours: not built yet. the bar above the proposals | chat-turn.show-proposals-on-a-document | actor.lawyer, actor.legal-admin | pm:request-2026-11-18-chat-prd.md "R-4.3 Proposals change nothing until applied." |

### Controls on other parts' screens

Six rows. Each starts an action of this part from a screen whose part is not written, so there is
no other page that could carry it. The template page's Create Draft is the one exception: part-3-templates
is written now, but the PM team put Use Template (section 12 of the request) with the Intake part on
2026-11-27, "as it already stands", so today's button keeps its row here, live, as on main. The where
cell names the folder the row moves to when that part is written.

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.playbooks-list-screen.open-playbook | no words: nobody presses it | other part: part-2-playbooks. `event: auto`. Opening /playbooks/:id — by a link, a reload or the list — puts that playbook in the canvas, full screen and marked as from a list | canvas.open-playbook | actor.lawyer, actor.legal-admin, actor.link-guesser | fe:clavia/screens/PlaybooksScreen.tsx "if (playbookId && !gone) openArtifact(playbookArtifact(playbookId)" |
| screen.project-page.open-playbook | the item's own name | other part: part-8-projects. One item of a project's list, when that item is a playbook | canvas.open-playbook | actor.lawyer, actor.legal-admin | fe:clavia/projects/ProjectPage.tsx "openArtifact(playbookArtifact(it.ref), { route:" |
| screen.project-page.chat | the chat's own title | other part: part-8-projects. The same item control as screen.project-page.open-playbook, taking a different branch when the item is a chat. Two ids for one button, because the two branches start two different actions | chat-thread.seed | actor.lawyer, actor.legal-admin | fe:clavia/projects/ProjectPage.tsx "if (it.type === 'chat') return openChat(" |
| screen.template-page.create-draft | Create Draft | other part: part-3-templates. The foot of one template's page, as today; the screen is the Intake part's, since Use Template is Intake's as it already stands (Hitansh Chandra, 2026-11-27) | chat-thread.seed | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/templates/use/UseTemplatePage.tsx "onClick={createDraft}" |
| screen.vault-page.ask-clavia | Ask Clavia | other part: part-6-vault. The header of one vault's page, until the Vault was taken out | no action: gone: the Vault page was taken out, and the Repository replaces it with no Ask Clavia (dec.2026-11-12.repository-replaces-vault, q.legal-repository-no-ask-clavia) | actor.lawyer, actor.legal-admin | fe:App.tsx "an old /vault or /vault/:id link opens its list" |
| screen.vault-file.ask-clavia | Ask Clavia | other part: part-6-vault. One file's row menu, and again in the quick-look footer, until the Vault was taken out | no action: gone: the Vault page was taken out, and the Repository replaces it with no Ask Clavia (dec.2026-11-12.repository-replaces-vault, q.legal-repository-no-ask-clavia) | actor.lawyer, actor.legal-admin | fe:App.tsx "an old /vault or /vault/:id link opens its list" |

The two Ask Clavia rows are kept for their ids only: both went with the Vault, and neither starts
anything now.

### Four starts the plan did not have

Recorded because the plan of 2026-10-29 is the one id list two other owners worked from, and its
§5.2 "Canvas frame | 6" is short. All four were verified. Three still have rows above:
screen.playbooks-list-screen.open-playbook, screen.project-page.open-playbook and
screen.canvas.escape. The fourth, screen.canvas.back-to-latest, went from the code on 2026-10-31
with the banner it sat in, so its row went too. `prd-work/notes/canvas-writer.md` §3.2 found
the same four independently.

### Conventions this page leans on

Two rules hold on more rows here than any one action owns, so they live in `prd/conventions/` and are
cited by id rather than repeated:
[conv.money](../conventions/money.md), which three rows cite, and
[conv.not-built-yet](../conventions/not-built-yet.md), which the stubs, the three
changes-only-the-screen controls cite, as See All did while it had no handler.

### What the PM has settled, and what was handed to the developers

Every question that touched a row on this page was answered on 2026-10-29. One answer takes controls
away, one owes a screen, one takes a key away, and four hand the choice to the developers. None of
them changes what the code does today, so no action cell here changed: this page keeps saying what
each control reaches now, and says beside it what has been settled about its future.

* **Drop it everywhere**, in every wording, until the Projects part is written. That takes
  screen.thread-screen.more-move-to-project, screen.bot-turn.more-move-to-project and the name
  menu's Add to project. Add to project is gone from the code since 2026-11-04 (LB-354), so its row
  left this index and the question's `blocks:`. The other two rows are **kept**, each marked as a
  control the PM has decided to take away, because the index still has to account for two menu
  items a person can press today.
* **A History screen is built**, its design the developers'. screen.rail.history-see-all stopped being
  an undecided dead control and became one whose screen was owed; since 2026-10-31 the screen is
  built, as screen.history-screen, and See All opens it.
* **Escape closes nothing**, and screen.canvas.close becomes the only way out.
  screen.canvas.escape keeps an action cell naming the two it reaches today, marked as a control the
  PM has decided to take away.
* **The developers' call** on four of them: the money figure, the reserved slot, the model picker, the Apps menu.
  Not one row changed — screen.thread-screen.cost, screen.bot-turn.cost-chip,
  screen.composer.model-pick, screen.composer.app-toggle and the header's empty slot all still say
  exactly what they said before the answers came in. An answer that names who will choose leaves a
  screens index with nothing to revise. Who holds each of the four is recorded on
  [conv.money](../conventions/money.md) and [conv.not-built-yet](../conventions/not-built-yet.md),
  where the rules those controls cite live, rather than here.

Two answers are not this page's to carry and are named so a reader does not go looking:
q.chat-thread-has-no-pin-unread-or-archive and q.chat-is-not-stored are answered on
[chat-thread/00-about.md](../part-1-chat/chat-thread/00-about.md).

**No rule on this page is `decided`,** because a screens index holds no rules at all. An answer that
settles behaviour lands on an action page or a conventions page; what lands here is a note on the
control's own row, so that a reader who finds the control in the app finds out in the same place
that it is going.

## Screen cases

What each screen works out for itself from what it reads. Almost everything on this surface is read
from a store in the page, so it is drawn whole and at once; the rail, the History page and the bot's
reply are the three that come in pieces.

| id | case | rule, example or reason |
|---|---|---|
| screen.home-screen.k.figures | figures | n/a: the greeting shows no number of this part's; what the agent's copilot draws on it is the platform's |
| screen.home-screen.k.before-first-answer | before-first-answer | n/a: until the agent's copilot has loaded, and while a conversation's draft is read, the screen is one circular loader in its middle, labelled Opening the chat… for a screen reader (fe:clavia/home/HomeScreen.tsx "<Suspense fallback={<PageLoader"), and after that the copilot draws its own greeting. The app's frame draws first and its own loader says the same words on New Chat's addresses, so one loader name shows throughout (dec.2026-11-29.new-chat-frame-loader-says-opening-the-chat; fe:main.tsx "interfaceLoaderLabel(window.location.pathname") |
| screen.home-screen.k.loads-in-pieces | loads-in-pieces | n/a: the copilot is the platform's and this part reads nothing for the greeting |
| screen.thread-screen.k.figures | figures | chat-turn.r.the-cost-is-worked-out-from-the-length-of-the-answer |
| screen.thread-screen.k.before-first-answer | before-first-answer | n/a: a conversation of the chat store is in the page and is drawn at once, and a handle the store does not hold shows `No conversation here. It may have been deleted.` at once. A playbook's conversation is the agent's, and draws one circular loader, labelled Opening this chat… for a screen reader, until its thread has loaded (fe:clavia/chat/ThreadScreen.tsx "<Suspense fallback={<PageLoader") |
| screen.thread-screen.k.loads-in-pieces | loads-in-pieces | n/a: a conversation of the chat store is one list in the page and is drawn whole. A playbook's conversation is the agent's and reads its older turns as the top of the thread comes near, which this book does not describe yet (prd-work/findings.md) |
| screen.rail.k.figures | figures | n/a: the rail counts and totals nothing, and since 2026-10-31 its rows show no time (chat-thread.r.a-chats-age-is-said-short); its one cap is the twenty of chat-thread.r.history-lists-only-the-agents-conversations |
| screen.rail.k.before-first-answer | before-first-answer | chat-thread.x.history-lists-only-the-agents-conversations |
| screen.rail.k.loads-in-pieces | loads-in-pieces | chat-thread.r.history-lists-only-the-agents-conversations |
| screen.rail.k.partly-loaded | partly-loaded | n/a: History draws no row until both lists and their playbooks have been read; the Pinned section shows as soon as its own list answers |
| screen.rail.k.piece-fails | piece-fails | n/a: when the recent list fails, History shows no rows and no empty line, and the Pinned section still shows if its own list answered |
| screen.rail.k.direct-link | direct-link | chat-thread.r.the-lists-are-read-again |
| screen.rail.k.filter-cleared | filter-cleared | n/a: the rail has no filter |
| screen.login.k.figures | figures | n/a: the sign-in page shows no number |
| screen.login.k.before-first-answer | before-first-answer | n/a: until the platform says which ways in the app has, the right half is one spinning circle labelled Loading, and the brand is drawn at once |
| screen.login.k.loads-in-pieces | loads-in-pieces | n/a: one read, the app's sign-in providers, decides the whole card |
| screen.login.k.speed | speed | n/a: no load target is set for the sign-in page; it makes one read before it draws its card |
| screen.login.k.how-records-open | how-records-open | n/a: the page names no record |
| screen.login.k.keyboard | keyboard | n/a: the page has boxes and buttons only, no menu, popover, grid or list; Tab moves through them and Enter presses Continue |
| screen.login.k.where-items-show | where-items-show | n/a: the page shows no list of items; each single sign-on provider is one button, in the order the platform gives them |
| screen.login.k.dialogs | dialogs | n/a: the page opens no dialog of its own; inside the Word pane a single sign-on provider opens in Office's own dialog |
| screen.login.k.reason-after-view-switch | reason-after-view-switch | n/a: turning the card to another view, with Login via Username or ← Back to login, clears the reason a refused sign-in showed, so a password refusal never stays over the single sign-on buttons; ← Back to login is off while a sign-in runs, so a refusal always lands on the view that made the try (dec.2026-11-14.login-reason-clears-on-view-switch) |
| screen.login.k.boxes-open-while-signing-in | boxes-open-while-signing-in | n/a: while a sign-in runs the Username and Password boxes are off, as the PM's artifact draws them, and they are on again with what was typed when it ends; after a refusal the cursor is in the Password box, or the Username box on the one-time-code view (dec.2026-11-14.login-boxes-off-while-signing-in) |
| screen.login.k.word-dialog-refusal | word-dialog-refusal | n/a: the sign-in dialog Word opens draws only the card, with no brand half, so its spinner and any reason are in view at the dialog's size (dec.2026-11-14.word-dialog-shows-only-the-card) |
| screen.forgot-password.k.figures | figures | n/a: the page shows no number |
| screen.forgot-password.k.before-first-answer | before-first-answer | n/a: the page reads nothing before it is drawn |
| screen.forgot-password.k.loads-in-pieces | loads-in-pieces | n/a: the page reads nothing |
| screen.forgot-password.k.speed | speed | n/a: the page makes no read when it opens |
| screen.forgot-password.k.how-records-open | how-records-open | n/a: the page names no record |
| screen.forgot-password.k.keyboard | keyboard | n/a: one box and buttons, no menu, popover, grid or list |
| screen.forgot-password.k.where-items-show | where-items-show | n/a: the page shows no list of items |
| screen.forgot-password.k.dialogs | dialogs | n/a: the page opens no dialog; Check your email replaces the card in place |
| screen.forgot-password.k.reason-while-typing | reason-while-typing | n/a: on screen.forgot-password and screen.update-password, typing in a box clears the reason a refused call showed, as on the sign-in card; it clears only a reason already shown, never a call still running (dec.2026-11-14.reset-pages-reason-clears-on-typing) |
| screen.update-password.k.figures | figures | n/a: the page shows no number; the app's own password policy decides which rules Submit checks, and the page does not list them (q.update-password-rule-lines) |
| screen.update-password.k.before-first-answer | before-first-answer | n/a: the card is drawn at once, and Submit stays off until the app's password policy has been read |
| screen.update-password.k.loads-in-pieces | loads-in-pieces | n/a: one read, the app's password policy, decides which rules Submit checks and the notes line under the boxes |
| screen.update-password.k.speed | speed | n/a: no load target is set; the page makes one read when it opens |
| screen.update-password.k.how-records-open | how-records-open | n/a: the page names no record |
| screen.update-password.k.keyboard | keyboard | n/a: two boxes and buttons, no menu, popover, grid or list |
| screen.update-password.k.where-items-show | where-items-show | n/a: nothing is listed under the two boxes, only the policy's notes line when it has any (q.update-password-rule-lines). Until Atlas LB-868 the policy's rules sat there in the policy's order, with Both passwords match last |
| screen.update-password.k.dialogs | dialogs | n/a: the page opens no dialog |
| screen.composer.k.figures | figures | chat-thread.ask.r.the-apps-menu-connects-nothing |
| screen.composer.k.before-first-answer | before-first-answer | n/a: the box reads nothing before it is drawn; its menus are lists written into the code |
| screen.composer.k.loads-in-pieces | loads-in-pieces | n/a: the box reads nothing |
| screen.title.k.figures | figures | n/a: the name shows no number |
| screen.title.k.before-first-answer | before-first-answer | n/a: a conversation of the chat store carries its name in the page, so it is drawn at once |
| screen.title.k.loads-in-pieces | loads-in-pieces | n/a: one name, read with the conversation |
| screen.rename-chat.k.figures | figures | n/a: the dialog shows no number |
| screen.rename-chat.k.before-first-answer | before-first-answer | n/a: the dialog opens filled with the name already on screen and reads nothing |
| screen.rename-chat.k.loads-in-pieces | loads-in-pieces | n/a: the dialog reads nothing |
| screen.delete-chat.k.figures | figures | n/a: the question shows no number |
| screen.delete-chat.k.before-first-answer | before-first-answer | n/a: the question is written into the code and reads nothing |
| screen.delete-chat.k.loads-in-pieces | loads-in-pieces | n/a: the question reads nothing |
| screen.history-screen.k.figures | figures | chat-thread.r.a-chats-age-is-said-short |
| screen.history-screen.k.before-first-answer | before-first-answer | chat-thread.r.the-history-page-says-what-it-is-waiting-for |
| screen.history-screen.k.loads-in-pieces | loads-in-pieces | chat-thread.r.the-history-page-reads-thirty-at-a-time |
| screen.history-screen.k.partly-loaded | partly-loaded | chat-thread.r.the-history-page-reads-thirty-at-a-time |
| screen.history-screen.k.piece-fails | piece-fails | chat-thread.r.the-history-page-says-what-it-is-waiting-for |
| screen.history-screen.k.direct-link | direct-link | chat-thread.r.the-history-page-sorts-four-ways |
| screen.history-screen.k.filter-cleared | filter-cleared | chat-thread.r.the-history-page-search |
| screen.user-turn.k.figures | figures | n/a: a message you sent shows no number |
| screen.user-turn.k.before-first-answer | before-first-answer | n/a: the bubble is your own words, in the page before it is drawn |
| screen.user-turn.k.loads-in-pieces | loads-in-pieces | n/a: one bubble, drawn whole |
| screen.bot-turn.k.figures | figures | chat-turn.r.the-cost-is-worked-out-from-the-length-of-the-answer |
| screen.bot-turn.k.before-first-answer | before-first-answer | chat-thread.ask.r.appends-and-runs |
| screen.bot-turn.k.loads-in-pieces | loads-in-pieces | chat-thread.ask.r.the-pace-is-a-display-decision |
| screen.bot-turn.k.partly-loaded | partly-loaded | n/a: the steps out so far show in the folded trace, and the answer text shows only once every step has landed |
| screen.bot-turn.k.piece-fails | piece-fails | n/a: the written reply reads nothing, so no piece can fail; in a playbook's conversation a failed save shows as not saved on the step and in the answer |
| screen.bot-turn.k.direct-link | direct-link | n/a: a reply has no address of its own; opening its conversation by its address draws every finished reply whole |
| screen.bot-turn.k.filter-cleared | filter-cleared | n/a: a reply has no filter |
| screen.trace.k.figures | figures | chat-turn.r.a-step-counts-its-own-results |
| screen.trace.k.before-first-answer | before-first-answer | chat-thread.ask.r.appends-and-runs |
| screen.trace.k.loads-in-pieces | loads-in-pieces | chat-thread.ask.r.the-pace-is-a-display-decision |
| screen.trace.k.partly-loaded | partly-loaded | n/a: each step shows as it goes out, marked as running, and the head names what is still being done |
| screen.trace.k.piece-fails | piece-fails | n/a: a step reads nothing, so no step can fail; in a playbook's conversation a failed save shows as not saved on the step |
| screen.trace.k.direct-link | direct-link | n/a: the trace has no address of its own; a finished reply's steps are drawn all at once and do not play in again |
| screen.trace.k.filter-cleared | filter-cleared | n/a: the trace has no filter |
| screen.question-card.k.figures | figures | chat-turn.r.question-card-top-row |
| screen.question-card.k.before-first-answer | before-first-answer | n/a: the card reads nothing; it rises with its questions already in Clavia's turn, and before that turn lands the working steps show instead (chat-turn.r.a-failed-step-offers-try-again for one that fails) |
| screen.question-card.k.loads-in-pieces | loads-in-pieces | n/a: the card is drawn whole from one turn, all its questions at once, and shows them one at a time (chat-turn.r.question-card-one-question-at-a-time) |
| screen.question-card.k.speed | speed | n/a: the card makes no read of its own, and no load target is written for part-1 |
| screen.question-card.k.how-records-open | how-records-open | n/a: the card names no record; its questions and options are words |
| screen.question-card.k.where-items-show | where-items-show | chat-turn.r.question-card-option-rows |
| screen.question-card.k.keyboard | keyboard | chat-turn.r.question-card-keys |
| screen.question-card.k.dialogs | dialogs | n/a: the card opens no dialog; it is itself drawn in place over the foot of the conversation, and goes once its answers are posted |
| screen.question-card.k.after-a-reload | after-a-reload | chat-turn.r.question-card-back-keeps-the-answer |
| screen.output-panel.k.figures | figures | n/a: the panel's frame shows no number; each output's own figures are its own action's |
| screen.output-panel.k.before-first-answer | before-first-answer | q.canvas-what-a-reload-keeps |
| screen.output-panel.k.loads-in-pieces | loads-in-pieces | n/a: not built yet; what it reads is the output's own record, by the id its card holds (chat-turn.show-an-output-beside-the-chat.r.an-output-opens-in-the-wrapped-viewer-in-clavias-chat) |
| screen.document-editor.k.figures | figures | q.canvas-what-context-shows-for-each-kind |
| screen.document-editor.k.before-first-answer | before-first-answer | q.canvas-what-a-reload-keeps |
| screen.document-editor.k.loads-in-pieces | loads-in-pieces | n/a: not built yet; what it reads is the output's own record, by the id its card holds (chat-turn.show-an-output-beside-the-chat.r.an-output-opens-in-the-wrapped-viewer-in-clavias-chat) |
| screen.output-panel.k.speed | speed | n/a: not built yet, and no target is written for part-1 (feat.chat-canvas, 5. Targets) |
| screen.output-panel.k.how-records-open | how-records-open | canvas.open-an-output-from-its-card.r.each-card-reopens-its-own-output |
| screen.output-panel.k.where-items-show | where-items-show | canvas.lay-out-the-chat-and-the-panel.r.the-chat-narrows-and-the-panel-takes-the-rest |
| screen.output-panel.k.keyboard | keyboard | q.chat-turn-an-output-card-opens-and-closes-its-output |
| screen.output-panel.k.dialogs | dialogs | n/a: the panel opens no dialog over the screen; Close and Expand act at once |
| screen.document-editor.k.speed | speed | n/a: not built yet, and no target is written for part-1 (feat.chat-canvas, 5. Targets) |
| screen.document-editor.k.how-records-open | how-records-open | canvas.open-an-output-from-its-card.r.each-card-reopens-its-own-output |
| screen.document-editor.k.where-items-show | where-items-show | canvas.lay-out-the-chat-and-the-panel.r.the-chat-narrows-and-the-panel-takes-the-rest |
| screen.document-editor.k.keyboard | keyboard | q.chat-turn-an-output-card-opens-and-closes-its-output |
| screen.document-editor.k.dialogs | dialogs | q.canvas-the-export-dialog-keys-and-states |
| screen.canvas.k.figures | figures | n/a: the frame shows no number of its own; the version on a playbook's face is the playbook editor's, part-2-playbooks' |
| screen.canvas.k.before-first-answer | before-first-answer | n/a: while a kind's viewer is loading the panel reads Opening…, or, for a playbook, shows its own frame — the bar, the clause index and the sheet — in grey with "Opening the playbook…" on the sheet, drawn the same at every wait so hand-over to the next reads as one, with no fade-in of the frame or of the playbook drawn over it (obj-lb-playbook.r.a-link-opens-one-playbook; fe:clavia/artifact/ArtifactViewer.tsx "Opening…"), and what the viewer then reads is its own kind's |
| screen.canvas.k.loads-in-pieces | loads-in-pieces | n/a: the frame reads nothing; each viewer's reads belong to the part that owns its kind |
| screen.project-page.k.figures | figures | n/a: a stub of part-8-projects, which is not written; no person reaches the page this phase, because Projects is hidden |
| screen.project-page.k.before-first-answer | before-first-answer | n/a: a stub of part-8-projects, which is not written. The page reads its project from a store in the browser, and its playbooks, contracts and clause counts from the server; what it shows while those load is not written, and no person reaches it this phase |
| screen.project-page.k.loads-in-pieces | loads-in-pieces | n/a: a stub of part-8-projects, which is not written. Its playbooks, contracts and clause counts come from the server, and how they load is part-8's to write; no person reaches the page this phase |
| screen.project-page.k.speed | speed | n/a: a stub of part-8-projects, hidden this phase, and no target is written for it |
| screen.project-page.k.how-records-open | how-records-open | n/a: a stub of part-8-projects; what its items open is screen.project-page.open-playbook and screen.project-page.chat, and no person reaches them this phase |
| screen.project-page.k.where-items-show | where-items-show | n/a: a stub of part-8-projects, which is not written, so where its items sit is not written either |
| screen.project-page.k.keyboard | keyboard | n/a: a stub of part-8-projects, which is hidden this phase and not written |
| screen.project-page.k.dialogs | dialogs | n/a: a stub of part-8-projects; the book writes no dialog for it, and no person reaches it this phase |
