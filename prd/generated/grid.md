---
id: book.gen-grid
kind: generated
title: Grid
status: generated
---

# Grid

Made by `build.py`. Do not edit by hand.

Required pairs: 492. Full grid (every action x every link of its thing, in or out): 2634 pairs, 2273 not answered anywhere. The full grid is only counted.

| action | link, state or kind | why required | answer |
|---|---|---|---|
| chat-thread.remove | chat-turn.l.artifact-thread | end-of-life, link in | cascade chat-thread.remove.r.takes-its-turns |
| chat-thread.remove | legal-review-chat.l.chat-thread | end-of-life, link in | clear legal-review-table.r.a-deleted-chat-leaves-the-table-working |
| chat-thread.remove | legal-template.l.conversation | end-of-life, link in | clear legal-template.r.a-deleted-conversation-clears-the-link |
| legal-document.delete | legal-comment.l.document | end-of-life, link in | cascade legal-comment.r.a-delete-takes-the-comments-with-it |
| legal-document.delete | legal-email.l.attachment-document | end-of-life, link in | keep legal-email.r.an-email-outlives-its-document |
| legal-document.delete | legal-email.l.document | end-of-life, link in | keep legal-email.r.an-email-outlives-its-document |
| legal-document.delete | legal-request.l.main-document | end-of-life, link in | clear legal-document.delete.r.a-delete-takes-the-threads-and-the-row |
| legal-repository-document.delete | legal-repository-import.l.document | end-of-life, link in | cascade legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file |
| legal-repository-document.delete | legal-review-row.l.repository-document | end-of-life, link in | keep legal-review-row.r.a-gone-repository-document-leaves-the-row-marked |
| legal-repository-document.erase-after-retention | legal-repository-import.l.document | end-of-life, link in | cascade legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file |
| legal-repository-document.erase-after-retention | legal-review-row.l.repository-document | end-of-life, link in | keep legal-review-row.r.a-gone-repository-document-leaves-the-row-marked |
| legal-request.delete | legal-activity.l.request | end-of-life, link in | cascade legal-activity.r.a-request-delete-takes-the-whole-thread |
| legal-request.delete | legal-comment.l.request | end-of-life, link in | cascade legal-comment.r.a-delete-takes-the-comments-with-it |
| legal-request.delete | legal-document.l.request | end-of-life, link in | cascade legal-document.r.a-request-delete-takes-every-document-and-version |
| legal-request.delete | legal-email.l.request | end-of-life, link in | keep legal-email.r.an-email-survives-its-request |
| legal-request.delete | legal-repository-document.l.request | end-of-life, link in | cascade legal-request.delete.r.also-deletes-the-repository-copy |
| legal-review-column.discard-preview | legal-review-answer.l.column | end-of-life, link in | cascade legal-review-column.remove.r.goes-at-once-with-undo |
| legal-review-column.discard-preview | legal-review-column.l.mentions | end-of-life, link in | clear legal-review-column.remove.r.a-mention-becomes-plain-text |
| legal-review-column.discard-preview | legal-review-reading.l.columns | end-of-life, link in | clear legal-review-reading.r.a-removed-column-or-row-leaves-the-reading |
| legal-review-column.discard-preview | legal-review-view.l.filter-columns | end-of-life, link in | clear legal-review-view.r.a-removed-column-leaves-every-view |
| legal-review-column.discard-preview | legal-review-view.l.hidden-columns | end-of-life, link in | clear legal-review-view.r.a-removed-column-leaves-every-view |
| legal-review-column.discard-preview | legal-review-view.l.sort-column | end-of-life, link in | clear legal-review-view.r.a-removed-column-leaves-every-view |
| legal-review-column.discard-preview | legal-review-view.l.width-columns | end-of-life, link in | clear legal-review-view.r.a-removed-column-leaves-every-view |
| legal-review-column.remove | legal-review-answer.l.column | end-of-life, link in | cascade legal-review-column.remove.r.goes-at-once-with-undo |
| legal-review-column.remove | legal-review-column.l.mentions | end-of-life, link in | clear legal-review-column.remove.r.a-mention-becomes-plain-text |
| legal-review-column.remove | legal-review-reading.l.columns | end-of-life, link in | clear legal-review-reading.r.a-removed-column-or-row-leaves-the-reading |
| legal-review-column.remove | legal-review-view.l.filter-columns | end-of-life, link in | clear legal-review-view.r.a-removed-column-leaves-every-view |
| legal-review-column.remove | legal-review-view.l.hidden-columns | end-of-life, link in | clear legal-review-view.r.a-removed-column-leaves-every-view |
| legal-review-column.remove | legal-review-view.l.sort-column | end-of-life, link in | clear legal-review-view.r.a-removed-column-leaves-every-view |
| legal-review-column.remove | legal-review-view.l.width-columns | end-of-life, link in | clear legal-review-view.r.a-removed-column-leaves-every-view |
| legal-review-row.remove | legal-review-answer.l.row | end-of-life, link in | cascade legal-review-row.remove.r.removes-at-once-and-the-document-stays-where-it-came-from |
| legal-review-row.remove | legal-review-reading.l.rows | end-of-life, link in | clear legal-review-reading.r.a-removed-column-or-row-leaves-the-reading |
| legal-review-row.remove-from-chat | legal-review-answer.l.row | end-of-life, link in | cascade legal-review-row.remove.r.removes-at-once-and-the-document-stays-where-it-came-from |
| legal-review-row.remove-from-chat | legal-review-reading.l.rows | end-of-life, link in | clear legal-review-reading.r.a-removed-column-or-row-leaves-the-reading |
| legal-review-table.archive | canvas.l.review-table | end-of-life, link in | keep legal-review-table.archive.r.leaves-everyone-else-list-link-place |
| legal-review-table.archive | legal-review-chat.l.open-table | end-of-life, link in | keep legal-review-table.archive.r.leaves-everyone-else-list-link-place |
| legal-review-table.archive | legal-review-column.l.table | end-of-life, link in | keep legal-review-table.archive.r.keeps-answers-comments-history-sharing |
| legal-review-table.archive | legal-review-instruction.l.table | end-of-life, link in | keep legal-review-table.archive.r.read-only-and-only-owner-and-admins-see-it |
| legal-review-table.archive | legal-review-reading.l.table | end-of-life, link in | clear legal-review-reading.r.archiving-the-table-stops-its-readings |
| legal-review-table.archive | legal-review-row.l.table | end-of-life, link in | keep legal-review-table.archive.r.keeps-answers-comments-history-sharing |
| legal-review-table.archive | legal-review-view.l.table | end-of-life, link in | keep legal-review-view.r.settings-kept-per-person-per-table |
| legal-review-table.archive | legal-review-watched-folder.l.table | end-of-life, link in | keep legal-review-table.archive.r.stops-watching-folders |
| legal-review-table.delete | canvas.l.review-table | end-of-life, link in | keep legal-review-table.delete.r.name-deleted-no-undo-table-leaves |
| legal-review-table.delete | legal-review-chat.l.open-table | end-of-life, link in | keep legal-review-table.delete.r.name-deleted-no-undo-table-leaves |
| legal-review-table.delete | legal-review-column.l.table | end-of-life, link in | cascade legal-review-table.delete.r.delete-name-deletes-table-answers-comments |
| legal-review-table.delete | legal-review-instruction.l.table | end-of-life, link in | cascade legal-review-table.delete.r.what-else-goes-with-the-table |
| legal-review-table.delete | legal-review-reading.l.table | end-of-life, link in | cascade legal-review-table.delete.r.what-else-goes-with-the-table |
| legal-review-table.delete | legal-review-row.l.table | end-of-life, link in | cascade legal-review-table.delete.r.delete-name-deletes-table-answers-comments |
| legal-review-table.delete | legal-review-view.l.table | end-of-life, link in | cascade legal-review-table.delete.r.what-else-goes-with-the-table |
| legal-review-table.delete | legal-review-watched-folder.l.table | end-of-life, link in | cascade legal-review-table.delete.r.what-else-goes-with-the-table |
| legal-review-table.duplicate | legal-review-table.l.chat | copy, link out | clear legal-review-table.duplicate.r.named-name-copy-person-duplicates-owns |
| legal-review-table.duplicate | legal-review-table.l.owner | copy, link out | clear legal-review-table.duplicate.r.named-name-copy-person-duplicates-owns |
| legal-review-table.duplicate | legal-review-table.l.people | copy, link out | clear legal-review-table.duplicate.r.not-copied-verifications-edits-flags-comments |
| legal-review-table.duplicate | legal-review-table.l.templates-used | copy, link out | copy legal-review-table.duplicate.r.the-copy-keeps-its-templates-and-watches-its-folders |
| legal-template-field.delete | legal-template-suggestion.l.field | end-of-life, link in | keep legal-template-suggestion.r.a-suggestion-whose-text-or-field-is-gone |
| legal-template.archive | canvas.l.template | end-of-life, link in | keep legal-template.archive.r.an-archived-template-is-read-only-and-offered-nowhere |
| legal-template.archive | legal-request.l.templates | end-of-life, link in | keep legal-template.archive.r.an-archived-template-is-read-only-and-offered-nowhere |
| legal-template.archive | legal-template-comment.l.template | end-of-life, link in | keep legal-template.archive.r.archive-keeps-versions-comments-and-activity |
| legal-template.archive | legal-template-field.l.template | end-of-life, link in | keep legal-template.archive.r.archive-keeps-versions-comments-and-activity |
| legal-template.archive | legal-template-suggestion.l.template | end-of-life, link in | keep legal-template.archive.r.archive-keeps-versions-comments-and-activity |
| legal-template.archive | legal-template-version.l.template | end-of-life, link in | keep legal-template.archive.r.archive-keeps-versions-comments-and-activity |
| legal-template.clone | legal-template.l.conversation | copy, link out | clear legal-template.clone.r.the-copy-carries-no-comments-activity-versions-or-sharing |
| legal-template.clone | legal-template.l.editor-session-users | copy, link out | clear legal-template.clone.r.the-copy-carries-no-comments-activity-versions-or-sharing |
| legal-template.clone | legal-template.l.owner | copy, link out | clear legal-template.clone.r.the-copy-is-a-draft-v1-owned-by-the-cloner |
| legal-template.clone | legal-template.l.shared-with | copy, link out | clear legal-template.clone.r.the-copy-carries-no-comments-activity-versions-or-sharing |
| legal-template.delete | canvas.l.template | end-of-life, link in | keep legal-template.r.a-deleted-templates-link-says-so |
| legal-template.delete | legal-request.l.templates | end-of-life, link in | keep legal-template.delete.r.a-deleted-template-is-offered-nowhere |
| legal-template.delete | legal-template-comment.l.template | end-of-life, link in | cascade legal-template.delete.r.what-a-delete-takes |
| legal-template.delete | legal-template-field.l.template | end-of-life, link in | cascade legal-template.delete.r.what-a-delete-takes |
| legal-template.delete | legal-template-suggestion.l.template | end-of-life, link in | cascade legal-template.delete.r.what-a-delete-takes |
| legal-template.delete | legal-template-version.l.template | end-of-life, link in | cascade legal-template.delete.r.what-a-delete-takes |
| obj-lb-playbook-clause.remove | obj-lb-contract-review-clause.l.playbook-clause | end-of-life, link in | keep obj-lb-playbook-clause.remove.r.a-clause-a-review-cites-is-removed-too |
| obj-lb-playbook-clause.remove | obj-lb-playbook-version.l.snapshot-clauses | end-of-life, link in | keep obj-lb-playbook-clause.remove.r.versions-keep-a-removed-clause |
| obj-lb-playbook.lb-playbook-archive-archive | canvas.l.playbook | end-of-life, link in | keep obj-lb-playbook.r.who-may-see-a-playbook |
| obj-lb-playbook.lb-playbook-archive-archive | chat-thread.l.playbook | end-of-life, link in | keep obj-lb-playbook.r.editors-are-the-owner-and-chat-openers |
| obj-lb-playbook.lb-playbook-archive-archive | legal-request.l.playbook | end-of-life, link in | keep obj-lb-playbook.lb-playbook-archive-archive.r.archive-keeps-clauses-and-versions |
| obj-lb-playbook.lb-playbook-archive-archive | obj-lb-playbook-clause.l.playbook | end-of-life, link in | keep obj-lb-playbook.lb-playbook-archive-archive.r.archive-keeps-clauses-and-versions |
| obj-lb-playbook.lb-playbook-archive-archive | obj-lb-playbook-version.l.playbook | end-of-life, link in | keep obj-lb-playbook.lb-playbook-archive-archive.r.archive-keeps-clauses-and-versions |
| obj-lb-playbook.lb-playbook-archive-delete | canvas.l.playbook | end-of-life, link in | keep canvas.r.the-frame-never-checks-what-it-points-at |
| obj-lb-playbook.lb-playbook-archive-delete | chat-thread.l.playbook | end-of-life, link in | keep conv.deleted-link.r.a-deleted-link-reads-as-deleted |
| obj-lb-playbook.lb-playbook-archive-delete | legal-request.l.playbook | end-of-life, link in | keep conv.deleted-link.r.a-deleted-link-reads-as-deleted |
| obj-lb-playbook.lb-playbook-archive-delete | obj-lb-playbook-clause.l.playbook | end-of-life, link in | cascade obj-lb-playbook.lb-playbook-archive-delete.r.a-real-delete-takes-clauses-and-versions |
| obj-lb-playbook.lb-playbook-archive-delete | obj-lb-playbook-version.l.playbook | end-of-life, link in | cascade obj-lb-playbook.lb-playbook-archive-delete.r.a-real-delete-takes-clauses-and-versions |
| obj-lb-playbook.lb-playbook-duplicate | obj-lb-playbook.l.chat | copy, link out | clear obj-lb-playbook.lb-playbook-duplicate.r.a-copy-starts-with-no-chat |
| obj-lb-playbook.lb-playbook-duplicate | obj-lb-playbook.l.last-editor | copy, link out | clear obj-lb-playbook.lb-playbook-duplicate.r.what-the-copy-carries |
| obj-lb-playbook.lb-playbook-duplicate | obj-lb-playbook.l.old-member-owner | copy, link out | clear obj-lb-playbook.lb-playbook-duplicate.r.what-the-copy-carries |
| obj-lb-playbook.lb-playbook-duplicate | obj-lb-playbook.l.owner | copy, link out | clear obj-lb-playbook.lb-playbook-duplicate.r.what-the-copy-carries |
| obj-lb-playbook.lb-playbook-duplicate | obj-lb-playbook.l.shared-with | copy, link out | clear obj-lb-playbook.lb-playbook-duplicate.r.what-the-copy-carries |
| obj-lb-playbook.lb-playbook-duplicate | obj-lb-playbook.l.source-eb-artifact | copy, link out | clear obj-lb-playbook.lb-playbook-duplicate.r.what-the-copy-carries |
| obj-lb-playbook.lb-playbook-duplicate | obj-lb-playbook.l.source-eb-playbook | copy, link out | clear obj-lb-playbook.lb-playbook-duplicate.r.what-the-copy-carries |
| obj-lb-request.delete | obj-lb-request-activity.l.request | end-of-life, link in | cascade obj-lb-request.delete.r.takes-the-thread |
| canvas.close | canvas.l.playbook | touches | clear canvas.close.r.closing-records-nothing-and-asks-nothing |
| canvas.close | canvas.l.request-draft | touches | clear canvas.close.r.closing-records-nothing-and-asks-nothing |
| canvas.open-playbook | canvas.l.playbook | touches | keep canvas.r.the-frame-never-checks-what-it-points-at |
| canvas.open-request | canvas.l.request-draft | touches | keep canvas.r.the-frame-never-checks-what-it-points-at |
| canvas.open-template | canvas.l.template | touches | keep canvas.open-template.r.a-template-opens-beside-the-conversation |
| canvas.set-version | canvas.l.playbook | touches | keep canvas.set-version.r.an-older-version-is-read-only |
| chat-thread.playbook-thread | chat-thread.l.playbook | touches | new-for-all chat-thread.playbook-thread.r.the-address-names-the-playbook |
| chat-thread.playbook-thread | obj-lb-playbook.l.chat | touches | keep chat-thread.playbook-thread.r.the-playbooks-chat-id-picks-the-chat |
| chat-thread.remove | obj-lb-playbook.l.chat | touches | clear obj-lb-playbook.save-chat-id.r.a-deleted-chat-clears-the-id |
| chat-thread.request-thread | chat-thread.l.draft | touches | new-for-all chat-thread.request-thread.r.the-draft-comes-first-and-names-the-conversation |
| chat-thread.template-thread | legal-template.l.conversation | touches | keep chat-thread.template-thread.r.a-template-with-no-conversation-gets-one |
| legal-activity.legal-intake-add-note | legal-activity.l.document | touches | keep legal-activity.legal-intake-add-note.r.a-mention-a-document-and-a-file-reach-no-screen |
| legal-activity.legal-intake-add-note | legal-activity.l.request | touches | keep legal-activity.legal-intake-add-note.r.writes-one-line-and-marks-the-request-active |
| legal-activity.legal-intake-add-note | legal-activity.l.who | touches | copy legal-activity.legal-intake-add-note.r.the-author-is-the-signed-in-person-or-clavia-on-their-behalf |
| legal-activity.legal-intake-change-deal-team | legal-activity.l.request | touches | keep legal-activity.legal-intake-change-deal-team.r.add-a-known-user-once |
| legal-activity.legal-intake-change-deal-team | legal-request.l.assignee | touches | clear legal-activity.legal-intake-change-deal-team.r.removing-the-assignee-unassigns |
| legal-activity.legal-intake-change-deal-team | legal-request.l.deal-team-member | touches | keep legal-activity.legal-intake-change-deal-team.r.add-a-known-user-once |
| legal-activity.legal-intake-update-field | legal-activity.l.request | touches | keep n/a: the request row is not touched by the pointer; the columns it does get are in writes_fields |
| legal-activity.legal-intake-update-field | legal-activity.l.who | touches | copy legal-activity.legal-intake-update-field.r.most-changes-write-their-own-activity-line |
| legal-activity.legal-intake-update-field | legal-request.l.assignee | touches | keep n/a: the target of this key is outside this app and nothing of it is touched; q.legal-request-platform-user-target asks what stands behind the key |
| legal-activity.legal-intake-update-field | legal-request.l.main-document | touches | keep n/a: the document row itself is not touched, and this book has no document action page yet: the seven are owed under dec.2026-10-30.intake-documents-back-in |
| legal-activity.take-channel-reply | legal-activity.l.request | touches | keep legal-activity.take-channel-reply.r.the-askers-answer-comes-in |
| legal-activity.take-channel-reply | legal-document.l.request | touches | keep legal-activity.take-channel-reply.r.a-file-in-a-reply-is-added-to-the-request |
| legal-comment.sync-comment | legal-comment.l.document | touches | keep legal-comment.sync-comment.r.a-native-comment-becomes-a-thread |
| legal-comment.sync-comment | legal-comment.l.request | touches | keep legal-comment.sync-comment.r.a-native-comment-becomes-a-thread |
| legal-document.accept-reject-change | legal-document.l.artifact | touches | n/a: the app writes nothing; changes are settled in Word n/a: no rule writes it from the app since dec.2026-11-13.the-request-document-is-view-only |
| legal-document.add | legal-activity.l.request | touches | keep legal-document.add.r.a-file-becomes-a-document-or-the-next-version |
| legal-document.add | legal-document.l.request | touches | keep legal-document.add.r.a-file-becomes-a-document-or-the-next-version |
| legal-document.apply-suggestion | legal-document.l.artifact | touches | keep legal-document.apply-suggestion.r.apply-writes-into-the-live-document |
| legal-document.delete | legal-document.l.artifact | touches | cascade legal-document.delete.r.goes-ahead-while-a-copy-cannot-be-erased |
| legal-document.download | legal-document.l.request | touches | keep legal-document.download.r.a-word-copy-made-for-the-person-who-pressed |
| legal-document.edit-in-place | legal-activity.l.request | touches | keep legal-document.edit-in-place.r.each-save-records-its-editor |
| legal-document.edit-in-place | legal-document.l.artifact | touches | keep legal-document.edit-in-place.r.typing-makes-no-version |
| legal-document.open-in-editor | legal-document.l.request | touches | keep legal-document.open-in-editor.r.a-requests-folder-is-made-once |
| legal-document.propose-edits-by-chat | legal-document.l.artifact | touches | keep legal-document.propose-edits-by-chat.r.clavia-proposes-from-both-chats |
| legal-document.reclaim-as-version | legal-document.l.request | touches | keep legal-document.reclaim-as-version.r.a-session-close-makes-no-version |
| legal-document.reconnect-editor | legal-document.l.request | touches | keep legal-document.reconnect-editor.r.reconnecting-catches-up-what-was-queued |
| legal-document.run-playbook | legal-document.l.contract | touches | keep legal-document.run-playbook.r.where-a-run-is-kept |
| legal-document.save-version | legal-activity.l.request | touches | keep legal-document.save-version.r.save-as-version-freezes-the-live-doc |
| legal-document.save-version | legal-document.l.request | touches | keep legal-document.save-version.r.save-as-version-freezes-the-live-doc |
| legal-document.track-changes | legal-document.l.artifact | touches | keep legal-document.track-changes.r.marks-are-saved-with-the-document |
| legal-document.undo-suggestion | legal-document.l.artifact | touches | keep legal-document.undo-suggestion.r.undo-takes-the-apply-back |
| legal-email.create | legal-email.l.attachment-document | touches | keep legal-email.create.r.any-version-may-be-attached |
| legal-email.create | legal-email.l.created-by | touches | keep legal-email.create.r.writes-the-draft-created-line |
| legal-email.create | legal-email.l.document | touches | keep legal-email.create.r.any-version-may-be-attached |
| legal-email.create | legal-email.l.request | touches | keep legal-email.create.r.writes-the-draft-created-line |
| legal-email.log-reply | legal-email.l.request | touches | keep legal-email.log-reply.r.matches-by-conversation-id |
| legal-email.mark-sent | legal-email.l.request | touches | keep legal-email.mark-sent.r.the-sent-item-is-what-writes-emailed |
| legal-intake-settings.legal-intake-create-request | legal-activity.l.request | touches | keep n/a: the request row is not touched by the pointer; what the request itself gets is in writes_fields |
| legal-intake-settings.legal-intake-create-request | legal-activity.l.who | touches | copy legal-intake-settings.legal-intake-create-request.r.writes-two-lines |
| legal-intake-settings.legal-intake-create-request | legal-request.l.submitter | touches | keep n/a: the target of this key is outside this app and nothing of it is touched; q.legal-request-platform-user-target asks what stands behind the key |
| legal-intake-settings.legal-intake-create-request | legal-request.l.templates | touches | keep n/a: the template row itself is not touched |
| legal-repository-document.add | legal-repository-document.l.envelope | touches | keep legal-repository-document.add.r.one-document-per-passed-import |
| legal-repository-document.share | legal-repository-document.l.shared-with | touches | keep legal-repository-document.share.r.invite-adds-viewers |
| legal-repository-import.add-from-connection | legal-repository-import.l.started-by | touches | keep legal-repository-import.add-from-connection.r.confirm-copies-each-accepted-file-in |
| legal-repository-import.add-from-device | legal-repository-import.l.started-by | touches | keep legal-repository-import.add-from-device.r.each-chosen-file-becomes-an-import |
| legal-repository-import.add-signed-in-clavia | legal-repository-import.l.envelope | touches | keep legal-repository-import.add-signed-in-clavia.r.each-envelope-lands-once |
| legal-repository-import.check | legal-repository-import.l.document | touches | keep legal-repository-import.check.r.a-pass-starts-the-add |
| legal-repository-import.retry | legal-repository-import.l.started-by | touches | keep legal-repository-import.retry.r.retry-is-a-new-attempt-from-the-start |
| legal-request.join-channel-ask | legal-activity.l.request | touches | keep legal-request.join-channel-ask.r.the-same-ask-joins-the-first |
| legal-request.legal-intake-update-draft | legal-request.l.contact-crm | touches | keep legal-request.legal-intake-update-draft.r.the-turn-and-what-follows-from-it-are-written-and-a-value-it-cannot-read-is-reported |
| legal-request.legal-intake-update-draft | legal-request.l.deal-crm | touches | keep legal-request.legal-intake-update-draft.r.the-turn-and-what-follows-from-it-are-written-and-a-value-it-cannot-read-is-reported |
| legal-request.legal-intake-update-draft | legal-request.l.draft-case | touches | keep legal-request.legal-intake-update-draft.r.the-chat-is-renamed-after-the-draft |
| legal-request.legal-intake-update-draft | legal-request.l.submitter | touches | copy legal-request.legal-intake-update-draft.r.nobody-is-asked-who-is-calling |
| legal-request.legal-intake-update-draft | legal-request.l.templates | touches | keep legal-request.legal-intake-update-draft.r.submit-with-ai-picks-the-template-that-fits |
| legal-request.lift-out-joined-ask | legal-activity.l.request | touches | keep legal-request.lift-out-joined-ask.r.a-joined-line-becomes-its-own-request |
| legal-request.raise-from-channel | legal-request.l.submitter | touches | keep legal-request.raise-from-channel.r.an-unmatched-sender-routes-like-any-other |
| legal-request.raise-from-channel | legal-request.l.templates | touches | keep legal-request.raise-from-channel.r.what-the-request-holds |
| legal-request.raise-from-mail | legal-document.l.request | touches | keep legal-request.raise-from-mail.r.only-the-mails-files-become-documents |
| legal-request.raise-from-mail | legal-request.l.submitter | touches | keep legal-request.match-channel-sender.r.a-forward-is-the-original-senders-ask |
| legal-request.raise-from-mail | legal-request.l.templates | touches | keep legal-request.raise-from-mail.r.only-the-mails-files-become-documents |
| legal-request.submit-slack-form | legal-document.l.request | touches | keep legal-request.submit-slack-form.r.uploaded-files-become-documents |
| legal-request.submit-slack-form | legal-request.l.submitter | touches | keep legal-request.open-slack-form.r.who-may-use-the-form |
| legal-request.submit-slack-form | legal-request.l.templates | touches | keep legal-request.submit-slack-form.r.a-chosen-template-becomes-the-first-draft |
| legal-review-answer.read | legal-review-answer.l.column | touches | keep legal-review-answer.read.r.a-reading-writes-one-answer-per-cell |
| legal-review-answer.read | legal-review-answer.l.row | touches | keep legal-review-answer.read.r.a-reading-writes-one-answer-per-cell |
| legal-review-chat.open-a-table | canvas.l.review-table | touches | keep legal-review-chat.open-a-table.r.chat-can-hold-several-tables-made |
| legal-review-chat.open-a-table | legal-review-chat.l.open-table | touches | keep legal-review-chat.open-a-table.r.table-opens-beside-chat-chat-left |
| legal-review-column.add-first-columns-from-the-card | legal-review-column.l.mentions | touches | keep legal-review-column.r.column-read-after-columns-mentions-column |
| legal-review-column.add-first-columns-from-the-card | legal-review-reading.l.columns | touches | keep legal-review-reading.start.r.one-reading-at-a-time-per-table |
| legal-review-column.add-first-columns-from-the-card | legal-review-view.l.filter-columns | touches | keep legal-review-view.r.settings-kept-per-person-per-table |
| legal-review-column.add-first-columns-from-the-card | legal-review-view.l.sort-column | touches | keep legal-review-view.r.settings-kept-per-person-per-table |
| legal-review-column.add-first-columns-from-the-request | legal-review-column.l.mentions | touches | keep legal-review-column.r.column-read-after-columns-mentions-column |
| legal-review-column.add-first-columns-from-the-request | legal-review-reading.l.columns | touches | keep legal-review-reading.start.r.one-reading-at-a-time-per-table |
| legal-review-column.add-first-columns-from-the-request | legal-review-view.l.filter-columns | touches | keep legal-review-view.r.settings-kept-per-person-per-table |
| legal-review-column.add-first-columns-from-the-request | legal-review-view.l.sort-column | touches | keep legal-review-view.r.settings-kept-per-person-per-table |
| legal-review-column.add-from-chat | legal-review-column.l.mentions | touches | keep legal-review-column.add-from-chat.r.column-clavia-makes-depends-others-deadline |
| legal-review-column.add-from-chat | legal-review-reading.l.columns | touches | keep legal-review-reading.start.r.one-reading-at-a-time-per-table |
| legal-review-column.add-from-chat | legal-review-view.l.filter-columns | touches | keep legal-review-view.r.settings-kept-per-person-per-table |
| legal-review-column.add-from-chat | legal-review-view.l.sort-column | touches | keep legal-review-view.r.settings-kept-per-person-per-table |
| legal-review-column.add-from-templates | legal-review-column.l.mentions | touches | keep legal-review-column.r.column-read-after-columns-mentions-column |
| legal-review-column.add-from-templates | legal-review-reading.l.columns | touches | keep legal-review-reading.start.r.one-reading-at-a-time-per-table |
| legal-review-column.add-from-templates | legal-review-table.l.templates-used | touches | keep legal-review-column.add-from-templates.r.a-field-already-in-the-table-says-so |
| legal-review-column.add-from-templates | legal-review-view.l.filter-columns | touches | keep legal-review-view.r.settings-kept-per-person-per-table |
| legal-review-column.add-from-templates | legal-review-view.l.sort-column | touches | keep legal-review-view.r.settings-kept-per-person-per-table |
| legal-review-column.add-several | legal-review-column.l.mentions | touches | keep legal-review-column.r.column-read-after-columns-mentions-column |
| legal-review-column.add-several | legal-review-reading.l.columns | touches | keep legal-review-reading.start.r.one-reading-at-a-time-per-table |
| legal-review-column.add-several | legal-review-view.l.filter-columns | touches | keep legal-review-view.r.settings-kept-per-person-per-table |
| legal-review-column.add-several | legal-review-view.l.sort-column | touches | keep legal-review-view.r.settings-kept-per-person-per-table |
| legal-review-column.add | legal-review-column.l.mentions | touches | keep legal-review-column.r.column-read-after-columns-mentions-column |
| legal-review-column.add | legal-review-reading.l.columns | touches | keep legal-review-reading.start.r.one-reading-at-a-time-per-table |
| legal-review-column.add | legal-review-view.l.filter-columns | touches | keep legal-review-view.r.settings-kept-per-person-per-table |
| legal-review-column.add | legal-review-view.l.sort-column | touches | keep legal-review-view.r.settings-kept-per-person-per-table |
| legal-review-column.edit | legal-review-reading.l.columns | touches | keep legal-review-reading.r.a-column-changed-while-read-finishes-then-re-runs |
| legal-review-column.edit | legal-review-view.l.filter-columns | touches | clear legal-review-view.r.a-type-change-keeps-the-sort-and-drops-filters-that-no-longer-fit |
| legal-review-column.edit | legal-review-view.l.sort-column | touches | keep legal-review-view.r.a-type-change-keeps-the-sort-and-drops-filters-that-no-longer-fit |
| legal-review-column.move | legal-review-reading.l.columns | touches | keep legal-review-reading.r.a-column-changed-while-read-finishes-then-re-runs |
| legal-review-column.offer-from-a-question | legal-review-column.l.mentions | touches | keep legal-review-column.add-from-chat.r.column-clavia-makes-depends-others-deadline |
| legal-review-column.offer-from-a-question | legal-review-reading.l.columns | touches | keep legal-review-reading.start.r.one-reading-at-a-time-per-table |
| legal-review-column.offer-from-a-question | legal-review-view.l.filter-columns | touches | keep legal-review-view.r.settings-kept-per-person-per-table |
| legal-review-column.offer-from-a-question | legal-review-view.l.sort-column | touches | keep legal-review-view.r.settings-kept-per-person-per-table |
| legal-review-column.preview-again | legal-review-reading.l.columns | touches | keep legal-review-reading.r.a-column-changed-while-read-finishes-then-re-runs |
| legal-review-column.preview-again | legal-review-view.l.filter-columns | touches | clear legal-review-view.r.a-type-change-keeps-the-sort-and-drops-filters-that-no-longer-fit |
| legal-review-column.preview-again | legal-review-view.l.sort-column | touches | keep legal-review-view.r.a-type-change-keeps-the-sort-and-drops-filters-that-no-longer-fit |
| legal-review-column.preview | legal-review-column.l.mentions | touches | keep legal-review-column.r.column-read-after-columns-mentions-column |
| legal-review-column.preview | legal-review-reading.l.columns | touches | keep legal-review-reading.start.r.one-reading-at-a-time-per-table |
| legal-review-column.preview | legal-review-view.l.filter-columns | touches | keep legal-review-view.r.settings-kept-per-person-per-table |
| legal-review-column.preview | legal-review-view.l.sort-column | touches | keep legal-review-table.r.preview-reads-the-first-5-in-the-current-order |
| legal-review-column.rename | legal-review-column.l.mentions | touches | keep legal-review-column.rename.r.renaming-renames-the-mention |
| legal-review-column.rename | legal-review-reading.l.columns | touches | keep legal-review-reading.r.a-column-changed-while-read-finishes-then-re-runs |
| legal-review-column.run-preview | legal-review-reading.l.columns | touches | keep legal-review-reading.start.r.one-reading-at-a-time-per-table |
| legal-review-comment.add | legal-review-comment.l.answer | touches | keep legal-review-comment.add.r.a-comment-starts-an-open-thread |
| legal-review-comment.add | legal-review-comment.l.author | touches | keep legal-review-comment.add.r.a-comment-starts-an-open-thread |
| legal-review-comment.add | legal-review-comment.l.mentions | touches | keep legal-review-comment.add.r.mentioning-someone-without-access-asks-and-shares-with-view |
| legal-review-comment.delete | legal-review-comment.l.answer | touches | keep legal-review-comment.delete.r.asks-first-and-the-thread-goes-with-it |
| legal-review-comment.delete | legal-review-comment.l.author | touches | keep legal-review-comment.delete.r.asks-first-and-the-thread-goes-with-it |
| legal-review-comment.delete | legal-review-comment.l.mentions | touches | keep legal-review-comment.delete.r.asks-first-and-the-thread-goes-with-it |
| legal-review-comment.edit | legal-review-comment.l.answer | touches | keep legal-review-comment.edit.r.saving-an-edit-changes-the-words |
| legal-review-comment.edit | legal-review-comment.l.mentions | touches | keep legal-review-comment.edit.r.a-mention-added-by-an-edit |
| legal-review-comment.reopen | legal-review-comment.l.answer | touches | keep legal-review-comment.reopen.r.reopening-opens-the-thread-again |
| legal-review-comment.reply | legal-review-comment.l.answer | touches | keep legal-review-comment.reply.r.a-reply-joins-the-thread |
| legal-review-comment.reply | legal-review-comment.l.reply-author | touches | keep legal-review-comment.reply.r.a-reply-joins-the-thread |
| legal-review-comment.reply | legal-review-comment.l.reply-mentions | touches | keep legal-review-comment.reply.r.a-reply-joins-the-thread |
| legal-review-comment.resolve | legal-review-comment.l.answer | touches | keep legal-review-comment.resolve.r.resolving-settles-the-thread |
| legal-review-comment.tell-the-mentioned | legal-review-comment.l.mentions | touches | keep legal-review-comment.tell-the-mentioned.r.a-mention-notifies-in-the-app-and-by-email |
| legal-review-comment.tell-the-mentioned | legal-review-comment.l.reply-mentions | touches | keep legal-review-comment.tell-the-mentioned.r.a-mention-notifies-in-the-app-and-by-email |
| legal-review-reading.read-the-rest | legal-review-reading.l.columns | touches | keep legal-review-reading.read-the-rest.r.reads-what-the-stopped-reading-left |
| legal-review-reading.read-the-rest | legal-review-reading.l.rows | touches | keep legal-review-reading.read-the-rest.r.reads-what-the-stopped-reading-left |
| legal-review-reading.read-the-rest | legal-review-reading.l.started-by | touches | keep legal-review-reading.read-the-rest.r.reads-what-the-stopped-reading-left |
| legal-review-reading.read-the-rest | legal-review-reading.l.table | touches | keep legal-review-reading.read-the-rest.r.reads-what-the-stopped-reading-left |
| legal-review-reading.rerun-after-an-instruction | legal-review-reading.l.columns | touches | keep legal-review-reading.rerun-after-an-instruction.r.re-run-n-columns-reads-them-again |
| legal-review-reading.rerun-after-an-instruction | legal-review-reading.l.rows | touches | keep legal-review-reading.rerun-after-an-instruction.r.re-run-n-columns-reads-them-again |
| legal-review-reading.rerun-after-an-instruction | legal-review-reading.l.started-by | touches | keep legal-review-reading.rerun-after-an-instruction.r.re-run-n-columns-reads-them-again |
| legal-review-reading.rerun-after-an-instruction | legal-review-reading.l.table | touches | keep legal-review-reading.rerun-after-an-instruction.r.re-run-n-columns-reads-them-again |
| legal-review-reading.rerun-from-chat | legal-review-reading.l.columns | touches | keep legal-review-reading.rerun-from-chat.r.the-confirm-card-then-the-reading |
| legal-review-reading.rerun-from-chat | legal-review-reading.l.rows | touches | keep legal-review-reading.rerun-from-chat.r.the-confirm-card-then-the-reading |
| legal-review-reading.rerun-from-chat | legal-review-reading.l.started-by | touches | keep legal-review-reading.rerun-from-chat.r.the-confirm-card-then-the-reading |
| legal-review-reading.rerun-from-chat | legal-review-reading.l.table | touches | keep legal-review-reading.rerun-from-chat.r.outcomes-same-answer-stays-changed-unverified |
| legal-review-reading.rerun | legal-review-reading.l.columns | touches | keep legal-review-reading.rerun.r.rerun-column-reads-every-answer-of-the-column |
| legal-review-reading.rerun | legal-review-reading.l.rows | touches | keep legal-review-reading.rerun.r.rerun-row-reads-every-column-for-the-row |
| legal-review-reading.rerun | legal-review-reading.l.started-by | touches | keep legal-review-reading.rerun.r.rerun-column-reads-every-answer-of-the-column |
| legal-review-reading.rerun | legal-review-reading.l.table | touches | keep legal-review-reading.rerun.r.rerun-column-reads-every-answer-of-the-column |
| legal-review-reading.start | legal-review-reading.l.columns | touches | keep legal-review-reading.start.r.makes-a-reading-for-what-started-it |
| legal-review-reading.start | legal-review-reading.l.rows | touches | keep legal-review-reading.start.r.makes-a-reading-for-what-started-it |
| legal-review-reading.start | legal-review-reading.l.started-by | touches | keep legal-review-reading.start.r.makes-a-reading-for-what-started-it |
| legal-review-reading.start | legal-review-reading.l.table | touches | keep legal-review-reading.start.r.makes-a-reading-for-what-started-it |
| legal-review-reading.stop | legal-review-reading.l.table | touches | keep legal-review-reading.stop.r.stop-keeps-what-was-read |
| legal-review-reading.update-changed-files | legal-review-reading.l.columns | touches | keep legal-review-reading.update-changed-files.r.reads-the-changed-files-again-as-a-rerun |
| legal-review-reading.update-changed-files | legal-review-reading.l.rows | touches | keep legal-review-reading.update-changed-files.r.reads-the-changed-files-again-as-a-rerun |
| legal-review-reading.update-changed-files | legal-review-reading.l.started-by | touches | keep legal-review-reading.update-changed-files.r.reads-the-changed-files-again-as-a-rerun |
| legal-review-reading.update-changed-files | legal-review-reading.l.table | touches | keep legal-review-reading.update-changed-files.r.reads-the-changed-files-again-as-a-rerun |
| legal-review-row.add-as-rows | legal-review-reading.l.rows | touches | keep legal-review-row.add-as-rows.r.every-existing-column-read-new-rows |
| legal-review-row.add-as-rows | legal-review-row.l.repository-document | touches | keep legal-review-row.add-from-the-repository.r.the-picker-lists-only-what-the-person-may-open |
| legal-review-row.add-as-rows | legal-review-row.l.table | touches | keep legal-review-row.add-as-rows.r.documents-become-rows-end-table |
| legal-review-row.add-from-a-folder-service | legal-review-reading.l.rows | touches | keep legal-review-row.add-as-rows.r.every-existing-column-read-new-rows |
| legal-review-row.add-from-a-folder-service | legal-review-row.l.table | touches | keep legal-review-row.add-from-a-folder-service.r.picks-through-the-providers-own-picker |
| legal-review-row.add-from-a-folder-service | legal-review-row.l.watched-folder | touches | keep legal-review-row.add-from-a-folder-service.r.a-folder-adds-every-pdf-doc-and-docx-and-is-watched |
| legal-review-row.add-from-a-folder-service | legal-review-watched-folder.l.table | touches | keep legal-review-row.add-from-a-folder-service.r.a-folder-adds-every-pdf-doc-and-docx-and-is-watched |
| legal-review-row.add-from-chat | legal-review-reading.l.rows | touches | keep legal-review-row.add-as-rows.r.every-existing-column-read-new-rows |
| legal-review-row.add-from-chat | legal-review-row.l.repository-document | touches | keep legal-review-row.add-from-chat.r.add-n-documents-adds-them-and-reads-them |
| legal-review-row.add-from-chat | legal-review-row.l.table | touches | keep legal-review-row.add-from-chat.r.add-n-documents-adds-them-and-reads-them |
| legal-review-row.add-from-the-repository | legal-review-row.l.repository-document | touches | keep legal-review-row.add-from-the-repository.r.the-picker-lists-only-what-the-person-may-open |
| legal-review-row.add-from-watched-folders | legal-review-reading.l.rows | touches | keep legal-review-row.add-from-watched-folders.r.adds-the-new-files-and-reads-every-column |
| legal-review-row.add-from-watched-folders | legal-review-row.l.table | touches | keep legal-review-row.add-from-watched-folders.r.adds-the-new-files-and-reads-every-column |
| legal-review-row.add-from-watched-folders | legal-review-row.l.watched-folder | touches | keep legal-review-row.add-from-watched-folders.r.adds-the-new-files-and-reads-every-column |
| legal-review-row.assign-from-chat | legal-review-reading.l.rows | touches | keep legal-review-row.assign-from-chat.r.assign-on-the-card-assigns-as-the-menu-does |
| legal-review-row.assign-from-chat | legal-review-row.l.assignee | touches | keep legal-review-row.assign-from-chat.r.assign-on-the-card-assigns-as-the-menu-does |
| legal-review-row.assign | legal-review-reading.l.rows | touches | keep legal-review-row.assign.r.row-assignee-time-can-anyone-table |
| legal-review-row.assign | legal-review-row.l.assignee | touches | keep legal-review-row.assign.r.row-assignee-time-can-anyone-table |
| legal-review-row.remove-from-chat | legal-review-row.l.assignee | touches | keep legal-review-row.remove-from-chat.r.remove-takes-them-out-with-undo |
| legal-review-row.remove-from-chat | legal-review-row.l.repository-document | touches | keep legal-review-row.remove-from-chat.r.remove-takes-them-out-with-undo |
| legal-review-row.remove-from-chat | legal-review-row.l.table | touches | keep legal-review-row.remove-from-chat.r.remove-takes-them-out-with-undo |
| legal-review-row.remove-from-chat | legal-review-row.l.watched-folder | touches | keep legal-review-row.remove-from-chat.r.remove-takes-them-out-with-undo |
| legal-review-row.remove | legal-review-row.l.assignee | touches | keep legal-review-row.remove.r.removes-at-once-and-the-document-stays-where-it-came-from |
| legal-review-row.remove | legal-review-row.l.repository-document | touches | keep legal-review-row.remove.r.removes-at-once-and-the-document-stays-where-it-came-from |
| legal-review-row.remove | legal-review-row.l.table | touches | keep legal-review-row.remove.r.removes-at-once-and-the-document-stays-where-it-came-from |
| legal-review-row.remove | legal-review-row.l.watched-folder | touches | keep legal-review-row.remove.r.removes-at-once-and-the-document-stays-where-it-came-from |
| legal-review-row.tell-the-assignee | legal-review-reading.l.rows | touches | keep legal-review-row.tell-the-assignee.r.in-the-app-at-once-in-the-digest-and-by-email |
| legal-review-row.tell-the-assignee | legal-review-row.l.assignee | touches | keep legal-review-row.tell-the-assignee.r.in-the-app-at-once-in-the-digest-and-by-email |
| legal-review-row.unassign | legal-review-reading.l.rows | touches | keep legal-review-row.unassign.r.their-edits-verifications-and-comments-stay |
| legal-review-row.unassign | legal-review-row.l.assignee | touches | keep legal-review-row.unassign.r.their-edits-verifications-and-comments-stay |
| legal-review-row.upload-a-better-copy | legal-review-reading.l.rows | touches | keep legal-review-row.upload-a-better-copy.r.upload-better-copy-file-no-text |
| legal-review-row.upload-a-better-copy | legal-review-row.l.table | touches | keep legal-review-row.upload-a-better-copy.r.upload-better-copy-file-no-text |
| legal-review-table.archive | legal-review-table.l.people | touches | keep legal-review-table.archive.r.keeps-answers-comments-history-sharing |
| legal-review-table.delete | legal-review-table.l.chat | touches | keep legal-review-table.delete.r.name-deleted-no-undo-table-leaves |
| legal-review-table.delete | legal-review-table.l.templates-used | touches | keep n/a: a template is never changed by a table it was used in |
| legal-review-table.duplicate | legal-review-column.l.from-template | touches | copy legal-review-table.duplicate.r.the-copy-keeps-its-templates-and-watches-its-folders |
| legal-review-table.duplicate | legal-review-column.l.mentions | touches | copy legal-review-table.duplicate.r.the-copy-points-at-its-own-columns |
| legal-review-table.duplicate | legal-review-column.l.table | touches | copy legal-review-table.duplicate.r.what-is-copied-and-what-is-not |
| legal-review-table.duplicate | legal-review-instruction.l.table | touches | copy legal-review-table.duplicate.r.what-is-copied-and-what-is-not |
| legal-review-table.duplicate | legal-review-row.l.assignee | touches | clear legal-review-table.duplicate.r.not-copied-verifications-edits-flags-comments |
| legal-review-table.duplicate | legal-review-row.l.repository-document | touches | copy legal-review-table.duplicate.r.what-is-copied-and-what-is-not |
| legal-review-table.duplicate | legal-review-row.l.table | touches | copy legal-review-table.duplicate.r.what-is-copied-and-what-is-not |
| legal-review-table.duplicate | legal-review-row.l.watched-folder | touches | copy legal-review-table.duplicate.r.the-copy-keeps-its-templates-and-watches-its-folders |
| legal-review-table.duplicate | legal-review-view.l.filter-columns | touches | clear legal-review-table.duplicate.r.every-view-of-the-copy-starts-from-the-defaults |
| legal-review-table.duplicate | legal-review-view.l.sort-column | touches | clear legal-review-table.duplicate.r.every-view-of-the-copy-starts-from-the-defaults |
| legal-review-table.duplicate | legal-review-view.l.table | touches | clear legal-review-table.duplicate.r.every-view-of-the-copy-starts-from-the-defaults |
| legal-review-table.duplicate | legal-review-watched-folder.l.table | touches | copy legal-review-table.duplicate.r.the-copy-keeps-its-templates-and-watches-its-folders |
| legal-review-table.rename | legal-review-table.l.chat | touches | keep legal-review-table.rename.r.table-chat-keeps-own-title-unless |
| legal-review-table.restore | legal-review-table.l.people | touches | keep legal-review-table.restore.r.table-active-again-everyone-gets-role |
| legal-review-table.restore | legal-review-watched-folder.l.table | touches | keep legal-review-table.restore.r.table-active-again-everyone-gets-role |
| legal-review-table.share | legal-review-row.l.assignee | touches | clear legal-review-table.share.r.removing-a-review-person-unassigns-their-rows |
| legal-review-table.share | legal-review-table.l.people | touches | keep legal-review-table.share.r.done-saves-people-roles-and-general-access |
| legal-review-table.share | legal-review-view.l.filter-people | touches | clear legal-review-view.r.a-person-who-leaves-the-table-takes-their-view-and-the-filters-naming-them |
| legal-review-table.share | legal-review-view.l.person | touches | cascade legal-review-view.r.a-person-who-leaves-the-table-takes-their-view-and-the-filters-naming-them |
| legal-review-table.start-from-a-question | legal-review-table.l.chat | touches | keep legal-review-table.start-from-a-question.r.the-table-is-made-from-what-is-kept |
| legal-review-table.start-from-a-template | legal-review-table.l.chat | touches | keep legal-review-table.start-from-a-template.r.start-template-templates-columns-added-first |
| legal-review-table.start-from-a-template | legal-review-table.l.templates-used | touches | keep legal-review-table.start-from-a-template.r.start-template-templates-columns-added-first |
| legal-review-table.start-from-found-documents | legal-review-table.l.chat | touches | keep legal-review-table.start-from-found-documents.r.use-these-documents-table-made |
| legal-review-table.start-from-sent-documents | legal-review-table.l.chat | touches | keep legal-review-table.start-from-sent-documents.r.with-documents-the-table-is-made-and-opens |
| legal-review-template.create | legal-review-template.l.owner | touches | keep legal-review-template.create.r.who-saves |
| legal-review-view.change-from-chat | legal-review-view.l.filter-columns | touches | keep legal-review-view.change-from-chat.r.filter-value-show-only-ones-days |
| legal-review-view.change-from-chat | legal-review-view.l.hidden-columns | touches | keep legal-review-view.change-from-chat.r.hide-hide-column-hid-column-answers |
| legal-review-view.change-from-chat | legal-review-view.l.sort-column | touches | keep legal-review-view.change-from-chat.r.sort-sort-column-soonest-first-highest |
| legal-review-view.filter | legal-review-view.l.filter-columns | touches | keep legal-review-view.filter.r.drops-unfinished-rules-applies-rest-closes |
| legal-review-view.filter | legal-review-view.l.filter-people | touches | keep legal-review-view.filter.r.assigned-to-offers-me-no-one-then-the-people |
| legal-review-view.hide-column | legal-review-view.l.hidden-columns | touches | keep legal-review-view.hide-column.r.hidden-for-this-person-only |
| legal-review-view.resize-column | legal-review-view.l.width-columns | touches | keep legal-review-view.resize-column.r.drag-the-right-edge-kept-per-person |
| legal-review-view.set-wrap | legal-review-view.l.table | touches | keep legal-review-view.set-wrap.r.wrap-is-each-persons-own |
| legal-review-view.show-column | legal-review-view.l.hidden-columns | touches | keep legal-review-view.show-column.r.the-hidden-columns-menu-shows-one-or-all |
| legal-review-view.sort | legal-review-view.l.sort-column | touches | keep legal-review-view.sort.r.one-sort-at-a-time-only-from-the-menu |
| legal-review-watched-folder.notice-changes | legal-review-row.l.watched-folder | touches | keep legal-review-watched-folder.notice-changes.r.a-removed-file-keeps-its-row |
| legal-template-comment.add | legal-template-comment.l.author | touches | keep legal-template-comment.add.r.a-comment-on-selected-words |
| legal-template-comment.add | legal-template-comment.l.template | touches | keep legal-template-comment.add.r.writes-a-commented-line |
| legal-template-comment.delete | legal-template-comment.l.template | touches | keep legal-template-comment.delete.r.the-commented-line-stays |
| legal-template-comment.reply | legal-template-comment.l.reply-author | touches | keep legal-template-comment.reply.r.a-reply-joins-the-thread |
| legal-template-field.delete-placeholder | legal-template-suggestion.l.field | touches | keep legal-template-suggestion.r.a-suggestion-whose-text-or-field-is-gone |
| legal-template-field.rename | legal-template-suggestion.l.field | touches | keep legal-template-field.rename.r.renames-every-placeholder |
| legal-template-suggestion.accept | legal-template-suggestion.l.field | touches | cascade legal-template-suggestion.accept.r.an-accepted-change-goes-into-the-draft |
| legal-template-suggestion.accept | legal-template-suggestion.l.template | touches | cascade legal-template-suggestion.accept.r.an-accepted-change-goes-into-the-draft |
| legal-template-suggestion.create | legal-template-suggestion.l.author | touches | keep legal-template-suggestion.create.r.a-tracked-change-is-a-suggestion |
| legal-template-suggestion.create | legal-template-suggestion.l.field | touches | keep legal-template-suggestion.r.only-wording-is-suggested |
| legal-template-suggestion.create | legal-template-suggestion.l.template | touches | keep legal-template-suggestion.create.r.a-suggestion-leaves-the-template-as-it-was |
| legal-template-suggestion.reject | legal-template-suggestion.l.template | touches | keep legal-template-suggestion.reject.r.a-rejected-change-leaves-the-draft-as-it-was |
| legal-template-version.publish | legal-request.l.templates | touches | old-for-started legal-template-version.publish.r.publish-makes-the-next-version-and-puts-it-in-use |
| legal-template-version.publish | legal-template-suggestion.l.template | touches | keep legal-template-version.publish.r.only-accepted-wording-is-published |
| legal-template-version.publish | legal-template-version.l.template | touches | keep legal-template-version.publish.r.publish-makes-the-next-version-and-puts-it-in-use |
| legal-template.clone | legal-template-comment.l.template | touches | keep legal-template.clone.r.the-copy-carries-no-comments-activity-versions-or-sharing |
| legal-template.clone | legal-template-field.l.template | touches | copy legal-template.clone.r.the-copy-is-a-draft-v1-owned-by-the-cloner |
| legal-template.clone | legal-template-suggestion.l.template | touches | keep legal-template.clone.r.the-copy-carries-no-comments-activity-versions-or-sharing |
| legal-template.clone | legal-template-version.l.template | touches | keep legal-template.clone.r.the-copy-carries-no-comments-activity-versions-or-sharing |
| legal-template.delete | legal-template.l.conversation | touches | keep legal-template.delete.r.what-a-delete-takes |
| legal-template.edit-with-chat-land-the-change | legal-template-version.l.template | touches | keep legal-template-version.r.each-clavia-change-saves-a-version |
| legal-template.extract-build-and-reply | legal-template.l.conversation | touches | keep legal-template.extract-build-and-reply.r.makes-one-draft-per-group |
| legal-template.extract-build-and-reply | legal-template.l.owner | touches | keep legal-template.extract-build-and-reply.r.the-person-owns-what-extract-builds |
| legal-template.open-in-editor | legal-template.l.editor-session-users | touches | keep legal-template.open-in-editor.r.as-in-intake-through-the-one-sharepoint-connection |
| legal-template.reclaim-into-the-draft | legal-template-comment.l.template | touches | keep legal-template-comment.r.a-thread-outlives-its-words |
| legal-template.reclaim-into-the-draft | legal-template-suggestion.l.template | touches | keep legal-template-suggestion.r.a-suggestion-survives-a-change-to-its-text |
| legal-template.reclaim-into-the-draft | legal-template.l.editor-session-users | touches | clear legal-template.reclaim-into-the-draft.r.a-closed-session-goes-into-the-draft |
| legal-template.restore-a-version | legal-template-comment.l.template | touches | keep legal-template-comment.r.a-thread-outlives-its-words |
| legal-template.restore-a-version | legal-template-suggestion.l.template | touches | keep legal-template-suggestion.r.a-suggestion-survives-a-change-to-its-text |
| legal-template.restore-a-version | legal-template-version.l.template | touches | keep legal-template-version.r.a-version-never-changes |
| legal-template.restore | legal-template-comment.l.template | touches | keep legal-template.restore.r.restore-always-comes-back-as-a-draft |
| legal-template.restore | legal-template-suggestion.l.template | touches | keep legal-template.restore.r.restore-always-comes-back-as-a-draft |
| legal-template.share | legal-template.l.shared-with | touches | keep legal-template.share.r.a-removal-takes-access-at-once |
| legal-template.start-describing | legal-template.l.conversation | touches | keep legal-template.start-describing.r.makes-one-draft-template |
| legal-template.start-describing | legal-template.l.owner | touches | keep legal-template.start-describing.r.the-owner-is-the-person-and-clavia-shares-it-with-no-one |
| legal-template.start-reworking-with-chat | legal-template-version.l.template | touches | keep legal-template-version.r.each-clavia-change-saves-a-version |
| legal-template.take-a-new-version-from-a-file | legal-template-version.l.template | touches | keep legal-template-version.r.each-clavia-change-saves-a-version |
| legal-template.update | legal-template-comment.l.template | touches | keep legal-template-comment.r.a-thread-outlives-its-words |
| legal-template.update | legal-template-suggestion.l.template | touches | keep legal-template-suggestion.r.a-suggestion-survives-a-change-to-its-text |
| legal-template.upload-build-and-reply | legal-template.l.conversation | touches | keep legal-template.upload-build-and-reply.r.makes-one-draft-per-template |
| legal-template.upload-build-and-reply | legal-template.l.owner | touches | keep legal-template.upload-build-and-reply.r.the-person-owns-each-template-and-no-one-else-is-added |
| obj-lb-document-version.finish-review | obj-lb-document-version.l.document | touches | unknown q.obj-lb-contract-review-clause-where-redline-work-is-saved |
| obj-lb-playbook-clause.add | obj-lb-playbook-clause.l.playbook | touches | keep obj-lb-playbook-clause.add.r.a-new-clause-lands-where-asked |
| obj-lb-playbook-version.lb-playbook-publish | obj-lb-playbook-version.l.author | touches | keep obj-lb-playbook-version.r.the-author-is-the-platform-stamp |
| obj-lb-playbook-version.lb-playbook-publish | obj-lb-playbook-version.l.playbook | touches | keep obj-lb-playbook-version.lb-playbook-publish.r.publish-writes-a-version-and-sets-it-live |
| obj-lb-playbook-version.lb-playbook-publish | obj-lb-playbook-version.l.snapshot-clauses | touches | copy obj-lb-playbook-version.lb-playbook-publish.r.publish-writes-a-version-and-sets-it-live |
| obj-lb-playbook.change-owner | obj-lb-playbook.l.chat | touches | clear obj-lb-playbook.change-owner.r.the-chat-after-a-hand-over |
| obj-lb-playbook.change-owner | obj-lb-playbook.l.owner | touches | clear obj-lb-playbook.change-owner.r.the-owner-or-an-admin-hands-it-over |
| obj-lb-playbook.lb-playbook-archive-archive | obj-lb-contract-review-clause.l.playbook-clause | touches | keep obj-lb-playbook.lb-playbook-archive-archive.r.a-review-under-way-keeps-its-version |
| obj-lb-playbook.lb-playbook-archive-delete | obj-lb-contract-review-clause.l.playbook-clause | touches | keep obj-lb-playbook.lb-playbook-archive-delete.r.a-pinned-reviews-reference-after-a-delete |
| obj-lb-playbook.lb-playbook-duplicate | obj-lb-playbook-clause.l.playbook | touches | copy obj-lb-playbook.lb-playbook-duplicate.r.the-clauses-are-copied-under-new-keys |
| obj-lb-playbook.lb-playbook-duplicate | obj-lb-playbook-version.l.playbook | touches | clear obj-lb-playbook.lb-playbook-duplicate.r.the-copy-gets-version-1 |
| obj-lb-playbook.lb-playbook-import-from-eb | obj-lb-contract-review-clause.l.playbook-clause | touches | keep obj-lb-playbook.lb-playbook-import-from-eb.r.clauses-the-agent-dropped-are-removed |
| obj-lb-playbook.lb-playbook-import-from-eb | obj-lb-playbook-clause.l.playbook | touches | cascade obj-lb-playbook.lb-playbook-import-from-eb.r.clauses-the-agent-dropped-are-removed |
| obj-lb-playbook.lb-playbook-import-from-eb | obj-lb-playbook.l.source-eb-playbook | touches | keep obj-lb-playbook.lb-playbook-import-from-eb.r.a-later-import-updates-the-same-playbook |
| obj-lb-playbook.lb-playbook-restore-version | obj-lb-contract-review-clause.l.playbook-clause | touches | keep obj-lb-playbook.lb-playbook-restore-version.r.a-clause-a-review-cites-is-removed-too |
| obj-lb-playbook.lb-playbook-restore-version | obj-lb-playbook-clause.l.playbook | touches | cascade obj-lb-playbook.lb-playbook-restore-version.r.restore-writes-the-old-clauses-into-the-draft |
| obj-lb-playbook.lb-playbook-restore-version | obj-lb-playbook-version.l.snapshot-clauses | touches | keep obj-lb-playbook-version.r.a-version-never-changes |
| obj-lb-playbook.save-chat-id | obj-lb-playbook.l.chat | touches | keep obj-lb-playbook.save-chat-id.r.the-first-turn-stores-the-chat-id |
| obj-lb-playbook.set-audience | obj-lb-playbook.l.shared-with | touches | clear obj-lb-playbook.set-audience.r.restricted-keeps-people-and-workspace-drops-them |
| obj-lb-request-activity.lb-intake-post-activity | obj-lb-request-activity.l.request | touches | keep obj-lb-request-activity.lb-intake-post-activity.r.writes-one-row |
| obj-lb-request-activity.lb-intake-post-activity | obj-lb-request-activity.l.who | touches | copy obj-lb-request-activity.lb-intake-post-activity.r.author-is-the-signed-in-member |
| obj-lb-request.assign | obj-lb-request.l.assignee | touches | new-for-all obj-lb-request.assign.r.points-it-at-the-person-picked |
| obj-lb-request.lb-intake-check-details | obj-lb-request.l.deal | touches | keep obj-lb-request.lb-intake-check-details.r.stores-what-is-still-missing |
| obj-lb-request.lb-intake-create-request | obj-lb-request.l.counterparty | touches | keep n/a: the counterparty row itself is not touched |
| obj-lb-request.lb-intake-create-request | obj-lb-request.l.deal | touches | keep n/a: the deal row itself is not touched |
| obj-lb-request.lb-intake-create-request | obj-lb-request.l.submitter | touches | keep n/a: the member row itself is not touched |
| obj-lb-request.lb-intake-create-request | obj-lb-request.l.thread | touches | keep n/a: the thread lives in the channel, not in this app |
| obj-lb-request.lb-intake-create-request | obj-lb-request.l.thread-message | touches | keep n/a: the message lives in the channel, not in this app |
| obj-lb-request.lb-intake-route-request | obj-lb-request.l.assignee | touches | new-for-all obj-lb-request.lb-intake-route-request.r.first-rule-that-fits-wins |
| obj-lb-request.lb-intake-route-request | obj-lb-request.l.deal | touches | keep obj-lb-request.lb-intake-route-request.r.deal-value-needs-a-deal |
| obj-lb-request.lb-intake-route-request | obj-lb-request.l.rule | touches | new-for-all obj-lb-request.lb-intake-route-request.r.no-rule-fits-waits-for-a-lawyer |
| chat-thread.ask | chat-turn.s.running | part-way | block chat-thread.ask.r.a-template-chat-keeps-a-typed-message-in-the-box |
| chat-thread.attach-context | chat-turn.s.running | part-way | keep n/a: nothing this action does reaches a turn |
| chat-thread.build-a-deal-review-pack | chat-turn.s.running | part-way | block chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.build-a-renewal-calendar | chat-turn.s.running | part-way | block chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.compare-two-versions | chat-turn.s.running | part-way | block chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.dictate-an-ask | chat-turn.s.running | part-way | keep n/a: nothing this action does reaches a turn |
| chat-thread.draft-from-a-file-of-values | chat-turn.s.running | part-way | block chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.draft-from-a-template | chat-turn.s.running | part-way | block chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.edit-a-document | chat-turn.s.running | part-way | block chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.gather-my-actionables | chat-turn.s.running | part-way | block chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.help-me-negotiate | chat-turn.s.running | part-way | block chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.improve-an-ask | chat-turn.s.running | part-way | keep n/a: nothing this action does reaches a turn |
| chat-thread.make-a-template | chat-turn.s.running | part-way | block chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.make-something-else-from-this | chat-turn.s.running | part-way | block chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.pick-a-model | chat-turn.s.running | part-way | keep chat-thread.pick-a-model.r.auto-sends-no-model-and-a-pick-goes-with-every-message |
| chat-thread.plan-my-day | chat-turn.s.running | part-way | block chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.playbook-thread | chat-turn.s.running | part-way | keep n/a: opening the chat writes nothing to it, and the agent's chat draws its own turns |
| chat-thread.pull-an-issues-list | chat-turn.s.running | part-way | block chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.read-how-they-negotiate | chat-turn.s.running | part-way | block chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.read-my-habits | chat-turn.s.running | part-way | block chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.redline-a-batch | chat-turn.s.running | part-way | block chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.redline-against-a-playbook | chat-turn.s.running | part-way | block chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.redline-against-a-signed-agreement | chat-turn.s.running | part-way | block chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.redline-against-several-playbooks | chat-turn.s.running | part-way | block chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.remove | chat-turn.s.running | part-way | cascade chat-thread.remove.r.takes-its-turns |
| chat-thread.rename | chat-turn.s.running | part-way | keep n/a: the write replaces one piece of text on the conversation and leaves the turn list as the same list |
| chat-thread.request-thread | chat-turn.s.running | part-way | keep n/a: this action puts a finished reply in a new conversation and reads no turn of any other |
| chat-thread.run-another-playbook-pass | chat-turn.s.running | part-way | block chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.say-where-a-request-stands | chat-turn.s.running | part-way | block chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.seed | chat-turn.s.running | part-way | keep n/a: the write puts a whole conversation in front of the list and reads no turn of any other; the conversation it adds carries no running flag on any turn |
| chat-thread.settle-a-clause-reading | chat-turn.s.running | part-way | block chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.settle-a-ripple | chat-turn.s.running | part-way | block chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.start | chat-turn.s.running | part-way | keep n/a: nothing in this action reads or writes another conversation's turns; the write it makes puts a conversation in front of the list and touches no turn in any other |
| chat-thread.summarise-a-contract | chat-turn.s.running | part-way | block chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.summarise-every-open-request | chat-turn.s.running | part-way | block chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.tag-in-an-ask | chat-turn.s.running | part-way | keep n/a: nothing this action does reaches a turn |
| chat-thread.take-a-correction | chat-turn.s.running | part-way | block chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.template-thread | chat-turn.s.running | part-way | keep chat-thread.template-thread.r.opens-the-templates-conversation-with-it-beside |
| chat-thread.translate-a-template | chat-turn.s.running | part-way | block chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.unlock-a-locked-file | chat-turn.s.running | part-way | block chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.update-a-request-from-chat | chat-turn.s.running | part-way | block chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.use-the-prompt-library | chat-turn.s.running | part-way | keep chat-thread.use-the-prompt-library.r.the-save-offer-comes-after-sending-and-once |
| chat-thread.write-a-memo-on-a-document | chat-turn.s.running | part-way | block chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.write-a-note | chat-turn.s.running | part-way | block chat-thread.ask.r.one-typed-message-at-a-time |
| legal-activity.legal-intake-update-field | legal-request.s.waiting-on-counterparty | part-way | clear legal-activity.legal-intake-update-field.r.leaving-waiting-writes-two-entries |
| legal-activity.legal-intake-update-field | legal-request.s.waiting-on-legal | part-way | clear legal-activity.legal-intake-update-field.r.leaving-waiting-writes-two-entries |
| legal-activity.legal-intake-update-field | legal-request.s.waiting-on-requester | part-way | clear legal-activity.legal-intake-update-field.r.leaving-waiting-writes-two-entries |
| legal-comment.sync-comment | kind.legal-comment-origin.in-google | part-way | n/a: not a wait state n/a: see legal-comment.sync-comment.r.a-native-comment-becomes-a-thread for what is written; there is no wait state for this step to leave anybody in |
| legal-comment.sync-comment | kind.legal-comment-origin.in-word | part-way | n/a: not a wait state n/a: see legal-comment.sync-comment.r.a-native-comment-becomes-a-thread for what is written; there is no wait state for this step to leave anybody in |
| legal-document.open-in-editor | kind.legal-document-editor.google | part-way | n/a: not a wait state n/a: see legal-document.open-in-editor.r.a-documents-file-is-made-once for what is written; there is no wait state for this step to leave anybody in |
| legal-document.open-in-editor | kind.legal-document-editor.sharepoint | part-way | n/a: not a wait state n/a: see legal-document.open-in-editor.r.a-documents-file-is-made-once for what is written; there is no wait state for this step to leave anybody in |
| legal-intake-settings.set-template-edit-mode | kind.template-edit-mode.word | part-way | keep legal-intake-settings.set-template-edit-mode.r.someone-is-editing-when-it-is-switched |
| legal-intake-settings.set-template-edit-mode | legal-template.s.open-in-word | part-way | keep legal-intake-settings.set-template-edit-mode.r.someone-is-editing-when-it-is-switched |
| legal-repository-document.delete | legal-repository-document.s.past-retention | part-way | cascade legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file |
| legal-repository-document.erase-after-retention | legal-repository-document.s.past-retention | part-way | cascade legal-repository-document.erase-after-retention.r.erases-what-is-past-retention |
| legal-repository-document.set-end-date | legal-repository-document.s.past-retention | part-way | clear legal-repository-document.erase-after-retention.r.a-document-back-in-force-is-not-erased |
| legal-repository-document.set-renewal | legal-repository-document.s.past-retention | part-way | clear legal-repository-document.erase-after-retention.r.a-document-back-in-force-is-not-erased |
| legal-repository-document.set-terminated | legal-repository-document.s.past-retention | part-way | clear legal-repository-document.erase-after-retention.r.a-document-back-in-force-is-not-erased |
| legal-review-row.add-as-rows | legal-review-row.s.assigned | part-way | keep legal-review-row.add-as-rows.r.new-rows-start-not-yet-verified |
| legal-review-row.add-from-a-folder-service | legal-review-row.s.assigned | part-way | keep legal-review-row.add-as-rows.r.new-rows-start-not-yet-verified |
| legal-review-row.add-from-chat | legal-review-row.s.assigned | part-way | keep legal-review-row.add-as-rows.r.new-rows-start-not-yet-verified |
| legal-review-row.add-from-watched-folders | legal-review-row.s.assigned | part-way | keep legal-review-row.add-as-rows.r.new-rows-start-not-yet-verified |
| legal-review-row.assign-from-chat | legal-review-row.s.assigned | part-way | clear legal-review-row.assign-from-chat.r.assign-on-the-card-assigns-as-the-menu-does |
| legal-review-row.assign | legal-review-row.s.assigned | part-way | clear legal-review-row.assign.r.one-assignee-per-row |
| legal-review-row.remove-from-chat | legal-review-row.s.assigned | part-way | clear legal-review-row.remove-from-chat.r.remove-takes-them-out-with-undo |
| legal-review-row.remove | legal-review-row.s.assigned | part-way | clear legal-review-row.remove.r.undo-puts-the-rows-back |
| legal-review-row.tell-the-assignee | legal-review-row.s.assigned | part-way | keep legal-review-row.tell-the-assignee.r.in-the-app-at-once-in-the-digest-and-by-email |
| legal-review-row.unassign | legal-review-row.s.assigned | part-way | clear legal-review-row.unassign.r.their-edits-verifications-and-comments-stay |
| legal-review-row.upload-a-better-copy | legal-review-row.s.assigned | part-way | keep legal-review-row.upload-a-better-copy.r.upload-better-copy-file-no-text |
| legal-review-table.archive | legal-review-row.s.assigned | part-way | keep legal-review-table.archive.r.keeps-answers-comments-history-sharing |
| legal-review-table.delete | legal-review-row.s.assigned | part-way | cascade legal-review-table.delete.r.delete-name-deletes-table-answers-comments |
| legal-review-table.duplicate | legal-review-row.s.assigned | part-way | keep legal-review-table.duplicate.r.not-copied-verifications-edits-flags-comments |
| legal-review-table.email-export | legal-review-row.s.assigned | part-way | keep n/a: emailing a file changes no row or assignee |
| legal-review-table.export | legal-review-row.s.assigned | part-way | keep legal-review-table.export.r.owner-edit-legal-admins-export-whole |
| legal-review-table.rename | legal-review-row.s.assigned | part-way | keep n/a: a rename leaves every row and its assignee as they were |
| legal-review-table.restore | legal-review-row.s.assigned | part-way | keep legal-review-table.restore.r.table-active-again-everyone-gets-role |
| legal-review-table.search-for-documents | legal-review-row.s.assigned | part-way | keep n/a: rows are assigned only after the table exists (legal-review-row.assign) |
| legal-review-table.share | legal-review-row.s.assigned | part-way | clear legal-review-table.share.r.removing-a-review-person-unassigns-their-rows |
| legal-review-table.start-from-a-question | legal-review-row.s.assigned | part-way | keep n/a: rows are assigned only after the table exists (legal-review-row.assign) |
| legal-review-table.start-from-a-template | legal-review-row.s.assigned | part-way | keep n/a: rows are assigned only after the table exists (legal-review-row.assign) |
| legal-review-table.start-from-found-documents | legal-review-row.s.assigned | part-way | keep n/a: rows are assigned only after the table exists (legal-review-row.assign) |
| legal-review-table.start-from-sent-documents | legal-review-row.s.assigned | part-way | keep n/a: rows are assigned only after the table exists (legal-review-row.assign) |
| legal-review-table.tell-new-people | legal-review-row.s.assigned | part-way | keep n/a: telling people changes no row or assignee |
| legal-template-version.publish | legal-template.s.open-in-word | part-way | n/a: nobody opens a template in Word since dec.2026-12-03.templates-have-no-open-in-word, so a Publish meets no Word session n/a: removed with Open in Word (dec.2026-12-03.templates-have-no-open-in-word) |
| legal-template.archive | legal-template.s.open-in-word | part-way | n/a: nobody opens a template in Word since dec.2026-12-03.templates-have-no-open-in-word, so an archive meets no Word session n/a: removed with Open in Word (dec.2026-12-03.templates-have-no-open-in-word) |
| legal-template.delete | legal-template.s.open-in-word | part-way | n/a: nobody opens a template in Word since dec.2026-12-03.templates-have-no-open-in-word, so a delete ends no Word session n/a: removed with Open in Word (dec.2026-12-03.templates-have-no-open-in-word) |
| legal-template.edit-with-chat-land-the-change | legal-template.s.open-in-word | part-way | n/a: nobody opens a template in Word since dec.2026-12-03.templates-have-no-open-in-word, so Clavia never meets a Word session n/a: removed with Open in Word (dec.2026-12-03.templates-have-no-open-in-word) |
| legal-template.open-in-editor | kind.legal-template-editor.sharepoint | part-way | keep legal-template.open-in-editor.r.a-templates-file-is-made-once |
| legal-template.reclaim-into-the-draft | legal-template.s.open-in-word | part-way | clear legal-template.reclaim-into-the-draft.r.a-closed-session-goes-into-the-draft |
| legal-template.restore-a-version | legal-template.s.open-in-word | part-way | n/a: nobody opens a template in Word since dec.2026-12-03.templates-have-no-open-in-word, so a restore meets no Word session n/a: removed with Open in Word (dec.2026-12-03.templates-have-no-open-in-word) |
| legal-template.set-placeholder-style | legal-template.s.open-in-word | part-way | n/a: nobody opens a template in Word since dec.2026-12-03.templates-have-no-open-in-word, so a style change meets no Word session n/a: removed with Open in Word (dec.2026-12-03.templates-have-no-open-in-word) |
| legal-template.share | legal-template.s.open-in-word | part-way | n/a: nobody opens a template in Word since dec.2026-12-03.templates-have-no-open-in-word, so a removal meets no Word session n/a: removed with Open in Word (dec.2026-12-03.templates-have-no-open-in-word) |
| legal-template.start-reworking-with-chat | legal-template.s.open-in-word | part-way | n/a: nobody opens a template in Word since dec.2026-12-03.templates-have-no-open-in-word, so a rework never meets a Word session n/a: removed with Open in Word (dec.2026-12-03.templates-have-no-open-in-word) |
| legal-template.take-a-new-version-from-a-file | legal-template.s.open-in-word | part-way | n/a: nobody opens a template in Word since dec.2026-12-03.templates-have-no-open-in-word, so a new version meets no Word session n/a: removed with Open in Word (dec.2026-12-03.templates-have-no-open-in-word) |
| legal-template.update | legal-template.s.open-in-word | part-way | n/a: nobody opens a template in Word since dec.2026-12-03.templates-have-no-open-in-word, so typing meets no Word session n/a: removed with Open in Word (dec.2026-12-03.templates-have-no-open-in-word) |
| obj-lb-request.lb-intake-change-status | obj-lb-request.s.waiting-for-legal | part-way | clear obj-lb-request.lb-intake-change-status.r.sets-and-clears-the-waiting-side |
| obj-lb-request.lb-intake-change-status | obj-lb-request.s.waiting-for-requester | part-way | clear obj-lb-request.lb-intake-change-status.r.sets-and-clears-the-waiting-side |
