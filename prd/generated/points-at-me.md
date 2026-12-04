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
| legal-review-chat.open-a-table~canvas.l.review-table | keep | legal-review-chat.open-a-table.r.chat-can-hold-several-tables-made |
| legal-review-table.archive~canvas.l.review-table | keep | legal-review-table.archive.r.leaves-everyone-else-list-link-place |
| legal-review-table.delete~canvas.l.review-table | keep | legal-review-table.delete.r.name-deleted-no-undo-table-leaves |
| legal-template.archive~canvas.l.template | keep | legal-template.archive.r.an-archived-template-is-read-only-and-offered-nowhere |
| legal-template.delete~canvas.l.template | keep | legal-template.r.a-deleted-templates-link-says-so |
| obj-lb-playbook.lb-playbook-archive-archive~canvas.l.playbook | keep | obj-lb-playbook.r.who-may-see-a-playbook |
| obj-lb-playbook.lb-playbook-archive-delete~canvas.l.playbook | keep | canvas.r.the-frame-never-checks-what-it-points-at |

## chat-thread
| link | held by | depends on | if deleted | if archived | if merged |
|---|---|---|---|---|---|
| chat-turn.l.artifact-thread | chat-turn | id only | cascade chat-thread.remove.r.takes-its-turns | n/a: a conversation has no archive and no archived state; Archive on a conversation of the chat store is drawn off with a reason and cannot be picked | n/a: conversations are never merged; no action folds two into one |
| legal-review-chat.l.chat-thread | legal-review-chat | id only | clear legal-review-table.r.a-deleted-chat-leaves-the-table-working | n/a: conversations have no archive | n/a: conversations are never merged |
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
| chat-thread.dictate-an-ask~chat-turn.s.running | keep | n/a: nothing this action does reaches a turn |
| chat-thread.draft-from-a-file-of-values~chat-turn.s.running | block | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.draft-from-a-template~chat-turn.s.running | block | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.edit-a-document~chat-turn.s.running | block | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.gather-my-actionables~chat-turn.s.running | block | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.help-me-negotiate~chat-turn.s.running | block | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.improve-an-ask~chat-turn.s.running | keep | n/a: nothing this action does reaches a turn |
| chat-thread.make-a-template~chat-turn.s.running | block | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.make-something-else-from-this~chat-turn.s.running | block | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.pick-a-model~chat-turn.s.running | keep | chat-thread.pick-a-model.r.auto-sends-no-model-and-a-pick-goes-with-every-message |
| chat-thread.plan-my-day~chat-turn.s.running | block | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.playbook-thread~chat-turn.s.running | keep | n/a: opening the chat writes nothing to it, and the agent's chat draws its own turns |
| chat-thread.pull-an-issues-list~chat-turn.s.running | block | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.read-how-they-negotiate~chat-turn.s.running | block | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.read-my-habits~chat-turn.s.running | block | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.redline-a-batch~chat-turn.s.running | block | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.redline-against-a-playbook~chat-turn.s.running | block | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.redline-against-a-signed-agreement~chat-turn.s.running | block | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.redline-against-several-playbooks~chat-turn.s.running | block | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.remove~chat-turn.s.running | cascade | chat-thread.remove.r.takes-its-turns |
| chat-thread.rename~chat-turn.s.running | keep | n/a: the write replaces one piece of text on the conversation and leaves the turn list as the same list |
| chat-thread.request-thread~chat-turn.s.running | keep | n/a: this action puts a finished reply in a new conversation and reads no turn of any other |
| chat-thread.run-another-playbook-pass~chat-turn.s.running | block | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.say-where-a-request-stands~chat-turn.s.running | block | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.seed~chat-turn.s.running | keep | n/a: the write puts a whole conversation in front of the list and reads no turn of any other; the conversation it adds carries no running flag on any turn |
| chat-thread.settle-a-clause-reading~chat-turn.s.running | block | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.settle-a-ripple~chat-turn.s.running | block | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.start~chat-turn.s.running | keep | n/a: nothing in this action reads or writes another conversation's turns; the write it makes puts a conversation in front of the list and touches no turn in any other |
| chat-thread.summarise-a-contract~chat-turn.s.running | block | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.summarise-every-open-request~chat-turn.s.running | block | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.tag-in-an-ask~chat-turn.s.running | keep | n/a: nothing this action does reaches a turn |
| chat-thread.take-a-correction~chat-turn.s.running | block | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.template-thread~chat-turn.s.running | keep | chat-thread.template-thread.r.opens-the-templates-conversation-with-it-beside |
| chat-thread.translate-a-template~chat-turn.s.running | block | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.unlock-a-locked-file~chat-turn.s.running | block | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.update-a-request-from-chat~chat-turn.s.running | block | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.use-the-prompt-library~chat-turn.s.running | keep | chat-thread.use-the-prompt-library.r.the-save-offer-comes-after-sending-and-once |
| chat-thread.write-a-memo-on-a-document~chat-turn.s.running | block | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.write-a-note~chat-turn.s.running | block | chat-thread.ask.r.one-typed-message-at-a-time |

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

## legal-plugin
None.

## legal-repository-document
| link | held by | depends on | if deleted | if archived | if merged |
|---|---|---|---|---|---|
| legal-repository-import.l.document | legal-repository-import | id only | cascade legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file | n/a: a document has no archive | n/a: documents are never merged |
| legal-review-row.l.repository-document | legal-review-row | id only | keep legal-review-row.r.a-gone-repository-document-leaves-the-row-marked | n/a: a Repository document has no archive | n/a: Repository documents are never merged |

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

## legal-review-answer
| link | held by | depends on | if deleted | if archived | if merged |
|---|---|---|---|---|---|
| legal-review-comment.l.answer | legal-review-comment | id only | n/a: an answer is never deleted on its own; it goes with its row or column, and its threads go with it (legal-review-answer.keep.with-its-row-and-column) | n/a: an answer has no archive; archiving the table keeps its comments (legal-review-table.archive.r.keeps-answers-comments-history-sharing) | n/a: answers are never merged |

Actions of other things that change links this thing holds:

| ripple row | answer | rule |
|---|---|---|
| legal-review-column.discard-preview~legal-review-answer.l.column | cascade | legal-review-column.discard-preview.r.discard-removes-every-preview-column |
| legal-review-column.remove~legal-review-answer.l.column | cascade | legal-review-column.remove.r.goes-at-once-with-undo |
| legal-review-row.remove-from-chat~legal-review-answer.l.row | cascade | legal-review-row.remove.r.removes-at-once-and-the-document-stays-where-it-came-from |
| legal-review-row.remove~legal-review-answer.l.row | cascade | legal-review-row.remove.r.removes-at-once-and-the-document-stays-where-it-came-from |

## legal-review-chat
| link | held by | depends on | if deleted | if archived | if merged |
|---|---|---|---|---|---|
| legal-review-table.l.chat | legal-review-table | id only | clear legal-review-table.r.a-deleted-chat-leaves-the-table-working | n/a: a chat has no archive and no archived state | n/a: chats are never merged |

Actions of other things that change links this thing holds:

| ripple row | answer | rule |
|---|---|---|
| chat-thread.remove~legal-review-chat.l.chat-thread | clear | legal-review-table.r.a-deleted-chat-leaves-the-table-working |
| legal-review-table.archive~legal-review-chat.l.open-table | keep | legal-review-table.archive.r.leaves-everyone-else-list-link-place |
| legal-review-table.delete~legal-review-chat.l.open-table | keep | legal-review-table.delete.r.name-deleted-no-undo-table-leaves |

## legal-review-column
| link | held by | depends on | if deleted | if archived | if merged |
|---|---|---|---|---|---|
| legal-review-answer.l.column | legal-review-answer | id only | cascade legal-review-column.remove.r.goes-at-once-with-undo | n/a: a column has no archive of its own; archiving the table keeps its answers (legal-review-table.archive.r.keeps-answers-comments-history-sharing) | n/a: columns are never merged |
| legal-review-column.l.mentions | legal-review-column | legal-review-column.f.name | clear legal-review-column.remove.r.a-mention-becomes-plain-text | n/a: a column has no archive | n/a: columns are never merged |
| legal-review-reading.l.columns | legal-review-reading | id only | clear legal-review-reading.r.a-removed-column-or-row-leaves-the-reading | n/a: a column has no archive of its own | n/a: columns are never merged |
| legal-review-view.l.filter-columns | legal-review-view | legal-review-column.f.answer-type | clear legal-review-view.r.a-removed-column-leaves-every-view | n/a: a column has no archive | n/a: columns are never merged |
| legal-review-view.l.hidden-columns | legal-review-view | id only | clear legal-review-view.r.a-removed-column-leaves-every-view | n/a: a column has no archive | n/a: columns are never merged |
| legal-review-view.l.sort-column | legal-review-view | legal-review-column.f.answer-type | clear legal-review-view.r.a-removed-column-leaves-every-view | n/a: a column has no archive | n/a: columns are never merged |
| legal-review-view.l.width-columns | legal-review-view | id only | clear legal-review-view.r.a-removed-column-leaves-every-view | n/a: a column has no archive | n/a: columns are never merged |

Actions of other things that change links this thing holds:

| ripple row | answer | rule |
|---|---|---|
| legal-review-table.archive~legal-review-column.l.table | keep | legal-review-table.archive.r.keeps-answers-comments-history-sharing |
| legal-review-table.delete~legal-review-column.l.table | cascade | legal-review-table.delete.r.delete-name-deletes-table-answers-comments |
| legal-review-table.duplicate~legal-review-column.l.from-template | copy | legal-review-table.duplicate.r.the-copy-keeps-its-templates-and-watches-its-folders |
| legal-review-table.duplicate~legal-review-column.l.mentions | copy | legal-review-table.duplicate.r.the-copy-points-at-its-own-columns |
| legal-review-table.duplicate~legal-review-column.l.table | copy | legal-review-table.duplicate.r.what-is-copied-and-what-is-not |

## legal-review-comment
None.

## legal-review-instruction
None.

Actions of other things that change links this thing holds:

| ripple row | answer | rule |
|---|---|---|
| legal-review-table.archive~legal-review-instruction.l.table | keep | legal-review-table.archive.r.read-only-and-only-owner-and-admins-see-it |
| legal-review-table.delete~legal-review-instruction.l.table | cascade | legal-review-table.delete.r.what-else-goes-with-the-table |
| legal-review-table.duplicate~legal-review-instruction.l.table | copy | legal-review-table.duplicate.r.what-is-copied-and-what-is-not |

## legal-review-reading
None.

Actions of other things that change links this thing holds:

| ripple row | answer | rule |
|---|---|---|
| legal-review-column.add-first-columns-from-the-card~legal-review-reading.l.columns | keep | legal-review-reading.start.r.one-reading-at-a-time-per-table |
| legal-review-column.add-first-columns-from-the-request~legal-review-reading.l.columns | keep | legal-review-reading.start.r.one-reading-at-a-time-per-table |
| legal-review-column.add-from-chat~legal-review-reading.l.columns | keep | legal-review-reading.start.r.one-reading-at-a-time-per-table |
| legal-review-column.add-from-templates~legal-review-reading.l.columns | keep | legal-review-reading.start.r.one-reading-at-a-time-per-table |
| legal-review-column.add-several~legal-review-reading.l.columns | keep | legal-review-reading.start.r.one-reading-at-a-time-per-table |
| legal-review-column.add~legal-review-reading.l.columns | keep | legal-review-reading.start.r.one-reading-at-a-time-per-table |
| legal-review-column.discard-preview~legal-review-reading.l.columns | clear | legal-review-reading.r.a-removed-column-or-row-leaves-the-reading |
| legal-review-column.edit~legal-review-reading.l.columns | keep | legal-review-reading.r.a-column-changed-while-read-finishes-then-re-runs |
| legal-review-column.move~legal-review-reading.l.columns | keep | legal-review-reading.r.a-column-changed-while-read-finishes-then-re-runs |
| legal-review-column.offer-from-a-question~legal-review-reading.l.columns | keep | legal-review-reading.start.r.one-reading-at-a-time-per-table |
| legal-review-column.preview-again~legal-review-reading.l.columns | keep | legal-review-reading.r.a-column-changed-while-read-finishes-then-re-runs |
| legal-review-column.preview~legal-review-reading.l.columns | keep | legal-review-reading.start.r.one-reading-at-a-time-per-table |
| legal-review-column.remove~legal-review-reading.l.columns | clear | legal-review-reading.r.a-removed-column-or-row-leaves-the-reading |
| legal-review-column.rename~legal-review-reading.l.columns | keep | legal-review-reading.r.a-column-changed-while-read-finishes-then-re-runs |
| legal-review-column.run-preview~legal-review-reading.l.columns | keep | legal-review-reading.start.r.one-reading-at-a-time-per-table |
| legal-review-row.add-as-rows~legal-review-reading.l.rows | keep | legal-review-row.add-as-rows.r.every-existing-column-read-new-rows |
| legal-review-row.add-from-a-folder-service~legal-review-reading.l.rows | keep | legal-review-row.add-as-rows.r.every-existing-column-read-new-rows |
| legal-review-row.add-from-chat~legal-review-reading.l.rows | keep | legal-review-row.add-as-rows.r.every-existing-column-read-new-rows |
| legal-review-row.add-from-watched-folders~legal-review-reading.l.rows | keep | legal-review-row.add-from-watched-folders.r.adds-the-new-files-and-reads-every-column |
| legal-review-row.assign-from-chat~legal-review-reading.l.rows | keep | legal-review-row.assign-from-chat.r.assign-on-the-card-assigns-as-the-menu-does |
| legal-review-row.assign~legal-review-reading.l.rows | keep | legal-review-row.assign.r.row-assignee-time-can-anyone-table |
| legal-review-row.remove-from-chat~legal-review-reading.l.rows | clear | legal-review-reading.r.a-removed-column-or-row-leaves-the-reading |
| legal-review-row.remove~legal-review-reading.l.rows | clear | legal-review-reading.r.a-removed-column-or-row-leaves-the-reading |
| legal-review-row.tell-the-assignee~legal-review-reading.l.rows | keep | legal-review-row.tell-the-assignee.r.in-the-app-at-once-in-the-digest-and-by-email |
| legal-review-row.unassign~legal-review-reading.l.rows | keep | legal-review-row.unassign.r.their-edits-verifications-and-comments-stay |
| legal-review-row.upload-a-better-copy~legal-review-reading.l.rows | keep | legal-review-row.upload-a-better-copy.r.upload-better-copy-file-no-text |
| legal-review-table.archive~legal-review-reading.l.table | clear | legal-review-reading.r.archiving-the-table-stops-its-readings |
| legal-review-table.delete~legal-review-reading.l.table | cascade | legal-review-table.delete.r.what-else-goes-with-the-table |

## legal-review-row
| link | held by | depends on | if deleted | if archived | if merged |
|---|---|---|---|---|---|
| legal-review-answer.l.row | legal-review-answer | id only | cascade legal-review-row.remove.r.removes-at-once-and-the-document-stays-where-it-came-from | n/a: a row has no archive of its own; archiving the table keeps its answers (legal-review-table.archive.r.keeps-answers-comments-history-sharing) | n/a: rows are never merged; several files are never joined into one row |
| legal-review-reading.l.rows | legal-review-reading | id only | clear legal-review-reading.r.a-removed-column-or-row-leaves-the-reading | n/a: a row has no archive of its own | n/a: rows are never merged |

Actions of other things that change links this thing holds:

| ripple row | answer | rule |
|---|---|---|
| legal-repository-document.delete~legal-review-row.l.repository-document | keep | legal-review-row.r.a-gone-repository-document-leaves-the-row-marked |
| legal-repository-document.erase-after-retention~legal-review-row.l.repository-document | keep | legal-review-row.r.a-gone-repository-document-leaves-the-row-marked |
| legal-review-table.archive~legal-review-row.l.table | keep | legal-review-table.archive.r.keeps-answers-comments-history-sharing |
| legal-review-table.delete~legal-review-row.l.table | cascade | legal-review-table.delete.r.delete-name-deletes-table-answers-comments |
| legal-review-table.duplicate~legal-review-row.l.assignee | clear | legal-review-table.duplicate.r.not-copied-verifications-edits-flags-comments |
| legal-review-table.duplicate~legal-review-row.l.repository-document | copy | legal-review-table.duplicate.r.what-is-copied-and-what-is-not |
| legal-review-table.duplicate~legal-review-row.l.table | copy | legal-review-table.duplicate.r.what-is-copied-and-what-is-not |
| legal-review-table.duplicate~legal-review-row.l.watched-folder | copy | legal-review-table.duplicate.r.the-copy-keeps-its-templates-and-watches-its-folders |
| legal-review-table.share~legal-review-row.l.assignee | clear | legal-review-table.share.r.removing-a-review-person-unassigns-their-rows |
| legal-review-watched-folder.notice-changes~legal-review-row.l.watched-folder | keep | legal-review-watched-folder.notice-changes.r.a-removed-file-keeps-its-row |

Actions that reach people in this thing's part-way states:

| part-way row | answer | rule |
|---|---|---|
| legal-review-row.add-as-rows~legal-review-row.s.assigned | keep | legal-review-row.add-as-rows.r.new-rows-start-not-yet-verified |
| legal-review-row.add-from-a-folder-service~legal-review-row.s.assigned | keep | legal-review-row.add-as-rows.r.new-rows-start-not-yet-verified |
| legal-review-row.add-from-chat~legal-review-row.s.assigned | keep | legal-review-row.add-as-rows.r.new-rows-start-not-yet-verified |
| legal-review-row.add-from-watched-folders~legal-review-row.s.assigned | keep | legal-review-row.add-as-rows.r.new-rows-start-not-yet-verified |
| legal-review-row.assign-from-chat~legal-review-row.s.assigned | clear | legal-review-row.assign-from-chat.r.assign-on-the-card-assigns-as-the-menu-does |
| legal-review-row.assign~legal-review-row.s.assigned | clear | legal-review-row.assign.r.one-assignee-per-row |
| legal-review-row.remove-from-chat~legal-review-row.s.assigned | clear | legal-review-row.remove-from-chat.r.remove-takes-them-out-with-undo |
| legal-review-row.remove~legal-review-row.s.assigned | clear | legal-review-row.remove.r.undo-puts-the-rows-back |
| legal-review-row.tell-the-assignee~legal-review-row.s.assigned | keep | legal-review-row.tell-the-assignee.r.in-the-app-at-once-in-the-digest-and-by-email |
| legal-review-row.unassign~legal-review-row.s.assigned | clear | legal-review-row.unassign.r.their-edits-verifications-and-comments-stay |
| legal-review-row.upload-a-better-copy~legal-review-row.s.assigned | keep | legal-review-row.upload-a-better-copy.r.upload-better-copy-file-no-text |
| legal-review-table.archive~legal-review-row.s.assigned | keep | legal-review-table.archive.r.keeps-answers-comments-history-sharing |
| legal-review-table.delete~legal-review-row.s.assigned | cascade | legal-review-table.delete.r.delete-name-deletes-table-answers-comments |
| legal-review-table.duplicate~legal-review-row.s.assigned | keep | legal-review-table.duplicate.r.not-copied-verifications-edits-flags-comments |
| legal-review-table.email-export~legal-review-row.s.assigned | keep | n/a: emailing a file changes no row or assignee |
| legal-review-table.export~legal-review-row.s.assigned | keep | legal-review-table.export.r.owner-edit-legal-admins-export-whole |
| legal-review-table.rename~legal-review-row.s.assigned | keep | n/a: a rename leaves every row and its assignee as they were |
| legal-review-table.restore~legal-review-row.s.assigned | keep | legal-review-table.restore.r.table-active-again-everyone-gets-role |
| legal-review-table.search-for-documents~legal-review-row.s.assigned | keep | n/a: rows are assigned only after the table exists (legal-review-row.assign) |
| legal-review-table.share~legal-review-row.s.assigned | clear | legal-review-table.share.r.removing-a-review-person-unassigns-their-rows |
| legal-review-table.start-from-a-question~legal-review-row.s.assigned | keep | n/a: rows are assigned only after the table exists (legal-review-row.assign) |
| legal-review-table.start-from-a-template~legal-review-row.s.assigned | keep | n/a: rows are assigned only after the table exists (legal-review-row.assign) |
| legal-review-table.start-from-found-documents~legal-review-row.s.assigned | keep | n/a: rows are assigned only after the table exists (legal-review-row.assign) |
| legal-review-table.start-from-sent-documents~legal-review-row.s.assigned | keep | n/a: rows are assigned only after the table exists (legal-review-row.assign) |
| legal-review-table.tell-new-people~legal-review-row.s.assigned | keep | n/a: telling people changes no row or assignee |

## legal-review-table
| link | held by | depends on | if deleted | if archived | if merged |
|---|---|---|---|---|---|
| canvas.l.review-table | canvas | id only | keep legal-review-table.delete.r.name-deleted-no-undo-table-leaves | keep legal-review-table.archive.r.leaves-everyone-else-list-link-place | n/a: review tables are never merged; no review-table action folds two into one |
| legal-review-chat.l.open-table | legal-review-chat | id only | keep legal-review-table.delete.r.name-deleted-no-undo-table-leaves | keep legal-review-table.archive.r.leaves-everyone-else-list-link-place | n/a: tables are never merged |
| legal-review-column.l.table | legal-review-column | id only | cascade legal-review-table.delete.r.delete-name-deletes-table-answers-comments | keep legal-review-table.archive.r.keeps-answers-comments-history-sharing | n/a: tables are never merged |
| legal-review-instruction.l.table | legal-review-instruction | id only | cascade legal-review-table.delete.r.what-else-goes-with-the-table | keep legal-review-table.archive.r.read-only-and-only-owner-and-admins-see-it | n/a: tables are never merged |
| legal-review-reading.l.table | legal-review-reading | id only | cascade legal-review-table.delete.r.what-else-goes-with-the-table | clear legal-review-reading.r.archiving-the-table-stops-its-readings | n/a: tables are never merged |
| legal-review-row.l.table | legal-review-row | id only | cascade legal-review-table.delete.r.delete-name-deletes-table-answers-comments | keep legal-review-table.archive.r.keeps-answers-comments-history-sharing | n/a: tables are never merged |
| legal-review-view.l.table | legal-review-view | id only | cascade legal-review-table.delete.r.what-else-goes-with-the-table | keep legal-review-view.r.settings-kept-per-person-per-table | n/a: tables are never merged |
| legal-review-watched-folder.l.table | legal-review-watched-folder | id only | cascade legal-review-table.delete.r.what-else-goes-with-the-table | keep legal-review-table.archive.r.stops-watching-folders | n/a: tables are never merged |

Actions of other things that change links this thing holds:

| ripple row | answer | rule |
|---|---|---|
| legal-review-column.add-from-templates~legal-review-table.l.templates-used | keep | legal-review-column.add-from-templates.r.a-field-already-in-the-table-says-so |

## legal-review-template
| link | held by | depends on | if deleted | if archived | if merged |
|---|---|---|---|---|---|
| legal-review-column.l.from-template | legal-review-column | id only | n/a: a review-table template has no delete in this version | n/a: a review-table template has no archive | n/a: templates are never merged |
| legal-review-table.l.templates-used | legal-review-table | id only | n/a: a review-table template has no delete in this version | n/a: a review-table template has no archive | n/a: templates are never merged |

## legal-review-view
None.

Actions of other things that change links this thing holds:

| ripple row | answer | rule |
|---|---|---|
| legal-review-column.add-first-columns-from-the-card~legal-review-view.l.filter-columns | keep | legal-review-view.r.settings-kept-per-person-per-table |
| legal-review-column.add-first-columns-from-the-card~legal-review-view.l.sort-column | keep | legal-review-view.r.settings-kept-per-person-per-table |
| legal-review-column.add-first-columns-from-the-request~legal-review-view.l.filter-columns | keep | legal-review-view.r.settings-kept-per-person-per-table |
| legal-review-column.add-first-columns-from-the-request~legal-review-view.l.sort-column | keep | legal-review-view.r.settings-kept-per-person-per-table |
| legal-review-column.add-from-chat~legal-review-view.l.filter-columns | keep | legal-review-view.r.settings-kept-per-person-per-table |
| legal-review-column.add-from-chat~legal-review-view.l.sort-column | keep | legal-review-view.r.settings-kept-per-person-per-table |
| legal-review-column.add-from-templates~legal-review-view.l.filter-columns | keep | legal-review-view.r.settings-kept-per-person-per-table |
| legal-review-column.add-from-templates~legal-review-view.l.sort-column | keep | legal-review-view.r.settings-kept-per-person-per-table |
| legal-review-column.add-several~legal-review-view.l.filter-columns | keep | legal-review-view.r.settings-kept-per-person-per-table |
| legal-review-column.add-several~legal-review-view.l.sort-column | keep | legal-review-view.r.settings-kept-per-person-per-table |
| legal-review-column.add~legal-review-view.l.filter-columns | keep | legal-review-view.r.settings-kept-per-person-per-table |
| legal-review-column.add~legal-review-view.l.sort-column | keep | legal-review-view.r.settings-kept-per-person-per-table |
| legal-review-column.discard-preview~legal-review-view.l.filter-columns | clear | legal-review-view.r.a-removed-column-leaves-every-view |
| legal-review-column.discard-preview~legal-review-view.l.hidden-columns | clear | legal-review-view.r.a-removed-column-leaves-every-view |
| legal-review-column.discard-preview~legal-review-view.l.sort-column | clear | legal-review-view.r.a-removed-column-leaves-every-view |
| legal-review-column.discard-preview~legal-review-view.l.width-columns | clear | legal-review-view.r.a-removed-column-leaves-every-view |
| legal-review-column.edit~legal-review-view.l.filter-columns | clear | legal-review-view.r.a-type-change-keeps-the-sort-and-drops-filters-that-no-longer-fit |
| legal-review-column.edit~legal-review-view.l.sort-column | keep | legal-review-view.r.a-type-change-keeps-the-sort-and-drops-filters-that-no-longer-fit |
| legal-review-column.offer-from-a-question~legal-review-view.l.filter-columns | keep | legal-review-view.r.settings-kept-per-person-per-table |
| legal-review-column.offer-from-a-question~legal-review-view.l.sort-column | keep | legal-review-view.r.settings-kept-per-person-per-table |
| legal-review-column.preview-again~legal-review-view.l.filter-columns | clear | legal-review-view.r.a-type-change-keeps-the-sort-and-drops-filters-that-no-longer-fit |
| legal-review-column.preview-again~legal-review-view.l.sort-column | keep | legal-review-view.r.a-type-change-keeps-the-sort-and-drops-filters-that-no-longer-fit |
| legal-review-column.preview~legal-review-view.l.filter-columns | keep | legal-review-view.r.settings-kept-per-person-per-table |
| legal-review-column.preview~legal-review-view.l.sort-column | keep | legal-review-table.r.preview-reads-the-first-5-in-the-current-order |
| legal-review-column.remove~legal-review-view.l.filter-columns | clear | legal-review-view.r.a-removed-column-leaves-every-view |
| legal-review-column.remove~legal-review-view.l.hidden-columns | clear | legal-review-view.r.a-removed-column-leaves-every-view |
| legal-review-column.remove~legal-review-view.l.sort-column | clear | legal-review-view.r.a-removed-column-leaves-every-view |
| legal-review-column.remove~legal-review-view.l.width-columns | clear | legal-review-view.r.a-removed-column-leaves-every-view |
| legal-review-table.archive~legal-review-view.l.table | keep | legal-review-view.r.settings-kept-per-person-per-table |
| legal-review-table.delete~legal-review-view.l.table | cascade | legal-review-table.delete.r.what-else-goes-with-the-table |
| legal-review-table.duplicate~legal-review-view.l.filter-columns | clear | legal-review-table.duplicate.r.every-view-of-the-copy-starts-from-the-defaults |
| legal-review-table.duplicate~legal-review-view.l.sort-column | clear | legal-review-table.duplicate.r.every-view-of-the-copy-starts-from-the-defaults |
| legal-review-table.duplicate~legal-review-view.l.table | clear | legal-review-table.duplicate.r.every-view-of-the-copy-starts-from-the-defaults |
| legal-review-table.share~legal-review-view.l.filter-people | clear | legal-review-view.r.a-person-who-leaves-the-table-takes-their-view-and-the-filters-naming-them |
| legal-review-table.share~legal-review-view.l.person | cascade | legal-review-view.r.a-person-who-leaves-the-table-takes-their-view-and-the-filters-naming-them |

## legal-review-watched-folder
| link | held by | depends on | if deleted | if archived | if merged |
|---|---|---|---|---|---|
| legal-review-row.l.watched-folder | legal-review-row | id only | n/a: a watched folder is never deleted by itself; it goes only with its table, and its rows with it | n/a: a watched folder has no archive; it pauses with its table (legal-review-watched-folder.s.paused) and its rows keep the link | n/a: watched folders are never merged |

Actions of other things that change links this thing holds:

| ripple row | answer | rule |
|---|---|---|
| legal-review-row.add-from-a-folder-service~legal-review-watched-folder.l.table | keep | legal-review-row.add-from-a-folder-service.r.a-folder-adds-every-pdf-doc-and-docx-and-is-watched |
| legal-review-table.archive~legal-review-watched-folder.l.table | keep | legal-review-table.archive.r.stops-watching-folders |
| legal-review-table.delete~legal-review-watched-folder.l.table | cascade | legal-review-table.delete.r.what-else-goes-with-the-table |
| legal-review-table.duplicate~legal-review-watched-folder.l.table | copy | legal-review-table.duplicate.r.the-copy-keeps-its-templates-and-watches-its-folders |
| legal-review-table.restore~legal-review-watched-folder.l.table | keep | legal-review-table.restore.r.table-active-again-everyone-gets-role |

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
| legal-template-version.publish~legal-template.s.open-in-word | n/a: nobody opens a template in Word since dec.2026-12-03.templates-have-no-open-in-word, so a Publish meets no Word session | n/a: removed with Open in Word (dec.2026-12-03.templates-have-no-open-in-word) |
| legal-template.archive~legal-template.s.open-in-word | n/a: nobody opens a template in Word since dec.2026-12-03.templates-have-no-open-in-word, so an archive meets no Word session | n/a: removed with Open in Word (dec.2026-12-03.templates-have-no-open-in-word) |
| legal-template.delete~legal-template.s.open-in-word | n/a: nobody opens a template in Word since dec.2026-12-03.templates-have-no-open-in-word, so a delete ends no Word session | n/a: removed with Open in Word (dec.2026-12-03.templates-have-no-open-in-word) |
| legal-template.edit-with-chat-land-the-change~legal-template.s.open-in-word | n/a: nobody opens a template in Word since dec.2026-12-03.templates-have-no-open-in-word, so Clavia never meets a Word session | n/a: removed with Open in Word (dec.2026-12-03.templates-have-no-open-in-word) |
| legal-template.reclaim-into-the-draft~legal-template.s.open-in-word | clear | legal-template.reclaim-into-the-draft.r.a-closed-session-goes-into-the-draft |
| legal-template.restore-a-version~legal-template.s.open-in-word | n/a: nobody opens a template in Word since dec.2026-12-03.templates-have-no-open-in-word, so a restore meets no Word session | n/a: removed with Open in Word (dec.2026-12-03.templates-have-no-open-in-word) |
| legal-template.set-placeholder-style~legal-template.s.open-in-word | n/a: nobody opens a template in Word since dec.2026-12-03.templates-have-no-open-in-word, so a style change meets no Word session | n/a: removed with Open in Word (dec.2026-12-03.templates-have-no-open-in-word) |
| legal-template.share~legal-template.s.open-in-word | n/a: nobody opens a template in Word since dec.2026-12-03.templates-have-no-open-in-word, so a removal meets no Word session | n/a: removed with Open in Word (dec.2026-12-03.templates-have-no-open-in-word) |
| legal-template.start-reworking-with-chat~legal-template.s.open-in-word | n/a: nobody opens a template in Word since dec.2026-12-03.templates-have-no-open-in-word, so a rework never meets a Word session | n/a: removed with Open in Word (dec.2026-12-03.templates-have-no-open-in-word) |
| legal-template.take-a-new-version-from-a-file~legal-template.s.open-in-word | n/a: nobody opens a template in Word since dec.2026-12-03.templates-have-no-open-in-word, so a new version meets no Word session | n/a: removed with Open in Word (dec.2026-12-03.templates-have-no-open-in-word) |
| legal-template.update~legal-template.s.open-in-word | n/a: nobody opens a template in Word since dec.2026-12-03.templates-have-no-open-in-word, so typing meets no Word session | n/a: removed with Open in Word (dec.2026-12-03.templates-have-no-open-in-word) |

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
