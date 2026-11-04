---
id: book.gen-recheck
kind: generated
title: Rows to re-check
status: generated
---

# Rows to re-check

Made by `build.py`. Do not edit by hand.

When the first column changes, re-read the rows in the last column.

| changed | when | re-read |
|---|---|---|
| canvas.c.kind-opens-beside | when this condition changes | none |
| canvas.c.on-its-own-page | when this condition changes | none |
| chat-thread.c.runs-a-flow | when this condition changes | none |
| chat-thread.c.there-is-something-to-send | when this condition changes | none |
| chat-turn.c.card-opens-beside-the-chat | when this condition changes | none |
| legal-activity.c.requester-may-see | when this condition changes | legal-activity.legal-intake-add-note.r.a-note-reaches-the-people-it-names, legal-activity.legal-intake-add-note.r.the-kind-and-who-may-read-it-come-from-one-test |
| legal-comment.c.mine | when this condition changes | none |
| obj-lb-contract-review-clause.c.has-open-changes | when this condition changes | none |
| obj-lb-document-version.c.can-be-redlined | when this condition changes | none |
| obj-lb-playbook.c.delete-is-real | when this condition changes | obj-lb-playbook.lb-playbook-archive-delete.r.a-real-delete-takes-clauses-and-versions, obj-lb-playbook.lb-playbook-archive-delete.r.a-used-or-published-playbook-is-archived-instead |
| obj-lb-playbook.c.may-create | when this condition changes | obj-lb-playbook.change-owner.r.who-may-be-the-new-owner, obj-lb-playbook.create.r.non-legal-people-see-no-new-playbook, obj-lb-playbook.create.r.only-the-legal-team-creates, obj-lb-playbook.lb-playbook-duplicate.r.only-legal-may-copy |
| obj-lb-playbook.c.may-edit | when this condition changes | obj-lb-playbook-clause.r.the-browser-writes-clause-rows-itself, obj-lb-playbook.change-owner.r.the-chat-after-a-hand-over, obj-lb-playbook.change-owner.r.the-old-owner-keeps-no-special-rights, obj-lb-playbook.edit-description.r.only-the-newest-is-edited, obj-lb-playbook.edit-description.r.the-description-is-saved-when-typing-stops, obj-lb-playbook.lb-playbook-import-from-eb.r.any-editor-imports-into-the-playbook, obj-lb-playbook.lb-playbook-restore-version.r.owners-and-editors-restore, obj-lb-playbook.lb-playbook-restore-version.r.restore-version-sits-in-the-title-menu, obj-lb-playbook.r.an-admin-reads-drafts-too, obj-lb-playbook.r.editors-are-the-owner-and-chat-openers, obj-lb-playbook.r.every-write-checks-the-editor, obj-lb-playbook.r.the-browser-writes-the-row-itself, obj-lb-playbook.rename.r.rename-writes-the-name, obj-lb-playbook.save-chat-id.r.the-first-turn-stores-the-chat-id |
| obj-lb-playbook.c.may-see | when this condition changes | obj-lb-playbook-version.r.anyone-who-may-see-opens-every-version, obj-lb-playbook.change-owner.r.the-old-owner-keeps-no-special-rights, obj-lb-playbook.r.a-link-opens-one-playbook, obj-lb-playbook.r.a-row-copy-link-copies-the-link-page-once-published, obj-lb-playbook.r.a-row-download-gives-a-non-owner-the-published-version, obj-lb-playbook.r.an-admin-reads-drafts-too, obj-lb-playbook.r.editors-are-the-owner-and-chat-openers, obj-lb-playbook.r.the-agent-reads-only-what-the-person-could-open, obj-lb-playbook.r.the-agent-tools-read-live-playbooks, obj-lb-playbook.r.the-list-reads-200-and-shows-25-at-a-time, obj-lb-playbook.r.the-screens-hide-and-the-server-returns-everything, obj-lb-playbook.r.who-may-see-a-playbook |
| obj-lb-playbook.c.sharing-is-on | when this condition changes | obj-lb-playbook-version.lb-playbook-publish.r.no-publish-while-sharing-is-off, obj-lb-playbook.r.the-agent-reads-only-what-the-person-could-open, obj-lb-playbook.r.the-agent-tools-read-live-playbooks, obj-lb-playbook.r.the-list-reads-200-and-shows-25-at-a-time, obj-lb-playbook.r.the-list-row-menu-holds-copy-link-and-download, obj-lb-playbook.set-audience.r.the-apps-settings-decide-the-choices |
| obj-lb-request-activity.c.postable-kind | when this condition changes | obj-lb-request-activity.lb-intake-post-activity.r.only-three-kinds |
| obj-lb-request-activity.c.requester-may-see | when this condition changes | obj-lb-request-activity.lb-intake-post-activity.r.portal-comes-from-the-kind, obj-lb-request-activity.lb-intake-post-activity.r.requester-view-reads-only-marked-rows, obj-lb-request-activity.lb-intake-post-activity.r.the-read-asks-for-marked-rows-only |
| obj-lb-request.c.may-touch | when this condition changes | obj-lb-request-activity.lb-intake-post-activity.r.refuses-who-may-not-act, obj-lb-request-activity.lb-intake-post-activity.r.requester-view-asks-who-is-looking, obj-lb-request.add-stakeholder.r.a-stakeholder-takes-part-and-does-not-own, obj-lb-request.assign.r.only-the-legal-side-may-be-picked, obj-lb-request.delete.r.only-an-admin-deletes, obj-lb-request.lb-intake-check-details.r.is-gated-like-the-others, obj-lb-request.lb-intake-check-details.r.runs-without-resolving-the-actor, obj-lb-request.lb-intake-create-request.r.requester-files-for-themselves, obj-lb-request.r.who-may |
| obj-lb-request.c.stage-in-ladder | when this condition changes | obj-lb-request.lb-intake-change-status.r.a-stage-may-move-backwards, obj-lb-request.lb-intake-change-status.r.a-stage-moves-one-rung-at-a-time, obj-lb-request.lb-intake-change-status.r.refuses-a-stage-off-the-ladder, obj-lb-request.lb-intake-change-status.r.writes-the-move |
| obj-lb-request.c.status-move-allowed | when this condition changes | obj-lb-request.lb-intake-change-status.r.cancelled-is-a-target, obj-lb-request.lb-intake-change-status.r.clearing-the-finish-time-is-unreachable, obj-lb-request.lb-intake-change-status.r.refuses-a-move-that-is-not-allowed, obj-lb-request.lb-intake-change-status.r.refuses-when-the-status-moved-under-it, obj-lb-request.lb-intake-change-status.r.stamps-the-finish-time, obj-lb-request.lb-intake-change-status.r.writes-the-move |
