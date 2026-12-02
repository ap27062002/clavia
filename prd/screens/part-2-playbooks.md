---
id: book.screens-part-2-playbooks
kind: screens
title: Screens index: Playbooks
status: draft
---

# Screens index: Playbooks

Every control on the Playbooks screens, with the action it calls. Find the words you see in the
app, then follow the action id. A control that calls nothing says why. Behaviour is never written
here; it is on the action page, or on the page of the thing the screen reads.

The Playbooks part's route is `/playbooks`
(fe:clavia/screens/PlaybooksScreen.tsx "<Route index element={<PlaybooksListScreen />} />").
A playbook opened from the list takes the window over the list, inside the canvas. The canvas frame
and its header controls belong to part 1 and are cited here, never defined again:
screen.canvas.edit-with-chat, screen.canvas.version-history, screen.canvas.close,
screen.canvas.full-screen, screen.canvas.back, screen.canvas.escape, and
screen.playbooks-list-screen.open-playbook (the address /playbooks/:id), all on
[part-1-chat.md](part-1-chat.md). The canvas answers no Escape (canvas.r.escape-answers-nothing).

**Three kinds of row.** Most rows are controls the code has today. Rows marked **not built** are
controls the PM asked for that the code does not draw yet; each cites its PM answer, so an `ours:
no-code-yet` action page has a start. The Share dialog, which the PM first decided to remove
(pm:answers.md "one Publish dialog that also decides who can view, and no Unpublish"), is kept as a
second place to choose who can view, opened from a list row's Share (pm:answers.md "keep a separate Share dialog too").

**A gone linked thing.** Every person, playbook, version and clause these screens show follows
conv.deleted-link.r.a-deleted-link-reads-as-deleted, and a person the users lookup gives no name
reads "Unknown user" (conv.deleted-link.r.a-person-with-no-name-reads-unknown-user): a person who is gone, a builder account and a failed names read alike,
never a raw id. While the names load the person shows no name text
(conv.deleted-link.r.a-name-still-loading-shows-no-name). This holds on every screen below and is not
repeated under each one (LB-291).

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
| screen.chat-habits.turn-off | the switch on a habit line | [answers/chat-thread-read-my-habits.md](../answers/chat-thread-read-my-habits.md) |
| screen.chat-question-card.key | 1 to 9 answer on the row of that number | [answers/chat-thread-ask.md](../answers/chat-thread-ask.md) |
| screen.chat-question-card.option | the option's label, its number key and one line of what follows from it | [answers/chat-thread-ask.md](../answers/chat-thread-ask.md) or [answers/chat-thread-update-a-request-from-chat.md](../answers/chat-thread-update-a-request-from-chat.md) |
| screen.composer.add | Add files (the tooltip; the control is a + with no label); until Atlas LB-1562 the tooltip said Add (pm:answers.md "the + reads Add files and the @ control reads Add context") | [answers/chat-thread-attach-context.md](../answers/chat-thread-attach-context.md) |
| screen.composer.at-menu | @ typed at the start of a word: a menu at the cursor with headings Playbooks, Templates, Review tables and Artifacts, two items each, newest first, the typed words as a search line, and View all at its foot; no Web; no people in the New Chat box, where Clavia's agent answers, and the thread's people first in every other chat box | [answers/chat-thread-tag-in-an-ask.md](../answers/chat-thread-tag-in-an-ask.md) |
| screen.composer.create-document | Document, with its kind's mark | [answers/chat-thread-attach-context.md](../answers/chat-thread-attach-context.md) |
| screen.composer.create-presentation | Presentation, with its kind's mark | [answers/chat-thread-attach-context.md](../answers/chat-thread-attach-context.md) |
| screen.composer.create-sheet | Sheet, with its kind's mark | [answers/chat-thread-attach-context.md](../answers/chat-thread-attach-context.md) |
| screen.composer.dictate | Dictate (the tooltip; the control is a mic with no label); while it listens it gives way to screen.composer.dictate-cancel and screen.composer.dictate-accept, and the box's empty line reads Listening... A recording that cannot start shows a popover by it: Microphone access is blocked, No microphone found, Your microphone isn't available or Dictation is having trouble connecting (chat-thread.dictate-an-ask.r.a-recording-that-cannot-start-says-why). Not drawn in a browser with no speech service. From 2026-11-30 until 2026-12-01 it was drawn on no bar (pm:answers.md "off for now"); the PRD's green Stop toggle was never built | [answers/chat-thread-dictate-an-ask.md](../answers/chat-thread-dictate-an-ask.md) |
| screen.composer.enter | Enter, without Shift | [answers/chat-thread-ask.md](../answers/chat-thread-ask.md) |
| screen.composer.improve | Improve Prompt (the tooltip; the control is a pencil with no label), never disabled, and Cmd+J does the same | [answers/chat-thread-improve-an-ask.md](../answers/chat-thread-improve-an-ask.md) |
| screen.composer.model-choice | Auto with Picks the right one for each request, then each model the workspace has turned on, with its name and description; a tick on the current one | [answers/chat-thread-pick-a-model.md](../answers/chat-thread-pick-a-model.md) |
| screen.composer.model-chooser | the current choice's name, Auto to begin with, and a chevron (proto:chat-input-v1/chat-input.html "mdl2n") | [answers/chat-thread-pick-a-model.md](../answers/chat-thread-pick-a-model.md) |
| screen.composer.prompt-delete | Delete “<name>”?, its body, Cancel (focused) and a red Delete prompt | [answers/chat-thread-use-the-prompt-library.md](../answers/chat-thread-use-the-prompt-library.md) |
| screen.composer.prompt-people | Restricted (the title), Add people by name or email, WHO HAS ACCESS with the owner's row first and each person by name and email, and Only you can use this prompt for now. Add the people who should have it. while nobody is added | [answers/chat-thread-use-the-prompt-library.md](../answers/chat-thread-use-the-prompt-library.md) |
| screen.composer.prompt-row | one prompt's name on one line, pinned rows above a hairline; a pinned row always shows its pin, filled, at its right, with the room for it held, and edit, delete and pin show on the row the pointer is on, the row the keyboard is inside and the row the keyboard has moved to (proto:chat-input-v1/chat-input.html "#plmenu .pr:hover .acts,#plmenu .pr.k .acts{visibility:visible}") | [answers/chat-thread-use-the-prompt-library.md](../answers/chat-thread-use-the-prompt-library.md) |
| screen.composer.prompt-save | New prompt or Edit prompt (the title), Name, the prompt box with Write with AI or Edit with AI, Cancel, and Create or Save, greyed until the Name holds text | [answers/chat-thread-use-the-prompt-library.md](../answers/chat-thread-use-the-prompt-library.md) |
| screen.composer.prompt-share | Only me ⌄ (the scope and a chevron), then Who can use this prompt? with Only me, Restricted and Everyone at <the workspace> | [answers/chat-thread-use-the-prompt-library.md](../answers/chat-thread-use-the-prompt-library.md) |
| screen.composer.prompts | Prompts ⌄, plain words with a chevron, under the box (proto:chat-input-v1/chat-input.html "Search prompts" is its list's search); on the docked line it keeps its mark | [answers/chat-thread-use-the-prompt-library.md](../answers/chat-thread-use-the-prompt-library.md) |
| screen.composer.repository-row | Add from Repository | [answers/chat-thread-attach-context.md](../answers/chat-thread-attach-context.md) |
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
| screen.list-card.apply | the counting button, in the words of the job: Use 5 values, Run 6 documents, Use 13 passages | [answers/chat-thread-ask.md](../answers/chat-thread-ask.md) |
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
| screen.review-add-files-menu.dropbox | Dropbox; with no company connection the item is off, reading Connect Dropbox in Settings | [answers/legal-review-row-add-from-a-folder-service.md](../answers/legal-review-row-add-from-a-folder-service.md) |
| screen.review-add-files-menu.google-drive | Google Drive; with no company connection the item is off, reading Connect Google Drive in Settings, its hover saying the platform team connects it until Settings can | [answers/legal-review-row-add-from-a-folder-service.md](../answers/legal-review-row-add-from-a-folder-service.md) |
| screen.review-add-files-menu.onedrive | OneDrive; with no company connection the item is off, reading Connect OneDrive in Settings | [answers/legal-review-row-add-from-a-folder-service.md](../answers/legal-review-row-add-from-a-folder-service.md) |
| screen.review-add-files-menu.sharepoint | SharePoint; with no company connection the item is off, reading Connect SharePoint in Settings, its hover saying the platform team connects it until Settings can | [answers/legal-review-row-add-from-a-folder-service.md](../answers/legal-review-row-add-from-a-folder-service.md) |
| screen.review-add-files-menu.upload-files | Upload files | [answers/legal-review-row-add-from-the-computer.md](../answers/legal-review-row-add-from-the-computer.md) |
| screen.review-add-files-menu.upload-folder | Upload folder | [answers/legal-review-row-add-from-the-computer.md](../answers/legal-review-row-add-from-the-computer.md) |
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
| screen.review-column-menu.hide | Hide column | [answers/legal-review-view-hide-column.md](../answers/legal-review-view-hide-column.md) |
| screen.review-column-menu.remove | Delete column, on a column not in preview; it deletes the column at once, with Undo | [answers/legal-review-column-remove.md](../answers/legal-review-column-remove.md) |
| screen.review-column-menu.remove-preview | Delete column, on a preview column; it removes the preview at once (Removed the preview of <name>) | [answers/legal-review-column-discard-preview.md](../answers/legal-review-column-discard-preview.md) |
| screen.review-column-menu.rerun-column | Run again | [answers/legal-review-reading-rerun.md](../answers/legal-review-reading-rerun.md) |
| screen.review-column-menu.show-hidden | Show hidden columns (N) | [answers/legal-review-view-show-column.md](../answers/legal-review-view-show-column.md) |
| screen.review-column-menu.sort-ascending | Sort A to Z | [answers/legal-review-view-sort.md](../answers/legal-review-view-sort.md) |
| screen.review-column-menu.sort-descending | Sort Z to A | [answers/legal-review-view-sort.md](../answers/legal-review-view-sort.md) |
| screen.review-column-menu.verify-all-in-this-column | Verify all in this column; off while no answer is left that it can verify | [answers/legal-review-answer-verify-all-in-a-column.md](../answers/legal-review-answer-verify-all-in-a-column.md) |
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
| screen.review-proposed-columns.build | Build table and answer, with N documents · N columns beside it; off while no document is ticked | [answers/legal-review-table-start-from-a-question.md](../answers/legal-review-table-start-from-a-question.md) |
| screen.review-question-page.example | an example question to start from | [answers/legal-review-chat-send-from-the-question-page.md](../answers/legal-review-chat-send-from-the-question-page.md) |
| screen.review-question-page.send | Send | [answers/legal-review-chat-send-from-the-question-page.md](../answers/legal-review-chat-send-from-the-question-page.md) |
| screen.review-rename-dialog.rename | Rename, or Enter | [answers/legal-review-table-rename.md](../answers/legal-review-table-rename.md) |
| screen.review-repository-picker.add | Add N rows, off with nothing ticked or when the table would go over 10,000 | [answers/legal-review-row-add-from-the-repository.md](../answers/legal-review-row-add-from-the-repository.md) |
| screen.review-save-template-dialog.save | Save template, or Enter | [answers/legal-review-template-create.md](../answers/legal-review-template-create.md) |
| screen.review-selection-bar.remove | Remove from table; it acts at once, with Undo | [answers/legal-review-row-remove.md](../answers/legal-review-row-remove.md) |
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
| screen.review-table.progress-comments | N comments, counting answers with open threads | [answers/legal-review-view-filter.md](../answers/legal-review-view-filter.md) |
| screen.review-table.progress-flagged | N flagged | [answers/legal-review-view-filter.md](../answers/legal-review-view-filter.md) |
| screen.review-table.progress-need-review | N need review | [answers/legal-review-view-filter.md](../answers/legal-review-view-filter.md) |
| screen.review-table.progress-verified | N verified | [answers/legal-review-view-filter.md](../answers/legal-review-view-filter.md) |
| screen.review-table.row-remove | Remove from table; it acts at once, with Undo | [answers/legal-review-row-remove.md](../answers/legal-review-row-remove.md) |
| screen.review-table.row-rerun | Re-run row | [answers/legal-review-reading-rerun.md](../answers/legal-review-reading-rerun.md) |
| screen.review-table.run-under-preview | Run (Read the other N documents for <name>) | [answers/legal-review-column-run-preview.md](../answers/legal-review-column-run-preview.md) |
| screen.review-table.show-all | Show all | [answers/legal-review-view-show-column.md](../answers/legal-review-view-show-column.md) |
| screen.review-table.sync | Sync N new documents, or Sync N changed documents when only changed files wait | [answers/legal-review-row-add-from-watched-folders.md](../answers/legal-review-row-add-from-watched-folders.md) or [answers/legal-review-reading-update-changed-files.md](../answers/legal-review-reading-update-changed-files.md) |
| screen.review-table.wrap-text | Wrap text | [answers/legal-review-view-set-wrap.md](../answers/legal-review-view-set-wrap.md) |
| screen.review-tables-list.row-archive | Archive | [answers/legal-review-table-archive.md](../answers/legal-review-table-archive.md) |
| screen.review-tables-list.row-duplicate | Duplicate | [answers/legal-review-table-duplicate.md](../answers/legal-review-table-duplicate.md) |
| screen.review-tables-list.row-edit-with-chat | Edit with Chat | [answers/legal-review-chat-open-a-table.md](../answers/legal-review-chat-open-a-table.md) |
| screen.review-tables-list.row-mark-new | 3 new, beside the name (hover: New files in the folders this table uses since it was last updated) | [answers/legal-review-chat-open-a-table.md](../answers/legal-review-chat-open-a-table.md) |
| screen.review-tables-list.row-open | a row of the list (not its ⋯ or a new or changed mark), or Enter on a focused row | [answers/legal-review-chat-open-a-table.md](../answers/legal-review-chat-open-a-table.md) |
| screen.review-tables-list.row-open-item | Open | [answers/legal-review-chat-open-a-table.md](../answers/legal-review-chat-open-a-table.md) |
| screen.review-tables-list.row-restore | Restore | [answers/legal-review-table-restore.md](../answers/legal-review-table-restore.md) |
| screen.review-template-picker.add-columns | Add columns, off with no field ticked | [answers/legal-review-column-add-from-templates.md](../answers/legal-review-column-add-from-templates.md) |
| screen.review-toast.open | Open, in <table> is ready. | [answers/legal-review-chat-open-a-table.md](../answers/legal-review-chat-open-a-table.md) |
| screen.review-toast.undo | Undo | [answers/legal-review-answer-verify.md](../answers/legal-review-answer-verify.md) or [answers/legal-review-answer-unverify.md](../answers/legal-review-answer-unverify.md) or [answers/legal-review-answer-edit.md](../answers/legal-review-answer-edit.md) or [answers/legal-review-answer-choose-an-answer.md](../answers/legal-review-answer-choose-an-answer.md) or [answers/legal-review-answer-restore.md](../answers/legal-review-answer-restore.md) or [answers/legal-review-answer-verify-all.md](../answers/legal-review-answer-verify-all.md) or [answers/legal-review-answer-verify-all-in-a-column.md](../answers/legal-review-answer-verify-all-in-a-column.md) or [answers/legal-review-answer-change-from-chat.md](../answers/legal-review-answer-change-from-chat.md) or [answers/legal-review-answer-reread.md](../answers/legal-review-answer-reread.md) or [answers/legal-review-answer-accept-rerun.md](../answers/legal-review-answer-accept-rerun.md) or [answers/legal-review-row-remove.md](../answers/legal-review-row-remove.md) or [answers/legal-review-row-remove-from-chat.md](../answers/legal-review-row-remove-from-chat.md) or [answers/legal-review-row-assign.md](../answers/legal-review-row-assign.md) or [answers/legal-review-row-assign-from-chat.md](../answers/legal-review-row-assign-from-chat.md) or [answers/legal-review-row-unassign.md](../answers/legal-review-row-unassign.md) or [answers/legal-review-column-remove.md](../answers/legal-review-column-remove.md) or [answers/legal-review-column-add-first-columns-from-the-request.md](../answers/legal-review-column-add-first-columns-from-the-request.md) or [answers/legal-review-column-add-first-columns-from-the-card.md](../answers/legal-review-column-add-first-columns-from-the-card.md) or [answers/legal-review-column-add-from-chat.md](../answers/legal-review-column-add-from-chat.md) or [answers/legal-review-column-change-from-chat.md](../answers/legal-review-column-change-from-chat.md) or [answers/legal-review-view-hide-column.md](../answers/legal-review-view-hide-column.md) or [answers/legal-review-view-change-from-chat.md](../answers/legal-review-view-change-from-chat.md) or [answers/legal-review-comment-resolve.md](../answers/legal-review-comment-resolve.md) or [answers/legal-review-comment-reopen.md](../answers/legal-review-comment-reopen.md) or [answers/legal-review-comment-delete.md](../answers/legal-review-comment-delete.md) or [answers/legal-review-table-archive.md](../answers/legal-review-table-archive.md) or [answers/legal-review-table-rename.md](../answers/legal-review-table-rename.md) or [answers/legal-review-template-create.md](../answers/legal-review-template-create.md) |
| screen.settings.deck-template | Deck template, the name of the PowerPoint file set, and Upload .pptx; who may press it waits on q.chat-turn-upload-the-deck-template-who-and-where | [answers/chat-turn-upload-the-deck-template.md](../answers/chat-turn-upload-the-deck-template.md) |
| screen.settings.general-call-me | What should Clavia call you?, a box holding the saved name, or the platform username when none is saved; Enter preferred name when empty | [answers/ai-agent-user-setting-save-profile-field.md](../answers/ai-agent-user-setting-save-profile-field.md) |
| screen.settings.general-company-name | Company name, a box holding the company name the environment's settings row holds; Enter company name when empty. Greyed and disabled, with a not-allowed pointer, for anyone who is not a legal admin | [answers/legal-intake-settings-save-company.md](../answers/legal-intake-settings-save-company.md) |
| screen.settings.general-full-name | Full Name, a box holding the saved full name, or the platform username when none is saved; Enter  full name when empty | [answers/ai-agent-user-setting-save-profile-field.md](../answers/ai-agent-user-setting-save-profile-field.md) |
| screen.settings.general-instructions | Instructions for Clavia, with Clavia will keep these instructions in mind across all chats under it, and a box holding the saved instructions | [answers/ai-agent-user-setting-save-profile-field.md](../answers/ai-agent-user-setting-save-profile-field.md) |
| screen.settings.get-app-add-in | Download, on the Add-In card | [answers/office-add-in-download-file.md](../answers/office-add-in-download-file.md) |
| screen.settings.get-app-install | Install | [answers/ai-agent-user-setting-install-app.md](../answers/ai-agent-user-setting-install-app.md) |
| screen.settings.get-app-remove | Installed with a tick, and Remove | [answers/ai-agent-user-setting-install-app.md](../answers/ai-agent-user-setting-install-app.md) |
| screen.settings.menu-item | ‹ Back to app; Search settings; Notifications; Connections › Plugins with the count of live plugins; Apps › Get App & Extension; General, Connectors and Skills in their own groups; the person's initials and name at the foot | [answers/ai-agent-user-setting-open-settings.md](../answers/ai-agent-user-setting-open-settings.md) |
| screen.settings.notifications-send-at | a clock, Send at, and the time, 9:00 AM at first; its list of the 24 hours, 7 at a time, the picked one ticked; greyed while no live kind has the digest on | [answers/ai-agent-user-setting-set-digest-time.md](../answers/ai-agent-user-setting-set-digest-time.md) |
| screen.settings.notifications-switch | a switch on each of the rows Slack, Microsoft Teams, Gmail and Outlook, each with its logo and name, under each of the two notifications; a row with no live plugin greyed, with Disconnected by your admin and its switch off and disabled | [answers/ai-agent-user-setting-set-digest-time.md](../answers/ai-agent-user-setting-set-digest-time.md) |
| screen.settings.plugin-directory-add | +, on each row of the directory | [answers/legal-plugin-add.md](../answers/legal-plugin-add.md) |
| screen.settings.plugin-page-always-cc | Intake inbox; the mailbox as a chip; Always CC; Select people or Add more; + Add custom email; the summary line | [answers/legal-plugin-set-always-cc.md](../answers/legal-plugin-set-always-cc.md) |
| screen.settings.plugin-page-channel-picker | chips with ×, a checkbox list of channels, + Add another channel | [answers/legal-plugin-set-reach.md](../answers/legal-plugin-set-reach.md) |
| screen.settings.plugin-page-description | Description | [answers/legal-plugin-edit-details.md](../answers/legal-plugin-edit-details.md) |
| screen.settings.plugin-page-disconnect | Disconnect, then the dialog Disconnect {Plugin name}? with Cancel and Disconnect | [answers/legal-intake-settings-disconnect-channel.md](../answers/legal-intake-settings-disconnect-channel.md) |
| screen.settings.plugin-page-display-name | Display name | [answers/legal-plugin-edit-details.md](../answers/legal-plugin-edit-details.md) |
| screen.settings.plugin-page-re-authorize | Re-authorize, primary | [answers/legal-plugin-re-authorize.md](../answers/legal-plugin-re-authorize.md) |
| screen.settings.plugin-page-reach-switch | How people reach Clavia; Direct messages, @Mentions and Dedicated channels, each with its line | [answers/legal-plugin-set-reach.md](../answers/legal-plugin-set-reach.md) |
| screen.settings.plugin-page-reconnect | Reconnect, primary; Connecting… while it works | [answers/legal-plugin-edit-details.md](../answers/legal-plugin-edit-details.md) |
| screen.settings.plugin-page-refresh | Refresh connection; Refreshing… while it works | [answers/legal-plugin-refresh.md](../answers/legal-plugin-refresh.md) |
| screen.settings.plugin-setup-gmail-finish | Finish, at Turn it on | [answers/legal-intake-settings-connect-gmail-mailbox.md](../answers/legal-intake-settings-connect-gmail-mailbox.md) |
| screen.settings.plugin-setup-mailbox-hide | ×, on a mailbox of the Choose a connection list; none on a mailbox a live plugin uses | [answers/legal-intake-settings-connect-gmail-mailbox.md](../answers/legal-intake-settings-connect-gmail-mailbox.md) |
| screen.settings.plugin-setup-outlook-finish | Finish, at Turn it on | [answers/legal-intake-settings-connect-outlook-mailbox.md](../answers/legal-intake-settings-connect-outlook-mailbox.md) |
| screen.settings.plugin-setup-reach-step | Choose how people reach Clavia; Direct messages, @Mentions, Dedicated channels | [answers/legal-plugin-set-reach.md](../answers/legal-plugin-set-reach.md) |
| screen.settings.plugin-setup-slack-finish | Finish, at Choose how people reach Clavia | [answers/legal-intake-settings-connect-slack.md](../answers/legal-intake-settings-connect-slack.md) |
| screen.settings.plugin-setup-teams-finish | Finish, at Choose how people reach Clavia | [answers/legal-intake-settings-connect-teams.md](../answers/legal-intake-settings-connect-teams.md) |
| screen.settings.plugin-setup-word-finish | Finish, at Open it in Word | [answers/legal-plugin-set-up-word.md](../answers/legal-plugin-set-up-word.md) |
| screen.settings.plugins | Plugins; + New plugin; All, Chat, Email, Document with their counts; Search plugins; Name, Kind, Status and Created by; Live or Disconnected; No plugins match. | [answers/legal-plugin-list.md](../answers/legal-plugin-list.md) |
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
| screen.template-page.detail-status-option | Archived, or Draft for an Archived template: only the changes its status allows, never Published | [answers/legal-template-archive.md](../answers/legal-template-archive.md) or [answers/legal-template-restore.md](../answers/legal-template-restore.md) |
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
| screen.template-page.wording | the wording, laid out as its Word file; read only for everyone while the company edits templates in Word (legal-template.update.r.the-wording-follows-the-edit-mode); in Clavia mode its editor has no Track changes button (legal-template.update.r.no-track-changes-in-the-clavia-editor) | [answers/legal-template-update.md](../answers/legal-template-update.md) |
| screen.template-publish-box.publish | Publish v1, or Publish v5 (the version Publish puts in use: the newest Clavia saved, or the next number) | [answers/legal-template-version-publish.md](../answers/legal-template-version-publish.md) |
| screen.template-share-dialog.add-person | a box to add people by name | [answers/legal-template-share.md](../answers/legal-template-share.md) |
| screen.template-share-dialog.remove | remove | [answers/legal-template-share.md](../answers/legal-template-share.md) |
| screen.template-share-dialog.role-option | Editor or Commenter | [answers/legal-template-share.md](../answers/legal-template-share.md) |
| screen.template-thread-delete-dialog.delete | Delete | [answers/legal-template-comment-delete.md](../answers/legal-template-comment-delete.md) |
| screen.template-toast.undo | Undo | [answers/legal-template-archive.md](../answers/legal-template-archive.md) or [answers/legal-template-delete.md](../answers/legal-template-delete.md) or [answers/legal-template-field-delete-placeholder.md](../answers/legal-template-field-delete-placeholder.md) or [answers/legal-template-field-delete.md](../answers/legal-template-field-delete.md) or [answers/legal-template-comment-resolve.md](../answers/legal-template-comment-resolve.md) or [answers/legal-template-comment-reopen.md](../answers/legal-template-comment-reopen.md) or [answers/legal-template-comment-delete.md](../answers/legal-template-comment-delete.md) |
| screen.templates-list.row-archive | Archive | [answers/legal-template-archive.md](../answers/legal-template-archive.md) |
| screen.templates-list.row-download | Download | [answers/legal-template-download.md](../answers/legal-template-download.md) |
| screen.templates-list.row-restore | Restore | [answers/legal-template-restore.md](../answers/legal-template-restore.md) |
| screen.templates-list.status-cell-option | Archived, or Draft for an Archived template: only the changes its status allows, never Published | [answers/legal-template-archive.md](../answers/legal-template-archive.md) or [answers/legal-template-restore.md](../answers/legal-template-restore.md) |
| screen.thread-screen.artifact-shortcut | Open <the thing's name> (the aria-label) | [answers/canvas-open-playbook.md](../answers/canvas-open-playbook.md) or [answers/canvas-open-request.md](../answers/canvas-open-request.md) |
| screen.thread-screen.request-canvas | no words: nobody presses it | [answers/canvas-open-request.md](../answers/canvas-open-request.md) |
| screen.thread-screen.share | Share, with Restricted · only the people with access can open this chat, Shared with people, or Shared via link as the tooltip | [answers/legal-template-share.md](../answers/legal-template-share.md) |
| screen.thread-screen.share-warning-share | Share, under Sharing this chat also shares <names>, made in it. | [answers/legal-template-share.md](../answers/legal-template-share.md) |
| screen.title.delete | Delete, with D as its key hint, drawn as a danger item | [answers/chat-thread-remove.md](../answers/chat-thread-remove.md) |
| screen.trace.try-again | Try again | [answers/legal-template-start-describing.md](../answers/legal-template-start-describing.md) or [answers/legal-template-start-uploading.md](../answers/legal-template-start-uploading.md) or [answers/legal-template-start-extracting.md](../answers/legal-template-start-extracting.md) or [answers/legal-template-start-editing-with-chat.md](../answers/legal-template-start-editing-with-chat.md) or [answers/legal-template-start-reworking-with-chat.md](../answers/legal-template-start-reworking-with-chat.md) |
| screen.unlock-card.add-it-again | I will unlock it and add it again | [answers/chat-thread-unlock-a-locked-file.md](../answers/chat-thread-unlock-a-locked-file.md) |
| screen.unlock-card.leave-it-out | Leave it out | [answers/chat-thread-unlock-a-locked-file.md](../answers/chat-thread-unlock-a-locked-file.md) |
| screen.unlock-card.password | the masked password field | [answers/chat-thread-unlock-a-locked-file.md](../answers/chat-thread-unlock-a-locked-file.md) |
| screen.unlock-card.unlock-it | Unlock it | [answers/chat-thread-unlock-a-locked-file.md](../answers/chat-thread-unlock-a-locked-file.md) |
| screen.upload-templates-dialog.upload | Upload, or Upload N Files; off with no files | [answers/legal-template-start-uploading.md](../answers/legal-template-start-uploading.md) |
| screen.web-review.accept-all | Accept all | [answers/obj-lb-contract-review-clause-accept-all.md](../answers/obj-lb-contract-review-clause-accept-all.md) |
| screen.web-review.clause-edit-save | Save | [answers/obj-lb-contract-review-clause-edit-clause.md](../answers/obj-lb-contract-review-clause-edit-clause.md) |
| screen.web-review.finish-review | Finish review | [answers/obj-lb-document-version-finish-review.md](../answers/obj-lb-document-version-finish-review.md) |
| screen.web-review.reject-all | Reject all | [answers/obj-lb-contract-review-clause-reject-all.md](../answers/obj-lb-contract-review-clause-reject-all.md) |
| screen.web-review.restore-original | Restore original | [answers/obj-lb-contract-review-clause-restore-original.md](../answers/obj-lb-contract-review-clause-restore-original.md) |
| screen.web-review.suggestion-accept | Accept | [answers/obj-lb-contract-review-clause-accept-suggestion.md](../answers/obj-lb-contract-review-clause-accept-suggestion.md) |
| screen.web-review.suggestion-reject | Reject | [answers/obj-lb-contract-review-clause-reject-suggestion.md](../answers/obj-lb-contract-review-clause-reject-suggestion.md) |
| screen.work-log.correct-whose-paper | the whose-paper line of a document's step | [answers/chat-thread-ask.md](../answers/chat-thread-ask.md) |

<!-- made by build.py: end -->

## Screens

| id | screen | where | source |
|---|---|---|---|
| screen.playbooks-list-screen | Playbooks list | the Playbooks item in the nav rail, route /playbooks | fe:clavia/screens/PlaybooksScreen.tsx "<Route index element={<PlaybooksListScreen />} />" |
| screen.new-playbook-menu | New Playbook menu | a small menu under New Playbook, with two ways in | fe:clavia/playbooks/NewPlaybookDialog.tsx "export default function NewPlaybookMenu({ anchor, onClose }: { anchor: HTMLElement" |
| screen.playbook-create-screen | Create a new Playbook (Build with AI) | route /playbooks/new | fe:clavia/screens/PlaybooksScreen.tsx "<Route path=" |
| screen.playbook-artifact | Playbook header and title menu | the top of a playbook in the canvas: full screen over the list, beside its chat, or on its link page | fe:clavia/artifact/viewers/PlaybookArtifact.tsx "function PlaybookArtifact({ pb, editor }: { pb: Playbook; editor: PlaybookEditor }) {" |
| screen.playbook-view | Playbook sheet | the clause list on the left and the sheet of clauses, under the header | fe:clavia/playbooks/PlaybookView.tsx "export default function PlaybookView({" |
| screen.playbook-chat | Playbook chat | route /chat/pb-ses-<key>, the agent's chat with the playbook docked beside it; a new chat opens on the quill and Ask Clavia (chat-thread.playbook-thread.r.a-new-chat-greets) | fe:clavia/playbooks/PlaybookAgentThread.tsx "placeholder={isNew ? 'Describe the playbook you need…' : CONVERSATION_PLACEHOLDER}" |
| screen.playbook-chat-gate | This chat is the owner's | in place of the playbook chat, for someone who may see the playbook but not edit it | fe:clavia/playbooks/PlaybookChatGate.tsx "This chat is the owner's" |
| screen.playbook-comments-pane | Playbook comments panel | a side panel beside a playbook in the canvas, opened from the Comment button in its header | fe:clavia/playbooks/PlaybookComments.tsx "export function PlaybookCommentsPane({" |
| screen.playbook-details-page | Playbook link page | route /playbooks/<link name>/details, a page of its own with no rail | fe:clavia/playbooks/PlaybookDetailsPage.tsx "export default function PlaybookDetailsPage() {" |
| screen.artifact-blocked | No access, or broken link | in place of a playbook, on its address, its chat or its link page | fe:clavia/playbooks/ArtifactBlocked.tsx "export default function ArtifactBlocked({ kind, onBack }: { kind: BlockedKind; onBack?: () => void }) {" |
| screen.rename-playbook-dialog | Rename Playbook | a dialog over the list, from a row's Rename | fe:clavia/playbooks/playbookRowDialogs.tsx "<h2 className=" |
| screen.share-playbook-dialog | Share “<name>” | a dialog over the list, from a row's Share | fe:clavia/playbooks/playbookRowDialogs.tsx "export function SharePlaybookDialog({ playbookKey, onClose }: { playbookKey: string; onClose: () => void }) {" |
| screen.publish-playbook-dialog | Publish Playbook | a dialog over the playbook, from Publish in its header, or from Publish in the Share dialog | fe:clavia/playbooks/PublishPlaybookDialog.tsx "const TITLE = 'Publish Playbook'" |
| screen.url-field | Playbook URL, shown whole: the app's host and mount path (no scheme), then /playbooks/<name>/details, the name editable until the first publish | the link row at the top of the Publish dialog | fe:clavia/playbooks/PublishPlaybookDialog.tsx "function UrlField({" · fe:data/playbookAccess.ts "path with no scheme, so the field reads as the whole link Copy link copies, not a bare path." |
| screen.confirm-delete-playbook | Delete Playbook | a question over the list or the playbook, before a playbook is deleted | fe:clavia/playbooks/ConfirmDeletePlaybook.tsx "title=" |
| screen.confirm-delete-section | Delete Section | a question over the sheet, before a section is deleted | fe:clavia/playbooks/PlaybookView.tsx "title=" |
| screen.confirm-delete-clause | Delete Clause | a question over the sheet before a clause is deleted: This will delete “<clause>”. | fe:clavia/playbooks/playbookModel.ts "return { title: 'Delete Clause', lead:" |
| screen.playbooks-screen | Playbooks routes | the part's own routes; it draws nothing of its own | fe:clavia/screens/PlaybooksScreen.tsx "export default function PlaybooksScreen() {" |

## Controls

Eighty-six rows: 78 controls the code draws today (6 of them from the inventory, with their ids
kept), and 8 **not built**.

### Playbooks list

- **Normal:** a table of the playbooks this person may see (an editor sees each one it may edit in
  every state, draft, published and archived: obj-lb-playbook.r.who-may-see-a-playbook), newest change first, with Name, Status,
  Clauses, Version, Owner and Last updated (obj-lb-playbook.r.who-may-see-a-playbook,
  obj-lb-playbook.r.the-list-figures).
- **Empty:** with no status chosen, "Create a Playbook" with the second line "Define playbooks with
  baselines, fallbacks, and negotiation guidelines for contract reviews", and New Playbook; under a
  status, "Nothing published" with "Nothing is published yet. Publish a draft and reviews will start
  using it.", "No drafts" with "No drafts. New Playbook starts one.", or "Nothing archived" with
  "Nothing is archived."; a search that finds nothing says "No playbook matches that search."
  (obj-lb-playbook.r.an-empty-playbooks-view-says-what-would-fill-it ·
  fe:clavia/playbooks/PlaybooksListScreen.tsx "noMatchLine=").
- **Error:** a refused read shows "These playbooks could not be loaded." and its own reason; any
  other failure "These playbooks could not be loaded. Check your connection and try again." A
  failed or cut clause count shows a dash in every Clauses cell, never 0, and a line under the
  table says so; a playbook read cut short of its end (past 10000 playbooks) says "Only the first <n> playbooks could be read."
  (obj-lb-playbook.r.the-list-says-what-went-wrong).
- **Deleted linked item:** a playbook waiting out its Undo, or really deleted, is gone from the table
  and the counts; an owner the users lookup gives no name reads as conv.deleted-link.r.a-person-with-no-name-reads-unknown-user.

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.playbooks-list-screen.new-playbook | New Playbook | the page's header, top right; drawn only for a person on the Legal side (obj-lb-playbook.create.r.non-legal-people-see-no-new-playbook); today `mayCreatePlaybook` asks the create automation's own three ids written into the code, the old Legal app role or one of two workspace Admin roles, and not the Legal access side role in `legalAccess`, a gap (dec.2026-11-19.side-and-level-roles-given-by-six-teams) | no action: opens screen.new-playbook-menu | actor.lawyer, actor.legal-admin | fe:clavia/playbooks/PlaybooksListScreen.tsx "const mayCreate = !me.loading && mayCreatePlaybook(me)" |
| screen.playbooks-list-screen.tab-all | All, with its count | the tabs above the table; hidden while sharing is off | no action: shows every playbook of the read, in the browser | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/shared/ListPage.tsx "allLabel = 'All'," |
| screen.playbooks-list-screen.tab-yours | Yours, with its count | the tabs above the table; hidden while sharing is off | no action: shows the playbooks this person owns, in the browser | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/playbooks/PlaybooksListScreen.tsx "{ key: 'yours', label: 'Yours', match: (p) => isOwner(p, me.userId) }," |
| screen.playbooks-list-screen.tab-shared | Shared with you, with its count | the tabs above the table; hidden while sharing is off | no action: shows the playbooks others own that this person may see, in the browser | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/playbooks/PlaybooksListScreen.tsx "{ key: 'shared', label: 'Shared with you', match: (p) => !isOwner(p, me.userId) }," |
| screen.playbooks-list-screen.status-filter | Any status, or the status picked: Published, Draft, Archived; each menu row carries the same mark as the table's Status cell for that status (Published a green ring, Draft an amber half-ring, Archived a grey dash), Any status an empty ring | beside the tabs | no action: narrows the table by status, in the browser | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/playbooks/PlaybooksListScreen.tsx "run: () => setStatus(x.key)," · fe:clavia/playbooks/PlaybooksListScreen.tsx "const STATUS_MARK: Record<PlaybookStatus \| 'any', StatusMark> = { any: 'ring', live: 'done', draft: 'half', archived: 'dash' }" |
| screen.playbooks-list-screen.search | Search | the search box above the table | no action: narrows the table by name, owner and description, in the browser | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/playbooks/PlaybooksListScreen.tsx "searchText={(p) => [p.name, p.ownerName, p.description].filter(Boolean).join(' ')}" |
| screen.playbooks-list-screen.sort | a column heading: Name, Status, Clauses, Version, Owner, Last updated | the table's head | no action: sorts the table in the browser; it starts on Last updated, newest first | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/shared/ListPage.tsx "aria-sort={on ?" |
| screen.playbooks-list-screen.row | the playbook's name, and the rest of its row | each row of the table | canvas.open-playbook | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/playbooks/PlaybooksListScreen.tsx "onOpen={openRow}" |
| screen.playbooks-list-screen.view | View | a row's menu, first, on every row | canvas.open-playbook | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/playbooks/playbookListRules.ts "view: { label: 'View', icon: 'look' }," |
| screen.playbooks-list-screen.edit-with-chat | Edit with Chat | a row's menu; only for an editor of the playbook, and not on an archived one | chat-thread.playbook-thread, canvas.open-playbook | actor.lawyer, actor.legal-admin | fe:clavia/playbooks/playbookListRules.ts "...(chatOpener && !archived ? (['edit-with-chat'] as const) : [])," |
| screen.playbooks-list-screen.rename | Rename | a row's menu; for every editor (the owner, an Admin or a Contributor on the playbook's chat, and a Legal Admin on any row), and not on an archived playbook | no action: opens screen.rename-playbook-dialog | actor.lawyer, actor.legal-admin | fe:clavia/playbooks/playbookListRules.ts "...(renamer && !archived ? (['rename'] as const) : [])," |
| screen.playbooks-list-screen.share | Share | a row's menu; only for the owner, not on an archived playbook, and only while sharing is on | no action: opens screen.share-playbook-dialog | actor.lawyer, actor.legal-admin | fe:clavia/playbooks/playbookListRules.ts "...(mine && !archived && s.sharing ? (['share'] as const) : [])," |
| screen.playbooks-list-screen.duplicate | Duplicate | a row's menu; only where a copy can run: a person on the Legal side, and another's playbook only once published | obj-lb-playbook.lb-playbook-duplicate | actor.lawyer, actor.legal-admin | fe:clavia/playbooks/playbookListRules.ts "...(mayClonePlaybook(s.row, s.me) ? (['duplicate'] as const) : [])," |
| screen.playbooks-list-screen.archive | Archive | a row's menu, after Duplicate; for a Legal Admin alone, on any row not already archived; its owner is not offered it (obj-lb-playbook.lb-playbook-archive-archive.r.only-a-legal-admin-archives, decided 2026-11-17) | no action: runs the same archive automation the title menu's Archive does, and says so by name | actor.lawyer, actor.legal-admin | fe:clavia/playbooks/playbookListRules.ts "...(archived ? (restorer ? (['restore'] as const) : []) : archiverOrDeleter ? (['archive'] as const) : [])," |
| screen.playbooks-list-screen.restore | Restore | the same menu slot as Archive, on an archived row: for the owner's own row, and for a Legal Admin on any row (obj-lb-playbook.lb-playbook-archive-unarchive.r.the-owner-or-a-legal-admin-restores) | no action: runs the archive automation's unarchive, and the playbook comes back as a draft | actor.lawyer, actor.legal-admin | fe:clavia/playbooks/playbookListRules.ts "...(archived ? (restorer ? (['restore'] as const) : []) : archiverOrDeleter ? (['archive'] as const) : [])," |
| screen.playbooks-list-screen.delete | Delete | a row's menu, last, below a rule; for a Legal Admin alone, its owner included among those not offered it (obj-lb-playbook.lb-playbook-archive-delete.r.only-a-legal-admin-deletes, decided 2026-11-17) | no action: opens screen.confirm-delete-playbook | actor.lawyer, actor.legal-admin | fe:clavia/playbooks/playbookListRules.ts "...(archiverOrDeleter ? (['delete'] as const) : [])," |
| screen.playbooks-list-screen.empty-new-playbook | New Playbook | the empty table, with no status chosen or under Draft; only for a person on the Legal side; today the same three ids in the code as the header's New Playbook | no action: opens screen.new-playbook-menu | actor.lawyer, actor.legal-admin | fe:clavia/playbooks/PlaybooksListScreen.tsx "{ label: 'New Playbook', onClick: () => setNewAt(document.querySelector<HTMLElement>('.pb-head .pb-new')) }" |
| screen.playbooks-list-screen.copy-link | Copy Link | a row's menu, after Duplicate, on every row | no action: puts the playbook's link on the clipboard, says Link copied., and writes nothing (obj-lb-playbook.r.a-row-copy-link-copies-the-link-page-once-published) | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/playbooks/playbookListRules.ts "'copy-link': { label: 'Copy Link', icon: 'copy' }," |
| screen.playbooks-list-screen.download | Download | a row's menu, after Copy Link, on every row | no action: builds a Word file of the playbook in the browser and writes nothing; the owner gets it as it reads now, anyone else the version published (obj-lb-playbook.r.a-row-download-gives-a-non-owner-the-published-version) | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/playbooks/playbookListRules.ts "download: { label: 'Download', icon: 'download' }," |

The row menu holds the prototype's six items and Copy Link and Download, as Vinay Khatri decided on
2026-11-04, reversing LB-309's Copy Link and Download only
(obj-lb-playbook.r.the-list-row-menu-holds-copy-link-and-download,
dec.2026-11-04.playbook-row-menu-all-options); the rows above give each item's place and who sees
it. An item a person may not run is not drawn, as in the title menu. A delete is also where the playbook itself offers it; a copy is not, as the title menu has no
Clone (obj-lb-playbook.lb-playbook-duplicate.r.the-title-menu-has-no-clone, LB-600), and only the chat
gate's screen.playbook-chat-gate.clone copies beside the list. Delete is screen.playbook-artifact.delete (the title menu). Both Deletes open
screen.confirm-delete-playbook, whose screen.confirm-delete-playbook.delete runs the delete.

### New Playbook menu and Build with AI

- **Normal:** the menu offers Build with AI and Build manually. Build with AI opens a page with the
  quill, "Create a new Playbook" and an ask box.
- **Empty, error:** the menu reads nothing. A failed Build manually says "This playbook could not be
  created." (fe:clavia/playbooks/NewPlaybookDialog.tsx "toast(failureMessage(failure, 'This playbook could not be created.'))").
  In the ask box's + menu, the organization's SharePoint connection giving no token, or a status
  read that fails, greys the row as "SharePoint isn’t available" instead of offering Connect
  SharePoint, which only opens Settings › Connectors (LB-478, dec.2026-11-16.connector-levels;
  fe:data/sharePoint.ts "unavailable: 'SharePoint isn’t available',"). The words are the
  developers' until the PM confirms them (prd-work/findings.md f.sharepoint-no-token-words).
- **Deleted linked item:** n/a, nothing linked is shown.

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.new-playbook-menu.build-with-ai | Build with AI, with the line Describe the playbook to Clavia, and it drafts starting positions and fallbacks. | the menu's first row | no action: opens screen.playbook-create-screen | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/playbooks/NewPlaybookDialog.tsx "name: 'Build with AI'," |
| screen.new-playbook-menu.build-manually | Build manually, with the line An empty playbook. Add sections and clauses yourself. | the menu's second row | obj-lb-playbook.create | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/playbooks/NewPlaybookDialog.tsx "name: 'Build manually'," |
| screen.playbook-create-screen.back | Playbooks, with an arrow | top left of the Build with AI page | no action: goes back to the Playbooks list | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/playbooks/PlaybookCreateScreen.tsx "onClick={() => navigate('/playbooks')}>" |
| screen.playbook-create-screen.add-from-sharepoint | Add from SharePoint; Connect SharePoint when the organization has no active SharePoint connection; greyed SharePoint isn’t available when the organization's connection gives no token or its state could not be read; greyed SharePoint connection is misconfigured when its domain is no SharePoint tenant | the ask box's + menu, after Upload folder | no action: Add from SharePoint opens Microsoft's file picker on the organization's tenant, through the organization's one SharePoint connection (`LB \| SharePoint connection token`), and attaches the picked files to the box; Connect SharePoint opens Settings › Connectors on the SharePoint row (screen.settings.connectors-not-connected), never a connect page: SharePoint is the organization's, set up by an admin (dec.2026-11-16.connector-levels) | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/Composer.tsx "if (sp.row === 'connect') sp.connect()" · fe:clavia/chat/useSharePoint.ts "const connect = useCallback(() => openSettings('connectors', 'sharepoint'), [openSettings])" |
| screen.playbook-create-screen.ask | the ask box: Upload sample contracts and define what kind of playbook you want | the middle of the Build with AI page | no action: opens the playbook chat at /chat/pb-ses-new with the brief as its first message, and writes no playbook; the playbook the agent builds is brought in by obj-lb-playbook.lb-playbook-import-from-eb | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/playbooks/PlaybookCreateScreen.tsx "onSend={(text, extra) => start(text, extra)}" |

Who may create is the Legal side only, at any level (obj-lb-playbook.c.may-create). Today both ways are offered to
anyone signed in, a Non-Legal person too.

### Playbook header and title menu

- **Normal:** the name (a menu on the full page), Edit with chat for an editor, the version switcher,
  Publish for the owner and a Legal Admin, and full screen and close beside a chat.
- **Empty:** a playbook with no name reads "Untitled playbook"
  (fe:clavia/artifact/viewers/PlaybookArtifact.tsx "const PLACEHOLDER = 'Untitled playbook'").
- **Error:** "This playbook could not be loaded. Check your connection and try again."; a failed save
  shows a banner over the sheet (obj-lb-playbook-clause.r.typing-saves-after-700-ms); a save made
  after the playbook was really deleted elsewhere is refused and the typing stays on screen
  (obj-lb-playbook.lb-playbook-archive-delete.r.a-save-after-a-real-delete-is-refused); a failed rename
  says "Couldn't rename this artifact. Try again." with Retry.
- **Deleted linked item:** a key that names no playbook says "This playbook no longer exists."
  (conv.deleted-link.r.a-deleted-link-reads-as-deleted); a person it may not be shown to gets
  screen.artifact-blocked.

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.playbook-artifact.name | the playbook's name, typed over where it is written (Rename, the tooltip) | the header, beside a chat or after Rename in the title menu, on the newest version only; with a title menu, a press on the name opens it and a second press closes it again, as Escape or a press outside the menu does (chat-thread.r.the-name-menu-closes-on-a-second-press, dec.2026-11-30.the-name-menu-closes-on-a-second-press); read only while the playbook is archived (obj-lb-playbook.rename.r.an-archived-playbook-is-not-renamed) | obj-lb-playbook.rename | actor.lawyer, actor.legal-admin | fe:clavia/artifact/viewers/PlaybookArtifact.tsx "<NameField pb={pb} onRename={rename} autoFocus={renaming} onDone={() => setRenaming(false)} />" |
| screen.playbook-artifact.rename | Rename | the title menu, on the newest version, while the playbook is not archived. Decided: for every editor (obj-lb-playbook.rename): the owner, an Admin or a Contributor on the playbook's chat, and a Legal Admin | obj-lb-playbook.rename | actor.lawyer, actor.legal-admin | fe:clavia/playbooks/playbookTitleMenu.ts "...(s.editor && s.editable ? (['rename'] as const) : [])," |
| screen.playbook-artifact.versions | Versions, opening the list of versions, newest first | the title menu, once there is a version. Decided: anyone who may see the playbook may open each older version (obj-lb-playbook-version.r.anyone-who-may-see-opens-every-version, dec.2026-11-02.playbook-versions-and-history), and Restore on it is for the owner and every editor (dec.2026-11-02.playbook-new-controls-place). Today the item is the owner's alone and others switch with screen.canvas.version-history, a gap | canvas.set-version | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/artifact/viewers/PlaybookArtifact.tsx "label: 'Versions'," |
| screen.playbook-artifact.restore-to-drafts | Restore, and Restoring… while it runs | the title menu, on an archived playbook; for the owner and for a Legal Admin (obj-lb-playbook.lb-playbook-archive-unarchive.r.the-owner-or-a-legal-admin-restores) | obj-lb-playbook.lb-playbook-archive-unarchive | actor.lawyer, actor.legal-admin | fe:clavia/playbooks/playbookTitleMenu.ts "const archiveOrRestore = s.archived" |
| screen.playbook-artifact.archived-banner-restore | Restore, in a band that says "Archived · read-only. Restore it to edit or publish it." | above the sheet of an archived playbook; for the owner and for a Legal Admin (obj-lb-playbook.lb-playbook-archive-unarchive.r.the-owner-or-a-legal-admin-restores); others see "Archived · read-only" alone | obj-lb-playbook.lb-playbook-archive-unarchive | actor.lawyer, actor.legal-admin | fe:clavia/artifact/viewers/PlaybookArtifact.tsx "Restore it to edit or publish it." |
| screen.playbook-artifact.delete | Delete | the title menu, below a rule; for a Legal Admin alone, its owner included among those not offered it (obj-lb-playbook.lb-playbook-archive-delete.r.only-a-legal-admin-deletes); never on the link page | no action: opens screen.confirm-delete-playbook | actor.lawyer, actor.legal-admin | fe:clavia/artifact/viewers/PlaybookArtifact.tsx "{ label: 'Delete', icon: 'trash', danger: true, run: () => confirmDelete.ask(pb.name, onDelete) }" |
| screen.playbook-artifact.publish | Publish | the header, for the owner and for a Legal Admin on any playbook, while sharing is on (decided: obj-lb-playbook-version.lb-playbook-publish.r.the-owner-or-a-legal-admin-publishes); other editors see no Publish, and a Legal Admin who is not the owner cannot change who can view it or its link name (q.obj-lb-playbook-who-sets-the-audience, which dec.2026-11-23.who-sets-a-playbooks-audience-stays-the-owners answers as the owner alone — so an Admin draws Publish here and still may not change who the playbook reaches, open). Not on an archived playbook, and not while an older version is open | no action: opens screen.publish-playbook-dialog | actor.lawyer, actor.legal-admin | fe:clavia/artifact/viewers/PlaybookArtifact.tsx "{publisher && sharingOn(sharing) && !archived && !viewingOld && (" |
| screen.playbook-artifact.archive | Archive, and Archiving… while it runs | the title menu, on a playbook that is not archived; for a Legal Admin alone, its owner included among those not offered it (obj-lb-playbook.lb-playbook-archive-archive.r.only-a-legal-admin-archives, decided 2026-11-17) | obj-lb-playbook.lb-playbook-archive-archive | actor.lawyer, actor.legal-admin | fe:clavia/playbooks/playbookTitleMenu.ts "const archiveOrRestore = s.archived" |
| screen.playbook-artifact.restore-version | Restore version, and Restoring… while it runs | the title menu, beside Versions, while an older version is open and the playbook is not archived, for every editor: the owner, an Admin or a Contributor on the playbook's chat, and a Legal Admin on any playbook (obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook, dec.2026-11-19.side-and-level-roles-given-by-six-teams) | obj-lb-playbook.lb-playbook-restore-version | actor.lawyer, actor.legal-admin | fe:clavia/playbooks/playbookTitleMenu.ts "const restoreVersion = s.editor && s.viewingOld && !s.archived" |
| screen.playbook-artifact.change-owner | Change owner | **not built**: the title menu, beside Rename | obj-lb-playbook.change-owner | actor.lawyer, actor.legal-admin | pm:answers.md "the owner, or an Admin on the Legal team, may hand a playbook to a new owner" |

The header's other controls are part 1's: screen.canvas.edit-with-chat, screen.canvas.version-history,
screen.canvas.full-screen, screen.canvas.close and screen.canvas.back. Change owner and Restore sit
in the title menu: q.obj-lb-playbook-new-controls-place is answered, and
dec.2026-11-02.playbook-new-controls-place carries it (decided by Saumya Pandey, delegated).

### Playbook sheet

- **Normal:** the clause list on the left (numbered sections and clauses), and the sheet: the title,
  the description, then each section and its clauses, each clause with Starting Position, Not
  acceptable and its fallbacks.
- **Empty:** "No clauses yet", with Add a clause and Add a section; an older version with none says
  "No clauses in this version"; a search with nothing found says "No clause matches that search."
  (fe:clavia/playbooks/PlaybookView.tsx "No clause matches that search.").
- **Error:** the header's load error and save banner above.
- **Deleted linked item:** a clause deleted by someone else goes from the sheet on the next read
  (obj-lb-playbook-clause.r.another-writer-shows-once-nothing-is-unsaved); an older version that
  cannot be opened is obj-lb-playbook-version.r.the-snapshot-holds-the-playbook-as-it-read.

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.playbook-view.title | the title, typed into; Untitled playbook when empty | the top of the sheet, on the newest version; read only while the playbook is archived (obj-lb-playbook.rename.r.an-archived-playbook-is-not-renamed) | obj-lb-playbook.rename | actor.lawyer, actor.legal-admin | fe:clavia/playbooks/PlaybookView.tsx "<SheetTitle name={pb.name} rename={(to) => change((p) => void (p.name = to))} />" |
| screen.playbook-view.description | When should this playbook be used? Clavia reads this to pick it for a contract. (the placeholder) | under the title, on the newest version; read only while the playbook is archived (obj-lb-playbook.edit-description.r.an-archived-description-is-read-only) | obj-lb-playbook.edit-description | actor.lawyer, actor.legal-admin | fe:clavia/playbooks/PlaybookView.tsx "onChange={(v) => change((p) => void (p.description = v))}" |
| screen.playbook-view.clause-title | the clause's title; Untitled clause when empty | each clause's heading | obj-lb-playbook-clause.edit | actor.lawyer, actor.legal-admin | fe:clavia/playbooks/PlaybookView.tsx "onChange={(v) => onClause(c.id, (x) => void (x.topic = v))}" |
| screen.playbook-view.starting-position | Starting Position: Our ideal position, in plain words. | each clause's first card | obj-lb-playbook-clause.edit | actor.lawyer, actor.legal-admin | fe:clavia/playbooks/PlaybookView.tsx "'Our ideal position, in plain words.')" |
| screen.playbook-view.not-acceptable | Not acceptable: What we will not accept. | each clause's second card, after Starting Position and before the fallbacks (LB-494) | obj-lb-playbook-clause.edit | actor.lawyer, actor.legal-admin | fe:clavia/playbooks/PlaybookView.tsx "'What we will not accept.')" |
| screen.playbook-view.fallback | Fallback when the clause has one; Fallback 1, Fallback 2 and on when it has two or more: What we can concede to. | each fallback card, after Starting Position and Not acceptable, as the reference app has them (LB-494) | obj-lb-playbook-clause.edit | actor.lawyer, actor.legal-admin | fe:clavia/playbooks/PlaybookView.tsx "'What we can concede to.'," · fe:clavia/playbooks/playbookModel.ts "(count > 1 ? `Fallback ${index + 1}` : 'Fallback')" · proto:src/playbook-view.js "Position, Not acceptable, Fallback, Fallback 2… Nothing folded away;" · pm:request-2026-11-11-lb-494-fallback-numbers.md "in case 2 fallbacks, first fallback should say fallback 1" |
| screen.playbook-view.fallback-remove | Delete Fallback, or Delete Fallback 1, Delete Fallback 2 and on (the tooltip, with the card's own name), a bin | each fallback card's corner | obj-lb-playbook-clause.edit | actor.lawyer, actor.legal-admin | fe:clavia/playbooks/PlaybookView.tsx "() => onClause(c.id, (x) => void x.fallbacks.splice(p.index, 1))," |
| screen.playbook-view.add-fallback | Add Fallback; today gone at four, though the product has no ceiling (obj-lb-playbook-clause.r.any-number-of-fallbacks), a gap | under a clause's cards | obj-lb-playbook-clause.edit | actor.lawyer, actor.legal-admin | fe:clavia/playbooks/PlaybookView.tsx "Add Fallback" |
| screen.playbook-view.add-clause-after | Add Clause | under a clause's cards | obj-lb-playbook-clause.add | actor.lawyer, actor.legal-admin | fe:clavia/playbooks/PlaybookView.tsx "onClick={() => addClauseAfter(c)}>" |
| screen.playbook-view.delete-clause | Delete Clause (the tooltip), a bin | each clause's heading | obj-lb-playbook-clause.remove | actor.lawyer, actor.legal-admin | fe:clavia/playbooks/PlaybookView.tsx "onClick={() => setConfirmCl(c)}>" |
| screen.playbook-view.section-name | the section's name, typed over; Rename Section (the pencil's tooltip) in the clause list | each section's heading on the sheet, and in the clause list by the pencil or a double click | obj-lb-playbook-clause.rename-section | actor.lawyer, actor.legal-admin | fe:clavia/playbooks/PlaybookView.tsx "<SectionName name={g.name} sections={sectionNames} rename={renameSection}" |
| screen.playbook-view.section-add-clause | Add Clause (the tooltip), a + | each section's heading | obj-lb-playbook-clause.add | actor.lawyer, actor.legal-admin | fe:clavia/playbooks/PlaybookView.tsx "onClick={() => addClause(g.name)}>" |
| screen.playbook-view.delete-section | Delete Section (the tooltip), a bin | each section's heading | no action: opens screen.confirm-delete-section | actor.lawyer, actor.legal-admin | fe:clavia/playbooks/PlaybookView.tsx "onClick={() => setConfirmSec(g.name)}>" |
| screen.playbook-view.add-section | Add New Section | the small menu under the + (Add Clause or Section) in the sheet's bar | obj-lb-playbook-clause.add | actor.lawyer, actor.legal-admin | fe:clavia/playbooks/PlaybookView.tsx "{ key: 'section', name: 'Add New Section', icon: ADD_SECTION_IC }," |
| screen.playbook-view.empty-add-clause | Add a clause | the empty sheet | obj-lb-playbook-clause.add | actor.lawyer, actor.legal-admin | fe:clavia/playbooks/PlaybookView.tsx "{ label: 'Add a clause', onClick: () => addClause(null) }," |
| screen.playbook-view.empty-add-section | Add a section | the empty sheet | obj-lb-playbook-clause.add | actor.lawyer, actor.legal-admin | fe:clavia/playbooks/PlaybookView.tsx "{ label: 'Add a section', onClick: addSection }," |
| screen.playbook-view.drag | Drag to Reorder (the grip's tooltip); a row or heading of the clause list carries too | each clause and section heading on the sheet, and each row and heading of the clause list | obj-lb-playbook-clause.reorder | actor.lawyer, actor.legal-admin | fe:clavia/playbooks/PlaybookView.tsx "onPointerDown={(e) => gripDown(e, false)}>" |
| screen.playbook-view.undo-delete | Undo | the message after a clause or section is deleted | obj-lb-playbook-clause.add | actor.lawyer, actor.legal-admin | fe:clavia/playbooks/PlaybookView.tsx "action: { label: 'Undo', onClick: () => change((p) => void (p.clauses = before)) }" |
| screen.playbook-view.search | Search clauses, or the / key | the sheet's bar | no action: view only; it shows the clauses that hold the words, marks each place they sit, and Enter or Shift+Enter moves between the marks (LB-207) | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/playbooks/PlaybookView.tsx "onChange={(e) => setQuery(e.target.value)}" |
| screen.playbook-view.fold | Collapse Clause, Collapse Section, Collapse All Clauses, and their Expand | each clause and section heading, and the sheet's bar | no action: view only; folding is kept in the page | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/playbooks/PlaybookView.tsx "onClick={() => toggle(setClFolded, c.id)}" |
| screen.playbook-view.index-toggle | Hide Clause List, and Show Clause List | the clause list's head, and the sheet's edge | no action: view only; it hides or shows the clause list | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/playbooks/PlaybookView.tsx "onClick={() => setIdxHidden(true)}>" |
| screen.playbook-view.index-row | a clause's number and title, or a section's name | each row of the clause list | no action: view only; it scrolls the sheet to that clause or section | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/playbooks/PlaybookView.tsx "onClick={() => jump(c.id)}" |

On an older version, and for anyone who may not edit, the sheet draws no control that writes; only
search, fold, the clause list and its rows are there (canvas.set-version.r.an-older-version-is-read-only).
On an **archived** playbook the sheet is read only too, for everyone, with a line that says it is
archived (the words are the developers'). That covers the clauses
(obj-lb-playbook-clause.r.an-archived-playbooks-clauses-are-read-only), the title and the header's
name (obj-lb-playbook.rename.r.an-archived-playbook-is-not-renamed) and the description
(obj-lb-playbook.edit-description.r.an-archived-description-is-read-only), as pm:answers.md:234
asks: "while a playbook is archived its title and description cannot be changed either". Today an
archived playbook's sheet and name can be typed in: a gap.
Delete Clause opens screen.confirm-delete-clause first, as the PM decided
(obj-lb-playbook-clause.remove.r.a-clause-delete-asks-first).

### Playbook chat

- **Normal:** the agent's chat, with the playbook docked beside it; a reply that built or changed
  the playbook ends with the playbook's card.
- **Empty:** a new chat's box says "Describe the playbook you need…".
- **Error:** each way a bring-in can fail, and its words, is on the import's page
  (obj-lb-playbook.lb-playbook-import-from-eb).
- **Deleted linked item:** an agent's playbook that is gone is skipped with its reason
  (e-playbook.r.a-gone-agent-playbook-is-skipped); a deleted chat starts a new one
  (q.obj-lb-playbook-chat-id-when-copied-or-gone).

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.playbook-chat.composer | Write a message… in an existing playbook's chat, like every conversation's box (proto:src/app.js "Write a message…"; Atlas LB-563, as Nishtha Sharma asked), or Describe the playbook you need… in Build with AI's new chat | the foot of the chat | no action: a turn with the agent, which writes its own playbook; this app's rows change only when it is brought in | actor.lawyer, actor.legal-admin | fe:clavia/playbooks/PlaybookAgentThread.tsx "placeholder={isNew ? 'Describe the playbook you need…' : CONVERSATION_PLACEHOLDER}" |
| screen.playbook-chat.reply-card | the playbook's card under a reply | a reply that built or changed the playbook | obj-lb-playbook.lb-playbook-import-from-eb or canvas.open-playbook | actor.lawyer, actor.legal-admin | fe:clavia/playbooks/PlaybookAgentThread.tsx "<PlaybookCards root={host} onOpen={() => openCard.current?.()} version={version} />" |
| screen.playbook-chat.reply-done | Autosave: a reply ends | `event: auto`, when the agent's reply ends | obj-lb-playbook.lb-playbook-import-from-eb | actor.lawyer, actor.legal-admin | fe:clavia/playbooks/ImportAgentPlaybook.tsx "const result = await importFromEb({ artifactIds: [agent.artifactId] })" |
| screen.playbook-chat.first-turn | Autosave: the first turn | **not built**: `event: auto`, when the first turn of a playbook's chat is sent | obj-lb-playbook.save-chat-id | actor.lawyer, actor.legal-admin | pm:answers.md "store it: the playbook keeps the id of its chat, so any editor on any device opens the same chat" |
| screen.playbook-chat.open-playbook | Open \<the playbook's name\> (the aria-label) | the chat's header, beside the title and its other controls, while the chat has a playbook of ours (Build with AI's chat reads Clavia's playbook) | canvas.open-playbook | actor.lawyer, actor.legal-admin, as the chat's own sharing already lets them read it | fe:clavia/playbooks/PlaybookAgentThread.tsx "quickLink={{" |
| screen.playbook-chat-gate.clone | Clone, then Cloning… | the page that says This chat is the owner's. Clone is drawn only where it can run (obj-lb-playbook.lb-playbook-duplicate.r.clone-is-offered-only-where-it-can-run): never to a Non-Legal viewer, and not to a non-owner on a playbook never published, whose copy would be refused. It copies the published version | obj-lb-playbook.lb-playbook-duplicate | actor.lawyer, actor.legal-admin | fe:clavia/playbooks/PlaybookChatGate.tsx "{mayClonePlaybook(row, me) && (" |
| screen.playbook-chat-gate.close-canvas | Close (the aria-label and the title) | beside Clone on the page that says This chat is the owner's, drawn only while a playbook is docked beside this chat | canvas.close | actor.lawyer, actor.legal-admin | fe:clavia/playbooks/PlaybookChatGate.tsx "onClick={closeDock}" |

The gate's normal state says "This chat is the owner's" and "Only the owner of this artifact can
start a chat on it. Clone it first." **Screen text that does not match (match: no):** the gate is to
stop only someone who may not edit (obj-lb-playbook.r.editors-are-the-owner-and-chat-openers), so its
words are to say that, not "the owner's". Since Atlas LB-637 the gate lets in the owner, an Admin or a
Contributor on the playbook's own chat, and a Commenter on it, who reads and comments only
(fe:clavia/playbooks/PlaybookChatGate.tsx "const chat = usePlaybookChatAccess(row, playbookKey, me.userId)"). Its other states are screen.artifact-blocked's.

On a window 1000 pixels wide or less the gate keeps the whole main area and the playbook docked beside
the chat steps aside, so the gate's heading, its sentence and Clone are on screen and Clone can be
pressed; the gate then draws Close beside Clone, which closes the docked playbook so the conversation
has the main area back without widening the window
(canvas.r.on-a-narrow-window-it-covers-the-conversation, dec.2026-11-30.the-narrow-gate-keeps-the-main-area,
Atlas LB-1418).

**Who may clone.** Only a person on the Legal side may clone, because a clone is a kind of create
(pm:answers.md "only Legal may clone: a clone is a kind of create, so a Non-Legal person cannot clone a playbook").
A Non-Legal viewer sees no Clone on the title menu, the link page or the gate; they can still view,
and download once Download is built. Today Clone is shown to them too. The rule is the copy page's
(obj-lb-playbook.lb-playbook-duplicate).

### Playbook comments panel

- **Normal:** the threads of the version on view, newest first, with Open and Resolved and Mine
  above them, each tipped "Open threads" or "Resolved threads" on hover, so a narrow panel's tab
  (its mark alone, with no room for the word) still says what it means
  (fe:clavia/intake/CommentsPane.tsx "in a narrow pane a status tab is its mark alone, so hovering says what the mark"); no
  other version's thread is shown, and the Comment button counts that version's
  only (obj-lb-playbook.r.the-comments-panel-shows-the-version-on-view); each thread has Reply,
  Resolve, and Edit and Delete for its author (dec.2026-11-02.playbook-comments-follow-chargepoint).
- **Empty:** "No comments yet", with the way to start one.
- **Error:** the error line with its reason, in place of every thread; a write that went wrong is a
  toast, and the box keeps its words (obj-lb-playbook.r.the-comments-panel-says-a-read-failed).
- **Deleted linked item:** a thread whose clause is gone, or whose quoted words its clause no longer
  holds, stays and says "The spot this was left on has changed"
  (fe:clavia/playbooks/PlaybookComments.tsx "The spot this was left on has changed").

The panel's controls (Comment, Reply, Resolve, Edit, Delete Thread) call Legal Playbook | Comments.
Their action pages are not written yet (prd-work/findings.md, f.playbook-comments-have-no-action-pages),
so their rows are not in this table yet.

### Playbook link page, and the blocked pages

- **Normal:** the published version, read only for everyone, its owner too, with Home (or Back from
  the list) and a name menu that holds Clone.
- **Empty:** while it is read it shows the playbook's frame in grey — the bar, the clause index and the sheet — with "Opening the playbook…" on the sheet; nothing fades in, and the playbook takes the frame's place (obj-lb-playbook.r.a-link-opens-one-playbook)
  (obj-lb-playbook.r.a-link-opens-one-playbook).
- **Error, and deleted linked item:** a link nobody holds says "This artifact link is broken" and
  "The artifact may have been deleted, or the link is invalid."; a person who may not see it gets
  "You need access to this artifact".

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.playbook-details-page.home | Home, or Back when the list opened it | top left of the link page | canvas.close | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/artifact/viewers/PlaybookArtifact.tsx "onClick={doClose}>" |
| screen.artifact-blocked.back | Back to Playbooks | under the no-access or broken-link words | no action: goes to the Playbooks list | actor.lawyer, actor.legal-admin, actor.requester, actor.link-guesser | fe:clavia/playbooks/ArtifactBlocked.tsx "onClick={onBack ?? (() => navigate('/playbooks'))}>" |

The button says "Back to Playbooks" and goes to the Playbooks list, as the PM's request asked
(pm:request-2026-10-31-playbook-publish-parity.md "Back to playbooks"). Decided by engineering
(Harshal Kotti) on 2026-11-29.

The no-access page's words are "You need access to this artifact" and "You do not have access to
this list of rules. Ask its owner to share it."; the broken-link page's are "This artifact link is
broken" and "The artifact may have been deleted, or the link is invalid."

### Rename Playbook dialog

- **Normal:** the name, selected, ready to type over; Rename is off while the name is blank or the
  same.
- **Empty, deleted linked item:** n/a, the dialog opens on the row the list already holds.
- **Error:** "Couldn't rename this playbook. Try again."; an Undo that fails says "The old name could
  not be put back."

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.rename-playbook-dialog.name | Playbook name (the aria-label); Untitled playbook when empty | the dialog's field; Enter saves | obj-lb-playbook.rename | actor.lawyer, actor.legal-admin | fe:clavia/playbooks/playbookRowDialogs.tsx "onChange={(e) => setName(e.target.value)}" |
| screen.rename-playbook-dialog.rename | Rename | the foot of the dialog, on the right | obj-lb-playbook.rename | actor.lawyer, actor.legal-admin | fe:clavia/playbooks/playbookRowDialogs.tsx "disabled={!can} onClick={() => void keep(close)}>" |
| screen.rename-playbook-dialog.cancel | Cancel | the foot of the dialog, on the left | no action: closes the dialog and saves nothing | actor.lawyer, actor.legal-admin | fe:clavia/playbooks/playbookRowDialogs.tsx "Cancel" |
| screen.rename-playbook-dialog.undo | Undo, on Renamed to “<name>” | the message after a rename | obj-lb-playbook.rename | actor.lawyer, actor.legal-admin | fe:clavia/playbooks/playbookRowDialogs.tsx "label: 'Undo'," |

### Share dialog (from a list row's Share)

- **Normal:** Invite people, the people with access (the owner, then each viewer), General access,
  and Copy Link; on a draft it says "Not published yet" with Publish.
- **Empty:** a playbook shared with nobody lists only its owner.
- **Error:** "Couldn’t load who has access"; a failed write says "Something went wrong"; a clipboard
  that cannot be reached says "Could not reach the clipboard."
- **Deleted linked item:** a playbook deleted while the dialog is open stops its write ("gone");
  a person the users lookup gives no name reads as conv.deleted-link.r.a-person-with-no-name-reads-unknown-user.

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.share-playbook-dialog.invite | Invite, after Invite people | the foot of the invite step | obj-lb-playbook.set-audience | actor.lawyer, actor.legal-admin | fe:clavia/playbooks/playbookRowDialogs.tsx "disabled={busy} onClick={invite}>" |
| screen.share-playbook-dialog.remove-access | Remove access, under a person's Viewer | the people with access | obj-lb-playbook.set-audience | actor.lawyer, actor.legal-admin | fe:clavia/playbooks/playbookRowDialogs.tsx "extra: { label: 'Remove access', run: onRemove }" |
| screen.share-playbook-dialog.general-access | Restricted, or Everyone at the workspace | General access | obj-lb-playbook.set-audience | actor.lawyer, actor.legal-admin | fe:clavia/playbooks/playbookRowDialogs.tsx "{generalOpts[audience]?.label ?? GENERAL[audience].label}" |
| screen.share-playbook-dialog.copy-link | Copy Link | the dialog's foot, on both steps: alone on the first step, and on the invite step at its left, with Cancel and Invite at its right | no action: puts the playbook's link on the clipboard and writes nothing | actor.lawyer, actor.legal-admin | fe:clavia/playbooks/playbookRowDialogs.tsx "{copyBtn}</footer>" · fe:clavia/playbooks/playbookRowDialogs.tsx "onClick={copy} data-copied={copied}>" · proto:src/artifacts.js "class: 'btn sh-copy', type: 'button', onclick: copyLink," |
| screen.share-playbook-dialog.publish | Publish, beside Not published yet | a Not published yet band at the top of the first step's body, above Invite people and the people with access, on a draft only | no action: opens screen.publish-playbook-dialog | actor.lawyer, actor.legal-admin | fe:clavia/playbooks/playbookRowDialogs.tsx "onClick={() => setPublishing(true)}>" · fe:clavia/playbooks/playbookRowDialogs.tsx "{row.status !== 'live' && (" · fe:clavia/playbooks/playbookRowDialogs.tsx "Not published yet</span>" |
| screen.share-playbook-dialog.back | Back (the aria-label), an arrow | the invite step's header | no action: leaves the invite step and adds nobody | actor.lawyer, actor.legal-admin | fe:clavia/playbooks/playbookRowDialogs.tsx "onClick={resetCompose}>" |
| screen.share-playbook-dialog.close | Close (the aria-label), an × | the dialog's header | no action: closes the dialog; what was changed is already written | actor.lawyer, actor.legal-admin | fe:clavia/playbooks/playbookRowDialogs.tsx "onClick={close}>" |

### Publish Playbook dialog

- **Normal:** Playbook URL, Visible to, and Publish; after a publish, the Published banner and Done;
  later, Publish Changes (obj-lb-playbook-version.lb-playbook-publish).
- **Empty:** a first publish offers a link name made from the title; Publish waits while the name is
  blank ("Enter a name for the link") or taken ("This URL is already taken. Try another slug").
- **Error:** a refused publish keeps the dialog open with the failure's words
  (obj-lb-playbook-version.lb-playbook-publish.r.the-dialog-waits-while-it-publishes); a copy in the
  URL row whose clipboard write is refused says "Could not reach the clipboard.", as the Share
  dialog's own Copy Link does (screen.url-field.copied-copy-link,
  dec.2026-11-29.the-url-copy-says-when-it-cannot-reach-the-clipboard).
- **Deleted linked item:** a playbook deleted while the dialog is open is refused by the publish
  (obj-lb-playbook-version.lb-playbook-publish.r.an-unknown-playbook-is-refused); a person picked whom
  the users lookup gives no name reads as conv.deleted-link.r.a-person-with-no-name-reads-unknown-user.

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.publish-playbook-dialog.link-name | the link name after /playbooks/; fixed after the first publish | Playbook URL | obj-lb-playbook.set-link-name | actor.lawyer, actor.legal-admin | fe:clavia/playbooks/PublishPlaybookDialog.tsx "onChange={(e) => onChange(e.target.value)}" |
| screen.publish-playbook-dialog.who-can-view | Visible to: Restricted, or Everyone at <workspace>; it opens Who can view this? | under Playbook URL | no action: opens the Who can view this? panel; the choice is written only by Publish | actor.lawyer, actor.legal-admin | fe:clavia/playbooks/PublishPlaybookDialog.tsx "onOpen={() => {" |
| screen.publish-playbook-dialog.add-people | Add people | the Restricted panel | no action: picks people, held in the dialog until Done and written only by Publish | actor.lawyer, actor.legal-admin | fe:clavia/playbooks/PublishPlaybookDialog.tsx "placeholder={picked.length ? undefined : 'Add people'}" |
| screen.publish-playbook-dialog.publish-changes-publish | Publish, Publish Changes, Publishing… while it runs; held back with a reason in its tooltip, left out when the line under the URL already gives the same reason | the foot of the dialog | obj-lb-playbook.set-link-name, obj-lb-playbook.set-audience, obj-lb-playbook-version.lb-playbook-publish | actor.lawyer, actor.legal-admin | fe:clavia/playbooks/PublishPlaybookDialog.tsx "onClick={canPublish ? () => void run() : undefined" · fe:clavia/playbooks/PublishPlaybookDialog.tsx "why Publish is held back, in its tooltip — unless the line under the URL already says it" |
| screen.publish-playbook-dialog.back | Back (the aria-label), an arrow | the head of the Who can view this? and Restricted panels | no action: steps back one panel and throws away the panel's picks | actor.lawyer, actor.legal-admin | fe:clavia/playbooks/PublishPlaybookDialog.tsx "<PanelHeader onBack={() => setView('main')} onClose={close} autoFocusBack />" |
| screen.publish-playbook-dialog.close | Close (the aria-label), an ×; held while a publish runs | the dialog's head, on every panel | no action: closes the dialog; nothing not yet published is written | actor.lawyer, actor.legal-admin | fe:clavia/playbooks/PublishPlaybookDialog.tsx "locked={busy} onClick={close}>" |
| screen.url-field.copied-copy-link | the copy icon, held back until the first publish; tipped Copy link, then Copied once pressed | the end of the Playbook URL row | no action: puts the playbook's link on the clipboard and writes nothing; a refused write says "Could not reach the clipboard." and leaves the icon on Copy link (dec.2026-11-29.the-url-copy-says-when-it-cannot-reach-the-clipboard) | actor.lawyer, actor.legal-admin | fe:clavia/playbooks/PublishPlaybookDialog.tsx "aria-label={copied ? 'Copied' : 'Copy link'} data-copied={copied \|\| undefined} disabled={!copyName} onClick={() => void copy()}>" |

Publish saves the typing first. Then it writes the link name and who can view it. Then it
publishes. When only who can view it changed, it skips the publish and writes no version
(obj-lb-playbook-version.lb-playbook-publish.r.nothing-new-holds-publish-changes-back).

### Delete questions

- **Normal:** a title, one sentence on what will happen, Cancel (with the focus) and Delete.
- **Empty, error, deleted linked item:** n/a, a question reads nothing; what a delete does when the
  thing is already gone is on its action page.

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.confirm-delete-playbook.delete | Delete, under This will permanently delete “<name>” with its clauses and versions, even if it was published or a contract uses it. | the question's foot, on the right | obj-lb-playbook.lb-playbook-archive-delete | actor.lawyer, actor.legal-admin | fe:clavia/playbooks/ConfirmDeletePlaybook.tsx "onConfirm={pending.run}" |
| screen.confirm-delete-playbook.cancel | Cancel | the question's foot, on the left | no action: closes the question and deletes nothing | actor.lawyer, actor.legal-admin | fe:clavia/shared/ClaviaConfirm.tsx "Cancel" |
| screen.confirm-delete-section.delete | Delete, under This will delete “<section>” and the <n> clauses in it. | the question's foot, on the right | obj-lb-playbook-clause.remove | actor.lawyer, actor.legal-admin | fe:clavia/playbooks/PlaybookView.tsx "onConfirm={() => deleteSection(confirmSec)}" |
| screen.confirm-delete-section.cancel | Cancel | the question's foot, on the left | no action: closes the question and deletes nothing | actor.lawyer, actor.legal-admin | fe:clavia/playbooks/PlaybookView.tsx "onClose={() => setConfirmSec(null)}" |
| screen.confirm-delete-clause.delete | Delete | the question's foot, on the right | obj-lb-playbook-clause.remove | actor.lawyer, actor.legal-admin | fe:clavia/playbooks/PlaybookView.tsx "onConfirm={() => deleteClause(confirmCl)}" |
| screen.confirm-delete-clause.cancel | Cancel | the question's foot, on the left | no action: closes the question and deletes nothing | actor.lawyer, actor.legal-admin | fe:clavia/playbooks/PlaybookView.tsx "onClose={() => setConfirmCl(null)}" |

The playbook question says the delete is permanent, takes the clauses and versions, and runs even
when the playbook was published or a contract uses it; it no longer says the playbook is archived
instead (obj-lb-playbook.lb-playbook-archive-delete.r.a-delete-is-unconditional). That row is the
delete page's.

### Playbooks routes

- **Normal:** the routes draw the list, the Build with AI page, or a playbook over the list.
- **Empty, error:** n/a, the routes read nothing; each screen they draw has its own.
- **Deleted linked item:** a key waiting out its Undo goes back to the list
  (obj-lb-playbook.r.a-link-opens-one-playbook); a key no playbook holds says the playbook no longer
  exists (conv.deleted-link.r.a-deleted-link-reads-as-deleted).

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.playbooks-screen.gone-redirect | Autosave: a playbook's address is opened | `event: auto`, on /playbooks/<key> for a key waiting out its Undo | no action: goes back to the list and opens nothing | actor.lawyer, actor.legal-admin | fe:clavia/screens/PlaybooksScreen.tsx "if (gone) return <Navigate" |

## Screen cases
| id | case | rule, example or reason |
|---|---|---|
| screen.playbooks-list-screen.k.figures | figures | obj-lb-playbook.r.the-list-figures |
| screen.playbooks-list-screen.k.before-first-answer | before-first-answer | obj-lb-playbook.r.the-list-reads-200-and-shows-25-at-a-time |
| screen.playbooks-list-screen.k.loads-in-pieces | loads-in-pieces | obj-lb-playbook.r.the-list-reads-200-and-shows-25-at-a-time |
| screen.playbooks-list-screen.k.direct-link | direct-link | obj-lb-playbook.r.a-link-opens-one-playbook |
| screen.playbooks-list-screen.k.filter-cleared | filter-cleared | obj-lb-playbook.r.the-list-reads-200-and-shows-25-at-a-time |
| screen.playbooks-list-screen.k.partly-loaded | partly-loaded | obj-lb-playbook.r.the-list-says-what-went-wrong |
| screen.playbooks-list-screen.k.piece-fails | piece-fails | obj-lb-playbook.r.the-list-says-what-went-wrong |
| screen.new-playbook-menu.k.figures | figures | n/a: the menu shows no number |
| screen.new-playbook-menu.k.before-first-answer | before-first-answer | n/a: the menu reads nothing and draws at once |
| screen.new-playbook-menu.k.loads-in-pieces | loads-in-pieces | n/a: the menu reads nothing |
| screen.playbook-create-screen.k.figures | figures | n/a: the page shows no number |
| screen.playbook-create-screen.k.before-first-answer | before-first-answer | n/a: the page reads nothing and draws at once |
| screen.playbook-create-screen.k.loads-in-pieces | loads-in-pieces | n/a: the page reads nothing |
| screen.playbook-artifact.k.figures | figures | obj-lb-playbook-version.r.the-versions-list-reads-up-to-100 |
| screen.playbook-artifact.k.before-first-answer | before-first-answer | obj-lb-playbook-clause.r.the-sheet-reads-up-to-300-clauses |
| screen.playbook-artifact.k.loads-in-pieces | loads-in-pieces | n/a: the header waits for the playbook, its clauses, its versions and the names of its people, and then draws once |
| screen.playbook-view.k.figures | figures | obj-lb-playbook-clause.r.the-sheet-counts-its-clauses |
| screen.playbook-view.k.before-first-answer | before-first-answer | obj-lb-playbook-clause.r.the-sheet-reads-up-to-300-clauses |
| screen.playbook-view.k.loads-in-pieces | loads-in-pieces | n/a: the sheet is drawn from one read of every clause, held back until the versions have answered too |
| screen.playbook-chat.k.figures | figures | n/a: the chat shows no number of this app's; its turns are the platform copilot's |
| screen.playbook-chat.k.before-first-answer | before-first-answer | n/a: the chat is the platform copilot's own view, and the playbook beside it is screen.playbook-view's |
| screen.playbook-chat.k.loads-in-pieces | loads-in-pieces | n/a: this app reads nothing in pieces here; a reply's playbook is read again a few times until its canvas is written, then brought in whole |
| screen.playbook-chat-gate.k.figures | figures | n/a: the gate shows no number |
| screen.playbook-chat-gate.k.before-first-answer | before-first-answer | n/a: it draws one circular loader in the middle of the chat's column, labelled Opening this chat… for a screen reader, until the playbook and the signed-in person are read, then the chat or the gate (fe:clavia/playbooks/PlaybookChatGate.tsx "<PageLoader label=") |
| screen.playbook-chat-gate.k.loads-in-pieces | loads-in-pieces | n/a: one read of the playbook decides it |
| screen.playbook-comments-pane.k.figures | figures | n/a: the panel's only numbers are the Open and Resolved counts of the threads it shows, counted in the browser from the newest read |
| screen.playbook-comments-pane.k.before-first-answer | before-first-answer | n/a: it says "Loading the comments…" until the first read answers |
| screen.playbook-comments-pane.k.loads-in-pieces | loads-in-pieces | n/a: one read of every thread on the playbook fills it |
| screen.playbook-comments-pane.k.piece-fails | piece-fails | obj-lb-playbook.r.the-comments-panel-says-a-read-failed |
| screen.playbook-details-page.k.figures | figures | n/a: the link page shows the published version's clauses and no number of its own; the sheet's count is screen.playbook-view's |
| screen.playbook-details-page.k.before-first-answer | before-first-answer | obj-lb-playbook.r.a-link-opens-one-playbook |
| screen.playbook-details-page.k.loads-in-pieces | loads-in-pieces | n/a: it shows the grey frame with "Opening the playbook…" until the link name is read and the playbook has opened, then the published version whole |
| screen.artifact-blocked.k.figures | figures | n/a: the page shows no number |
| screen.artifact-blocked.k.before-first-answer | before-first-answer | n/a: it is drawn only after the read that blocks it has answered |
| screen.artifact-blocked.k.loads-in-pieces | loads-in-pieces | n/a: it reads nothing |
| screen.artifact-blocked.k.speed | speed | n/a: no load target is set for this page; it reads nothing and is drawn only after the read that blocks it has answered |
| screen.artifact-blocked.k.how-records-open | how-records-open | n/a: the page names no record; it says only that the playbook cannot be seen or is not there |
| screen.artifact-blocked.k.keyboard | keyboard | n/a: the page has one button and no menu, popover, grid or list; Tab reaches Back to Playbooks and Enter presses it |
| screen.rename-playbook-dialog.k.figures | figures | n/a: the dialog shows no number |
| screen.rename-playbook-dialog.k.before-first-answer | before-first-answer | n/a: the dialog opens filled with the name the list already holds |
| screen.rename-playbook-dialog.k.loads-in-pieces | loads-in-pieces | n/a: the dialog reads the row again only when Rename is pressed |
| screen.share-playbook-dialog.k.figures | figures | n/a: its one number, People with access (n), counts the owner and each id the playbook is shared with, as the dialog read them |
| screen.share-playbook-dialog.k.before-first-answer | before-first-answer | n/a: it says it is loading who has access until the read answers |
| screen.share-playbook-dialog.k.loads-in-pieces | loads-in-pieces | n/a: one read of the playbook fills it |
| screen.publish-playbook-dialog.k.figures | figures | n/a: the dialog shows no total; the Visible to row shows the first two people picked and +n for the rest, counted from the dialog's own picks, not from a read |
| screen.publish-playbook-dialog.k.before-first-answer | before-first-answer | n/a: the dialog opens on the playbook the canvas already read; only the link name's check waits, and it says Checking availability… meanwhile |
| screen.publish-playbook-dialog.k.loads-in-pieces | loads-in-pieces | n/a: the dialog reads nothing in pieces; the people search reads more names as the list is scrolled, and that list is the platform's |
| screen.url-field.k.figures | figures | n/a: the row shows no number |
| screen.url-field.k.before-first-answer | before-first-answer | n/a: the row draws the name it is given at once |
| screen.url-field.k.loads-in-pieces | loads-in-pieces | n/a: the row reads nothing |
| screen.confirm-delete-playbook.k.figures | figures | n/a: the question shows no number |
| screen.confirm-delete-playbook.k.before-first-answer | before-first-answer | n/a: the question reads nothing; it opens with the name the screen holds |
| screen.confirm-delete-playbook.k.loads-in-pieces | loads-in-pieces | n/a: the question reads nothing |
| screen.confirm-delete-section.k.figures | figures | obj-lb-playbook-clause.remove.r.a-section-delete-asks-first |
| screen.confirm-delete-section.k.before-first-answer | before-first-answer | n/a: the question reads nothing; it counts the clauses already on the sheet |
| screen.confirm-delete-section.k.loads-in-pieces | loads-in-pieces | n/a: the question reads nothing |
| screen.confirm-delete-clause.k.figures | figures | n/a: the question names one clause and no number |
| screen.confirm-delete-clause.k.before-first-answer | before-first-answer | n/a: it reads nothing |
| screen.confirm-delete-clause.k.loads-in-pieces | loads-in-pieces | n/a: it reads nothing |
| screen.playbooks-screen.k.figures | figures | n/a: the routes draw nothing of their own |
| screen.playbooks-screen.k.before-first-answer | before-first-answer | n/a: the routes draw nothing of their own |
| screen.playbooks-screen.k.loads-in-pieces | loads-in-pieces | n/a: the routes read nothing |
