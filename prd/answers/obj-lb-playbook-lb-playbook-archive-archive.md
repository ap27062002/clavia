---
id: book.answer-obj-lb-playbook-lb-playbook-archive-archive
kind: generated
title: What happens when someone does this: Archive a playbook on purpose, so reviews stop using it
status: generated
---

# What happens when: Archive a playbook on purpose, so reviews stop using it

Action `obj-lb-playbook.lb-playbook-archive-archive`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md](../part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`).
- **Started from:** "Archive, and Archiving… while it runs" on Playbook header and title menu (the title menu, on a playbook that is not archived; for a Legal Admin alone, its owner included among those not offered it (obj-lb-playbook.lb-playbook-archive-archive.r.only-a-legal-admin-archives, decided 2026-11-17)).
- **Where the code starts it:** `screen.playbook-artifact.archive`.
- **Its own rules:** 8 (5 decided, 2 removed, 1 today).
- **Linked things it reaches:** 11 rows. **People part way through:** 0 rows.
- **At a glance:** canvas.l.playbook → keep; chat-thread.l.playbook → keep; legal-request.l.playbook → keep; obj-lb-contract-review-clause.l.playbook-clause → keep; obj-lb-playbook-clause.l.playbook → keep; obj-lb-playbook-version.l.playbook → keep; canvas.l.playbook → keep; chat-thread.l.playbook → keep; legal-request.l.playbook → keep; obj-lb-playbook-clause.l.playbook → keep; obj-lb-playbook-version.l.playbook → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

Archive sits in the playbook's title menu. Until 2026-11-09 it was the owner's; from then it was the
owner's and an Admin's on any playbook; and since 2026-11-17 it is an Admin's alone, its owner
included among those refused
(obj-lb-playbook.lb-playbook-archive-archive.r.only-a-legal-admin-archives). The playbook's
status becomes archived, and nothing else on it changes. Reviews stop using it, and it can be
restored to a draft (obj-lb-playbook.lb-playbook-archive-unarchive).

**The title menu starts it (LB-303).** A Legal Admin's title menu offers Archive on a playbook that is
not archived, and the owner's does not unless they are a Legal Admin
(fe:clavia/playbooks/playbookTitleMenu.ts "Archive, on a playbook that is not archived, for a Legal Admin ALONE"), which
calls the job `archive` of `LB | playbook.archive`
(fe:clavia/artifact/viewers/PlaybookArtifact.tsx "await archive({ playbookKey: pb.id, action: 'archive' })").
The screens read who may archive through `mayArchiveOrDeletePlaybook`
(fe:data/playbookAccess.ts "export function mayArchiveOrDeletePlaybook(me: Viewer): boolean {"). Until 2026-11-09
a playbook also became archived when a delete could not be real; the PM removed that guard, so a
delete never archives any more
(obj-lb-playbook.lb-playbook-archive-delete.r.a-delete-is-unconditional).

(from [part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md](../part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md))

## 2. Rules it follows

#### obj-lb-playbook.lb-playbook-archive-archive.r.archive-keeps-clauses-and-versions · Archiving changes only the status; clauses and versions stay
**When** a playbook is archived, **the system shall** set its status to archived and stamp its last change, and shall leave its clauses, its versions, its published version, its link name and who can view it as they were.
- Status: decided; answered: q.obj-lb-playbook-archive-control.
- Example obj-lb-playbook.lb-playbook-archive-archive.x.ana-archives-vendor-msa: Given Ana owns "Vendor MSA", published as v3 to the workspace, with 12 clauses and link name vendor-msa-a1b2c3; Lena is a Legal Admin and does not own it. When Lena opens its title menu and chooses Archive. Then its status is archived; its 12 clauses, its 3 versions, its published version 3, its link name and its audience are unchanged; read back: the Playbooks list, read again, shows "Vendor MSA" as Archived, and the Archived status filter lists it.

#### obj-lb-playbook.lb-playbook-archive-archive.r.reviews-stop-using-an-archived-playbook · A new review never picks an archived playbook
**While** a playbook is archived, **the system shall** leave it out when a contract review picks a playbook, by hand or by type, and shall leave it out of the agent's playbook tools.
- Status: decided; answered: q.obj-lb-playbook-archive-control.
- Example obj-lb-playbook.lb-playbook-archive-archive.x.a-new-review-skips-it: Given "Vendor MSA" is archived, and it was the only playbook whose applies_to holds contract_review. When a new contract review asks the match to pick a playbook by type. Then "Vendor MSA" is not picked; the agent's playbook tools do not return "Vendor MSA"; read back: the contract's review shows no playbook picked.

#### obj-lb-playbook.lb-playbook-archive-archive.r.a-review-under-way-keeps-its-version · A review already started finishes against the version it pinned
**While** a contract's review already uses a playbook that is then archived, **the system shall** let that review finish against the version it pinned, and change nothing on the contract or its review clauses.
- Status: decided; answered: q.obj-lb-playbook-archive-reviews-under-way.
- Example obj-lb-playbook.lb-playbook-archive-archive.x.a-review-under-way: Given a contract is under review against "Vendor MSA" version 3, with 4 of 12 clauses decided. When Ana archives "Vendor MSA". Then the review goes on against version 3, and its 4 decisions stay; read back: the contract's review, opened again, still shows version 3 and its 4 decisions.

#### obj-lb-playbook.lb-playbook-archive-archive.r.the-owner-or-a-legal-admin-archives · The owner, or an Admin on the Legal team, archives a playbook
**When** the asker is the playbook's owner, or an Admin on the Legal team, **the system shall** archive it; **if** the asker is neither, **then it shall** refuse it, with nothing written.
- Status: removed; answered: q.obj-lb-playbook-a-legal-admin-deletes-and-archives-completely.
- Example obj-lb-playbook.lb-playbook-archive-archive.x.ben-cannot-archive: Given Ana owns "Vendor MSA", published to the workspace; Ben may see it, is not an Admin, and is not its owner. When Ben calls the archive automation for "Vendor MSA", going round the screens. Then the call is refused, and nothing is written; "Vendor MSA" stays published.
- Example obj-lb-playbook.lb-playbook-archive-archive.x.an-admin-archives-anothers-playbook: Given Ana owns "Vendor MSA", published to the workspace; Priya is a Legal Admin and is not its owner. When Priya archives "Vendor MSA". Then its status is archived, and nothing else on it changes; today the deployed automation refuses Priya, which is the gap and not the rule; read back: the Playbooks list, read again, shows "Vendor MSA" as Archived.

#### obj-lb-playbook.lb-playbook-archive-archive.r.only-a-legal-admin-archives · Only a Legal Admin archives a playbook, never its owner
**When** a Legal Admin asks to archive a playbook, **the system shall** archive it, whoever owns it; **if** anybody else asks, its owner included, **then it shall** refuse and write nothing, so putting a playbook away is one circle's and the owner of a playbook cannot put their own away. Who is a Legal Admin: obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook.
- Status: decided; answered: q.obj-lb-playbook-archive-and-delete-are-an-admins-alone.
- Example obj-lb-playbook.lb-playbook-archive-archive.x.an-owner-cannot-archive-their-own: Given Ana, a Legal Senior, owns the published playbook "Vendor MSA" and wants it out of the way; Priya is a Legal Admin. When Ana chooses Archive in its title menu, and then asks Priya to do it. Then Ana is refused and nothing is written, because she owns it and is not an Admin; Priya's archive goes through and the playbook reads Archived; read back: new reviews can no longer pick "Vendor MSA", and Ana still sees it in her list as Archived.

#### obj-lb-playbook.lb-playbook-archive-archive.r.only-the-owner-archives · Only the owner may archive a playbook
**If** someone other than its owner asks to archive a playbook, **then the system shall** refuse it, with nothing written. (This held until the ruling of 2026-11-09 gave a Legal Admin the archive on every playbook: obj-lb-playbook.lb-playbook-archive-archive.r.the-owner-or-a-legal-admin-archives.)
- Status: removed.
- Example obj-lb-playbook.lb-playbook-archive-archive.x.ben-cannot-archive: Given Ana owns "Vendor MSA", published to the workspace; Ben may see it, is not an Admin, and is not its owner. When Ben calls the archive automation for "Vendor MSA", going round the screens. Then the call is refused, and nothing is written; "Vendor MSA" stays published.

#### obj-lb-playbook.lb-playbook-archive-archive.r.the-archive-item-sits-in-the-title-menu · Archive is an item in the playbook's title menu
**When** a Legal Admin opens the title menu of a playbook that is not archived, **the system shall** offer Archive, and on its press archive the playbook and say so; the owner, unless they are also a Legal Admin, is not offered it (obj-lb-playbook.lb-playbook-archive-archive.r.only-a-legal-admin-archives).
- Status: today; answered: q.obj-lb-playbook-archive-control.
- Example obj-lb-playbook.lb-playbook-archive-archive.x.ana-archives-vendor-msa: Given Ana owns "Vendor MSA", published as v3 to the workspace, with 12 clauses and link name vendor-msa-a1b2c3; Lena is a Legal Admin and does not own it. When Lena opens its title menu and chooses Archive. Then its status is archived; its 12 clauses, its 3 versions, its published version 3, its link name and its audience are unchanged; read back: the Playbooks list, read again, shows "Vendor MSA" as Archived, and the Archived status filter lists it.

#### obj-lb-playbook.lb-playbook-archive-archive.r.archiving-an-archived-playbook · Archiving an archived playbook is refused
**If** a call asks to archive a playbook that is already archived, **then the system shall** refuse it, write nothing, and say it is already archived.
- Status: decided; answered: q.obj-lb-playbook-archive-an-archived-one.
- Example obj-lb-playbook.lb-playbook-archive-archive.x.archive-twice: Given "Vendor MSA" was archived yesterday. When a direct call archives it again. Then the call is refused with words that say it is already archived, and nothing is written; read back: "Vendor MSA" is still archived, and its last change is still yesterday.

## 3. What happens to linked things

### Links this action changes

- **canvas.l.playbook** (canvas → obj-lb-playbook): **keep**. A canvas open on it keeps its key; the owner, its editors and an Admin still see it, and anyone else gets the no-access page on the next read.
  - Rule [obj-lb-playbook.r.who-may-see-a-playbook](../part-2-playbooks/obj-lb-playbook/00-about.md) (decided; answered: q.playbook-sharing-who-else-sees): **The system shall** show a playbook, in the list, on its page, on its link page and to any direct call, only to a person who may see it (obj-lb-playbook.c.may-see), and shall check this on the server: publishing grants the viewers on the platform, the list returns only what this person may see, anyone who may edit it sees it in every state whoever the audience is, and a Legal Admin sees every playbook whoever it is shared with.
- **chat-thread.l.playbook** (chat-thread → obj-lb-playbook): **keep**. The playbook's chat keeps its address and still opens for an editor.
  - Rule [obj-lb-playbook.r.editors-are-the-owner-and-chat-openers](../part-2-playbooks/obj-lb-playbook/00-about.md) (decided; answered: q.playbook-publish-who-edits, q.obj-lb-playbook-chat-commenter-edits): **The system shall** let a playbook's owner, and anyone who holds the Admin or the Contributor role on the chat kept on the playbook (`chat_id`), edit the playbook: its clauses, sections, name and description, and work on it in that chat; shall let a Commenter on that chat see the playbook and the chat, read only, and comment, with no composer and no edits; and shall let anyone else who may see it only read it, and clone it only when they hold the Legal access side role (obj-lb-playbook.lb-playbook-duplicate.r.only-legal-may-copy). Only the chat kept on the playbook counts, never a chat named in an address.
- **legal-request.l.playbook** (legal-request → obj-lb-playbook): **keep**. A request keeps the playbook id it holds; no request run writes one today.
  - Rule [obj-lb-playbook.lb-playbook-archive-archive.r.archive-keeps-clauses-and-versions](../part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md) · Archiving changes only the status; clauses and versions stay (its words are above).
- **obj-lb-contract-review-clause.l.playbook-clause** (obj-lb-contract-review-clause → obj-lb-playbook-clause): **keep**. A review clause keeps the clause it cites, and its review finishes against the version it pinned.
  - Rule [obj-lb-playbook.lb-playbook-archive-archive.r.a-review-under-way-keeps-its-version](../part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md) · A review already started finishes against the version it pinned (its words are above).
- **obj-lb-playbook-clause.l.playbook** (obj-lb-playbook-clause → obj-lb-playbook): **keep**. Every clause row stays as it is.
  - Rule [obj-lb-playbook.lb-playbook-archive-archive.r.archive-keeps-clauses-and-versions](../part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md) · Archiving changes only the status; clauses and versions stay (its words are above).
- **obj-lb-playbook-version.l.playbook** (obj-lb-playbook-version → obj-lb-playbook): **keep**. Every version row stays as it is.
  - Rule [obj-lb-playbook.lb-playbook-archive-archive.r.archive-keeps-clauses-and-versions](../part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md) · Archiving changes only the status; clauses and versions stay (its words are above).

### Things that point at this obj-lb-playbook, when it is archived

Each answer lives on the link row of the thing that stores the id. A cascade takes that thing too, so its own links are listed under it. Those lower rows say what happens when that thing is deleted by itself; the cascade rule above them comes first.

- **canvas.l.playbook** (canvas stores it at `open.artifact.props.entityId`, while `open.artifact.type` is `Playbook`): **keep**. Home: [canvas.l.playbook](../part-1-chat/canvas/00-about.md).
  - Rule [obj-lb-playbook.r.who-may-see-a-playbook](../part-2-playbooks/obj-lb-playbook/00-about.md) · The server shows a playbook only to those who may see it, and an Admin sees every one (its words are above).
- **chat-thread.l.playbook** (chat-thread stores it at `id` on `Thread`, everything after the `pb-ses-` prefix. It names the playbook only; the id of the playbook's chat is kept on the playbook, obj-lb-playbook.l.chat): **keep**. Home: [chat-thread.l.playbook](../part-1-chat/chat-thread/00-about.md).
  - Rule [obj-lb-playbook.r.editors-are-the-owner-and-chat-openers](../part-2-playbooks/obj-lb-playbook/00-about.md) · The owner, and an Admin or a Contributor on the playbook's chat, may edit it (its words are above).
- **legal-request.l.playbook** (legal-request stores it at `playbookId`): **keep**. Home: [legal-request.l.playbook](../part-4-requests/legal-request/00-about.md).
  - Rule [obj-lb-playbook.lb-playbook-archive-archive.r.archive-keeps-clauses-and-versions](../part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md) · Archiving changes only the status; clauses and versions stay (its words are above).
- **obj-lb-playbook-clause.l.playbook** (obj-lb-playbook-clause stores it at `playbook` (the playbook's `playbook_key`)): **keep**. Home: [obj-lb-playbook-clause.l.playbook](../part-2-playbooks/obj-lb-playbook-clause/00-about.md).
  - Rule [obj-lb-playbook.lb-playbook-archive-archive.r.archive-keeps-clauses-and-versions](../part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md) · Archiving changes only the status; clauses and versions stay (its words are above).
- **obj-lb-playbook-version.l.playbook** (obj-lb-playbook-version stores it at `playbook` (the playbook's `playbook_key`)): **keep**. Home: [obj-lb-playbook-version.l.playbook](../part-2-playbooks/obj-lb-playbook-version/00-about.md).
  - Rule [obj-lb-playbook.lb-playbook-archive-archive.r.archive-keeps-clauses-and-versions](../part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md) · Archiving changes only the status; clauses and versions stay (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Step kinds, content kinds and filters that store a link it reaches (section 3 says what happens to each link):

- canvas.l.playbook: Playbook (kind.canvas.playbook).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **changed-while-open**: [obj-lb-playbook-clause.r.an-archived-playbooks-clauses-are-read-only](../part-2-playbooks/obj-lb-playbook-clause/00-about.md) · The clauses of an archived playbook cannot be changed; restore it to a draft first (decided; answered: q.obj-lb-playbook-clause-archived-is-read-only).
- **copy**: n/a, a copy is its own draft and archiving the source does not touch it.
- **deleted-link**: [obj-lb-playbook.r.a-link-opens-one-playbook](../part-2-playbooks/obj-lb-playbook/00-about.md) · A playbook's own address and its link page open it, or say why not (today).
- **empty-input**: n/a, the archive takes only the playbook's key, from the menu of the playbook on screen; nothing is typed.
- **outside**: n/a, nothing leaves Legal Brain.
- **same-time**: [obj-lb-playbook.lb-playbook-archive-archive.r.archiving-an-archived-playbook](../part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md) · Archiving an archived playbook is refused (decided; answered: q.obj-lb-playbook-archive-an-archived-one).
- **time**: n/a, the archive takes effect at once.
- **who-may**: [obj-lb-playbook.lb-playbook-archive-archive.r.the-owner-or-a-legal-admin-archives](../part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md) · The owner, or an Admin on the Legal team, archives a playbook (removed; answered: q.obj-lb-playbook-a-legal-admin-deletes-and-archives-completely).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [obj-lb-playbook.r.who-may-see-a-playbook](../part-2-playbooks/obj-lb-playbook/00-about.md) · The server shows a playbook only to those who may see it, and an Admin sees every one (decided; answered: q.playbook-sharing-who-else-sees).
- [obj-lb-playbook.r.editors-are-the-owner-and-chat-openers](../part-2-playbooks/obj-lb-playbook/00-about.md) · The owner, and an Admin or a Contributor on the playbook's chat, may edit it (decided; answered: q.playbook-publish-who-edits, q.obj-lb-playbook-chat-commenter-edits).
- [obj-lb-playbook-clause.r.an-archived-playbooks-clauses-are-read-only](../part-2-playbooks/obj-lb-playbook-clause/00-about.md) · The clauses of an archived playbook cannot be changed; restore it to a draft first (decided; answered: q.obj-lb-playbook-clause-archived-is-read-only).
- [obj-lb-playbook.r.a-link-opens-one-playbook](../part-2-playbooks/obj-lb-playbook/00-about.md) · A playbook's own address and its link page open it, or say why not (today).

## 10. Open questions on the way

- [q.obj-lb-playbook-a-legal-admin-deletes-and-archives-completely](../part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md) (one-way door, answered): Who may delete and archive a playbook, and when is a delete real? Today delete and archive are the owner's alone, and a delete is real only when the playbook was never published and no contract uses it, else it archives instead. If no answer: wait.
- [q.obj-lb-playbook-archive-control](../part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md) (one-way door, answered): The archive job exists and nothing calls it. Should a playbook be archived on purpose, from its own menu? If no answer: wait.
- [q.obj-lb-playbook-archive-reviews-under-way](../part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md) (one-way door, answered): The PM said reviews stop using an archived playbook. A contract may already be part way through a review against it. Does that review go on, or stop? If no answer: wait.
- [q.obj-lb-playbook-chat-commenter-edits](../part-2-playbooks/obj-lb-playbook/00-about.md) (one-way door, answered): A playbook's chat can be shared as Admin, Contributor or Commenter. Does a Commenter count as an editor of the playbook? If no answer: wait.
- [q.playbook-publish-who-edits](../part-2-playbooks/obj-lb-playbook/00-about.md) (one-way door, answered): Who besides the owner may edit a playbook? If no answer: wait.
- [q.playbook-sharing-who-else-sees](../part-2-playbooks/obj-lb-playbook/00-about.md) (one-way door, answered): Besides the people the owner picks to view a playbook, who else may see it? Today's decision: anyone who may edit it sees it in every state (draft, published, archived), and an Admin on the Legal team sees every playbook, whoever it is shared with. The check runs on the server. If no answer: wait.
- [q.obj-lb-playbook-archive-an-archived-one](../part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md) (two-way door, answered): A direct call may ask to archive a playbook that is already archived. Should it be refused, or done again? If no answer: refuse it, write nothing, and say it is already archived (recommended).
- [q.obj-lb-playbook-archive-and-delete-are-an-admins-alone](../part-2-playbooks/obj-lb-playbook/00-about.md) (two-way door, answered): Who may archive a playbook and who may delete it? On 2026-11-09 the answer was the owner on their own and an Admin on the Legal team on every playbook. If no answer: an Admin on the Legal team alone, and never the owner unless they are an Admin.
- [q.obj-lb-playbook-clause-archived-is-read-only](../part-2-playbooks/obj-lb-playbook-clause/00-about.md) (two-way door, answered): May the clauses of an archived playbook be edited, added or removed? If no answer: no, read only: restore it to a draft first (recommended).

See also: [the obj-lb-playbook page](../part-2-playbooks/obj-lb-playbook/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
