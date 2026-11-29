---
id: obj-lb-playbook.lb-playbook-archive-delete
kind: action
thing: obj-lb-playbook
verb: delete
title: Delete a playbook, completely and without condition
feature: feat.playbooks-archive-and-delete.scope.archive-delete
who_may: [actor.legal-admin]
started_from: [screen.playbooks-list-screen.delete, screen.confirm-delete-playbook.delete]
started_by: []
touches: [obj-lb-playbook-clause.l.playbook, obj-lb-playbook-version.l.playbook, legal-request.l.playbook, canvas.l.playbook, chat-thread.l.playbook, obj-lb-contract-review-clause.l.playbook-clause]
writes_fields: [obj-lb-playbook.f.status, obj-lb-playbook.f.updated-at]
writes_history: [kind.playbook-history.deleted]
edits_kinds: []
reads: []
status: draft
old_ids: []
---

# Delete a playbook, completely and without condition

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/obj-lb-playbook-lb-playbook-archive-delete.md](../../answers/obj-lb-playbook-lb-playbook-archive-delete.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
A Legal Admin — and since 2026-11-17 nobody else, its owner included
(obj-lb-playbook.lb-playbook-archive-delete.r.only-a-legal-admin-deletes) — chooses Delete, on a row
of the Playbooks list or in the playbook's title menu, and a dialog asks first. On Delete the playbook leaves the screen and the
browser calls `LB | playbook.archive` with the job `delete` at once, with no Undo after it
(obj-lb-playbook.lb-playbook-archive-delete.r.a-confirmed-delete-goes-out-at-once), which removes every clause row, every version row and the playbook row — completely
and without any condition (obj-lb-playbook.lb-playbook-archive-delete.r.a-delete-is-unconditional).

**The PM removed the guard on 2026-11-09.** Until then a delete was real only when the playbook was
never published and no contract named it, and archived the playbook instead otherwise. On
2026-11-13 (Atlas LB-642) Harshal Kotti confirmed both halves: a delete keeps nothing for the
contracts and reviews that name the playbook
(obj-lb-playbook.lb-playbook-archive-delete.r.a-pinned-reviews-reference-after-a-delete), and only
the owner or a legal admin may delete. Automation version 4 still archived instead and let only the
owner in — the gap `f.playbook-delete-still-conditioned-and-owner-only` in prd-work/findings.md,
which Atlas LB-642 closes. **Then the PM took the owner back out on 2026-11-17**, four days after
that confirmation, so what LB-642 built is half right: the guard is gone for good, and the owner now
has to be refused rather than let in.

The PM kept the Undo on 2026-11-02; on 2026-11-14 (Atlas LB-599) Harshal Kotti took it out: the
dialog is the one check, and a confirmed delete goes out at once. The PM asked for one history row of ids. Since 2026-11-30 a
real delete writes it to OBJ_lb_playbook_history (obj-lb-playbook.lb-playbook-archive-delete.r.a-real-delete-writes-one-history-row). Delete left the list's row
menu in LB-309; LB-212 put it back. Today the row shows it to the owner only, while the decided
rule adds a Legal Admin (obj-lb-playbook.r.the-list-row-menu-holds-copy-link-and-download). The
list's Delete and the title menu's Delete open the same dialog
(screen.confirm-delete-playbook.delete).

Two facts about the code, which are not rules. Since version 4 of the automation (LB-301), and still in version 5 (LB-642), the clause
delete and the version delete each take 500 rows a page and go round until none is left
(be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_29.json "While clause rows are left"). If rows are still left when the rounds run out, the playbook row
is not removed and the answer says to delete again
(be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_29.json "some of its clause or version rows are still left. Delete again to finish."). And the steps
are not one transaction, so a failure part way leaves some rows gone (obj-lb-playbook.lb-playbook-archive-delete.r.a-failed-step-stops-the-run).

## 2. Rules

#### obj-lb-playbook.lb-playbook-archive-delete.r.a-delete-is-unconditional · Every delete is complete, with no condition at all
**When** a delete is sent, **the system shall** delete the playbook for real, whoever published it and whatever names it — published or not, named by contracts or by none — and **shall not** turn the delete into an archive or refuse it for the playbook's state.

```rule
id: obj-lb-playbook.lb-playbook-archive-delete.r.a-delete-is-unconditional
ears: event
uses: [obj-lb-playbook.f.published-version, obj-lb-playbook.f.status]
cases: [cascade]
states: [obj-lb-playbook.s.draft, obj-lb-playbook.s.live, obj-lb-playbook.s.archived]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.obj-lb-playbook-a-legal-admin-deletes-and-archives-completely]
examples: [obj-lb-playbook.lb-playbook-archive-delete.x.an-admin-deletes-a-published-playbook]
proofs: [proof.playbook-delete-owner-erases-a-published-contract-used-playbook, proof.playbook-delete-legal-admin-sees-and-deletes, proof.playbook-delete-confirm-dialog-words]
sources:
  - pm:request-2026-11-09-admin-deletes-playbooks.md "without any ccondition"
  - pm:answers.md "completely and without any condition"
```

The PM ruled on 2026-11-09 with the guard in front of her — the statement she was reading said a
playbook is truly deleted only when never published and used by no contract, else archived — and
she answered "a legal admin can delete and archive playbook completely , change this in prd", then
"without any ccondition". So the guard goes entirely, whoever presses Delete, and nothing archives instead; who may press it
narrowed to an Admin alone on 2026-11-17 and the guard did not come back with it.
Automation version 4 deleted only a never-published playbook no contract references, and archived
any other (the gap `f.playbook-delete-still-conditioned-and-owner-only`, closed by
Atlas LB-642). The 6-second Undo went on 2026-11-14 (Atlas LB-599). The confirm
dialog no longer says the playbook is archived instead: it says the delete is permanent, takes the
clauses and versions, and runs even when the playbook was published or a contract uses it (screen
text row obj-lb-playbook.lb-playbook-archive-delete.t.confirm). What the contracts and reviews that
name the playbook keep is its own rule below,
obj-lb-playbook.lb-playbook-archive-delete.r.a-pinned-reviews-reference-after-a-delete.

#### obj-lb-playbook.lb-playbook-archive-delete.r.the-owner-or-a-legal-admin-deletes · The owner, or an Admin on the Legal team, deletes a playbook
**When** the person who asks owns the playbook, or is a legal admin (on the Legal team and holding the Admin role), **the system shall** show them Delete on the playbook's list row and in its title menu, and run the delete; **if** the person is neither, **then it shall** not show Delete, and the server shall refuse the call, write nothing, and say so.

```rule
id: obj-lb-playbook.lb-playbook-archive-delete.r.the-owner-or-a-legal-admin-deletes
ears: complex
uses: [obj-lb-playbook.f.owner-user-id]
cases: [who-may]
states: []
status: removed
decision: dec.2026-11-13.a-playbook-delete-keeps-nothing-for-reviews
questions: [q.obj-lb-playbook-a-legal-admin-deletes-and-archives-completely, q.obj-lb-playbook-who-deletes-confirmed]
examples: [obj-lb-playbook.lb-playbook-archive-delete.x.an-admin-deletes-a-published-playbook, obj-lb-playbook.lb-playbook-archive-delete.x.a-lawyer-who-is-not-the-owner-cannot-delete]
proofs: [proof.playbook-delete-legal-admin-sees-and-deletes, proof.playbook-delete-lawyer-neither-owner-nor-admin-is-refused]
sources:
  - pm:request-2026-11-09-admin-deletes-playbooks.md "a legal admin can delete and archive playbook completely"
  - pm:answers.md "an Admin on the Legal team has them on every playbook"
  - pm:answers.md "only the playbook's owner, or a legal admin (on the Legal team and holding the Teams by Roles Admin role), may delete a playbook; nobody else"
```

**Withdrawn on 2026-11-17.** The PM ruled that deleting is an Admin's alone — "archive or delete
only a legal admin can do" (pm:request-2026-11-17-playbook-roles-and-teams.md) — so the owner's half
goes and the Admin's half stands on its own, as
obj-lb-playbook.lb-playbook-archive-delete.r.only-a-legal-admin-deletes. The rule is kept as the
record of what was decided on 9 November, confirmed by Harshal Kotti on 2026-11-13 (Atlas LB-642),
built under LB-642 and reversed four days later; its two proofs cover the Admin, who still deletes,
and the lawyer who is neither, who is still refused.

#### obj-lb-playbook.lb-playbook-archive-delete.r.only-a-legal-admin-deletes · Only a Legal Admin deletes a playbook, never its owner
**When** a Legal Admin asks to delete a playbook, **the system shall** show them Delete on its list row and in its title menu and run the delete, whoever owns it; **if** anybody else asks, its owner included, **then it shall** not show Delete, and the server shall refuse the call, write nothing and say so. Who is a Legal Admin: obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook.

```rule
id: obj-lb-playbook.lb-playbook-archive-delete.r.only-a-legal-admin-deletes
ears: complex
uses: [obj-lb-playbook.f.owner-user-id]
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-19.side-and-level-roles-given-by-six-teams
questions: [q.obj-lb-playbook-archive-and-delete-are-an-admins-alone]
examples: [obj-lb-playbook.lb-playbook-archive-delete.x.an-owner-cannot-delete-their-own]
proofs: []
sources:
  - pm:answers.md "archiving and deleting a playbook belong to an Admin on the Legal team alone, and not to the owner"
  - pm:request-2026-11-17-playbook-roles-and-teams.md "archive or delete only a legal admin can do"
  - pm:request-2026-11-19-side-and-level-access.md "I can have a person with legal, I can have a non-legal role, I can have an admin role"
```

**What a delete does is untouched; only who may press it changes.** It is still complete and
unconditional (obj-lb-playbook.lb-playbook-archive-delete.r.a-delete-is-unconditional), still asks
first, still waits out its undo, and still keeps nothing for the contracts and reviews that name the
playbook. And the owner losing it is a turn in the deployed behaviour rather than an addition to it:
LB-642 has just taught the automation and the screens to let the owner and the Admin through, and the
owner now has to be taken back out. A proof row of its own is owed for the refused owner; the two
proofs on the withdrawn rule cover the Admin and the lawyer who is neither.

How the automation knows a Legal Admin is a gap too. LB-642's version reads the Legal team's id in
the person's groups and one Admin role id, both written into its code (backend/docs/automations/lb-playbook-archive.md
names them). Since dec.2026-11-19.side-and-level-roles-given-by-six-teams it must read the Legal
access side role and the Admin level role from the settings row's `legalAccess` instead, refusing
when the setting is empty.

```example
id: obj-lb-playbook.lb-playbook-archive-delete.x.an-owner-cannot-delete-their-own
rules: [obj-lb-playbook.lb-playbook-archive-delete.r.only-a-legal-admin-deletes]
case: who-may
states: []
given:
  - Ana, a Legal Senior, owns the draft "Vendor MSA" and wants it gone
  - Priya is a Legal Admin
when: Ana looks for Delete, and then asks Priya to do it
then:
  - Ana is offered no Delete, on the list row or in the title menu, and a call she makes by hand is refused with nothing written
  - Priya is offered it and her delete runs, taking the clauses, the versions and then the playbook
  - read back: the Playbooks list no longer holds "Vendor MSA" for Ana or for Priya, and a reopened link gives the gone-playbook page
proof: none
```

#### obj-lb-playbook.lb-playbook-archive-delete.r.a-pinned-reviews-reference-after-a-delete · A delete keeps nothing for the contracts and reviews that name the playbook
**When** a playbook is deleted, **the system shall** erase it, every clause row and every version row even when a contract names it or a contract review pinned one of its versions, and **shall not** copy a snapshot onto the review, keep a row for it, archive the playbook instead, or refuse the delete for it; the review keeps its own rows, and where it names the playbook, its version or its clause, it reads as deleted (see conv.deleted-link.r.a-deleted-link-reads-as-deleted).

```rule
id: obj-lb-playbook.lb-playbook-archive-delete.r.a-pinned-reviews-reference-after-a-delete
ears: event
uses: [obj-lb-playbook.f.published-version]
cases: [in-progress]
states: [obj-lb-playbook.s.live]
status: decided
decision: dec.2026-11-13.a-playbook-delete-keeps-nothing-for-reviews
questions: [q.obj-lb-playbook-a-deleted-playbooks-pinned-reviews]
examples: [obj-lb-playbook.lb-playbook-archive-delete.x.a-pinned-review-after-a-complete-delete]
proofs: [proof.playbook-delete-owner-erases-a-published-contract-used-playbook]
sources:
  - pm:answers.md "there is no contract playbook relation to be established"
  - pm:answers.md "The playbook should be permanently deleted"
```

Harshal Kotti answered on 2026-11-13, for Atlas LB-642: no contract-to-playbook relation is set up
or kept by a delete, and a confirmed delete erases the playbook whatever contracts or reviews name
it. The recommended option, a snapshot copied onto the review, was not chosen.

```example
id: obj-lb-playbook.lb-playbook-archive-delete.x.a-pinned-review-after-a-complete-delete
rules: [obj-lb-playbook.lb-playbook-archive-delete.r.a-pinned-reviews-reference-after-a-delete]
case: in-progress
states: [obj-lb-playbook.s.live]
given:
  - a contract is under review against "NDA" version 2, with 4 of 8 clauses decided
  - Priya is a Legal Admin
when: Priya deletes "NDA", confirms, and the 6 seconds pass
then:
  - the playbook row, its clause rows and its version rows, version 2 included, are gone, and nothing is archived
  - no snapshot of version 2 is copied onto the review, and the delete is not refused for it
  - read back: the Playbooks list, read again, has no "NDA"; the contract's review, opened again, still holds its 4 decisions, and where it names "NDA" or its clauses it reads as deleted
proof: none
```

#### obj-lb-playbook.lb-playbook-archive-delete.r.a-real-delete-takes-clauses-and-versions · A real delete removes every clause, every version and then the playbook
**When** a delete runs, **the system shall** remove every clause row of the playbook, then every version row, then the playbook row, so nothing is left that names the playbook.

```rule
id: obj-lb-playbook.lb-playbook-archive-delete.r.a-real-delete-takes-clauses-and-versions
ears: event
uses: [obj-lb-playbook.c.delete-is-real, obj-lb-playbook-clause.f.playbook, obj-lb-playbook-version.f.playbook]
cases: [cascade]
states: [obj-lb-playbook.s.draft, obj-lb-playbook.s.live, obj-lb-playbook.s.archived]
status: decided
decision: dec.2026-11-02.playbook-delete-and-archive
questions: [q.obj-lb-playbook-what-delete-erases]
examples: [obj-lb-playbook.lb-playbook-archive-delete.x.a-never-used-draft-goes]
proofs: []
sources:
  - pm:answers.md "a real delete erases the playbook, its clause rows and its version rows"
  - be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_29.json "Remove a page of its clause rows"
  - be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_29.json "Remove a page of its version rows"
  - be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_29.json "Refuse to remove the playbook row while rows still name it"
  - be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_29.json "Remove the playbook row"
```

#### obj-lb-playbook.lb-playbook-archive-delete.r.a-used-or-published-playbook-is-archived-instead · A playbook that was published, or that any contract names, is archived instead of deleted
**If** the playbook was ever published, or any contract, open or closed, names it, **then the system shall** not delete it, and shall archive it instead and answer how many contracts name it and how many of them are open. (This guard was removed outright: the PM ruled on 2026-11-09 that a delete is complete, without any condition — obj-lb-playbook.lb-playbook-archive-delete.r.a-delete-is-unconditional.)

```rule
id: obj-lb-playbook.lb-playbook-archive-delete.r.a-used-or-published-playbook-is-archived-instead
ears: unwanted
uses: [obj-lb-playbook.c.delete-is-real, obj-lb-playbook.f.published-version]
cases: [bad-state]
states: [obj-lb-playbook.s.live, obj-lb-playbook.s.draft, obj-lb-playbook.s.archived]
status: removed
decision: none
questions: []
examples: [obj-lb-playbook.lb-playbook-archive-delete.x.a-used-playbook-is-archived]
proofs: []
sources:
  - pm:answers.md "a delete really deletes only when the playbook was never published and no contract, open or closed, uses it; otherwise it is archived instead"
```

Replaced by obj-lb-playbook.lb-playbook-archive-delete.r.a-delete-is-unconditional and
obj-lb-playbook.lb-playbook-archive-delete.r.a-pinned-reviews-reference-after-a-delete. The old
automation did this (a contract counted when its `playbook` lookup or its old text field
`playbook_key` held the key; open meant status new, progress or waiting): the gap
`f.playbook-delete-still-conditioned-and-owner-only`, which Atlas LB-642
takes out.

#### obj-lb-playbook.lb-playbook-archive-delete.r.delete-asks-first · Delete asks before it does anything
**When** the owner or a legal admin chooses Delete, **the system shall** first ask in a "Delete Playbook" dialog, and shall do nothing unless they press Delete in it.

```rule
id: obj-lb-playbook.lb-playbook-archive-delete.r.delete-asks-first
ears: event
uses: []
cases: []
states: []
status: today
decision: none
questions: []
examples: [obj-lb-playbook.lb-playbook-archive-delete.x.cancel-keeps-it]
proofs: [proof.playbook-delete-confirm-dialog-words]
sources:
  - fe:clavia/playbooks/ConfirmDeletePlaybook.tsx "Delete Playbook"
  - fe:clavia/playbooks/PlaybooksListScreen.tsx "confirmDelete.ask(row.name, () =>"
  - fe:clavia/artifact/viewers/PlaybookArtifact.tsx "run: () => confirmDelete.ask(pb.name, onDelete)"
```

#### obj-lb-playbook.lb-playbook-archive-delete.r.a-confirmed-delete-goes-out-at-once · A confirmed delete goes out at once, with no Undo
**When** the owner or a legal admin confirms Delete, **the system shall** take the playbook off every list and page and send the delete at once, offer no Undo, and say "Deleted “<name>”" only once the answer says the playbook was deleted; a refusal or a failure brings the playbook back with the reason.

```rule
id: obj-lb-playbook.lb-playbook-archive-delete.r.a-confirmed-delete-goes-out-at-once
ears: event
uses: []
cases: [time]
states: []
status: decided
decision: dec.2026-11-14.a-playbook-delete-has-no-undo
questions: [q.obj-lb-playbook-delete-has-no-undo]
examples: [obj-lb-playbook.lb-playbook-archive-delete.x.a-confirmed-delete-goes-out-at-once]
proofs: []
sources:
  - pm:answers.md "no Undo: a confirmed delete goes out at once"
  - fe:clavia/playbooks/deletePlaybook.ts "if (result.action_taken === 'delete') return void toast(`Deleted “${label}”`)"
  - fe:clavia/playbooks/deletePlaybook.ts "}, 0)"
```

The dialog before it is the one check (obj-lb-playbook.lb-playbook-archive-delete.r.delete-asks-first).
The delete still goes through the browser's queue, so a sign out waits for its answer.

#### obj-lb-playbook.lb-playbook-archive-delete.r.the-delete-waits-out-a-6-second-undo · The delete is sent only after 6 seconds with no Undo
**When** the owner confirms Delete, **the system shall** take the playbook off every list and page at once, show "Deleted “<name>”" with Undo for at least 6 seconds (longer while the pointer rests on it), and send the delete only when the 6 seconds pass with no Undo; a tab that is closed or left in that time sends it at once. (Removed 2026-11-14, Atlas LB-599: obj-lb-playbook.lb-playbook-archive-delete.r.a-confirmed-delete-goes-out-at-once.)

```rule
id: obj-lb-playbook.lb-playbook-archive-delete.r.the-delete-waits-out-a-6-second-undo
ears: event
uses: []
cases: [time]
states: []
status: removed
decision: dec.2026-11-02.playbook-delete-and-archive
questions: [q.obj-lb-playbook-delete-undo-window]
examples: [obj-lb-playbook.lb-playbook-archive-delete.x.undo-brings-it-back, obj-lb-playbook.lb-playbook-archive-delete.x.a-closed-tab-still-deletes]
proofs: []
sources:
  - pm:answers.md "keep it: a 6-second Undo kept in the browser; a closed tab still sends the delete"
```

Replaced on 2026-11-14 by obj-lb-playbook.lb-playbook-archive-delete.r.a-confirmed-delete-goes-out-at-once:
Harshal Kotti asked for no Undo (dec.2026-11-14.a-playbook-delete-has-no-undo).

#### obj-lb-playbook.lb-playbook-archive-delete.r.undo-after-the-send-is-too-late · An Undo pressed after the delete was sent changes nothing
**If** the owner presses Undo after the delete has been sent, **then the system shall** change nothing and say "Too late to undo — the delete has already been sent." (Removed 2026-11-14, Atlas LB-599: there is no Undo to press.)

```rule
id: obj-lb-playbook.lb-playbook-archive-delete.r.undo-after-the-send-is-too-late
ears: unwanted
uses: []
cases: [time]
states: []
status: removed
decision: dec.2026-11-14.a-playbook-delete-has-no-undo
questions: []
examples: [obj-lb-playbook.lb-playbook-archive-delete.x.undo-too-late]
proofs: []
sources:
  - pm:answers.md "no Undo: a confirmed delete goes out at once"
```

#### obj-lb-playbook.lb-playbook-archive-delete.r.the-screen-says-what-really-happened · When the delete became an archive, the playbook comes back and the screen says so
**When** the answer says the playbook was archived instead, **the system shall** put the playbook back in the list, as archived, and say "“<name>” was archived, not deleted —" with the number of open contracts that still use it. (A delete no longer becomes an archive — obj-lb-playbook.lb-playbook-archive-delete.r.a-delete-is-unconditional — so this screen behaviour goes with the guard; it is kept as the record of today's code.)

```rule
id: obj-lb-playbook.lb-playbook-archive-delete.r.the-screen-says-what-really-happened
ears: event
uses: []
cases: []
states: [obj-lb-playbook.s.archived]
status: removed
decision: none
questions: []
examples: [obj-lb-playbook.lb-playbook-archive-delete.x.a-used-playbook-is-archived]
proofs: []
sources:
  - pm:answers.md "a delete really deletes only when the playbook was never published and no contract, open or closed, uses it; otherwise it is archived instead"
```

Replaced by obj-lb-playbook.lb-playbook-archive-delete.r.a-delete-is-unconditional: a delete never
becomes an archive, so there is nothing for this toast to say. LB-642 takes the "was archived, not
deleted" toast out of the screen (screen text row
obj-lb-playbook.lb-playbook-archive-delete.t.archived-toast); a refused delete still brings the row
back with the automation's own words (obj-lb-playbook.lb-playbook-archive-delete.r.a-gone-playbook-is-refused).

#### obj-lb-playbook.lb-playbook-archive-delete.r.only-the-owner-deletes · Only the owner may delete a playbook
**If** the person who asks is not the playbook's owner, **then the system shall** refuse, write nothing, and say "Only the owner of this playbook can archive, unarchive or delete it. Nothing was written." (Overruled 2026-11-09: the owner keeps the delete and a Legal Admin now has it on every playbook — obj-lb-playbook.lb-playbook-archive-delete.r.the-owner-or-a-legal-admin-deletes.)

```rule
id: obj-lb-playbook.lb-playbook-archive-delete.r.only-the-owner-deletes
ears: unwanted
uses: [obj-lb-playbook.f.owner-user-id]
cases: [who-may]
states: []
status: removed
decision: none
questions: []
examples: [obj-lb-playbook.lb-playbook-archive-delete.x.a-viewer-cannot-delete]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_5.json "Only the owner of this playbook can archive or unarchive it"
```

Replaced by obj-lb-playbook.lb-playbook-archive-delete.r.the-owner-or-a-legal-admin-deletes. It was
automation version 4's own check, the gap `f.playbook-delete-still-conditioned-and-owner-only`, which
Atlas LB-642 takes out. The example below is kept
as the record of that behaviour.

#### obj-lb-playbook.lb-playbook-archive-delete.r.a-gone-playbook-is-refused · A delete of a playbook that is already gone is refused
**If** the key names no playbook, **then the system shall** write nothing and answer "No playbook found with key <key>"; the screen puts the row back until the list is read again, and says the delete failed.

```rule
id: obj-lb-playbook.lb-playbook-archive-delete.r.a-gone-playbook-is-refused
ears: unwanted
uses: []
cases: [not-found, same-time]
states: []
status: today
decision: none
questions: []
examples: [obj-lb-playbook.lb-playbook-archive-delete.x.two-tabs-delete-at-once]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_29.json "No playbook found with key"
  - fe:clavia/playbooks/deletePlaybook.ts "could not be deleted."
```

The automation also refuses a blank key ("playbook_key is required") and an unknown job ("action must
be one of archive, delete, unarchive"). The screens never send either.

#### obj-lb-playbook.lb-playbook-archive-delete.r.a-real-delete-writes-one-history-row · A real delete writes one history row of ids
**When** a playbook is really deleted, **the system shall** write one history row of kind kind.playbook-history.deleted that holds who deleted it, as a platform user id, which playbook, by its key, and when, and copies no name or email.

```rule
id: obj-lb-playbook.lb-playbook-archive-delete.r.a-real-delete-writes-one-history-row
ears: event
uses: [obj-lb-playbook.f.playbook-key]
cases: [history]
states: []
status: decided
decision: dec.2026-11-30.playbook-history-rows-live-in-their-own-object
questions: [q.obj-lb-playbook-what-delete-erases]
examples: [obj-lb-playbook.lb-playbook-archive-delete.x.a-never-used-draft-goes]
proofs: []
sources:
  - pm:answers.md "writes one history row of who deleted which playbook and when, keeping ids and not personal values"
  - be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_29.json "Write one deleted history row of ids (LB-1358)"
```

On a real delete, once the playbook row is gone, `LB | playbook.archive` adds a deleted row to
OBJ_lb_playbook_history (built 2026-11-30); the delete still succeeds when that one write fails
(dec.2026-11-30.playbook-history-rows-live-in-their-own-object). A
delete that became an archive writes no history row. How long the row is kept is
obj-lb-playbook.history.playbook-events.

#### obj-lb-playbook.lb-playbook-archive-delete.r.a-failed-step-stops-the-run · A step that fails stops the run, and pressing Delete again finishes it
**If** a step of a real delete fails, **then the system shall** stop there, leave gone what it already removed, put the playbook back on screen and say why, in the failure's own words or else that it could not be deleted; pressing Delete again finishes the job.

```rule
id: obj-lb-playbook.lb-playbook-archive-delete.r.a-failed-step-stops-the-run
ears: unwanted
uses: []
cases: [part-done, call-fails]
states: [obj-lb-playbook.s.draft, obj-lb-playbook.s.live, obj-lb-playbook.s.archived]
status: decided
decision: dec.2026-11-02.playbook-delete-and-archive
questions: [q.obj-lb-playbook-delete-half-done]
examples: [obj-lb-playbook.lb-playbook-archive-delete.x.the-version-step-fails]
proofs: []
sources:
  - pm:answers.md "a retry finishes it: the playbook row comes back, and pressing Delete again finishes the job"
  - be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_29.json "Remove a page of its clause rows"
  - be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_29.json "Delete again to finish."
  - fe:clavia/playbooks/deletePlaybook.ts "showPlaybook(key)"
```

Today each step stops the run on an error, and the three deletes are not one transaction. So a
failure after the clause step leaves a draft with no clauses, and its version rows, until the next
Delete.

#### obj-lb-playbook.lb-playbook-archive-delete.r.a-save-after-a-real-delete-is-refused · A save from a screen still open on a really deleted playbook is refused
**If** an editor's sheet, or the owner's second tab, saves typing after the playbook was really deleted, **then the system shall** refuse the save, write no clause row and no playbook row, keep the typing on that screen, and say the playbook was deleted.

```rule
id: obj-lb-playbook.lb-playbook-archive-delete.r.a-save-after-a-real-delete-is-refused
ears: unwanted
uses: [obj-lb-playbook-clause.f.playbook]
cases: [changed-while-open, link]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.obj-lb-playbook-save-after-a-real-delete]
examples: [obj-lb-playbook.lb-playbook-archive-delete.x.a-second-tab-types-after-the-delete]
proofs: []
sources:
  - pm:answers.md "yes, use the recommended option for each of the small two-way questions of part-2-playbooks"
  - fe:clavia/playbooks/usePlaybookEditor.ts "const result = await edit(editOpInput(key, op))"
```

Today `LB | playbook.edit` finds no playbook with that key and writes nothing, and the sheet keeps the
typing and shows the automation's words (fe:clavia/playbooks/usePlaybookEditor.ts "noteSaveError(failureMessage(failure, 'This change could not be saved.'))");
it used to make a new clause row naming a playbook that is gone (f.playbook-save-after-delete-writes-an-orphan-clause). It is the twin of
obj-lb-playbook.lb-playbook-restore-version.r.an-edit-to-a-removed-clause-is-refused.

## 3. Examples

```example
id: obj-lb-playbook.lb-playbook-archive-delete.x.a-never-used-draft-goes
rules: [obj-lb-playbook.lb-playbook-archive-delete.r.a-real-delete-takes-clauses-and-versions, obj-lb-playbook.lb-playbook-archive-delete.r.a-real-delete-writes-one-history-row]
case: cascade
states: [obj-lb-playbook.s.draft]
given:
  - Ana owns the draft "Vendor MSA", never published, with 12 clauses and one version row from a copy
  - no contract names "Vendor MSA"
when: Ana chooses Delete, confirms, and waits 6 seconds
then:
  - the playbook row, its 12 clause rows and its version row are gone
  - one history row of kind deleted holds Ana's user id, the key of "Vendor MSA" and the time, and no name
  - read back: the Playbooks list, read again, has no "Vendor MSA", and `/playbooks/<its key>` says "This playbook no longer exists."
proof: none
```

```example
id: obj-lb-playbook.lb-playbook-archive-delete.x.a-used-playbook-is-archived
rules: [obj-lb-playbook.lb-playbook-archive-delete.r.a-used-or-published-playbook-is-archived-instead, obj-lb-playbook.lb-playbook-archive-delete.r.the-screen-says-what-really-happened]
case: bad-state
states: [obj-lb-playbook.s.live]
given:
  - Ana owns "NDA", published as v2
  - one closed contract and one contract at status progress name "NDA"
when: Ana deletes "NDA" and the 6 seconds pass
then:
  - "NDA" is archived; its clauses and versions stay
  - the toast says "“NDA” was archived, not deleted — 1 open contract still uses it."
  - read back: the Playbooks list, read again, shows "NDA" with status Archived
proof: none
```

```example
id: obj-lb-playbook.lb-playbook-archive-delete.x.an-admin-deletes-a-published-playbook
rules: [obj-lb-playbook.lb-playbook-archive-delete.r.a-delete-is-unconditional, obj-lb-playbook.lb-playbook-archive-delete.r.the-owner-or-a-legal-admin-deletes]
case: cascade
states: [obj-lb-playbook.s.live]
given:
  - Ana owns "NDA", published as v2, with 8 clauses and 2 version rows
  - one closed contract and one contract at status progress name "NDA"
  - Priya is a Legal Admin and is not its owner
when: Priya chooses Delete on "NDA", confirms, and the 6 seconds pass
then:
  - the playbook row, its 8 clause rows and its 2 version rows are gone, nothing is archived, and one history row of ids is written
  - read back: the Playbooks list, read again, has no "NDA"
proof: none
```

```example
id: obj-lb-playbook.lb-playbook-archive-delete.x.a-lawyer-who-is-not-the-owner-cannot-delete
rules: [obj-lb-playbook.lb-playbook-archive-delete.r.the-owner-or-a-legal-admin-deletes]
case: who-may
states: [obj-lb-playbook.s.live]
given:
  - Ana owns "Vendor MSA", published to the workspace
  - Ben holds the Legal access side role, is not an Admin, and is not its owner
when: Ben calls the archive automation with the job delete for "Vendor MSA", going round the screens
then:
  - the call is refused, and nothing is written
  - "Vendor MSA" is unchanged
proof: none
```

```example
id: obj-lb-playbook.lb-playbook-archive-delete.x.a-second-tab-types-after-the-delete
rules: [obj-lb-playbook.lb-playbook-archive-delete.r.a-save-after-a-real-delete-is-refused]
case: changed-while-open
states: [obj-lb-playbook.s.draft]
given:
  - Ana has the never-used draft "Old NDA" open in two tabs
when: Ana deletes it in the first tab, and 10 seconds later types a new clause in the second tab
then:
  - the save is refused, the typing stays on the second tab, and it says the playbook was deleted
  - read back: no clause row names "Old NDA", and the Playbooks list has no "Old NDA"
proof: none
```

```example
id: obj-lb-playbook.lb-playbook-archive-delete.x.cancel-keeps-it
rules: [obj-lb-playbook.lb-playbook-archive-delete.r.delete-asks-first]
case: confirm
states: [obj-lb-playbook.s.draft]
given:
  - Ana owns the draft "Vendor MSA"
when: Ana chooses Delete in its title menu, then presses Cancel in "Delete Playbook"
then:
  - nothing is sent and nothing changes
  - read back: "Vendor MSA" is still in the Playbooks list
proof: none
```

```example
id: obj-lb-playbook.lb-playbook-archive-delete.x.a-confirmed-delete-goes-out-at-once
rules: [obj-lb-playbook.lb-playbook-archive-delete.r.a-confirmed-delete-goes-out-at-once]
case: time
states: [obj-lb-playbook.s.live]
given:
  - Ana owns the published playbook "Vendor MSA"
when: Ana chooses Delete on its row and confirms in the dialog
then:
  - the row leaves the list, and the delete is sent at once
  - the screen says "Deleted “Vendor MSA”" with no Undo
  - read back: the Playbooks list, read again under any status, Archived included, has no "Vendor MSA"
proof: none
```

```example
id: obj-lb-playbook.lb-playbook-archive-delete.x.undo-brings-it-back
rules: [obj-lb-playbook.lb-playbook-archive-delete.r.the-delete-waits-out-a-6-second-undo]
case: time
states: [obj-lb-playbook.s.draft]
given:
  - Ana owns the draft "Vendor MSA" and has it open over the list
when: Ana confirms Delete, and presses Undo 3 seconds later
then:
  - the page closes to the list at once, and "Deleted “Vendor MSA”" shows with Undo
  - after Undo the playbook page opens again, and nothing was sent to the server
  - read back: the Playbooks list, read again, still has "Vendor MSA" as a draft
proof: none
```

```example
id: obj-lb-playbook.lb-playbook-archive-delete.x.a-closed-tab-still-deletes
rules: [obj-lb-playbook.lb-playbook-archive-delete.r.the-delete-waits-out-a-6-second-undo]
case: time
states: [obj-lb-playbook.s.draft]
given:
  - Ana owns the draft "Old NDA", never published and unused
when: Ana confirms Delete and closes the tab 2 seconds later
then:
  - the delete is sent as the tab closes
  - read back: on a new tab, the Playbooks list has no "Old NDA"
proof: none
```

```example
id: obj-lb-playbook.lb-playbook-archive-delete.x.undo-too-late
rules: [obj-lb-playbook.lb-playbook-archive-delete.r.undo-after-the-send-is-too-late]
case: time
states: [obj-lb-playbook.s.draft]
given:
  - Ana confirmed Delete of "Old NDA" 6 seconds ago, and the delete has been sent
when: Ana presses Undo on a toast still on screen
then:
  - the screen says "Too late to undo — the delete has already been sent."
  - "Old NDA" does not come back
proof: none
```

History, kept with the removed rule only-the-owner-deletes: under the decided rule obj-lb-playbook.lb-playbook-archive-delete.r.only-a-legal-admin-deletes, Priya, a Legal Admin, deletes the playbook and Ana, its owner, may not. Today's automation still turns Priya away with the words below, which is the gap.

```example
id: obj-lb-playbook.lb-playbook-archive-delete.x.a-viewer-cannot-delete
rules: [obj-lb-playbook.lb-playbook-archive-delete.r.only-the-owner-deletes]
case: who-may
states: [obj-lb-playbook.s.draft]
given:
  - Ana owns the draft "Vendor MSA"
  - Priya is a Legal Admin and is not the owner
when: Priya calls the archive automation with the job delete for "Vendor MSA", going round the screens
then:
  - the call is refused with "Only the owner of this playbook can archive, unarchive or delete it. Nothing was written."
  - "Vendor MSA" is unchanged
proof: none
```

```example
id: obj-lb-playbook.lb-playbook-archive-delete.x.two-tabs-delete-at-once
rules: [obj-lb-playbook.lb-playbook-archive-delete.r.a-gone-playbook-is-refused]
case: same-time
states: [obj-lb-playbook.s.draft]
given:
  - Ana has the Playbooks list open in two tabs, and "Old NDA" is a never-used draft
when: Ana deletes "Old NDA" in both tabs, one second apart, and both 6 second windows pass
then:
  - the first delete removes it
  - the second is refused, and its tab shows the automation's own words, "No playbook found with key <its key>"
  - the row shows again in the second tab until the list is read again, then it is gone
proof: none
```

```example
id: obj-lb-playbook.lb-playbook-archive-delete.x.the-version-step-fails
rules: [obj-lb-playbook.lb-playbook-archive-delete.r.a-failed-step-stops-the-run]
case: part-done
states: [obj-lb-playbook.s.draft]
given:
  - Ana's draft "Old NDA" has 5 clauses and one version row, and is never published and unused
when: the delete runs and the version step fails
then:
  - the 5 clause rows are gone, and the version row and the playbook row stay
  - the screen puts "Old NDA" back and says "“Old NDA” could not be deleted."
  - Ana presses Delete again, and this time the version row and the playbook row are removed
  - read back: the Playbooks list, read again, has no "Old NDA"
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| obj-lb-playbook.lb-playbook-archive-delete~obj-lb-playbook-clause.l.playbook | obj-lb-playbook-clause.l.playbook | cascade | every clause row of the playbook is removed, before the playbook row | obj-lb-playbook.lb-playbook-archive-delete.r.a-real-delete-takes-clauses-and-versions | decided | see obj-lb-playbook.lb-playbook-archive-delete.r.a-real-delete-takes-clauses-and-versions |
| obj-lb-playbook.lb-playbook-archive-delete~obj-lb-playbook-version.l.playbook | obj-lb-playbook-version.l.playbook | cascade | every version row of the playbook is removed, before the playbook row | obj-lb-playbook.lb-playbook-archive-delete.r.a-real-delete-takes-clauses-and-versions | decided | see obj-lb-playbook.lb-playbook-archive-delete.r.a-real-delete-takes-clauses-and-versions |
| obj-lb-playbook.lb-playbook-archive-delete~legal-request.l.playbook | legal-request.l.playbook | keep | a request keeps the playbook id it holds, and a screen that shows it shows the plain deleted state. No request run writes this id today, so every request holds none | conv.deleted-link.r.a-deleted-link-reads-as-deleted | decided | see conv.deleted-link.r.a-deleted-link-reads-as-deleted |
| obj-lb-playbook.lb-playbook-archive-delete~canvas.l.playbook | canvas.l.playbook | keep | a canvas open on the playbook keeps its key; the panel reads it again and says "This playbook no longer exists." | canvas.r.the-frame-never-checks-what-it-points-at | today | see canvas.r.the-frame-never-checks-what-it-points-at |
| obj-lb-playbook.lb-playbook-archive-delete~chat-thread.l.playbook | chat-thread.l.playbook | keep | the playbook's chat keeps its address, `pb-ses-<key>`; it still opens, with no playbook beside it, and brings nothing in for a playbook that is gone | conv.deleted-link.r.a-deleted-link-reads-as-deleted | decided | see conv.deleted-link.r.a-deleted-link-reads-as-deleted |
| obj-lb-playbook.lb-playbook-archive-delete~obj-lb-contract-review-clause.l.playbook-clause | obj-lb-contract-review-clause.l.playbook-clause | keep | the review clause row stays (it is part-7's record) and keeps the clause key it holds; the delete erases that clause and the version the review pinned anyway, copies no snapshot onto the review, and is not refused for it; where the review names the playbook, version or clause it reads as deleted | obj-lb-playbook.lb-playbook-archive-delete.r.a-pinned-reviews-reference-after-a-delete | decided | see obj-lb-playbook.lb-playbook-archive-delete.r.a-pinned-reviews-reference-after-a-delete |

## 5. People part way through
None: a playbook has no part-way state (obj-lb-playbook, section 4). A contract under review pins a
published version, and since 2026-11-09 a delete erases the version rows too, published or not
(obj-lb-playbook.lb-playbook-archive-delete.r.a-delete-is-unconditional). A review already under way
keeps its own rows and gets nothing back: no snapshot is copied onto it, and its names of the
playbook read as deleted
(obj-lb-playbook.lb-playbook-archive-delete.r.a-pinned-reviews-reference-after-a-delete).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| obj-lb-playbook.lb-playbook-archive-delete.k.same-time | same-time | obj-lb-playbook.lb-playbook-archive-delete.x.two-tabs-delete-at-once |
| obj-lb-playbook.lb-playbook-archive-delete.k.copy | copy | n/a: a copy made before the delete is its own playbook, with its own key, and the delete never reads it |
| obj-lb-playbook.lb-playbook-archive-delete.k.outside | outside | n/a: nothing leaves Legal Brain; the agent's own playbook is not touched |
| obj-lb-playbook.lb-playbook-archive-delete.k.who-may | who-may | obj-lb-playbook.lb-playbook-archive-delete.r.the-owner-or-a-legal-admin-deletes |
| obj-lb-playbook.lb-playbook-archive-delete.k.time | time | obj-lb-playbook.lb-playbook-archive-delete.r.the-delete-waits-out-a-6-second-undo |
| obj-lb-playbook.lb-playbook-archive-delete.k.part-done | part-done | obj-lb-playbook.lb-playbook-archive-delete.r.a-failed-step-stops-the-run |
| obj-lb-playbook.lb-playbook-archive-delete.k.call-fails | call-fails | obj-lb-playbook.lb-playbook-archive-delete.x.the-version-step-fails |
| obj-lb-playbook.lb-playbook-archive-delete.k.changed-while-open | changed-while-open | obj-lb-playbook.lb-playbook-archive-delete.r.a-save-after-a-real-delete-is-refused |
| obj-lb-playbook.lb-playbook-archive-delete.k.empty-input | empty-input | obj-lb-playbook.lb-playbook-archive-delete.r.a-gone-playbook-is-refused |
| obj-lb-playbook.lb-playbook-archive-delete.k.deleted-link | deleted-link | obj-lb-playbook.lb-playbook-archive-delete.r.a-gone-playbook-is-refused |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| obj-lb-playbook.lb-playbook-archive-delete.t.confirm | screen.confirm-delete-playbook.delete | This will permanently delete “<name>” with its clauses and versions, even if it was published or a contract uses it. | the delete is complete, with no condition, versions included, and nothing is archived instead; the dialog no longer says it is archived instead | obj-lb-playbook.lb-playbook-archive-delete.r.a-delete-is-unconditional | yes |
| obj-lb-playbook.lb-playbook-archive-delete.t.deleted-toast | screen.confirm-delete-playbook.delete | Deleted “<name>” | shown only once the answer says the playbook was deleted, with no Undo | obj-lb-playbook.lb-playbook-archive-delete.r.a-confirmed-delete-goes-out-at-once | yes |
| obj-lb-playbook.lb-playbook-archive-delete.t.archived-toast | screen.confirm-delete-playbook.delete | n/a: no words; LB-642 takes out the toast “<name>” was archived, not deleted | a delete never becomes an archive any more, so no screen says it did; a refused delete brings the row back with the automation's own words | obj-lb-playbook.lb-playbook-archive-delete.r.a-delete-is-unconditional | yes |
| obj-lb-playbook.lb-playbook-archive-delete.t.list-item | screen.playbooks-list-screen.delete | Delete | asks first, then deletes at once, with no Undo, as the title menu's Delete does; on the row for the owner and for a legal admin, and for nobody else | obj-lb-playbook.lb-playbook-archive-delete.r.the-owner-or-a-legal-admin-deletes | yes |

## 8. Open questions

```question
id: q.obj-lb-playbook-a-legal-admin-deletes-and-archives-completely
blocks: [obj-lb-playbook.lb-playbook-archive-delete.r.a-delete-is-unconditional, obj-lb-playbook.lb-playbook-archive-delete.r.the-owner-or-a-legal-admin-deletes, obj-lb-playbook.lb-playbook-archive-archive.r.the-owner-or-a-legal-admin-archives, obj-lb-playbook.lb-playbook-archive-unarchive.r.the-owner-or-a-legal-admin-restores]
ask: Who may delete and archive a playbook, and when is a delete real? Today delete and archive are the owner's alone, and a delete is real only when the playbook was never published and no contract uses it, else it archives instead.
options: [keep today's rule: owner only, and the delete softens into an archive; the owner and a Legal Admin, and every delete is complete, without any condition]
recommended: the owner and a Legal Admin, and every delete is complete, without any condition
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: the second option — pm:answers.md "completely and without any condition". Her words: "a legal admin can delete and archive playbook completely , change this in prd", then "without any ccondition" (pm:request-2026-11-09-admin-deletes-playbooks.md). This overrides the actor and the guard halves of dec.2026-11-02.playbook-delete-and-archive; dec.2026-10-27.pm-is-the-reference carries it
```

```question
id: q.obj-lb-playbook-a-deleted-playbooks-pinned-reviews
blocks: [obj-lb-playbook.lb-playbook-archive-delete.r.a-pinned-reviews-reference-after-a-delete]
ask: A delete is now complete and without condition, so it erases the version rows a contract review pinned, and the review's clauses name clause keys that are gone. What does a review that pinned a deleted playbook's version show afterwards?
options: [copy the pinned version's snapshot onto the review when the playbook is deleted, so the review goes on reading its wording; the review keeps its gradings and shows the playbook, its version and its clause wordings as deleted]
recommended: copy the pinned version's snapshot onto the review when the playbook is deleted, so the review goes on reading its wording
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: neither option as written — pm:answers.md "there is no contract playbook relation to be established". Harshal Kotti, 2026-11-13, for Atlas LB-642: a confirmed delete erases the playbook, its clause rows and its version rows whatever contracts or reviews name it, and nothing is archived, kept or blocked for them; no snapshot is copied. dec.2026-11-13.a-playbook-delete-keeps-nothing-for-reviews carries it
```

```question
id: q.obj-lb-playbook-who-deletes-confirmed
blocks: [obj-lb-playbook.lb-playbook-archive-delete.r.the-owner-or-a-legal-admin-deletes]
ask: Who may delete a playbook: only its owner and a legal admin, or more people? And which admin: the Legal-team Admin, or any admin of the tenant?
options: [only the owner, or a legal admin (on the Legal team, holding the Admin role); nobody else (recommended) | the owner, a legal admin, and any lawyer who may edit the playbook | the owner and any admin of the tenant]
recommended: only the owner, or a legal admin (on the Legal team, holding the Admin role); nobody else (recommended)
default_if_no_answer: wait
door: one-way
level: main
who: Harshal Kotti
status: answered
answer: the first option — pm:answers.md "only the playbook's owner, or a legal admin (on the Legal team and holding the Teams by Roles Admin role), may delete a playbook; nobody else". It confirms the 2026-11-09 answer. dec.2026-11-13.a-playbook-delete-keeps-nothing-for-reviews carries it
```

```question
id: q.obj-lb-playbook-when-delete-is-real
blocks: [obj-lb-playbook.lb-playbook-archive-delete.r.a-used-or-published-playbook-is-archived-instead, obj-lb-playbook.c.delete-is-real]
ask: When may a delete really remove a playbook?
options: [today's rule: only when it was never published and no contract, open or closed, uses it; otherwise archive it (recommended); only when no open contract uses it; always]
recommended: today's rule: only when it was never published and no contract, open or closed, uses it; otherwise archive it (recommended)
default_if_no_answer: wait
door: one-way
who: the PM, Saumya Pandey
status: answered
answer: the first option — pm:answers.md "today's rule: a delete really deletes only when the playbook was never published and no contract, open or closed, uses it". dec.2026-11-02.playbook-delete-and-archive carried it. Superseded on 2026-11-09 — the PM removed every condition (q.obj-lb-playbook-a-legal-admin-deletes-and-archives-completely), and the ruled behaviour now lives on obj-lb-playbook.lb-playbook-archive-delete.r.a-delete-is-unconditional
```

```question
id: q.obj-lb-playbook-what-delete-erases
blocks: [obj-lb-playbook.lb-playbook-archive-delete.r.a-real-delete-takes-clauses-and-versions, obj-lb-playbook.lb-playbook-archive-delete.r.a-real-delete-writes-one-history-row]
ask: What does a real delete erase, and what does it keep?
options: [erase the playbook, its clauses and its versions, and write one history row of ids (recommended); erase everything and keep no trace]
recommended: erase the playbook, its clauses and its versions, and write one history row of ids (recommended)
default_if_no_answer: wait
door: one-way
who: the PM, Saumya Pandey
status: answered
answer: the first option — pm:answers.md "a real delete erases the playbook, its clause rows and its version rows, and writes one history row of who deleted which playbook and when". dec.2026-11-02.playbook-delete-and-archive carries it
```

```question
id: q.obj-lb-playbook-delete-has-no-undo
blocks: [obj-lb-playbook.lb-playbook-archive-delete.r.a-confirmed-delete-goes-out-at-once]
ask: The dialog already asks before a delete. Keep the 6-second Undo after it, or send the delete at once?
options: [no Undo: a confirmed delete goes out at once (recommended); keep the 6-second Undo]
recommended: no Undo: a confirmed delete goes out at once (recommended)
default_if_no_answer: wait
door: one-way
who: the PM; Harshal Kotti answered for Atlas LB-599
status: answered
answer: the first option — pm:answers.md "no Undo: a confirmed delete goes out at once". dec.2026-11-14.a-playbook-delete-has-no-undo carries it
```

```question
id: q.obj-lb-playbook-delete-undo-window
blocks: [obj-lb-playbook.lb-playbook-archive-delete.r.the-delete-waits-out-a-6-second-undo]
ask: Keep the 6-second Undo that lives only in the browser, so a closed tab still sends the delete?
options: [keep it (recommended); hold the delete on the server so any device can undo it]
recommended: keep it (recommended)
default_if_no_answer: wait
door: one-way
who: the PM, Saumya Pandey
status: answered
answer: the first option — pm:answers.md "keep it: a 6-second Undo kept in the browser; a closed tab still sends the delete". dec.2026-11-02.playbook-delete-and-archive carries it
```

```question
id: q.obj-lb-playbook-delete-half-done
blocks: [obj-lb-playbook.lb-playbook-archive-delete.r.a-failed-step-stops-the-run]
ask: A real delete removes the clauses, then the versions, then the playbook, and the platform has no transaction across them. If a later step fails, the clauses are already gone for good and the draft stays, empty. Is that acceptable?
options: [accept it: the draft comes back, and pressing Delete again finishes the job (recommended); check the rows are gone again after each step and say which are left; remove the playbook row first, so a failure leaves only rows nobody can reach]
recommended: accept it: the draft comes back, and pressing Delete again finishes the job (recommended)
default_if_no_answer: wait
door: one-way
who: the PM, Saumya Pandey
status: answered
answer: the first option — pm:answers.md "a retry finishes it: the playbook row comes back, and pressing Delete again finishes the job". dec.2026-11-02.playbook-delete-and-archive carries it
```

```question
id: q.obj-lb-playbook-save-after-a-real-delete
blocks: [obj-lb-playbook.lb-playbook-archive-delete.r.a-save-after-a-real-delete-is-refused]
ask: A screen still open on a playbook saves typing after a real delete. Today that writes a clause row for a playbook that is gone. What should happen?
options: [refuse the save, keep the typing on screen, and say the playbook was deleted (recommended); bring the playbook back with the new clause]
recommended: refuse the save, keep the typing on screen, and say the playbook was deleted (recommended)
default_if_no_answer: refuse the save, keep the typing on screen, and say the playbook was deleted (recommended)
door: two-way
who: the PM, Saumya Pandey
status: answered
answer: the recommended option — pm:answers.md "yes, use the recommended option for each of the small two-way questions of part-2-playbooks". Decided by Saumya Pandey (delegated in chat 2026-11-02); step: recommended. dec.2026-10-27.pm-is-the-reference carries it
```
