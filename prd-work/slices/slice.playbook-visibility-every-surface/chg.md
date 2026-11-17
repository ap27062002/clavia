---
id: chg.2026-11-17.playbook-visibility-every-surface
kind: change
title: Who may see a playbook is checked the same on the list, its page and its link
slice: slice.playbook-visibility-every-surface
status: open
---

# Who may see a playbook is checked the same on the list, its page and its link

## 1. Why

Verified on QA on 17 Nov (coordinator): a Legal Admin (hk) sees Rohith's published, restricted
playbook in the Playbooks list, but its link page shows "You need access to this artifact". No
book row was wrong: `obj-lb-playbook.r.who-may-see-a-playbook` already says the list, the page,
the link page and any direct call are checked the same. Code error, not a book error: `canSee`'s
`chat` and `admin` rights were optional trailing arguments, so two of its five callers (the link
page's `linkPageState`, and part of the list's row filter) kept compiling while leaving a right
out. The build is slice.playbook-visibility-every-surface (Atlas LB-912).

Same session, same ticket, added by the coordinator: the Playbooks list's row ⋯ menu had the same
kind of miss, on two more already-decided rights. `obj-lb-playbook.r.an-admin-reads-drafts-too`
("beyond Delete, Archive, Restore and Change owner, no owner's control") already let a Legal Admin
archive or restore any playbook; the title menu already offered it
(`playbookTitleMenu.ts`'s non-owner branch), but the list's row menu for someone else's playbook
offered only View, Copy Link, Download and Delete. And `obj-lb-playbook.c.may-edit` already let a
chat Admin or Contributor edit a playbook they do not own; the playbook's own page and chat gate
already read it, but the list's row menu never read the row's chat rights at all, so Edit with
Chat showed only for the owner. Both fixed the same way as the first miss: the row menu now reads
the same rights the rest of the screen already does.

## 2. Rows

No field, thing or automation shape changes, and no rule's words change. The rows below are
documentation only: proof rows, and the `fe:` quotes a signature change made stale.

| id | added, changed or removed | page | what |
|---|---|---|---|
| proof.playbook-admin-opens-a-restricted-playbooks-link | added | prd/proofs.md | why: the rule had `proofs: []` and no row exercised the link page against an Admin |
| proof.playbook-outsider-is-refused-the-same-link | added | prd/proofs.md | why: the negative case had no proof row either |
| proof.playbook-chat-sharer-sees-a-draft-on-list-and-link | added | prd/proofs.md | why: no row exercised the list or the link page against a chat sharer |
| obj-lb-playbook.x.an-admin-opens-a-restricted-playbooks-link | added | part-2-playbooks/obj-lb-playbook/00-about.md | example backing the two Admin proof rows |
| obj-lb-playbook.x.a-chat-sharer-sees-a-draft-on-the-list-and-its-link | added | part-2-playbooks/obj-lb-playbook/00-about.md | example backing the chat-sharer proof row |
| obj-lb-playbook.r.the-screens-hide-and-the-server-returns-everything | changed | part-2-playbooks/obj-lb-playbook/00-about.md | prose updated: the link page now carries the Admin and chat cases too; why: code change |
| proof.playbook-list-row-menu-admin-archive-restore | added | prd/proofs.md | why: no row exercised the list's row menu against a Legal Admin on a row they do not own |
| proof.playbook-list-row-menu-chat-contributor-edits | added | prd/proofs.md | why: no row exercised the list's row menu against a chat Contributor or Commenter |
| obj-lb-playbook.x.an-admin-archives-from-the-list | added | part-2-playbooks/obj-lb-playbook/00-about.md | example backing the Admin archive/restore proof row |
| obj-lb-playbook.x.a-chat-contributor-edits-with-chat-from-the-list | added | part-2-playbooks/obj-lb-playbook/00-about.md | example backing the chat Contributor proof row |
| obj-lb-playbook.r.the-list-row-menu-holds-copy-link-and-download | changed | part-2-playbooks/obj-lb-playbook/00-about.md | prose updated: Archive/Restore and the chat-editor case for Edit with Chat added to the row menu's rule; why: code change |
| screen.playbooks-list-screen.archive | added | screens/part-2-playbooks.md | the new row-menu control |
| screen.playbooks-list-screen.restore | added | screens/part-2-playbooks.md | the new row-menu control |

Found browser-testing this PR against QA (coordinator, 17 Nov): a chat Contributor who is not also
a Legal Admin did not see the owner's playbook on the list at all, and opened its chat read-only.
Code error, no book change: `obj-lb-playbook.c.may-edit` already says a Contributor edits, and its
proof rows already use non-Admin actors — the miss was in `caseAccessOf` (and so
`usePlaybookChatRights` and the list's `usePlaybooksChatAccess`) reading an empty-but-succeeded
ROLE_MAPPING lookup as "holds no grant", where only a chat's owner can read that lookup in full.
Fixed by falling back to the case record's own grants whenever the lookup lists nobody, not only
when it fails outright. See `bugs.md` and `today.md` section 6a.

Found verifying 6a's own REMOVED step (coordinator, same day): removing a person's chat access
leaves their role-mapping row in place with an empty `roleIds`, not deleted; `canSee`'s chat check
read the row's mere presence, not its (now empty) rights, so a removed person still saw the
playbook. Code error, no book change: `obj-lb-playbook.c.may-see` already means an actual grant.
Fixed: `canSee` now checks `canSend || canComment`, not bare truthiness; `recordGrantsOf` drops a
roleIds-empty row; `hasChatGrant` guards on `roleIds.length` too. See `bugs.md` and `today.md`
section 6b.

## 3. Not changed, on purpose

`review/logic/livePlaybooks.ts` (the Word add-in's review picker) keeps its own effective rights
(`admin: false, chat: undefined`), passed explicitly with a comment. Per the coordinator (Sujal
Aggarwal, 17 Nov): this is the picker's intended behaviour, not a gap, so no PM question and no
book change for it.
