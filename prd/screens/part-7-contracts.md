---
id: book.screens-part-7-contracts
kind: screens
title: Screens index: Contracts
status: draft
---

# Screens index: Contracts

Every redline control on the web Review screen, with the one action it calls. Behaviour is never written here; it is on the action page.

**This page holds only the redline targets.** Review is at route `/review`, opened with the contract's key (fe:App.tsx "element={<ReviewScreen />}"). Its controls today, Start review, Apply, Grade and Complete review, call actions that are not-written rows on [features.md](../part-0-front/features.md), so they get rows here when their pages are written. Every row below is a target with no code yet. Its words come from the request of 2026-11-01, never from code. The prototype artifact the request names is not saved in this repo, so no `proto` quote is possible. The Word add-in's pane is another session's, and is not indexed here.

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
| screen.intake-list.assignee-option | one app user's name | [answers/legal-activity-legal-intake-update-field.md](../answers/legal-activity-legal-intake-update-field.md) |
| screen.intake-list.assignee-reroute | Run the routing rules again | [answers/obj-lb-request-lb-intake-route-request.md](../answers/obj-lb-request-lb-intake-route-request.md) |
| screen.intake-list.due-button | the due date, for example 20 Nov 2026, or Set a date | [answers/legal-activity-legal-intake-update-field.md](../answers/legal-activity-legal-intake-update-field.md) |
| screen.intake-list.row-delete | Delete (the request page's own menu keeps Delete Request) | [answers/legal-request-delete.md](../answers/legal-request-delete.md) |
| screen.intake-list.row-follow | Follow, or Unfollow on a request you follow | [answers/legal-activity-legal-intake-update-field.md](../answers/legal-activity-legal-intake-update-field.md) |
| screen.intake-list.row-mark-completed | Mark as Completed | [answers/legal-activity-legal-intake-update-field.md](../answers/legal-activity-legal-intake-update-field.md) |
| screen.intake-list.row-reopen | Reopen | [answers/legal-activity-legal-intake-update-field.md](../answers/legal-activity-legal-intake-update-field.md) |
| screen.intake-list.status-option | New, Drafting, Negotiation, Waiting, Out for signature, Signed or Cancelled | [answers/legal-activity-legal-intake-update-field.md](../answers/legal-activity-legal-intake-update-field.md) |
| screen.playbooks-list-screen.open-playbook | no words: nobody presses it | [answers/canvas-open-playbook.md](../answers/canvas-open-playbook.md) |
| screen.project-page.chat | the chat's own title | [answers/chat-thread-seed.md](../answers/chat-thread-seed.md) |
| screen.project-page.open-playbook | the item's own name | [answers/canvas-open-playbook.md](../answers/canvas-open-playbook.md) |
| screen.rename-chat.enter | Enter | [answers/chat-thread-rename.md](../answers/chat-thread-rename.md) |
| screen.rename-chat.update | Update, drawn off while the field is empty or a save is running | [answers/chat-thread-rename.md](../answers/chat-thread-rename.md) |
| screen.request-artifact.submit | Submit Request, or Open <request key> once it is sent | [answers/chat-thread-ask.md](../answers/chat-thread-ask.md) |
| screen.request-form.submit | Submit Request, with Uploading… while the chosen files go up and Submitting… while it runs | [answers/legal-intake-settings-legal-intake-create-request.md](../answers/legal-intake-settings-legal-intake-create-request.md) |
| screen.request-page.add-stakeholder | Add a stakeholder, over a searchable picker of people | [answers/legal-activity-legal-intake-change-deal-team.md](../answers/legal-activity-legal-intake-change-deal-team.md) |
| screen.request-page.assignee-option | one app user's name | [answers/legal-activity-legal-intake-update-field.md](../answers/legal-activity-legal-intake-update-field.md) |
| screen.request-page.check-again | Check again, and Checking… while it runs | [answers/obj-lb-request-lb-intake-check-details.md](../answers/obj-lb-request-lb-intake-check-details.md) |
| screen.request-page.delete-document | Delete | [answers/legal-document-delete.md](../answers/legal-document-delete.md) |
| screen.request-page.download | Download (aria-label), and Download on the document's ⋯ menu for the newest version | [answers/legal-document-download.md](../answers/legal-document-download.md) |
| screen.request-page.email-review-open-in-outlook | Open in Outlook | [answers/legal-email-create.md](../answers/legal-email-create.md) |
| screen.request-page.follow | Follow, and Unfollow once it is on | [answers/legal-activity-legal-intake-update-field.md](../answers/legal-activity-legal-intake-update-field.md) |
| screen.request-page.more-check | Check what is missing | [answers/obj-lb-request-lb-intake-check-details.md](../answers/obj-lb-request-lb-intake-check-details.md) |
| screen.request-page.more-delete | Delete Request | [answers/legal-request-delete.md](../answers/legal-request-delete.md) |
| screen.request-page.more-mark-completed | Mark as Completed | [answers/legal-activity-legal-intake-update-field.md](../answers/legal-activity-legal-intake-update-field.md) |
| screen.request-page.more-message | Message <the requester's first name> | [answers/legal-activity-legal-intake-add-note.md](../answers/legal-activity-legal-intake-add-note.md) or [answers/legal-activity-legal-intake-update-field.md](../answers/legal-activity-legal-intake-update-field.md) |
| screen.request-page.more-reroute | Run the routing rules again | [answers/obj-lb-request-lb-intake-route-request.md](../answers/obj-lb-request-lb-intake-route-request.md) |
| screen.request-page.open-in-word | Open in Word, or Open in Word (read only) on a locked document | [answers/legal-document-open-in-editor.md](../answers/legal-document-open-in-editor.md) |
| screen.request-page.reconnect-editor | Reconnect, inside a "Not syncing, reconnect" band | [answers/legal-document-reconnect-editor.md](../answers/legal-document-reconnect-editor.md) |
| screen.request-page.remove-stakeholder | Remove, inside a ⋯ menu (More for <name>) | [answers/legal-activity-legal-intake-change-deal-team.md](../answers/legal-activity-legal-intake-change-deal-team.md) or [answers/legal-activity-legal-intake-update-field.md](../answers/legal-activity-legal-intake-update-field.md) |
| screen.request-page.rename-document | Rename | [answers/legal-document-update.md](../answers/legal-document-update.md) |
| screen.request-page.rename-version | Rename a Version | [answers/legal-document-update.md](../answers/legal-document-update.md) |
| screen.request-page.say-box | the chosen kind's placeholder, for example Write a reply the requester will see… | [answers/legal-activity-legal-intake-add-note.md](../answers/legal-activity-legal-intake-add-note.md) |
| screen.request-page.say-send | Send the reply, or Post it (aria-label) | [answers/legal-activity-legal-intake-add-note.md](../answers/legal-activity-legal-intake-add-note.md) |
| screen.request-page.status-option-cancelled | Cancelled | [answers/legal-activity-legal-intake-update-field.md](../answers/legal-activity-legal-intake-update-field.md) |
| screen.request-page.upload-document | Upload a document, with Uploading… while the file goes up and Adding… while it is put on the request | [answers/legal-document-add.md](../answers/legal-document-add.md) |
| screen.request-page.upload-our-revision | Upload Our Revision | [answers/legal-document-add.md](../answers/legal-document-add.md) |
| screen.request-page.upload-their-markup | Upload Their Markup | [answers/legal-document-add.md](../answers/legal-document-add.md) |
| screen.request-page.version-upload-dialog | Upload v<n>: the file, its size and v<n> of <document>; Version name, filled with Our revision or <counterparty's first name>’s markup; Comment, optional; Cancel and Upload | [answers/legal-document-add.md](../answers/legal-document-add.md) or [answers/legal-activity-legal-intake-add-note.md](../answers/legal-activity-legal-intake-add-note.md) |
| screen.requester-portal.send-answer | Send Answer, and Sending… while it runs | [answers/legal-activity-legal-intake-add-note.md](../answers/legal-activity-legal-intake-add-note.md) |
| screen.template-page.create-draft | Create Draft | [answers/chat-thread-seed.md](../answers/chat-thread-seed.md) |
| screen.templates-list.edit-template | "Edit" | [answers/legal-template-update.md](../answers/legal-template-update.md) |
| screen.templates-list.new-template | "New Template" | [answers/legal-template-create.md](../answers/legal-template-create.md) |
| screen.templates-list.open-in-word | "Open in Word" | [answers/legal-template-open-in-editor.md](../answers/legal-template-open-in-editor.md) |
| screen.templates-list.publish | "Publish" | [answers/legal-template-update.md](../answers/legal-template-update.md) |
| screen.thread-screen.artifact-shortcut | Open <the thing's name> (the aria-label) | [answers/canvas-open-playbook.md](../answers/canvas-open-playbook.md) or [answers/canvas-open-request.md](../answers/canvas-open-request.md) |
| screen.thread-screen.request-canvas | no words: nobody presses it | [answers/canvas-open-request.md](../answers/canvas-open-request.md) |
| screen.title.delete | Delete, with D as its key hint, drawn as a danger item | [answers/chat-thread-remove.md](../answers/chat-thread-remove.md) |
| screen.vault-file.ask-clavia | Ask Clavia | [answers/chat-thread-start.md](../answers/chat-thread-start.md) |
| screen.vault-page.ask-clavia | Ask Clavia | [answers/chat-thread-start.md](../answers/chat-thread-start.md) |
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

## Screen cases
| id | case | rule, example or reason |
|---|---|---|
| screen.web-review.k.figures | figures | q.obj-lb-contract-review-clause-where-redline-work-is-saved |
| screen.web-review.k.before-first-answer | before-first-answer | n/a: today the screen shows "Loading the review…" until the contract answers, and the redline adds no read of its own until q.obj-lb-contract-review-clause-where-redline-work-is-saved is answered |
| screen.web-review.k.loads-in-pieces | loads-in-pieces | obj-lb-contract-review-clause.r.the-text-is-the-newest-counterparty-version |
| screen.web-review.k.partly-loaded | partly-loaded | n/a: the contract pane says Loading the contract… only while both the text and the clauses are out, and the clause panel says Loading the review… until its clauses answer |
| screen.web-review.k.piece-fails | piece-fails | n/a: failed clauses show their own error line in the clause panel while the text still shows, and a failed text read is not said: the pane draws the clauses one by one instead |
| screen.web-review.k.direct-link | direct-link | obj-lb-contract-review-clause.x.theirs-v3-is-shown |
| screen.web-review.k.filter-cleared | filter-cleared | n/a: the Review screen has no filter to clear |
