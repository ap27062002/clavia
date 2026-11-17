---
id: chg.2026-11-17.playbook-admin-does-everything
kind: change
title: An Admin on the Legal team does everything on every playbook, and archive and delete are theirs alone
status: done
---

# An Admin on the Legal team does everything on every playbook, and archive and delete are theirs alone

## 1. Why

The PM was shown the book's own account of who may do what in Playbooks and corrected it on
2026-11-17 (`prd-work/pm/request-2026-11-17-playbook-roles-and-teams.md`). An Admin on the Legal
team does every action on every playbook — see, edit, create, publish — their own and anybody
else's; archiving and deleting are an Admin's **alone** and no longer the owner's; the Senior row
she confirmed unchanged; and Legal and Non-Legal are **teams**, not roles, with Admin, Senior and
Junior the roles inside them.

Two of her own earlier answers are turned over and both are kept as the record. The reading-only
Admin of 2026-11-02 goes (an Admin now edits every playbook); the owner's half of the archive and
delete of 2026-11-09 goes. The second one matters to the developers: Harshal Kotti confirmed the
9 November answer on 2026-11-13 and LB-642 has just taught the automation and the screens to let
the owner and the Admin through, so what is owed is no longer an addition but a reversal — the
owner comes back out.

Nothing is guessed. The Junior she did not mention, so the Junior is unchanged and asked about;
restoring an archived playbook she did not mention, so it stays the owner's and an Admin's; who may
pick a playbook's audience she did not mention, so that half of the old publish question is split
out and left open.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook | added | part-2-playbooks/obj-lb-playbook/00-about.md | an Admin sees, edits, publishes, archives and deletes every playbook, in every state |
| obj-lb-playbook.x.an-admin-works-on-anothers-playbook | added | part-2-playbooks/obj-lb-playbook/00-about.md | example: an Admin edits, publishes and deletes a Senior's draft |
| obj-lb-playbook.r.an-admin-reads-drafts-too | changed, to status removed | part-2-playbooks/obj-lb-playbook/00-about.md | the reading-only Admin of 2026-11-02, kept as the record |
| obj-lb-playbook.c.may-edit | changed | part-2-playbooks/obj-lb-playbook/00-about.md | an Admin may edit every playbook without being an editor of it |
| obj-lb-playbook.c.may-see | changed | part-2-playbooks/obj-lb-playbook/00-about.md | the Admin case adds an editor and never a reader |
| obj-lb-playbook.c.may-create | changed | part-2-playbooks/obj-lb-playbook/00-about.md | the Legal team in any role, not "a Legal role" |
| q.obj-lb-playbook-a-legal-admin-does-everything | added | part-2-playbooks/obj-lb-playbook/00-about.md | answered: everything, on every playbook |
| q.obj-lb-playbook-archive-and-delete-are-an-admins-alone | added | part-2-playbooks/obj-lb-playbook/00-about.md | answered: an Admin alone, never the owner |
| q.obj-lb-playbook-legal-and-non-legal-are-teams-not-roles | added | part-2-playbooks/obj-lb-playbook/00-about.md | answered: teams, with the roles inside them |
| q.obj-lb-playbook-whether-a-junior-matches-a-senior | added | part-2-playbooks/obj-lb-playbook/00-about.md | open: the Senior row was confirmed by name and the Junior was not mentioned |
| obj-lb-playbook-version.lb-playbook-publish.r.the-owner-or-a-legal-admin-publishes | added | part-2-playbooks/obj-lb-playbook-version/lb-playbook-publish.md | the owner or an Admin publishes; an editor who is neither does not |
| obj-lb-playbook-version.lb-playbook-publish.x.an-admin-publishes-anothers-playbook | added | part-2-playbooks/obj-lb-playbook-version/lb-playbook-publish.md | example: the Admin publishes, the chat editor is refused |
| obj-lb-playbook-version.lb-playbook-publish.r.only-the-owner-publishes | changed, to status removed | part-2-playbooks/obj-lb-playbook-version/lb-playbook-publish.md | owner-only publishing, kept as the record and as what the code does |
| q.playbook-sharing-who-publishes | changed | part-2-playbooks/obj-lb-playbook/set-audience.md | answered for publishing, narrowed to publishing alone |
| q.obj-lb-playbook-who-sets-the-audience | added | part-2-playbooks/obj-lb-playbook/set-audience.md | open: the audience half, which she did not speak to |
| obj-lb-playbook.set-audience.r.only-the-owner-sets-who-can-view | changed | part-2-playbooks/obj-lb-playbook/set-audience.md | still unknown, now on the question that is still open |
| obj-lb-playbook.lb-playbook-archive-archive.r.only-a-legal-admin-archives | added | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md | an Admin alone archives; the owner is refused |
| obj-lb-playbook.lb-playbook-archive-archive.x.an-owner-cannot-archive-their-own | added | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md | example: the Senior owner is refused, the Admin is not |
| obj-lb-playbook.lb-playbook-archive-archive.r.the-owner-or-a-legal-admin-archives | changed, to status removed | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md | the 9 November rule, kept as the record |
| obj-lb-playbook.lb-playbook-archive-delete.r.only-a-legal-admin-deletes | added | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | an Admin alone deletes; the owner is refused and shown no Delete |
| obj-lb-playbook.lb-playbook-archive-delete.x.an-owner-cannot-delete-their-own | added | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | example: no Delete for the owner, and a hand-made call refused |
| obj-lb-playbook.lb-playbook-archive-delete.r.the-owner-or-a-legal-admin-deletes | changed, to status removed | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | the 9 November rule LB-642 built, kept as the record with its two proofs |
| proof.playbook-delete-owner-erases-a-published-contract-used-playbook | changed | proofs.md | the deleter becomes the Legal Admin, because the Senior owner may no longer delete |
| feat.playbooks-archive-and-delete.scope.archive-archive | changed | part-2-playbooks/feature-playbooks-archive-and-delete.md | an Admin alone |
| feat.playbooks-archive-and-delete.scope.archive-delete | changed | part-2-playbooks/feature-playbooks-archive-and-delete.md | an Admin alone, and the owner has to come back out of LB-642 |
| feat.playbooks-publish.scope.who-publishes | added | part-2-playbooks/feature-playbooks-publish.md | who presses Publish, which the page had never said |

## 3. New and changed rows in full

The rows are written in full on their pages; this note lists them by id.

```change
id: chg.2026-11-17.playbook-admin-does-everything
why: the PM corrected the book's Playbooks access model — an Admin does everything on every playbook, archive and delete are theirs alone, and Legal and Non-Legal are teams rather than roles
decisions: [dec.2026-10-27.pm-is-the-reference]
added: [obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook, obj-lb-playbook.x.an-admin-works-on-anothers-playbook, q.obj-lb-playbook-a-legal-admin-does-everything, q.obj-lb-playbook-archive-and-delete-are-an-admins-alone, q.obj-lb-playbook-legal-and-non-legal-are-teams-not-roles, q.obj-lb-playbook-whether-a-junior-matches-a-senior, obj-lb-playbook-version.lb-playbook-publish.r.the-owner-or-a-legal-admin-publishes, obj-lb-playbook-version.lb-playbook-publish.x.an-admin-publishes-anothers-playbook, q.obj-lb-playbook-who-sets-the-audience, obj-lb-playbook.lb-playbook-archive-archive.r.only-a-legal-admin-archives, obj-lb-playbook.lb-playbook-archive-archive.x.an-owner-cannot-archive-their-own, obj-lb-playbook.lb-playbook-archive-delete.r.only-a-legal-admin-deletes, obj-lb-playbook.lb-playbook-archive-delete.x.an-owner-cannot-delete-their-own, feat.playbooks-publish.scope.who-publishes]
changed: [obj-lb-playbook.c.may-see, obj-lb-playbook.c.may-edit, obj-lb-playbook.c.may-create, q.playbook-sharing-who-publishes, obj-lb-playbook.set-audience.r.only-the-owner-sets-who-can-view, feat.playbooks-archive-and-delete.scope.archive-archive, feat.playbooks-archive-and-delete.scope.archive-delete, obj-lb-playbook.r.an-admin-reads-drafts-too, obj-lb-playbook-version.lb-playbook-publish.r.only-the-owner-publishes, obj-lb-playbook.lb-playbook-archive-archive.r.the-owner-or-a-legal-admin-archives, obj-lb-playbook.lb-playbook-archive-delete.r.the-owner-or-a-legal-admin-deletes]
removed: []
```
