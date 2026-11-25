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
| obj-lb-playbook.lb-playbook-archive-archive~canvas.l.playbook | keep | obj-lb-playbook.r.who-may-see-a-playbook |
| obj-lb-playbook.lb-playbook-archive-delete~canvas.l.playbook | keep | canvas.r.the-frame-never-checks-what-it-points-at |

## chat-thread
| link | held by | depends on | if deleted | if archived | if merged |
|---|---|---|---|---|---|
| chat-turn.l.artifact-thread | chat-turn | id only | cascade chat-thread.remove.r.takes-its-turns | n/a: a conversation has no archive and no archived state; Archive on a conversation of the chat store is drawn off with a reason and cannot be picked | n/a: conversations are never merged; no action folds two into one |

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
| chat-thread.ask~chat-turn.s.running | block | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.build-a-deal-review-pack~chat-turn.s.running | block | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.build-a-renewal-calendar~chat-turn.s.running | block | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.compare-two-versions~chat-turn.s.running | block | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.edit-a-document~chat-turn.s.running | block | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.gather-my-actionables~chat-turn.s.running | block | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.playbook-thread~chat-turn.s.running | keep | n/a: opening the chat writes nothing to it, and the agent's chat draws its own turns |
| chat-thread.pull-an-issues-list~chat-turn.s.running | block | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.redline-against-a-playbook~chat-turn.s.running | block | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.remove~chat-turn.s.running | cascade | chat-thread.remove.r.takes-its-turns |
| chat-thread.rename~chat-turn.s.running | keep | n/a: the write replaces one piece of text on the conversation and leaves the turn list as the same list |
| chat-thread.request-thread~chat-turn.s.running | keep | n/a: this action puts a finished reply in a new conversation and reads no turn of any other |
| chat-thread.seed~chat-turn.s.running | keep | n/a: the write puts a whole conversation in front of the list and reads no turn of any other; the conversation it adds carries no running flag on any turn |
| chat-thread.start~chat-turn.s.running | keep | n/a: nothing in this action reads or writes another conversation's turns; the write it makes puts a conversation in front of the list and touches no turn in any other |
| chat-thread.summarise-a-contract~chat-turn.s.running | block | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.write-a-memo-on-a-document~chat-turn.s.running | block | chat-thread.ask.r.one-typed-message-at-a-time |

## e-playbook
| link | held by | depends on | if deleted | if archived | if merged |
|---|---|---|---|---|---|
| obj-lb-playbook.l.source-eb-playbook | obj-lb-playbook | id only | keep e-playbook.r.a-gone-agent-playbook-is-skipped | n/a: the agent's playbook has no archived state this app knows of | n/a: the agent's playbooks are never merged by this app |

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
| legal-request.l.templates | legal-request | id only | n/a: no automation deletes a template; the one that touches the table only lists it | n/a: a template has no archived state; `live` false is the nearest, and nothing sets it | n/a: templates are never merged |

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
