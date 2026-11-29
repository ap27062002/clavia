---
id: book.gen-points-at-me
kind: generated
title: Points at me
status: generated
---

# Points at me

Made by `build.py`. Do not edit by hand.

For each thing: every link that points at it, what each end-of-life action does to that link, and every action row that reaches people in its part-way states.

## ai-agent-user-setting
None.

## canvas
None.

Actions of other things that change links this thing holds:

| ripple row | answer | rule |
|---|---|---|
| legal-template.archive~canvas.l.template | keep | legal-template.archive.r.an-archived-template-is-read-only-and-offered-nowhere |
| legal-template.delete~canvas.l.template | keep | legal-template.r.a-deleted-templates-link-says-so |
| obj-lb-playbook.lb-playbook-archive-archive~canvas.l.playbook | keep | obj-lb-playbook.r.who-may-see-a-playbook |
| obj-lb-playbook.lb-playbook-archive-delete~canvas.l.playbook | keep | canvas.r.the-frame-never-checks-what-it-points-at |

## chat-thread
| link | held by | depends on | if deleted | if archived | if merged |
|---|---|---|---|---|---|
| chat-turn.l.artifact-thread | chat-turn | id only | cascade chat-thread.remove.r.takes-its-turns | n/a: a conversation has no archive and no archived state; Archive on a conversation of the chat store is drawn off with a reason and cannot be picked | n/a: conversations are never merged; no action folds two into one |
| legal-template.l.conversation | legal-template | id only | clear legal-template.r.a-deleted-conversation-clears-the-link | n/a: a conversation has no archive and no archived state | n/a: conversations are never merged |

Actions of other things that change links this thing holds:

| ripple row | answer | rule |
|---|---|---|
| obj-lb-playbook.lb-playbook-archive-archive~chat-thread.l.playbook | keep | obj-lb-playbook.r.editors-are-the-owner-and-chat-openers |
| obj-lb-playbook.lb-playbook-archive-delete~chat-thread.l.playbook | keep | conv.deleted-link.r.a-deleted-link-reads-as-deleted |

## chat-turn
None.

Actions of other things that change links this thing holds:

| ripple row | answer | rule |
|---|---|---|
| chat-thread.remove~chat-turn.l.artifact-thread | cascade | chat-thread.remove.r.takes-its-turns |

Actions that reach people in this thing's part-way states:

| part-way row | answer | rule |
|---|---|---|
| chat-thread.ask~chat-turn.s.running | block | chat-thread.ask.r.a-template-chat-keeps-a-typed-message-in-the-box |
| chat-thread.attach-context~chat-turn.s.running | keep | n/a: nothing this action does reaches a turn |
| chat-thread.build-a-deal-review-pack~chat-turn.s.running | block | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.build-a-renewal-calendar~chat-turn.s.running | block | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.compare-two-versions~chat-turn.s.running | block | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.edit-a-document~chat-turn.s.running | block | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.gather-my-actionables~chat-turn.s.running | block | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.improve-an-ask~chat-turn.s.running | keep | n/a: nothing this action does reaches a turn |
| chat-thread.playbook-thread~chat-turn.s.running | keep | n/a: opening the chat writes nothing to it, and the agent's chat draws its own turns |
| chat-thread.pull-an-issues-list~chat-turn.s.running | block | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.redline-against-a-playbook~chat-turn.s.running | block | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.remove~chat-turn.s.running | cascade | chat-thread.remove.r.takes-its-turns |
| chat-thread.rename~chat-turn.s.running | keep | n/a: the write replaces one piece of text on the conversation and leaves the turn list as the same list |
| chat-thread.request-thread~chat-turn.s.running | keep | n/a: this action puts a finished reply in a new conversation and reads no turn of any other |
| chat-thread.seed~chat-turn.s.running | keep | n/a: the write puts a whole conversation in front of the list and reads no turn of any other; the conversation it adds carries no running flag on any turn |
| chat-thread.start~chat-turn.s.running | keep | n/a: nothing in this action reads or writes another conversation's turns; the write it makes puts a conversation in front of the list and touches no turn in any other |
| chat-thread.summarise-a-contract~chat-turn.s.running | block | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.tag-in-an-ask~chat-turn.s.running | keep | n/a: nothing this action does reaches a turn |
| chat-thread.template-thread~chat-turn.s.running | keep | chat-thread.template-thread.r.opens-the-templates-conversation-with-it-beside |
| chat-thread.use-the-prompt-library~chat-turn.s.running | keep | chat-thread.use-the-prompt-library.r.the-save-offer-comes-after-sending-and-once |
| chat-thread.write-a-memo-on-a-document~chat-turn.s.running | block | chat-thread.ask.r.one-typed-message-at-a-time |

## e-playbook
| link | held by | depends on | if deleted | if archived | if merged |
|---|---|---|---|---|---|
| obj-lb-playbook.l.source-eb-playbook | obj-lb-playbook | id only | keep e-playbook.r.a-gone-agent-playbook-is-skipped | n/a: the agent's playbook has no archived state this app knows of | n/a: the agent's playbooks are never merged by this app |

## google-docs-add-on
None.

## legal-activity
None.

Actions of other things that change links this thing holds:

| ripple row | answer | rule |
|---|---|---|
| legal-document.add~legal-activity.l.request | keep | legal-document.add.r.a-file-becomes-a-document-or-the-next-version |
| legal-document.edit-in-place~legal-activity.l.request | keep | legal-document.edit-in-place.r.each-save-records-its-editor |
| legal-document.save-version~legal-activity.l.request | keep | legal-document.save-version.r.save-as-version-freezes-the-live-doc |
| legal-intake-settings.legal-intake-create-request~legal-activity.l.request | keep | n/a: the request row is not touched by the pointer; what the request itself gets is in writes_fields |
| legal-intake-settings.legal-intake-create-request~legal-activity.l.who | copy | legal-intake-settings.legal-intake-create-request.r.writes-two-lines |
| legal-request.delete~legal-activity.l.request | cascade | legal-request.delete.r.takes-the-thread |
| legal-request.join-channel-ask~legal-activity.l.request | keep | legal-request.join-channel-ask.r.the-same-ask-joins-the-first |
| legal-request.lift-out-joined-ask~legal-activity.l.request | keep | legal-request.lift-out-joined-ask.r.a-joined-line-becomes-its-own-request |

## legal-comment
None.

Actions of other things that change links this thing holds:

| ripple row | answer | rule |
|---|---|---|
| legal-document.delete~legal-comment.l.document | cascade | legal-document.delete.r.a-delete-takes-the-threads-and-the-row |
| legal-request.delete~legal-comment.l.request | cascade | legal-request.delete.r.takes-the-documents-and-comments-and-waits-for-a-contract |

## legal-counterparty-name
None.

## legal-document
| link | held by | depends on | if deleted | if archived | if merged |
|---|---|---|---|---|---|
| legal-comment.l.document | legal-comment | id only | cascade legal-comment.r.a-delete-takes-the-comments-with-it | n/a: a document has no archive and no archived state; it has a removed flag of its own instead | n/a: documents are never merged; no automation on disk merges one |
| legal-email.l.attachment-document | legal-email | id only | keep legal-email.r.an-email-outlives-its-document | n/a: documents have no archive | n/a: documents are never merged |
| legal-email.l.document | legal-email | id only | keep legal-email.r.an-email-outlives-its-document | n/a: documents have no archive | n/a: documents are never merged |
| legal-request.l.main-document | legal-request | id only | clear legal-document.delete.r.a-delete-takes-the-threads-and-the-row | n/a: documents have no archive | n/a: documents are never merged |

Actions of other things that change links this thing holds:

| ripple row | answer | rule |
|---|---|---|
| legal-activity.take-channel-reply~legal-document.l.request | keep | legal-activity.take-channel-reply.r.a-file-in-a-reply-is-added-to-the-request |
| legal-request.delete~legal-document.l.request | cascade | legal-request.delete.r.takes-the-documents-and-comments-and-waits-for-a-contract |
| legal-request.raise-from-mail~legal-document.l.request | keep | legal-request.raise-from-mail.r.only-the-mails-files-become-documents |
| legal-request.submit-slack-form~legal-document.l.request | keep | legal-request.submit-slack-form.r.uploaded-files-become-documents |

## legal-email
None.

Actions of other things that change links this thing holds:

| ripple row | answer | rule |
|---|---|---|
| legal-document.delete~legal-email.l.attachment-document | keep | legal-email.r.an-email-outlives-its-document |
| legal-document.delete~legal-email.l.document | keep | legal-email.r.an-email-outlives-its-document |
| legal-request.delete~legal-email.l.request | keep | legal-email.r.an-email-survives-its-request |

## legal-intake-settings
None.

## legal-repository-document
| link | held by | depends on | if deleted | if archived | if merged |
|---|---|---|---|---|---|
| legal-repository-import.l.document | legal-repository-import | id only | cascade legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file | n/a: a document has no archive | n/a: documents are never merged |

Actions of other things that change links this thing holds:

| ripple row | answer | rule |
|---|---|---|
| legal-request.delete~legal-repository-document.l.request | cascade | legal-request.delete.r.also-deletes-the-repository-copy |

Actions that reach people in this thing's part-way states:

| part-way row | answer | rule |
|---|---|---|
| legal-repository-document.delete~legal-repository-document.s.past-retention | cascade | legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file |
| legal-repository-document.erase-after-retention~legal-repository-document.s.past-retention | cascade | legal-repository-document.erase-after-retention.r.erases-what-is-past-retention |
| legal-repository-document.set-end-date~legal-repository-document.s.past-retention | clear | legal-repository-document.erase-after-retention.r.a-document-back-in-force-is-not-erased |
| legal-repository-document.set-renewal~legal-repository-document.s.past-retention | clear | legal-repository-document.erase-after-retention.r.a-document-back-in-force-is-not-erased |
| legal-repository-document.set-terminated~legal-repository-document.s.past-retention | clear | legal-repository-document.erase-after-retention.r.a-document-back-in-force-is-not-erased |

## legal-repository-field
None.

## legal-repository-import
None.

Actions of other things that change links this thing holds:

| ripple row | answer | rule |
|---|---|---|
| legal-repository-document.delete~legal-repository-import.l.document | cascade | legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file |
| legal-repository-document.erase-after-retention~legal-repository-import.l.document | cascade | legal-repository-document.erase-after-retention.r.erases-what-is-past-retention |

## legal-request
| link | held by | depends on | if deleted | if archived | if merged |
|---|---|---|---|---|---|
| legal-activity.l.request | legal-activity | id only | cascade legal-activity.r.a-request-delete-takes-the-whole-thread | n/a: a request has no archive and no archived state; it is moved to Done instead | n/a: requests are never merged; no automation on disk merges one |
| legal-comment.l.request | legal-comment | id only | cascade legal-comment.r.a-delete-takes-the-comments-with-it | n/a: a request has no archive and no archived state; it is moved to Done instead | n/a: requests are never merged; no automation on disk merges one |
| legal-document.l.request | legal-document | id only | cascade legal-document.r.a-request-delete-takes-every-document-and-version | n/a: a request has no archive and no archived state | n/a: requests are never merged |
| legal-email.l.request | legal-email | id only | keep legal-email.r.an-email-survives-its-request | n/a: a request has no archived state | n/a: requests are never merged |
| legal-repository-document.l.request | legal-repository-document | id only | cascade legal-request.delete.r.also-deletes-the-repository-copy | n/a: a request has no archive this link sees; a request delete takes the document with it (dec.2026-11-14.a-request-delete-also-deletes-its-repository-copy) | n/a: requests are never merged |

Actions of other things that change links this thing holds:

| ripple row | answer | rule |
|---|---|---|
| legal-activity.legal-intake-change-deal-team~legal-request.l.assignee | clear | legal-activity.legal-intake-change-deal-team.r.removing-the-assignee-unassigns |
| legal-activity.legal-intake-change-deal-team~legal-request.l.deal-team-member | keep | legal-activity.legal-intake-change-deal-team.r.add-a-known-user-once |
| legal-activity.legal-intake-update-field~legal-request.l.assignee | keep | n/a: the target of this key is outside this app and nothing of it is touched; q.legal-request-platform-user-target asks what stands behind the key |
| legal-activity.legal-intake-update-field~legal-request.l.main-document | keep | n/a: the document row itself is not touched, and this book has no document action page yet: the seven are owed under dec.2026-10-30.intake-documents-back-in |
| legal-document.delete~legal-request.l.main-document | clear | legal-document.delete.r.a-delete-takes-the-threads-and-the-row |
| legal-intake-settings.legal-intake-create-request~legal-request.l.submitter | keep | n/a: the target of this key is outside this app and nothing of it is touched; q.legal-request-platform-user-target asks what stands behind the key |
| legal-intake-settings.legal-intake-create-request~legal-request.l.templates | keep | n/a: the template row itself is not touched |
| legal-template-version.publish~legal-request.l.templates | old-for-started | legal-template-version.publish.r.publish-makes-the-next-version-and-puts-it-in-use |
| legal-template.archive~legal-request.l.templates | keep | legal-template.archive.r.an-archived-template-is-read-only-and-offered-nowhere |
| legal-template.delete~legal-request.l.templates | keep | legal-template.delete.r.a-deleted-template-is-offered-nowhere |
| obj-lb-playbook.lb-playbook-archive-archive~legal-request.l.playbook | keep | obj-lb-playbook.lb-playbook-archive-archive.r.archive-keeps-clauses-and-versions |
| obj-lb-playbook.lb-playbook-archive-delete~legal-request.l.playbook | keep | conv.deleted-link.r.a-deleted-link-reads-as-deleted |

Actions that reach people in this thing's part-way states:

| part-way row | answer | rule |
|---|---|---|
| legal-activity.legal-intake-update-field~legal-request.s.waiting-on-counterparty | clear | legal-activity.legal-intake-update-field.r.leaving-waiting-writes-two-entries |
| legal-activity.legal-intake-update-field~legal-request.s.waiting-on-legal | clear | legal-activity.legal-intake-update-field.r.leaving-waiting-writes-two-entries |
| legal-activity.legal-intake-update-field~legal-request.s.waiting-on-requester | clear | legal-activity.legal-intake-update-field.r.leaving-waiting-writes-two-entries |

## legal-template
| link | held by | depends on | if deleted | if archived | if merged |
|---|---|---|---|---|---|
| canvas.l.template | canvas | id only | keep legal-template.r.a-deleted-templates-link-says-so | keep legal-template.archive.r.an-archived-template-is-read-only-and-offered-nowhere | n/a: templates are never merged; no template action folds two into one |
| legal-request.l.templates | legal-request | id only | keep legal-template.delete.r.a-deleted-template-is-offered-nowhere | keep legal-template.archive.r.an-archived-template-is-read-only-and-offered-nowhere | n/a: templates are never merged |
| legal-template-comment.l.template | legal-template-comment | id only | cascade legal-template.delete.r.what-a-delete-takes | keep legal-template.archive.r.archive-keeps-versions-comments-and-activity | n/a: templates are never merged |
| legal-template-field.l.template | legal-template-field | id only | cascade legal-template.delete.r.what-a-delete-takes | keep legal-template.archive.r.archive-keeps-versions-comments-and-activity | n/a: templates are never merged |
| legal-template-suggestion.l.template | legal-template-suggestion | id only | cascade legal-template.delete.r.what-a-delete-takes | keep legal-template.archive.r.archive-keeps-versions-comments-and-activity | n/a: templates are never merged |
| legal-template-version.l.template | legal-template-version | id only | cascade legal-template.delete.r.what-a-delete-takes | keep legal-template.archive.r.archive-keeps-versions-comments-and-activity | n/a: templates are never merged |

Actions of other things that change links this thing holds:

| ripple row | answer | rule |
|---|---|---|
| chat-thread.remove~legal-template.l.conversation | clear | legal-template.r.a-deleted-conversation-clears-the-link |
| chat-thread.template-thread~legal-template.l.conversation | keep | chat-thread.template-thread.r.a-template-with-no-conversation-gets-one |

Actions that reach people in this thing's part-way states:

| part-way row | answer | rule |
|---|---|---|
| legal-intake-settings.set-template-edit-mode~legal-template.s.open-in-word | keep | legal-intake-settings.set-template-edit-mode.r.someone-is-editing-when-it-is-switched |
| legal-template-version.publish~legal-template.s.open-in-word | block | legal-template-version.publish.r.word-changes-not-yet-back-stay-in-the-draft |
| legal-template.archive~legal-template.s.open-in-word | clear | legal-template.archive.r.an-open-word-session-goes-into-the-draft-first |
| legal-template.delete~legal-template.s.open-in-word | clear | legal-template.delete.r.what-a-delete-takes |
| legal-template.edit-with-chat-land-the-change~legal-template.s.open-in-word | keep | legal-template.edit-with-chat-land-the-change.r.while-someone-has-it-open-in-word |
| legal-template.reclaim-into-the-draft~legal-template.s.open-in-word | clear | legal-template.reclaim-into-the-draft.r.a-closed-session-goes-into-the-draft |
| legal-template.restore-a-version~legal-template.s.open-in-word | keep | legal-template.restore-a-version.r.others-at-work-on-the-draft |
| legal-template.set-placeholder-style~legal-template.s.open-in-word | keep | legal-template.set-placeholder-style.r.an-open-word-file-and-two-picks |
| legal-template.share~legal-template.s.open-in-word | keep | legal-template.share.r.a-removed-editors-work-in-progress |
| legal-template.start-reworking-with-chat~legal-template.s.open-in-word | keep | legal-template.start-reworking-with-chat.r.while-someone-has-it-open-in-word |
| legal-template.take-a-new-version-from-a-file~legal-template.s.open-in-word | keep | legal-template.take-a-new-version-from-a-file.r.while-the-kept-template-is-open-in-word |
| legal-template.update~legal-template.s.open-in-word | keep | legal-template.update.r.two-people-in-one-paragraph |

## legal-template-comment
None.

Actions of other things that change links this thing holds:

| ripple row | answer | rule |
|---|---|---|
| legal-template.archive~legal-template-comment.l.template | keep | legal-template.archive.r.archive-keeps-versions-comments-and-activity |
| legal-template.clone~legal-template-comment.l.template | keep | legal-template.clone.r.the-copy-carries-no-comments-activity-versions-or-sharing |
| legal-template.delete~legal-template-comment.l.template | cascade | legal-template.delete.r.what-a-delete-takes |
| legal-template.reclaim-into-the-draft~legal-template-comment.l.template | keep | legal-template-comment.r.a-thread-outlives-its-words |
| legal-template.restore-a-version~legal-template-comment.l.template | keep | legal-template-comment.r.a-thread-outlives-its-words |
| legal-template.restore~legal-template-comment.l.template | keep | legal-template.restore.r.restore-always-comes-back-as-a-draft |
| legal-template.update~legal-template-comment.l.template | keep | legal-template-comment.r.a-thread-outlives-its-words |

## legal-template-field
| link | held by | depends on | if deleted | if archived | if merged |
|---|---|---|---|---|---|
| legal-template-suggestion.l.field | legal-template-suggestion | id only | keep legal-template-suggestion.r.a-suggestion-whose-text-or-field-is-gone | n/a: a field has no archive | n/a: fields are never merged |

Actions of other things that change links this thing holds:

| ripple row | answer | rule |
|---|---|---|
| legal-template.archive~legal-template-field.l.template | keep | legal-template.archive.r.archive-keeps-versions-comments-and-activity |
| legal-template.clone~legal-template-field.l.template | copy | legal-template.clone.r.the-copy-is-a-draft-v1-owned-by-the-cloner |
| legal-template.delete~legal-template-field.l.template | cascade | legal-template.delete.r.what-a-delete-takes |

## legal-template-suggestion
None.

Actions of other things that change links this thing holds:

| ripple row | answer | rule |
|---|---|---|
| legal-template-field.delete-placeholder~legal-template-suggestion.l.field | keep | legal-template-suggestion.r.a-suggestion-whose-text-or-field-is-gone |
| legal-template-field.delete~legal-template-suggestion.l.field | keep | legal-template-suggestion.r.a-suggestion-whose-text-or-field-is-gone |
| legal-template-field.rename~legal-template-suggestion.l.field | keep | legal-template-field.rename.r.renames-every-placeholder |
| legal-template-version.publish~legal-template-suggestion.l.template | keep | legal-template-version.publish.r.only-accepted-wording-is-published |
| legal-template.archive~legal-template-suggestion.l.template | keep | legal-template.archive.r.archive-keeps-versions-comments-and-activity |
| legal-template.clone~legal-template-suggestion.l.template | keep | legal-template.clone.r.the-copy-carries-no-comments-activity-versions-or-sharing |
| legal-template.delete~legal-template-suggestion.l.template | cascade | legal-template.delete.r.what-a-delete-takes |
| legal-template.reclaim-into-the-draft~legal-template-suggestion.l.template | keep | legal-template-suggestion.r.a-suggestion-survives-a-change-to-its-text |
| legal-template.restore-a-version~legal-template-suggestion.l.template | keep | legal-template-suggestion.r.a-suggestion-survives-a-change-to-its-text |
| legal-template.restore~legal-template-suggestion.l.template | keep | legal-template.restore.r.restore-always-comes-back-as-a-draft |
| legal-template.update~legal-template-suggestion.l.template | keep | legal-template-suggestion.r.a-suggestion-survives-a-change-to-its-text |

## legal-template-version
None.

Actions of other things that change links this thing holds:

| ripple row | answer | rule |
|---|---|---|
| legal-template.archive~legal-template-version.l.template | keep | legal-template.archive.r.archive-keeps-versions-comments-and-activity |
| legal-template.clone~legal-template-version.l.template | keep | legal-template.clone.r.the-copy-carries-no-comments-activity-versions-or-sharing |
| legal-template.delete~legal-template-version.l.template | cascade | legal-template.delete.r.what-a-delete-takes |
| legal-template.edit-with-chat-land-the-change~legal-template-version.l.template | keep | legal-template-version.r.each-clavia-change-saves-a-version |
| legal-template.restore-a-version~legal-template-version.l.template | keep | legal-template-version.r.a-version-never-changes |
| legal-template.start-reworking-with-chat~legal-template-version.l.template | keep | legal-template-version.r.each-clavia-change-saves-a-version |
| legal-template.take-a-new-version-from-a-file~legal-template-version.l.template | keep | legal-template-version.r.each-clavia-change-saves-a-version |

## obj-lb-contract-review-clause
None.

Actions of other things that change links this thing holds:

| ripple row | answer | rule |
|---|---|---|
| obj-lb-playbook-clause.remove~obj-lb-contract-review-clause.l.playbook-clause | keep | obj-lb-playbook-clause.remove.r.a-clause-a-review-cites-is-removed-too |
| obj-lb-playbook.lb-playbook-archive-archive~obj-lb-contract-review-clause.l.playbook-clause | keep | obj-lb-playbook.lb-playbook-archive-archive.r.a-review-under-way-keeps-its-version |
| obj-lb-playbook.lb-playbook-archive-delete~obj-lb-contract-review-clause.l.playbook-clause | keep | obj-lb-playbook.lb-playbook-archive-delete.r.a-pinned-reviews-reference-after-a-delete |
| obj-lb-playbook.lb-playbook-import-from-eb~obj-lb-contract-review-clause.l.playbook-clause | keep | obj-lb-playbook.lb-playbook-import-from-eb.r.clauses-the-agent-dropped-are-removed |
| obj-lb-playbook.lb-playbook-restore-version~obj-lb-contract-review-clause.l.playbook-clause | keep | obj-lb-playbook.lb-playbook-restore-version.r.a-clause-a-review-cites-is-removed-too |

## obj-lb-document-version
None.

## obj-lb-playbook
| link | held by | depends on | if deleted | if archived | if merged |
|---|---|---|---|---|---|
| canvas.l.playbook | canvas | id only | keep canvas.r.the-frame-never-checks-what-it-points-at | keep obj-lb-playbook.r.who-may-see-a-playbook | n/a: playbooks are never merged; the inventory has nine playbook actions and not one of them merges |
| chat-thread.l.playbook | chat-thread | id only | keep conv.deleted-link.r.a-deleted-link-reads-as-deleted | keep obj-lb-playbook.r.editors-are-the-owner-and-chat-openers | n/a: playbooks are never merged; no action merges one |
| legal-request.l.playbook | legal-request | id only | keep conv.deleted-link.r.a-deleted-link-reads-as-deleted | keep obj-lb-playbook.lb-playbook-archive-archive.r.archive-keeps-clauses-and-versions | n/a: playbooks are never merged by Intake |
| obj-lb-playbook-clause.l.playbook | obj-lb-playbook-clause | id only | cascade obj-lb-playbook.lb-playbook-archive-delete.r.a-real-delete-takes-clauses-and-versions | keep obj-lb-playbook.lb-playbook-archive-archive.r.archive-keeps-clauses-and-versions | n/a: playbooks are never merged; no automation folds two into one |
| obj-lb-playbook-version.l.playbook | obj-lb-playbook-version | id only | cascade obj-lb-playbook.lb-playbook-archive-delete.r.a-real-delete-takes-clauses-and-versions | keep obj-lb-playbook.lb-playbook-archive-archive.r.archive-keeps-clauses-and-versions | n/a: playbooks are never merged; no automation folds two into one |

Actions of other things that change links this thing holds:

| ripple row | answer | rule |
|---|---|---|
| chat-thread.playbook-thread~obj-lb-playbook.l.chat | keep | chat-thread.playbook-thread.r.the-playbooks-chat-id-picks-the-chat |
| chat-thread.remove~obj-lb-playbook.l.chat | clear | obj-lb-playbook.save-chat-id.r.a-deleted-chat-clears-the-id |

## obj-lb-playbook-clause
| link | held by | depends on | if deleted | if archived | if merged |
|---|---|---|---|---|---|
| obj-lb-contract-review-clause.l.playbook-clause | obj-lb-contract-review-clause | id only | keep obj-lb-playbook-clause.remove.r.a-clause-a-review-cites-is-removed-too | n/a: the redline never reads it | n/a: playbook clauses are never merged |
| obj-lb-playbook-version.l.snapshot-clauses | obj-lb-playbook-version | id only | keep obj-lb-playbook-clause.remove.r.versions-keep-a-removed-clause | n/a: a clause has no archived state | n/a: clauses are never merged |

Actions of other things that change links this thing holds:

| ripple row | answer | rule |
|---|---|---|
| obj-lb-playbook.lb-playbook-archive-archive~obj-lb-playbook-clause.l.playbook | keep | obj-lb-playbook.lb-playbook-archive-archive.r.archive-keeps-clauses-and-versions |
| obj-lb-playbook.lb-playbook-archive-delete~obj-lb-playbook-clause.l.playbook | cascade | obj-lb-playbook.lb-playbook-archive-delete.r.a-real-delete-takes-clauses-and-versions |
| obj-lb-playbook.lb-playbook-duplicate~obj-lb-playbook-clause.l.playbook | copy | obj-lb-playbook.lb-playbook-duplicate.r.the-clauses-are-copied-under-new-keys |
| obj-lb-playbook.lb-playbook-import-from-eb~obj-lb-playbook-clause.l.playbook | cascade | obj-lb-playbook.lb-playbook-import-from-eb.r.clauses-the-agent-dropped-are-removed |
| obj-lb-playbook.lb-playbook-restore-version~obj-lb-playbook-clause.l.playbook | cascade | obj-lb-playbook.lb-playbook-restore-version.r.restore-writes-the-old-clauses-into-the-draft |

## obj-lb-playbook-version
None.

Actions of other things that change links this thing holds:

| ripple row | answer | rule |
|---|---|---|
| obj-lb-playbook-clause.remove~obj-lb-playbook-version.l.snapshot-clauses | keep | obj-lb-playbook-clause.remove.r.versions-keep-a-removed-clause |
| obj-lb-playbook.lb-playbook-archive-archive~obj-lb-playbook-version.l.playbook | keep | obj-lb-playbook.lb-playbook-archive-archive.r.archive-keeps-clauses-and-versions |
| obj-lb-playbook.lb-playbook-archive-delete~obj-lb-playbook-version.l.playbook | cascade | obj-lb-playbook.lb-playbook-archive-delete.r.a-real-delete-takes-clauses-and-versions |
| obj-lb-playbook.lb-playbook-duplicate~obj-lb-playbook-version.l.playbook | clear | obj-lb-playbook.lb-playbook-duplicate.r.the-copy-gets-version-1 |
| obj-lb-playbook.lb-playbook-restore-version~obj-lb-playbook-version.l.snapshot-clauses | keep | obj-lb-playbook-version.r.a-version-never-changes |

## obj-lb-request
| link | held by | depends on | if deleted | if archived | if merged |
|---|---|---|---|---|---|
| obj-lb-request-activity.l.request | obj-lb-request-activity | id only | cascade obj-lb-request.delete.r.takes-the-thread | n/a: a request has no archive and no archived state; it is moved to Done instead | n/a: requests are never merged; no inventory action merges one |

Actions that reach people in this thing's part-way states:

| part-way row | answer | rule |
|---|---|---|
| obj-lb-request.lb-intake-change-status~obj-lb-request.s.waiting-for-legal | clear | obj-lb-request.lb-intake-change-status.r.sets-and-clears-the-waiting-side |
| obj-lb-request.lb-intake-change-status~obj-lb-request.s.waiting-for-requester | clear | obj-lb-request.lb-intake-change-status.r.sets-and-clears-the-waiting-side |

## obj-lb-request-activity
None.

Actions of other things that change links this thing holds:

| ripple row | answer | rule |
|---|---|---|
| obj-lb-request.delete~obj-lb-request-activity.l.request | cascade | obj-lb-request.delete.r.takes-the-thread |

## office-add-in
None.

## service-hub-message
None.

## skill
None.
