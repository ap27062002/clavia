---
slice: slice.lb-1300-a-playbook-put-away-is-refused
bug: bug.a-playbook-put-away-shows-its-key
finder: finder-a
angle: by thing
kind_of_miss: an action that reads another thing has no rule for that thing being put away or gone by the time it runs, so its refusal shows inside words such as a record key instead of plain words
---

| place | why it may be the same miss |
|---|---|
| legal-document.run-playbook.k.deleted-link | still points only at x.the-nda-is-deleted (the document); the new rule r.a-playbook-put-away-is-refused is not named in this row, so the row answers one thing of the two it reads |
| google-docs-add-on.run-playbook.k.deleted-link | reads obj-lb-playbook; its row is x.google-refuses-the-read (the Google read), silent on the playbook put away between the pick and Run and on the words shown |
| google-docs-add-on.refine-suggestion.k.deleted-link | reads obj-lb-playbook; row is r.edit-with-ai-rewrites-the-card, no word on the playbook archived or deleted before the refine runs |
| google-docs-add-on.apply-suggestion.k.deleted-link | reads obj-lb-playbook; row is x.raj-changed-the-clause (the document changed), silent on the playbook clause being put away |
| legal-document.refine-suggestion.k.deleted-link | reads obj-lb-playbook; row is n/a 'the card holds the playbook clause's wording it was made with', which says it still runs but not what is said if the server re-reads the playbook and finds it put away |
| legal-document.apply-suggestion.k.deleted-link | a card made by a playbook run; row covers a read-only document only, silent on the playbook that made the card being put away |
| chat-thread.compare-two-versions.k.deleted-link | reads obj-lb-playbook; n/a settled by dec.2026-11-30.a-gone-job-input-is-named-and-nothing-runs: it names a deleted input, not one put away (archived) or the words with no key |
| chat-thread.redline-against-a-playbook.r.a-gone-input-is-named-and-nothing-runs | covers a playbook 'deleted or not theirs to open' before Send; an archived or put-away playbook and the no-inside-key wording are not said |
| chat-thread.playbook-thread.k.deleted-link | touches the playbook's chat link; covers a deleted chat, silent on the playbook put away while its thread is open and a message sent in it |
| chat-turn.mark-up-a-document | reads obj-lb-playbook; the page has no deleted-link row at all |
| chat-turn.show-tracked-changes-on-a-document.k.deleted-link | reads obj-lb-playbook; row is only a question q.chat-turn-mark-up-a-document-a-card-keeps-the-playbooks-words, not a decided rule or words |
| chat-turn.hand-the-playbook-to-the-agent.k.deleted-link | reads obj-lb-playbook and its clauses; row is only the open question about a card keeping the playbook's words, nothing on a playbook put away before the hand-over |
| legal-request.answer-channel-ask.r.a-paper-that-is-gone-is-never-a-source | covers a playbook archived before the ask (never a source), not one put away between the pick and the answer, and no words said to the person |
| legal-request.reply-to-mail-ask.k.deleted-link | reads playbook, clause, template, repository document; points at the answer-channel-ask rule, silent on a thing put away while the reply is being written |
| legal-request.start-channel-agent.k.deleted-link | reads playbook, template, repository document; same borrowed row, silent on put away while the agent runs |
| legal-request.ask-for-missing-details.k.deleted-link | reads legal-template; row points at where the waiting is remembered, silent on the template put away or turned off while the ask waits |
| legal-request.submit-slack-form.r.a-template-gone-by-submit | covers a template gone by submit; says nothing of an archived or turned-off template or of the words shown (no template key) |
| legal-request.open-slack-form.k.deleted-link | reads legal-template; row is connect-slack listens-only-where-connected, silent on the template put away before the form opens |
| legal-request.open-teams-form.k.deleted-link | reads legal-template; row is connect-teams, silent on the template put away before the form opens |
| legal-request.raise-from-mail.k.deleted-link | reads legal-template and intake settings; row is how-short-the-window-is, silent on the template put away |
| legal-request.r.a-picked-template-that-is-gone | covers a gone template; silent on a template archived (put away) after the pick and on the wording |
| legal-template.make-a-draft.r.no-longer-available | covers the template version no longer available; check that it holds for a template put away and that it says plain words, not a template key |
| legal-template.download-filled.k.deleted-link | reads legal-template-version; points at make-a-draft no-longer-available, silent on the template archived between pick and download |
| legal-template.fill-with-clavia.k.deleted-link | reads template version and repository document; row is only q.legal-template-make-a-draft-after-it-is-archived, an open question, not a rule |
| legal-template.describe | reads template version, repository document, chat-thread; the page has no deleted-link row |
| legal-template.edit-with-chat | reads chat-thread and template field; the page has no deleted-link row |
| legal-template.extract | reads repository document, template version, chat-thread; no deleted-link row |
| legal-template.rework-with-chat | reads template version, repository document, chat-thread; no deleted-link row |
| legal-template.upload | reads template version and chat-thread; no deleted-link row |
| legal-template.start-extracting.k.deleted-link | reads repository document; row covers a repository contract deleted after the pick, silent on one put away or its words |
| legal-template.start-describing.k.deleted-link | reads repository document and chat-thread; row is a basis gone before drafting, silent on put away and on words |
| legal-template.clone.k.deleted-link | reads template version; borrowed row legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends covers delete, not archive |
| legal-template.restore-a-version.k.deleted-link | same borrowed delete row; a template archived (put away) before the restore is not said |
| legal-template.download.k.deleted-link | same borrowed delete row; archived template and words not said |
| legal-template.open-in-editor.k.deleted-link | reads intake settings; same borrowed delete row, silent on the editor setting being turned off after the pick |
| legal-template-version.publish.k.deleted-link | reads legal-template and its suggestions; borrowed delete row, silent on the template archived while the publish box is open |
| legal-template-version.open-publish-box.k.deleted-link | n/a row says a Publish pressed after the template is gone is refused by the delete rule; archived is not covered |
| legal-template-comment.add.k.deleted-link | reads legal-template; covers a deleted template, silent on one archived |
| legal-template-suggestion.accept.k.deleted-link | reads template and field; covers a gone text or field, silent on a template archived meanwhile |
| legal-intake-settings.set-template-edit-mode.k.deleted-link | reads legal-template; row is word-mode-needs-sharepoint, silent on a connection turned off or a template put away when the mode is set |
| canvas.open-template.r.a-gone-template-keeps-the-frame-open | covers a gone template; says nothing of an archived template |
| canvas.open-playbook | touches canvas.l.playbook; the page has no deleted-link row for a playbook put away before the panel opens |
| canvas.set-version | touches canvas.l.playbook; no deleted-link row for the playbook put away while a version is chosen |
| canvas.close | touches canvas.l.playbook and request draft; no deleted-link row |
| canvas.open-request | touches canvas.l.request-draft; no deleted-link row for a request gone before the open |
| chat-thread.gather-my-actionables.k.deleted-link | reads legal-request; row is only a question q.chat-thread-gather-my-actionables-the-ask-is-gone |
| chat-thread.summarise-a-contract.k.deleted-link | reads repository document; n/a settled by the gone-job-input decision, which covers deleted not put away, and does not fix the wording |
| chat-thread.build-a-renewal-calendar.k.deleted-link | reads repository document; same decision, deleted only |
| chat-thread.template-thread.k.deleted-link | reads legal-template; row is a deleted conversation clears the link, silent on the template put away |
| chat-thread.remove | touches the playbook, template and artifact thread links; the page has no deleted-link row |
| obj-lb-playbook-version.lb-playbook-publish.x.deleted-while-the-dialog-was-open | deleted while the dialog was open; an archive between open and Publish is not said |
| obj-lb-playbook.lb-playbook-duplicate.x.the-source-is-gone | source gone; a source put away (archived) before Duplicate is not said |
| obj-lb-playbook.lb-playbook-restore-version.k.deleted-link | reads versions and review clauses; row keeps the automation's checks, silent on the playbook archived or deleted before the restore |
| e-playbook.r.a-gone-agent-playbook-is-skipped | e-playbook gone is skipped; an agent playbook turned off is not said |
| obj-lb-playbook.change-owner.k.deleted-link | touches owner and chat; row is the generic conv.deleted-link, no words or put-away case for the new owner being gone |
| obj-lb-playbook.set-audience.k.deleted-link | touches shared-with; generic conv.deleted-link row, silent on a person or team put away before saving |
| obj-lb-playbook-clause.add.k.deleted-link | reads obj-lb-playbook; row says a save after a real delete is refused, silent on a playbook archived meanwhile and on the words |
| obj-lb-playbook-clause.edit.k.deleted-link | same row; archived playbook between open and save not said |
| obj-lb-playbook-clause.remove.k.deleted-link | clause a review cites is removed too; playbook put away not said |
| obj-lb-playbook-clause.rename-section.k.deleted-link | same row; archived playbook not said |
| obj-lb-playbook-clause.reorder.k.deleted-link | same row; archived playbook not said |
| obj-lb-playbook.edit-description.k.deleted-link | archive-delete row only; archived playbook not said |
| obj-lb-playbook.rename.k.deleted-link | a failed rename says so; a playbook put away not said |
| obj-lb-playbook.lb-playbook-archive-archive.k.deleted-link | a link opens one playbook; two people archiving the same playbook, or archive after a delete, and its words, not said |
| obj-lb-playbook.lb-playbook-archive-unarchive.k.deleted-link | same borrowed row; restore of a playbook deleted meanwhile, and its words, not said |
| obj-lb-contract-review-clause.accept-suggestion | reads obj-lb-document-version; page has no deleted-link row for the playbook that made the suggestion or the version put away |
| obj-lb-contract-review-clause.accept-all | reads document version; no deleted-link row |
| obj-lb-contract-review-clause.reject-suggestion | reads document version; no deleted-link row |
| obj-lb-contract-review-clause.reject-all | reads document version; no deleted-link row |
| obj-lb-contract-review-clause.edit-clause | reads document version; no deleted-link row |
| obj-lb-contract-review-clause.restore-original | reads document version; no deleted-link row |
| obj-lb-document-version.finish-review | reads review clauses; no deleted-link row |
| legal-document.add.r.refuses-a-deleted-document | covers a deleted document; the request put away or closed between pick and add is not said, nor the words |
| legal-document.download | reads legal-request and comment; no deleted-link row |
| legal-document.open-in-editor | reads legal-request; no deleted-link row, and no case for the editor turned off |
| legal-document.reconnect-editor | reads legal-request; no deleted-link row |
| legal-comment.sync-comment | reads legal-document; no deleted-link row |
| legal-email.create | reads request and document; no deleted-link row |
| legal-email.log-reply | reads legal-email; no deleted-link row |
| legal-email.mark-sent | reads legal-request; no deleted-link row |
| legal-document.delete | touches comment, request main document, email; no deleted-link row |
| legal-document.reclaim-as-version | touches legal-document.l.request; no deleted-link row |
| legal-request.delete | touches activity, document, comment, email; no deleted-link row |
| legal-activity.post-update-to-channel.k.deleted-link | reads request and document; row is an update that cannot be posted, silent on the channel connection turned off |
| legal-activity.tell-the-assignee.k.deleted-link | reads intake settings and agent user setting; no-slack-or-teams-match, silent on a channel connection turned off |
| legal-request.send-daily-digest.k.deleted-link | reads intake settings, agent user setting, review row; no slack or teams match, silent on a review row or table gone and a channel turned off |
| legal-request.raise-from-channel.k.deleted-link | reads intake settings; row is unmatched sender, silent on a channel disconnected meanwhile |
| legal-request.join-channel-ask.k.deleted-link | reads legal-activity; row is only about how short the window is |
| legal-activity.legal-intake-add-note | touches request, who, document; no deleted-link row |
| legal-activity.legal-intake-change-deal-team | touches request, deal team, assignee; no deleted-link row |
| legal-activity.legal-intake-update-field | touches request, who, assignee; no deleted-link row |
| legal-intake-settings.legal-intake-create-request | touches submitter and templates; no deleted-link row, and a template put away before submit is not said |
| obj-lb-request.assign | touches assignee; no deleted-link row for an assignee put away (removed or switched off) |
| obj-lb-request.lb-intake-create-request | touches counterparty, deal, submitter; no deleted-link row |
| obj-lb-request.lb-intake-route-request | touches assignee, rule, deal; no deleted-link row for a routing rule or assignee put away |
| obj-lb-request.lb-intake-check-details | touches deal; no deleted-link row |
| obj-lb-request.delete | touches request activity; no deleted-link row |
| obj-lb-request-activity.lb-intake-post-activity | touches request and who; no deleted-link row |
| chat-thread.request-thread | touches the draft link; no deleted-link row |
| legal-repository-document.set-type.k.deleted-link | borrowed delete row; silent on a type, counterparty or field value that is turned off |
| legal-repository-document.set-counterparty.k.deleted-link | borrowed delete row; a counterparty put away meanwhile not said |
| legal-repository-document.share.k.deleted-link | touches shared-with; a person or team put away not said |
| legal-repository-import.add-from-connection.k.deleted-link | a file that cannot be copied; the connection itself turned off or removed between pick and add, and its words, not said |
| legal-repository-import.retry.k.deleted-link | same row; a connection put away since the first try not said |
| legal-repository-import.add-signed-in-clavia.r.the-request-document-is-gone | request document gone; silent on the request or document put away and the words |
| legal-review-table.start-from-a-search | reads repository document; no deleted-link row |
| legal-review-row.add | reads table, repository document, column; no deleted-link row, unlike its sibling add-from-the-repository |
| legal-review-column.add-first-columns | reads table and row; no deleted-link row |
| legal-review-column.add-from-templates.k.deleted-link | reads legal-review-template; row is which templates a person sees, silent on a template deleted between pick and add |
| legal-review-table.start-from-a-template.k.deleted-link | reads legal-review-template; n/a 'can't be deleted in this version', silent on it being put away and on the future when it can |
| legal-review-chat.send-from-the-create-page.k.deleted-link | reads review template and repository document; row keeps typed words as a draft, silent on the chipped template or document put away at Send and the words |
| legal-review-chat.ask-for-documents.k.deleted-link | reads repository document; row is a company with no documents, silent on one put away mid-ask |
| legal-review-table.archive.k.deleted-link | reads watched folder; row is only an active table is archived, silent on the folder put away |
| legal-review-table.restore.k.deleted-link | reads watched folder; a gone folder changes nothing, the words shown to the person are not said |
| legal-review-row.add-from-a-folder-service.k.deleted-link | reads table and column; row is a gone folder changes nothing, a folder connection turned off before the add and its words not said |
| legal-review-row.add-from-watched-folders.k.deleted-link | a new file gone is left out; the folder put away not said |
| legal-review-reading.update-changed-files.k.deleted-link | a changed file gone before update; the watched folder or connection put away not said |
| legal-review-answer.read.k.deleted-link | covers a row or column gone; the instruction or reading put away meanwhile is not said |
| legal-review-answer.reread.k.deleted-link | same borrowed row; instruction put away not said |
| legal-review-instruction.change.k.deleted-link | an instruction it cannot find; the column or table put away meanwhile not said, and the words |
| legal-review-instruction.remove.k.deleted-link | same; words shown not said |
| legal-review-instruction.save.k.deleted-link | borrowed deleted-chat row; the column or table put away before the save not said |
| legal-review-view.set-wrap.k.deleted-link | n/a deleted table takes the view; archived table not said |
| legal-review-table.export.k.deleted-link | n/a the file is made as the table stands; table archived or access lost between press and make not said |
| legal-review-table.email-export.k.deleted-link | access checked when the file is made; the refusal's words not said |
| legal-review-comment.add.k.deleted-link | n/a: refused 'with the row or column it belonged to'; the words shown are not said |
| legal-review-comment.edit.k.deleted-link | refused as its words are gone; the words shown not said |
| legal-review-comment.tell-the-mentioned.k.deleted-link | reads answer and table; a person mentioned and put away (switched off) before the notice not said |
| legal-review-answer.mark-a-mentioning-answer.k.deleted-link | reads column; row is a mention becomes plain text, silent on a mentioned person put away |
| legal-review-row.assign.k.deleted-link | an assignee who loses the table; an assignee put away (switched off) between pick and Assign not said |
| legal-review-row.tell-the-assignee.k.deleted-link | link opens the table at their rows; a row, table or assignee put away not said |
| legal-review-chat.open-a-table.k.deleted-link | a deleted table's link says so; an archived table not said |
| legal-review-template.create.k.deleted-link | reads table and column; row is losing access, silent on the table archived or deleted meanwhile |
| skill.delete-skill.k.deleted-link | a skill already gone; the chats and settings that use it, and what a chat that picked it says, not said |
| skill.edit-skill.k.deleted-link | a skill that is gone; a skill put away or turned off while a chat uses it, and the words, not said |
| chat-thread.use-the-prompt-library.k.deleted-link | reads nothing in front matter; a prompt, skill or playbook it names being put away between pick and use is not said |
| chat-thread.tag-in-an-ask.k.deleted-link | reads nothing in front matter; a tagged playbook, template or document put away before Send is not said |
| chat-thread.attach-context.k.deleted-link | reads nothing in front matter; an attached thing put away before Send is not said |
| chat-thread.edit-a-document.k.deleted-link | reads nothing in front matter; the document or a cited playbook put away before Send is not said |
| chat-thread.improve-an-ask.k.deleted-link | reads nothing in front matter although the page names playbooks; a playbook picked in the ask then put away is not said |
| chat-turn.press-a-suggestion.k.deleted-link | a suggestion that names a playbook, template or document put away since it was drawn is not said |
| legal-document.ask-in-pane.k.deleted-link | page names playbooks, reads nothing in front matter; a playbook put away between the pick and the ask is not said |
| legal-document.undo-suggestion.k.deleted-link | touches artifact only; the playbook behind the card put away not said |
| google-docs-add-on.undo-suggestion.x.undo-after-raj-accepted | a playbook put away before the undo not said |
| google-docs-add-on.ask-clavia.x.a-chip-for-a-clause-that-is-gone | a clause gone; a playbook put away not said |
| google-docs-add-on.settle-their-suggestion.x.their-suggestion-is-gone | their suggestion gone; the playbook behind it put away not said |
| obj-lb-playbook.lb-playbook-archive-delete.r.a-gone-playbook-is-refused | refuses a playbook already gone by delete; the words shown (no playbook key) and the same case for archive on the readers of the playbook are not said |
| obj-lb-playbook.lb-playbook-on-clause-change.r.a-gone-playbook-is-not-stamped | a gone playbook is not stamped; the refusal's words, and an archived playbook, not said |
