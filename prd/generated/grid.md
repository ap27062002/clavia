---
id: book.gen-grid
kind: generated
title: Grid
status: generated
---

# Grid

Made by `build.py`. Do not edit by hand.

Required pairs: 92. Full grid (every action x every link of its thing, in or out): 270 pairs, 216 not answered anywhere. The full grid is only counted.

| action | link, state or kind | why required | answer |
|---|---|---|---|
| chat-thread.remove | chat-turn.l.artifact-thread | end-of-life, link in | cascade chat-thread.remove.r.takes-its-turns |
| legal-document.delete | legal-comment.l.document | end-of-life, link in | cascade legal-comment.r.a-delete-takes-the-comments-with-it |
| legal-document.delete | legal-email.l.attachment-document | end-of-life, link in | keep legal-email.r.an-email-outlives-its-document |
| legal-document.delete | legal-email.l.document | end-of-life, link in | keep legal-email.r.an-email-outlives-its-document |
| legal-document.delete | legal-request.l.main-document | end-of-life, link in | keep legal-document.delete.r.todays-delete-sets-a-flag-and-the-toast-offers-undo |
| legal-request.delete | legal-activity.l.request | end-of-life, link in | cascade legal-activity.r.a-request-delete-takes-the-whole-thread |
| legal-request.delete | legal-comment.l.request | end-of-life, link in | cascade legal-comment.r.a-delete-takes-the-comments-with-it |
| legal-request.delete | legal-document.l.request | end-of-life, link in | cascade legal-document.r.a-request-delete-takes-every-document-and-version |
| legal-request.delete | legal-email.l.request | end-of-life, link in | keep legal-email.r.an-email-survives-its-request |
| obj-lb-request.delete | obj-lb-request-activity.l.request | end-of-life, link in | cascade obj-lb-request.delete.r.takes-the-thread |
| canvas.close | canvas.l.playbook | touches | clear canvas.close.r.closing-records-nothing-and-asks-nothing |
| canvas.close | canvas.l.request-draft | touches | clear canvas.close.r.closing-records-nothing-and-asks-nothing |
| canvas.open-playbook | canvas.l.playbook | touches | keep canvas.r.the-frame-never-checks-what-it-points-at |
| canvas.open-request | canvas.l.request-draft | touches | keep canvas.r.the-frame-never-checks-what-it-points-at |
| canvas.set-version | canvas.l.playbook | touches | keep canvas.set-version.r.an-older-version-is-read-only |
| chat-thread.playbook-thread | chat-thread.l.playbook | touches | new-for-all chat-thread.playbook-thread.r.one-conversation-for-each-playbook |
| chat-thread.remove | chat-turn.l.artifact-thread | touches | cascade chat-thread.remove.r.takes-its-turns |
| chat-thread.request-thread | chat-thread.l.draft | touches | new-for-all chat-thread.request-thread.r.the-draft-comes-first-and-names-the-conversation |
| legal-activity.legal-intake-add-note | legal-activity.l.document | touches | keep legal-activity.legal-intake-add-note.r.a-mention-a-document-and-a-file-reach-no-screen |
| legal-activity.legal-intake-add-note | legal-activity.l.request | touches | keep legal-activity.legal-intake-add-note.r.writes-one-line-and-marks-the-request-active |
| legal-activity.legal-intake-add-note | legal-activity.l.who | touches | copy legal-activity.legal-intake-add-note.r.the-author-is-the-signed-in-person-or-clavia-on-their-behalf |
| legal-activity.legal-intake-change-deal-team | legal-activity.l.request | touches | keep legal-activity.legal-intake-change-deal-team.r.add-a-known-user-once |
| legal-activity.legal-intake-change-deal-team | legal-request.l.assignee | touches | clear legal-activity.legal-intake-change-deal-team.r.removing-the-assignee-unassigns |
| legal-activity.legal-intake-change-deal-team | legal-request.l.deal-team-member | touches | keep legal-activity.legal-intake-change-deal-team.r.add-a-known-user-once |
| legal-activity.legal-intake-update-field | legal-activity.l.request | touches | keep n/a: the request row is not touched by the pointer; the columns it does get are in writes_fields |
| legal-activity.legal-intake-update-field | legal-activity.l.who | touches | copy legal-activity.legal-intake-update-field.r.most-changes-write-their-own-activity-line |
| legal-activity.legal-intake-update-field | legal-request.l.assignee | touches | keep n/a: the target of this key is outside this app and nothing of it is touched; q.legal-request-platform-user-target asks what stands behind the key |
| legal-activity.legal-intake-update-field | legal-request.l.followers | touches | keep legal-activity.legal-intake-update-field.r.followers-is-the-whole-list |
| legal-activity.legal-intake-update-field | legal-request.l.main-document | touches | keep n/a: the document row itself is not touched, and this book has no document action page yet: the seven are owed under dec.2026-10-30.intake-documents-back-in |
| legal-comment.sync-comment | legal-comment.l.document | touches | keep legal-comment.sync-comment.r.a-native-comment-becomes-a-thread |
| legal-comment.sync-comment | legal-comment.l.request | touches | keep legal-comment.sync-comment.r.a-native-comment-becomes-a-thread |
| legal-document.add | legal-activity.l.request | touches | keep legal-document.add.r.a-file-becomes-a-document-or-the-next-version |
| legal-document.add | legal-document.l.request | touches | keep legal-document.add.r.a-file-becomes-a-document-or-the-next-version |
| legal-document.delete | legal-comment.l.document | touches | cascade legal-comment.r.a-delete-takes-the-comments-with-it |
| legal-document.delete | legal-email.l.attachment-document | touches | keep legal-email.r.an-email-outlives-its-document |
| legal-document.delete | legal-email.l.document | touches | keep legal-email.r.an-email-outlives-its-document |
| legal-document.delete | legal-request.l.main-document | touches | keep legal-document.delete.r.todays-delete-sets-a-flag-and-the-toast-offers-undo |
| legal-document.download | legal-document.l.request | touches | keep legal-document.download.r.a-word-copy-made-for-the-person-who-pressed |
| legal-document.open-in-editor | legal-document.l.request | touches | keep legal-document.open-in-editor.r.a-requests-folder-is-made-once |
| legal-document.reclaim-as-version | legal-document.l.request | touches | keep legal-document.reclaim-as-version.r.a-closed-or-idle-session-becomes-a-version |
| legal-document.reconnect-editor | legal-document.l.request | touches | keep legal-document.reconnect-editor.r.reconnecting-catches-up-what-was-queued |
| legal-email.create | legal-email.l.attachment-document | touches | keep legal-email.create.r.only-an-approved-version-may-be-attached |
| legal-email.create | legal-email.l.created-by | touches | keep legal-email.create.r.writes-the-draft-created-line |
| legal-email.create | legal-email.l.document | touches | keep legal-email.create.r.only-an-approved-version-may-be-attached |
| legal-email.create | legal-email.l.request | touches | keep legal-email.create.r.writes-the-draft-created-line |
| legal-email.log-reply | legal-email.l.request | touches | keep legal-email.log-reply.r.matches-by-conversation-id |
| legal-email.mark-sent | legal-email.l.request | touches | keep legal-email.mark-sent.r.the-sent-item-is-what-writes-emailed |
| legal-intake-settings.legal-intake-create-request | legal-activity.l.request | touches | keep n/a: the request row is not touched by the pointer; what the request itself gets is in writes_fields |
| legal-intake-settings.legal-intake-create-request | legal-activity.l.who | touches | copy legal-intake-settings.legal-intake-create-request.r.writes-two-lines |
| legal-intake-settings.legal-intake-create-request | legal-request.l.submitter | touches | keep n/a: the target of this key is outside this app and nothing of it is touched; q.legal-request-platform-user-target asks what stands behind the key |
| legal-intake-settings.legal-intake-create-request | legal-request.l.templates | touches | keep n/a: the template row itself is not touched |
| legal-request.delete | legal-activity.l.request | touches | cascade legal-request.delete.r.takes-the-thread |
| legal-request.delete | legal-comment.l.request | touches | cascade legal-request.delete.r.takes-the-documents-and-comments-and-waits-for-a-contract |
| legal-request.delete | legal-document.l.request | touches | cascade legal-request.delete.r.takes-the-documents-and-comments-and-waits-for-a-contract |
| legal-request.delete | legal-email.l.request | touches | keep legal-email.r.an-email-survives-its-request |
| legal-request.legal-intake-update-draft | legal-request.l.contact-crm | touches | keep legal-request.legal-intake-update-draft.r.the-turn-and-what-follows-from-it-are-written-and-a-value-it-cannot-read-is-reported |
| legal-request.legal-intake-update-draft | legal-request.l.deal-crm | touches | keep legal-request.legal-intake-update-draft.r.the-turn-and-what-follows-from-it-are-written-and-a-value-it-cannot-read-is-reported |
| legal-request.legal-intake-update-draft | legal-request.l.draft-case | touches | keep legal-request.legal-intake-update-draft.r.the-chat-is-renamed-after-the-draft |
| legal-request.legal-intake-update-draft | legal-request.l.submitter | touches | copy legal-request.legal-intake-update-draft.r.nobody-is-asked-who-is-calling |
| legal-request.legal-intake-update-draft | legal-request.l.templates | touches | keep legal-request.legal-intake-update-draft.r.the-turn-and-what-follows-from-it-are-written-and-a-value-it-cannot-read-is-reported |
| obj-lb-document-version.finish-review | obj-lb-document-version.l.document | touches | unknown q.obj-lb-contract-review-clause-where-redline-work-is-saved |
| obj-lb-request-activity.lb-intake-post-activity | obj-lb-request-activity.l.request | touches | keep obj-lb-request-activity.lb-intake-post-activity.r.writes-one-row |
| obj-lb-request-activity.lb-intake-post-activity | obj-lb-request-activity.l.who | touches | copy obj-lb-request-activity.lb-intake-post-activity.r.author-is-the-signed-in-member |
| obj-lb-request.assign | obj-lb-request.l.assignee | touches | new-for-all obj-lb-request.assign.r.points-it-at-the-person-picked |
| obj-lb-request.delete | obj-lb-request-activity.l.request | touches | cascade obj-lb-request.delete.r.takes-the-thread |
| obj-lb-request.lb-intake-check-details | obj-lb-request.l.deal | touches | keep obj-lb-request.lb-intake-check-details.r.stores-what-is-still-missing |
| obj-lb-request.lb-intake-create-request | obj-lb-request.l.counterparty | touches | keep n/a: the counterparty row itself is not touched |
| obj-lb-request.lb-intake-create-request | obj-lb-request.l.deal | touches | keep n/a: the deal row itself is not touched |
| obj-lb-request.lb-intake-create-request | obj-lb-request.l.submitter | touches | keep n/a: the member row itself is not touched |
| obj-lb-request.lb-intake-create-request | obj-lb-request.l.thread | touches | keep n/a: the thread lives in the channel, not in this app |
| obj-lb-request.lb-intake-create-request | obj-lb-request.l.thread-message | touches | keep n/a: the message lives in the channel, not in this app |
| obj-lb-request.lb-intake-route-request | obj-lb-request.l.assignee | touches | new-for-all obj-lb-request.lb-intake-route-request.r.first-rule-that-fits-wins |
| obj-lb-request.lb-intake-route-request | obj-lb-request.l.deal | touches | keep obj-lb-request.lb-intake-route-request.r.deal-value-needs-a-deal |
| obj-lb-request.lb-intake-route-request | obj-lb-request.l.rule | touches | new-for-all obj-lb-request.lb-intake-route-request.r.no-rule-fits-waits-for-a-lawyer |
| chat-thread.ask | chat-turn.s.running | part-way | block chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.playbook-thread | chat-turn.s.running | part-way | keep n/a: the existing conversation is returned before anything is written, and no turn of any conversation is read |
| chat-thread.remove | chat-turn.s.running | part-way | cascade chat-thread.remove.r.takes-its-turns |
| chat-thread.rename | chat-turn.s.running | part-way | keep n/a: the write replaces one piece of text on the conversation and leaves the turn list as the same list |
| chat-thread.request-thread | chat-turn.s.running | part-way | keep n/a: this action puts a finished reply in a new conversation and reads no turn of any other |
| chat-thread.seed | chat-turn.s.running | part-way | keep n/a: the write puts a whole conversation in front of the list and reads no turn of any other; the conversation it adds carries no running flag on any turn |
| chat-thread.start | chat-turn.s.running | part-way | keep n/a: nothing in this action reads or writes another conversation's turns; the write it makes puts a conversation in front of the list and touches no turn in any other |
| legal-activity.legal-intake-update-field | legal-request.s.waiting-on-counterparty | part-way | clear legal-activity.legal-intake-update-field.r.leaving-waiting-writes-two-entries |
| legal-activity.legal-intake-update-field | legal-request.s.waiting-on-legal | part-way | clear legal-activity.legal-intake-update-field.r.leaving-waiting-writes-two-entries |
| legal-activity.legal-intake-update-field | legal-request.s.waiting-on-requester | part-way | clear legal-activity.legal-intake-update-field.r.leaving-waiting-writes-two-entries |
| legal-comment.sync-comment | kind.legal-comment-origin.in-google | part-way | n/a: not a wait state n/a: see legal-comment.sync-comment.r.a-native-comment-becomes-a-thread for what is written; there is no wait state for this step to leave anybody in |
| legal-comment.sync-comment | kind.legal-comment-origin.in-word | part-way | n/a: not a wait state n/a: see legal-comment.sync-comment.r.a-native-comment-becomes-a-thread for what is written; there is no wait state for this step to leave anybody in |
| legal-document.open-in-editor | kind.legal-document-editor.google | part-way | n/a: not a wait state n/a: see legal-document.open-in-editor.r.a-documents-file-is-made-once for what is written; there is no wait state for this step to leave anybody in |
| legal-document.open-in-editor | kind.legal-document-editor.sharepoint | part-way | n/a: not a wait state n/a: see legal-document.open-in-editor.r.a-documents-file-is-made-once for what is written; there is no wait state for this step to leave anybody in |
| legal-template.open-in-editor | kind.legal-template-editor.google | part-way | n/a: not a wait state n/a: see legal-template.open-in-editor.r.a-templates-file-is-made-once |
| legal-template.open-in-editor | kind.legal-template-editor.sharepoint | part-way | n/a: not a wait state n/a: see legal-template.open-in-editor.r.a-templates-file-is-made-once |
| obj-lb-request.lb-intake-change-status | obj-lb-request.s.waiting-for-legal | part-way | clear obj-lb-request.lb-intake-change-status.r.sets-and-clears-the-waiting-side |
| obj-lb-request.lb-intake-change-status | obj-lb-request.s.waiting-for-requester | part-way | clear obj-lb-request.lb-intake-change-status.r.sets-and-clears-the-waiting-side |
