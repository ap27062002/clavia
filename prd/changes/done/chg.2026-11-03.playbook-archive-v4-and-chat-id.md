---
id: chg.2026-11-03.playbook-archive-v4-and-chat-id
kind: change
title: The playbook archive automation's version 4, and the new chat id store, written back (LB-301, LB-303, LB-304, LB-311)
status: done
---

# The playbook archive automation's version 4, and the new chat id store, written back (LB-301, LB-303, LB-304, LB-311)

## 1. Why
`LB | playbook.archive` (6ae182ccf0959a6e5a711f6f) was deployed as version 4, and its version 1
export is gone. Version 4 refuses an archive of a playbook already archived (LB-303), refuses an
unarchive of one that is not archived and always restores to drafts (LB-304), and deletes clause
and version rows a page at a time, refusing to remove the playbook row while rows are left (LB-301).
`OBJ_lb_playbook` has the field `chat_id`, and `LB | playbook.save_chat_id` (6ae914b59be7ac5b0797cd3c)
stores it, owner only, keeping the first stored id (LB-311).

The book's quotes still named the version 1 file, with words version 4 no longer has. This note
moves them onto the newest exports. Rules the test rows prove and the product can reach are now
`today`. Rules whose screen half is not built stay `decided`, with the code quote beside the PM's.

The book **found** this work: each change was a decided rule with an open gap row. Two things the
book did not yet say are written down: the toast that now says "published again" for a playbook
restored to drafts (f.playbook-unarchive-goes-live, screen half), and save_chat_id letting only the
owner store the id (f.playbook-save-chat-id-owner-only).

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| obj-lb-playbook.lb-playbook-archive-unarchive.r.a-restored-playbook-comes-back-as-a-draft | changed | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-unarchive.md | status today; two LB-304 test rows; version 4 quotes |
| obj-lb-playbook.lb-playbook-archive-unarchive.r.only-an-archived-playbook-is-restored | changed | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-unarchive.md | status today; LB-304 test row; version 4 refusal quoted |
| obj-lb-playbook.lb-playbook-archive-unarchive.r.today-a-published-one-goes-back-live | changed | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-unarchive.md | status removed: version 4 has no branch back to published; kept as the record |
| obj-lb-playbook.lb-playbook-archive-unarchive.t.toast | changed | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-unarchive.md | the words are now wrong for a published one; still no match |
| obj-lb-playbook.lb-playbook-archive-archive.r.archiving-an-archived-playbook | changed | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md | LB-303 test row and version 4 quotes; still decided, as no screen starts an archive |
| obj-lb-playbook.lb-playbook-archive-delete.r.a-real-delete-takes-clauses-and-versions | changed | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | version 4 paged delete quoted; still decided |
| obj-lb-playbook.lb-playbook-archive-delete.r.a-failed-step-stops-the-run | changed | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | version 4 quotes, with "Delete again to finish."; still decided |
| obj-lb-playbook.lb-playbook-archive-delete | changed | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | section 1: the 500-row limit is gone |
| obj-lb-playbook.save-chat-id.r.the-first-turn-stores-the-chat-id | changed | part-2-playbooks/obj-lb-playbook/save-chat-id.md | three LB-311 test rows and a code quote; still decided, as no screen calls it |
| obj-lb-playbook.save-chat-id.r.two-first-chats-at-once | changed | part-2-playbooks/obj-lb-playbook/save-chat-id.md | LB-311 test row and code quotes; still decided |
| obj-lb-playbook.save-chat-id | changed | part-2-playbooks/obj-lb-playbook/save-chat-id.md | section 1: the server half is built; owner only, a gap |
| obj-lb-playbook.lb-playbook-duplicate.r.a-copy-starts-with-no-chat | changed | part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md | status today; LB-311 test row; code quote |
| obj-lb-playbook.f.chat-id | changed | part-2-playbooks/obj-lb-playbook/00-about.md | the field exists; no screen sends it yet |
| obj-lb-playbook.l.chat | changed | part-2-playbooks/obj-lb-playbook/00-about.md | stored by save-chat-id |
| obj-lb-playbook.s.live | changed | part-2-playbooks/obj-lb-playbook/00-about.md | no longer entered by a restore |
| obj-lb-playbook.keep.until-deleted | changed | part-2-playbooks/obj-lb-playbook/00-about.md | version 4 quotes |
| obj-lb-playbook-clause.l.playbook | changed | part-2-playbooks/obj-lb-playbook-clause/00-about.md | version 4 quote |
| obj-lb-playbook-clause.keep.with-the-playbook | changed | part-2-playbooks/obj-lb-playbook-clause/00-about.md | version 4 quote |
| obj-lb-playbook-version.l.playbook | changed | part-2-playbooks/obj-lb-playbook-version/00-about.md | version 4 quote |
| obj-lb-playbook-version.r.a-version-never-changes | changed | part-2-playbooks/obj-lb-playbook-version/00-about.md | version 4 quote |
| obj-lb-playbook-version.keep.with-the-playbook | changed | part-2-playbooks/obj-lb-playbook-version/00-about.md | version 4 quote |
| chat-thread.playbook-thread | changed | part-1-chat/chat-thread/playbook-thread.md | the field and its store exist; no screen sends or reads it |

## 3. New and changed rows in full

```change
id: chg.2026-11-03.playbook-archive-v4-and-chat-id
why: LB | playbook.archive was deployed as version 4 and LB | playbook.save_chat_id is new; the book's quotes named the deleted version 1 file
decisions: [dec.2026-11-02.playbook-delete-and-archive, dec.2026-11-02.playbook-stored-shape, dec.2026-10-27.pm-is-the-reference]
added: []
changed: [obj-lb-playbook.lb-playbook-archive-unarchive.r.a-restored-playbook-comes-back-as-a-draft, obj-lb-playbook.lb-playbook-archive-unarchive.r.only-an-archived-playbook-is-restored, obj-lb-playbook.lb-playbook-archive-unarchive.r.today-a-published-one-goes-back-live, obj-lb-playbook.lb-playbook-archive-unarchive.t.toast, obj-lb-playbook.lb-playbook-archive-archive.r.archiving-an-archived-playbook, obj-lb-playbook.lb-playbook-archive-delete.r.a-real-delete-takes-clauses-and-versions, obj-lb-playbook.lb-playbook-archive-delete.r.a-failed-step-stops-the-run, obj-lb-playbook.lb-playbook-archive-delete, obj-lb-playbook.save-chat-id.r.the-first-turn-stores-the-chat-id, obj-lb-playbook.save-chat-id.r.two-first-chats-at-once, obj-lb-playbook.save-chat-id, obj-lb-playbook.lb-playbook-duplicate.r.a-copy-starts-with-no-chat, obj-lb-playbook.f.chat-id, obj-lb-playbook.l.chat, obj-lb-playbook.s.live, obj-lb-playbook.keep.until-deleted, obj-lb-playbook-clause.l.playbook, obj-lb-playbook-clause.keep.with-the-playbook, obj-lb-playbook-version.l.playbook, obj-lb-playbook-version.r.a-version-never-changes, obj-lb-playbook-version.keep.with-the-playbook, chat-thread.playbook-thread]
removed: []
```

The rows are on their pages.
