---
id: book.gen-grid
kind: generated
title: Grid
status: generated
---

# Grid

Made by `build.py`. Do not edit by hand.

Required pairs: 245. Full grid (every action x every link of its thing, in or out): 1755 pairs, 1580 not answered anywhere. The full grid is only counted.

| action | link, state or kind | why required | answer |
|---|---|---|---|
| chat-thread.remove | chat-turn.l.artifact-thread | end-of-life, link in | cascade chat-thread.remove.r.takes-its-turns |
| chat-thread.remove | legal-template.l.conversation | end-of-life, link in | clear legal-template.r.a-deleted-conversation-clears-the-link |
| legal-document.delete | legal-comment.l.document | end-of-life, link in | cascade legal-comment.r.a-delete-takes-the-comments-with-it |
| legal-document.delete | legal-email.l.attachment-document | end-of-life, link in | keep legal-email.r.an-email-outlives-its-document |
| legal-document.delete | legal-email.l.document | end-of-life, link in | keep legal-email.r.an-email-outlives-its-document |
| legal-document.delete | legal-request.l.main-document | end-of-life, link in | clear legal-document.delete.r.a-delete-takes-the-threads-and-the-row |
| legal-repository-document.delete | legal-repository-import.l.document | end-of-life, link in | cascade legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file |
| legal-repository-document.erase-after-retention | legal-repository-import.l.document | end-of-life, link in | cascade legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file |
| legal-request.delete | legal-activity.l.request | end-of-life, link in | cascade legal-activity.r.a-request-delete-takes-the-whole-thread |
| legal-request.delete | legal-comment.l.request | end-of-life, link in | cascade legal-comment.r.a-delete-takes-the-comments-with-it |
| legal-request.delete | legal-document.l.request | end-of-life, link in | cascade legal-document.r.a-request-delete-takes-every-document-and-version |
| legal-request.delete | legal-email.l.request | end-of-life, link in | keep legal-email.r.an-email-survives-its-request |
| legal-request.delete | legal-repository-document.l.request | end-of-life, link in | cascade legal-request.delete.r.also-deletes-the-repository-copy |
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
| chat-thread.edit-a-document | chat-turn.s.running | part-way | block chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.gather-my-actionables | chat-turn.s.running | part-way | block chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.improve-an-ask | chat-turn.s.running | part-way | keep n/a: nothing this action does reaches a turn |
| chat-thread.playbook-thread | chat-turn.s.running | part-way | keep n/a: opening the chat writes nothing to it, and the agent's chat draws its own turns |
| chat-thread.pull-an-issues-list | chat-turn.s.running | part-way | block chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.redline-against-a-playbook | chat-turn.s.running | part-way | block chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.remove | chat-turn.s.running | part-way | cascade chat-thread.remove.r.takes-its-turns |
| chat-thread.rename | chat-turn.s.running | part-way | keep n/a: the write replaces one piece of text on the conversation and leaves the turn list as the same list |
| chat-thread.request-thread | chat-turn.s.running | part-way | keep n/a: this action puts a finished reply in a new conversation and reads no turn of any other |
| chat-thread.seed | chat-turn.s.running | part-way | keep n/a: the write puts a whole conversation in front of the list and reads no turn of any other; the conversation it adds carries no running flag on any turn |
| chat-thread.start | chat-turn.s.running | part-way | keep n/a: nothing in this action reads or writes another conversation's turns; the write it makes puts a conversation in front of the list and touches no turn in any other |
| chat-thread.summarise-a-contract | chat-turn.s.running | part-way | block chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.tag-in-an-ask | chat-turn.s.running | part-way | keep n/a: nothing this action does reaches a turn |
| chat-thread.template-thread | chat-turn.s.running | part-way | keep chat-thread.template-thread.r.opens-the-templates-conversation-with-it-beside |
| chat-thread.use-the-prompt-library | chat-turn.s.running | part-way | keep chat-thread.use-the-prompt-library.r.the-save-offer-comes-after-sending-and-once |
| chat-thread.write-a-memo-on-a-document | chat-turn.s.running | part-way | block chat-thread.ask.r.one-typed-message-at-a-time |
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
| legal-template-version.publish | legal-template.s.open-in-word | part-way | block legal-template-version.publish.r.word-changes-not-yet-back-stay-in-the-draft |
| legal-template.archive | legal-template.s.open-in-word | part-way | clear legal-template.archive.r.an-open-word-session-goes-into-the-draft-first |
| legal-template.delete | legal-template.s.open-in-word | part-way | clear legal-template.delete.r.what-a-delete-takes |
| legal-template.edit-with-chat-land-the-change | legal-template.s.open-in-word | part-way | keep legal-template.edit-with-chat-land-the-change.r.while-someone-has-it-open-in-word |
| legal-template.open-in-editor | kind.legal-template-editor.sharepoint | part-way | keep legal-template.open-in-editor.r.a-templates-file-is-made-once |
| legal-template.reclaim-into-the-draft | legal-template.s.open-in-word | part-way | clear legal-template.reclaim-into-the-draft.r.a-closed-session-goes-into-the-draft |
| legal-template.restore-a-version | legal-template.s.open-in-word | part-way | keep legal-template.restore-a-version.r.others-at-work-on-the-draft |
| legal-template.set-placeholder-style | legal-template.s.open-in-word | part-way | keep legal-template.set-placeholder-style.r.an-open-word-file-and-two-picks |
| legal-template.share | legal-template.s.open-in-word | part-way | keep legal-template.share.r.a-removed-editors-work-in-progress |
| legal-template.start-reworking-with-chat | legal-template.s.open-in-word | part-way | keep legal-template.start-reworking-with-chat.r.while-someone-has-it-open-in-word |
| legal-template.take-a-new-version-from-a-file | legal-template.s.open-in-word | part-way | keep legal-template.take-a-new-version-from-a-file.r.while-the-kept-template-is-open-in-word |
| legal-template.update | legal-template.s.open-in-word | part-way | keep legal-template.update.r.two-people-in-one-paragraph |
| obj-lb-request.lb-intake-change-status | obj-lb-request.s.waiting-for-legal | part-way | clear obj-lb-request.lb-intake-change-status.r.sets-and-clears-the-waiting-side |
| obj-lb-request.lb-intake-change-status | obj-lb-request.s.waiting-for-requester | part-way | clear obj-lb-request.lb-intake-change-status.r.sets-and-clears-the-waiting-side |
