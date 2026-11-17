---
who: Apoorva Ankit
date: 2026-11-17
kind: request
part: part-2-playbooks
source: said in chat, reading back the book's own account of who may do what in Playbooks
---

# Request: a Legal Admin does everything on every playbook; archive and delete are theirs alone; Legal and Non-Legal are teams, not roles

The PM's words, as given, after being shown the book's Playbooks access table:

Legal admin can do all the ctions see edit create a playbook or see edit a playbook of anyone else all playbooks are shown to legal admins can publish as well , legal seniors are correct , archive or delete only a legal admin can do

and there is no legal role some features hsve legal role as well as some have non leal role there legal and non legal teams

## The plain reading

Four things, three about what an Admin may do and one about the words the book uses.

1. **An Admin on the Legal team does everything, on every playbook.** See it, edit it, create one,
   publish it — on their own and on anybody else's, in every state. There is no reading-only Admin:
   where the book had an Admin seeing every playbook but only reading it unless they were also an
   editor, the Admin is now an editor of every playbook.
2. **Archive and delete belong to an Admin alone.** Not to the owner. A Senior or a Junior who owns
   a playbook cannot archive or delete it; they ask an Admin.
3. **Senior is right as written.** Creating, editing their own and the ones whose chat they may
   open, publishing their own, seeing what is shared with them: she read the table and confirmed
   that row.
4. **Legal and Non-Legal are teams, not roles.** There is no such thing as "a Legal role". A person
   is on the Legal team or the Non-Legal team, and holds Admin, Senior or Junior within it. A
   feature is open to a team, and within the team by role. The book's own words — "the person holds
   a Legal role: Admin, Senior or Junior" — are the wrong way round and are corrected.

## What this overrules

Two of her own earlier answers, both named here so the turn-over is on the record.

- **The reading-only Admin, of 2026-11-02.** "yes, drafts too: an admin sees every playbook, draft
  or live, read only unless they are also an editor". Half of that stands — an Admin still sees
  every playbook — and half goes: the Admin now edits every playbook.
- **The owner's own archive and delete, of 2026-11-09.** "the owner of a playbook has archive and
  delete on their own, and an Admin on the Legal team has them on every playbook". The Admin's half
  stands; the owner's half goes. This is the second time the archive and delete rights have been
  turned over in eight days, and the developers have not finished the first turn yet: the deployed
  automation still refuses everyone but the owner (`f.playbook-delete-still-conditioned-and-owner-only`)
  and the title menu still offers Archive and Delete to the owner alone
  (`f.playbook-row-menu-delete-owner-only`). What gets built is now the opposite of what is deployed:
  the owner loses them and the Admin gains them.

It also closes q.playbook-sharing-who-publishes, where her earlier answer was "owner only" — an
Admin may now publish anyone's playbook.

## What she did not say

- **The Junior.** She confirmed the Senior row by name and said nothing about the Junior, and the
  book has treated them identically in Playbooks throughout — both create, both edit their own and
  their chats', both publish their own. Nothing here changes the Junior, but her confirmation does
  not cover it either. Asked as q.obj-lb-playbook-whether-a-junior-matches-a-senior.
- **Change owner.** It is an Admin's alone today, and nothing she said touches it. It stays as it is.
- **Whether a Non-Legal Admin is an Admin for this purpose.** Her words say "legal admin"
  throughout, and the book's Admin case has always meant Admin *on the Legal team*, so an Admin on
  the Non-Legal team is an ordinary Non-Legal person here: they may view and download what is
  shared with them and nothing more. She did not say it in so many words, but she did not open it
  either, and her own correction — that the team is the outer thing and the role the inner — points
  the same way.
- **Whether the owner is told.** An Admin can now delete a playbook its owner is working on, and
  nothing in the book tells the owner it has gone. That was already true of the Admin's half of the
  9 Nov ruling and is not opened here.
- **The rest of the book's "Legal role" wording.** Her correction is about the words wherever they
  appear, but only the Playbooks pages are reworded here; `prd/proofs.md`, `prd/journeys.md`,
  `prd/CHANGES.md` and the name of dec.2026-11-14.repository-access-follows-source-and-share-not-every-legal-role
  still say "Legal role" and are left for a sweep of their own rather than mixed into this change.

## Said again, of the whole book, later the same day

The Intake permissions were read back to her and she repeated the correction, with nothing about
Playbooks in it this time:

again there is no legal role here we have legal teams and non legal teams only and under that we have admin senior junior

So the reach is the book, not Playbooks: two teams, three roles inside each, six kinds of person.
Carried as legal-request.r.a-person-is-one-team-and-one-role, with the model restated on
[actors.md](../../prd/part-0-front/actors.md) and the three actors named there as shorthands for
cells of the grid.

**What this uncovered, which is not a wording matter.** The deployed app holds a Legal *team* and a
platform app *role* also named Legal, and they are separate memberships — the code says in its own
comment that a user can hold the role off the team. Four gates read the role rather than the team:
Open in Word, a document's Delete, New Playbook and the contract Review screen's controls. So a
person on no team at all can delete a document while reading requests through the requester's view,
and a Senior on the Legal team without that role cannot. Under her ruling that cannot stand, but
which way each gate moves is hers to say: asked as
q.legal-request-whether-the-role-gated-actions-move-to-the-team, with the plain reading — all four
move to the team — as the recommendation and nothing defaulted.

**What she did not say here.** Whether the app role is kept at all once the gates move, and whether
anybody manages it from the Settings page. Nothing is written for either.

