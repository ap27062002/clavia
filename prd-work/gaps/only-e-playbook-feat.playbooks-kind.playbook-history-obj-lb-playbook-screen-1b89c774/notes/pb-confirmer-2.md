# pb-confirmer-2 notes (part-2-playbooks, list 2)

60 rows: 18 confirmed, 42 dropped, 0 added.

## Confirmed on 2 Nov, fixed now (dropped today)
- missing-action:obj-lb-playbook.create — NewPlaybookDialog calls LB | playbook.create v2.
- missing-action:obj-lb-playbook.edit-description — saved through LB | playbook.edit (set_description).
- missing-action:obj-lb-playbook.lb-playbook-restore-version — title menu Restore version calls restore_version v5.
- missing-action:obj-lb-playbook.rename — Rename dialog, header and sheet go through LB | playbook.edit (rename).
- missing-action:obj-lb-playbook.save-chat-id — PlaybookAgentThread calls LB | playbook.save_chat_id v2.

Still confirmed from 2 Nov: change-owner, set-audience, set-link-name.

## Book work
- Book ids and inventory ids differ for built actions: book obj-lb-playbook.create / rename /
  edit-description / save-chat-id / lb-playbook-restore-version; inventory
  obj-lb-playbook.lb-playbook-create, obj-lb-playbook-clause.lb-playbook-rename,
  obj-lb-playbook-clause.lb-playbook-set-description, obj-lb-playbook.lb-playbook-save-chat-id,
  obj-lb-playbook-clause.lb-playbook-restore-version. find.py keeps making missing-action rows for
  them. The book page needs old_ids, or the inventory the book ids.
- obj-lb-playbook.r.every-write-checks-the-editor still says "Nothing in the app calls either one
  yet" (edit and create automations). The app calls both now. Only audience, shared_with,
  unique_name and source_eb_playbook_id are still browser writes.
- obj-lb-playbook.lb-playbook-archive-archive.r.archiving-an-archived-playbook says no screen starts
  an archive yet (`ours: no-code-yet`); the title menu does since LB-303.
- obj-lb-playbook.f.source-eb-artifact-id / source-eb-playbook-id: not create-only; a later import
  writes both again, and the browser writes source_eb_playbook_id (ImportAgentPlaybook editPlaybook).
- obj-lb-playbook.lb-playbook-import-from-eb.r.a-first-import-with-a-taken-name and
  obj-lb-playbook.r.applies-to-has-no-editor are `unknown`: book questions, dropped.
- lb-playbook-archive-unarchive.t.menu-item says match no and is the same gap as the
  owner-or-a-legal-admin-restores rule; dropped as a copy of it.
- archive-delete.t.deleted-toast and duplicate.t.clone-failed say match no although a rule asks
  for those exact words (same as 2 Nov).
- old-member-fields-go-after-the-move has no home feature row; I used
  feat.playbooks-publish.scope.versions (by_label is read by the Versions list).
- obj-lb-playbook.lb-playbook-archive-delete.r.a-save-after-a-real-delete-is-refused asks the screen
  to "say the playbook was deleted"; the edit automation says "No playbook found with key <key>".
  I judged that close enough; the PM may want the plainer words.
- PlaybookDetailsPage.tsx comments still speak of "a menu holding Clone"; the menu has none.

## Slices I split
- slice.obj-lb-playbook-rules (server-checks-the-editor): r.editors-are-the-owner-and-chat-openers, r.every-write-checks-the-editor.
- slice.obj-lb-playbook-publish-rules (publish): r.live-names-are-unique, r.publish-from-archived.
- slice.obj-lb-playbook-admin-sees (list who-sees-what): r.an-admin-reads-drafts-too.
- slice.obj-lb-playbook-old-member-fields (publish versions): r.old-member-fields-go-after-the-move.

## For other parts
- part-7-contracts: after a complete delete, a review that names the playbook, its version or a
  clause must read as deleted (conv.deleted-link.r.a-deleted-link-reads-as-deleted). Not checked here.
- The agent's playbook tools (live:clavia.read_playbooks) are not in this repo; the archived filter
  there was not checked.

## Could not place
None.
