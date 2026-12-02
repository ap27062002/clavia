---
id: book.answer-obj-lb-playbook-change-owner
kind: generated
title: What happens when someone does this: Hand a playbook to a new owner
status: generated
---

# What happens when: Hand a playbook to a new owner

Action `obj-lb-playbook.change-owner`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-2-playbooks/obj-lb-playbook/change-owner.md](../part-2-playbooks/obj-lb-playbook/change-owner.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Change owner" on Playbook header and title menu (**not built**: the title menu, beside Rename); the Owner changed kind on Playbook history rows.
- **Where the code starts it:** `screen.playbook-artifact.change-owner`.
- **Its own rules:** 7 (7 decided).
- **Linked things it reaches:** 2 rows. **People part way through:** 0 rows.
- **At a glance:** obj-lb-playbook.l.chat → clear; obj-lb-playbook.l.owner → clear. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

The owner, or a Legal Admin, chooses Change owner in the playbook's title menu and
picks a person. The playbook's owner becomes that person, and a history row records it. The old
owner keeps no special rights.

**Nothing does this today.** No code changes `ownerUserId` after the row is made
(obj-lb-playbook.r.the-owner-is-who-created-it); the platform stamps it. Whether an automation may
set that stamp is not known yet; the PM decided to prove it first
(obj-lb-playbook.change-owner.r.where-the-new-owner-is-kept). The control `screen.playbook-artifact.change-owner` is
not built.

(from [part-2-playbooks/obj-lb-playbook/change-owner.md](../part-2-playbooks/obj-lb-playbook/change-owner.md))

## 2. Rules it follows

#### obj-lb-playbook.change-owner.r.the-owner-or-an-admin-hands-it-over · The owner, or a Legal Admin, may hand a playbook to a new owner
**When** the owner or a Legal Admin picks a new owner, **the system shall** make that person the playbook's owner, checking at the moment of the write that the one who asks is the owner then, or a Legal Admin; **if** anyone else asks, **then it shall** refuse and write nothing. Who is a Legal Admin: obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook.
- Status: decided; answered: q.obj-lb-playbook-owner-can-change.
- Example obj-lb-playbook.change-owner.x.ana-hands-it-to-ben: Given Ana owns the draft "Vendor MSA"; Ben is a Legal Junior. When Ana chooses Change owner in its title menu and picks Ben. Then Ben is the owner, and one history row of kind owner-changed holds Ana's id, Ana's id as old owner, Ben's id as new owner, the key and the time; Ana no longer sees the draft; read back: Ben's Playbooks list, read again, shows "Vendor MSA" under Yours with Ben as Owner; Ana's list has no "Vendor MSA".
- Example obj-lb-playbook.change-owner.x.two-hand-overs-at-once: Given Ana owns "NDA" and has it open in two tabs. When Ana hands it to Ben in one tab, and a moment later to Chen in the other. Then the first hand-over makes Ben the owner; the second is refused, because Ana is no longer the owner, and Ben stays the owner.

#### obj-lb-playbook.change-owner.r.the-old-owner-keeps-no-special-rights · The old owner keeps no special rights
**When** a playbook has been handed over, **the system shall** treat the old owner like anyone else: they see it only as its audience lets them, and a draft or an archived one is no longer theirs to see.
- Status: decided; answered: q.obj-lb-playbook-owner-can-change.
- Uses the test [obj-lb-playbook.c.may-see](../part-2-playbooks/obj-lb-playbook/00-about.md) (may see this playbook): the person is signed in, and one of these holds: they own it; they may edit it (obj-lb-playbook.c.may-edit), in every state; the chat kept on the playbook (`chat_id`) is shared with them in any role, a Commenter included, in every state (dec.2026-11-13.a-chat-commenter-reads-the-playbook-only); they are a Legal Admin (dec.2026-11-19.side-and-level-roles-given-by-six-teams); or the playbook is published and its audience takes them in (`workspace` takes in everyone signed in, `restricted` takes in the people in `shared_with`). A draft and an archived playbook are seen by the owner, by anyone who may edit it, by anyone the playbook's chat is shared with, and by an Admin. The audience only adds viewers and never takes an editor away. A Legal Admin may edit every playbook too, so the Admin case adds an editor and never a reader (obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook, decided 2026-11-17). The server checks it (decided). Today the screens check it with the Admin case, and the server checks nothing
- Uses the test [obj-lb-playbook.c.may-edit](../part-2-playbooks/obj-lb-playbook/00-about.md) (may edit this playbook): the person owns it, or holds the Admin or the Contributor role on the chat kept on the playbook (`chat_id`), read from their own role row on that chat, else the link's row (decided: dec.2026-11-13.a-chat-commenter-reads-the-playbook-only). Those are share roles on that one chat: the chat's Admin is not the Admin level role and never makes a person a Legal Admin (dec.2026-11-19.side-and-level-roles-given-by-six-teams). A Legal Admin may edit every playbook, their own and anybody else's, without being an editor of it (obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook, decided 2026-11-17). A Commenter on that chat may not edit; they see it (obj-lb-playbook.c.may-see) and comment. A chat named in an address never counts. The screens check it; the server checks it in the edit, import and restore automations on QA only, and UAT's copies still let the owner alone (Atlas LB-637)
- Example obj-lb-playbook.change-owner.x.ana-hands-it-to-ben: Given Ana owns the draft "Vendor MSA"; Ben is a Legal Junior. When Ana chooses Change owner in its title menu and picks Ben. Then Ben is the owner, and one history row of kind owner-changed holds Ana's id, Ana's id as old owner, Ben's id as new owner, the key and the time; Ana no longer sees the draft; read back: Ben's Playbooks list, read again, shows "Vendor MSA" under Yours with Ben as Owner; Ana's list has no "Vendor MSA".

#### obj-lb-playbook.change-owner.r.a-hand-over-writes-one-history-row · A hand-over writes one history row of ids
**When** a playbook is handed over, **the system shall** write one history row of kind kind.playbook-history.owner-changed that holds who did it, the old owner and the new owner, as platform user ids, which playbook, and when.
- Status: decided; answered: q.obj-lb-playbook-owner-can-change.
- Example obj-lb-playbook.change-owner.x.ana-hands-it-to-ben: Given Ana owns the draft "Vendor MSA"; Ben is a Legal Junior. When Ana chooses Change owner in its title menu and picks Ben. Then Ben is the owner, and one history row of kind owner-changed holds Ana's id, Ana's id as old owner, Ben's id as new owner, the key and the time; Ana no longer sees the draft; read back: Ben's Playbooks list, read again, shows "Vendor MSA" under Yours with Ben as Owner; Ana's list has no "Vendor MSA".

#### obj-lb-playbook.change-owner.r.change-owner-sits-in-the-title-menu · Change owner is an item in the playbook's title menu
**When** the owner or a Legal Admin opens the playbook's title menu, **the system shall** offer Change owner.
- Status: decided; answered: q.obj-lb-playbook-new-controls-place, q.obj-lb-playbook-owner-can-change.
- Example obj-lb-playbook.change-owner.x.ana-hands-it-to-ben: Given Ana owns the draft "Vendor MSA"; Ben is a Legal Junior. When Ana chooses Change owner in its title menu and picks Ben. Then Ben is the owner, and one history row of kind owner-changed holds Ana's id, Ana's id as old owner, Ben's id as new owner, the key and the time; Ana no longer sees the draft; read back: Ben's Playbooks list, read again, shows "Vendor MSA" under Yours with Ben as Owner; Ana's list has no "Vendor MSA".

#### obj-lb-playbook.change-owner.r.who-may-be-the-new-owner · The new owner must hold the Legal access side role
**If** the person picked as the new owner does not hold the Legal access side role, at any level (Admin, Senior or Junior), **then the system shall** refuse the hand-over and write nothing. The new owner's Legal access role is read from `legalAccess`, like every gate.
- Status: decided; answered: q.obj-lb-playbook-new-owner-who.
- Uses the test [obj-lb-playbook.c.may-create](../part-2-playbooks/obj-lb-playbook/00-about.md) (may create a playbook): the person is on the Legal side, at any level — a Legal Admin, a Legal Senior or a Legal Junior: they hold the Legal access side role, read from the settings row's `legalAccess.legalSideRoleIds` (dec.2026-11-19.side-and-level-roles-given-by-six-teams). Nobody on the Non-Legal side may, at any level, a Non-Legal Admin included, and a share role (Admin, Contributor or Commenter) on some chat or playbook never counts. The PM's 2026-11-17 correction that Legal and Non-Legal are not levels (q.obj-lb-playbook-legal-and-non-legal-are-teams-not-roles) still holds: the side is given, with the level, by the one of six teams a person is in, and the gate reads the side role. Today the app creates through the create automation, which refuses anyone else; a direct write of the row is still open to anyone signed in. The automation and the Playbooks list (`mayCreatePlaybook`, which draws New Playbook) both read three role ids written into the code: the old Legal app role and two workspace Admin roles, so a Non-Legal person who holds a workspace Admin role is let in. Reading the ids from the code instead of the Legal access role in `legalAccess` is a gap
- Example obj-lb-playbook.change-owner.x.a-requester-picked: Given Raj works in Sales and does not hold the Legal access side role. When Ana picks Raj as the new owner of "Vendor MSA". Then the hand-over is refused, and Ana stays the owner.

#### obj-lb-playbook.change-owner.r.the-chat-after-a-hand-over · A hand-over resets the playbook's chat
**When** a playbook is handed over, **the system shall** clear its chat id, so the old chat no longer edits the playbook, and the new owner's first Edit with chat starts a new chat.
- Status: decided; answered: q.obj-lb-playbook-hand-over-and-the-chat.
- Uses the test [obj-lb-playbook.c.may-edit](../part-2-playbooks/obj-lb-playbook/00-about.md) (may edit this playbook): the person owns it, or holds the Admin or the Contributor role on the chat kept on the playbook (`chat_id`), read from their own role row on that chat, else the link's row (decided: dec.2026-11-13.a-chat-commenter-reads-the-playbook-only). Those are share roles on that one chat: the chat's Admin is not the Admin level role and never makes a person a Legal Admin (dec.2026-11-19.side-and-level-roles-given-by-six-teams). A Legal Admin may edit every playbook, their own and anybody else's, without being an editor of it (obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook, decided 2026-11-17). A Commenter on that chat may not edit; they see it (obj-lb-playbook.c.may-see) and comment. A chat named in an address never counts. The screens check it; the server checks it in the edit, import and restore automations on QA only, and UAT's copies still let the owner alone (Atlas LB-637)
- Example obj-lb-playbook.change-owner.x.the-old-chat: Given Ana worked on "Vendor MSA" in its chat, then handed it to Ben. When Ana opens that chat again. Then the chat opens as part of Ana's history, and no longer edits "Vendor MSA"; read back: Ben presses Edit with chat on "Vendor MSA" and a new, empty chat opens.

#### obj-lb-playbook.change-owner.r.where-the-new-owner-is-kept · A hand-over changes the platform's owner stamp, or, if that cannot be done, a stored owner field
**When** a playbook is handed over, **the system shall** write the new owner into the platform's `ownerUserId` stamp, if a developer's test proves an automation may change it; **if** the test proves it may not, **then** an owner field is added to the playbook, every row's stamp is copied into it, and every screen and check reads that field, and a hand-over writes it.
- Status: decided; answered: q.obj-lb-playbook-owner-stamp-cannot-be-set.
- Example obj-lb-playbook.change-owner.x.the-stamp-is-tested: Given a test playbook "Owner test" made by Ana, so its ownerUserId is Ana's user id. When a developer runs an automation, as Priya, a Legal Admin, that sets the ownerUserId of "Owner test" to Ben's user id. Then the test records whether the platform took the write or refused it; read back: "Owner test", read again, has ownerUserId Ben (the stamp can be changed) or still Ana (it cannot).
- Example obj-lb-playbook.change-owner.x.the-stamp-is-fixed: Given the test proved an automation may not change ownerUserId; the owner field was added, and every row's stamp copied into it. When Ana hands "Vendor MSA" to Ben. Then the owner field of "Vendor MSA" holds Ben's user id, and the stamp still holds Ana's; read back: Ben's Playbooks list, read again, shows "Vendor MSA" under Yours with Ben as Owner.

## 3. What happens to linked things

### Links this action changes

- **obj-lb-playbook.l.chat** (obj-lb-playbook → n/a: the platform's own chat case `service_hub_case`, with no page; see the Not written table on part-0-front/features.md): **clear**. The playbook's chat id is cleared; the old chat stays in the old owner's history.
  - Rule [obj-lb-playbook.change-owner.r.the-chat-after-a-hand-over](../part-2-playbooks/obj-lb-playbook/change-owner.md) · A hand-over resets the playbook's chat (its words are above).
- **obj-lb-playbook.l.owner** (obj-lb-playbook → n/a: a platform user of the tenant, which is not a record of this app and has no page): **clear**. The old owner is cleared from the playbook and the new owner put in; the old owner is kept only in the history row, by id (dec.2026-11-19.side-and-level-roles-given-by-six-teams decides who may ask).
  - Rule [obj-lb-playbook.change-owner.r.the-owner-or-an-admin-hands-it-over](../part-2-playbooks/obj-lb-playbook/change-owner.md) · The owner, or a Legal Admin, may hand a playbook to a new owner (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- Owner changed (kind.playbook-history.owner-changed): the Owner changed kind on Playbook history rows. Home: [kind.playbook-history.owner-changed](../part-2-playbooks/kinds-playbook-history.md).

History types it writes, and the triggers that listen to them:

- Owner changed (kind.playbook-history.owner-changed). Triggers that listen: none.

## 6. History rows it writes

- [obj-lb-playbook.history.playbook-events](../part-2-playbooks/obj-lb-playbook/00-about.md): one playbook history row each (decided), of a kind from kinds-playbook-history.md: kind.playbook-history.deleted, kind.playbook-history.restored, kind.playbook-history.owner-changed. Each carries who acted, as a platform user id, and when. They are kept in OBJ_lb_playbook_history (dec.2026-11-30.playbook-history-rows-live-in-their-own-object): a real delete and a restore write theirs; a change of owner is not built, so none of that kind is written yet. Copies: obj-lb-playbook.f.playbook-key · obj-lb-playbook.f.owner-user-id · obj-lb-playbook-version.f.number. Name readable after the target is deleted: no: the row keeps ids only, never a name or an email, so after a delete the screen shows the plain deleted state (conv.deleted-link.r.a-deleted-link-reads-as-deleted). Kept for: for ever, ids only; a person who is erased keeps their id and the screen shows Deleted user (q.obj-lb-playbook-history-kept-for).
- A person's history row of type Owner changed (kind.playbook-history.owner-changed); see [kind.playbook-history.owner-changed](../part-2-playbooks/kinds-playbook-history.md).

## 7. Other cases

- **changed-while-open**: [obj-lb-playbook.change-owner.r.the-old-owner-keeps-no-special-rights](../part-2-playbooks/obj-lb-playbook/change-owner.md) · The old owner keeps no special rights (decided; answered: q.obj-lb-playbook-owner-can-change).
- **copy**: n/a, a copy is owned by whoever made it (obj-lb-playbook.lb-playbook-duplicate.r.what-the-copy-carries).
- **deleted-link**: [conv.deleted-link.r.a-deleted-link-reads-as-deleted](../conventions/deleted-link.md) · A link to a thing that is gone shows a plain deleted state (decided; answered: q.obj-lb-playbook-version-publish-history-row).
- **empty-input**: n/a, the new owner is picked from a list of people, and with no one picked there is nothing to send.
- **outside**: n/a, the new owner is not sent a message; nothing leaves Legal Brain.
- **same-time**: [obj-lb-playbook.change-owner.x.two-hand-overs-at-once](../part-2-playbooks/obj-lb-playbook/change-owner.md). Given Ana owns "NDA" and has it open in two tabs. When Ana hands it to Ben in one tab, and a moment later to Chen in the other. Then the first hand-over makes Ben the owner; the second is refused, because Ana is no longer the owner, and Ben stays the owner.
- **time**: n/a, the hand-over takes effect at once.
- **who-may**: [obj-lb-playbook.change-owner.r.the-owner-or-an-admin-hands-it-over](../part-2-playbooks/obj-lb-playbook/change-owner.md) · The owner, or a Legal Admin, may hand a playbook to a new owner (decided; answered: q.obj-lb-playbook-owner-can-change).

## 8. Where the screen says something else

- screen.playbook-artifact.change-owner shows: Change owner (not built). What really happens: the control does not exist yet, and no code changes the owner (rule [obj-lb-playbook.change-owner.r.change-owner-sits-in-the-title-menu](../part-2-playbooks/obj-lb-playbook/change-owner.md)).

## 9. Rules on other pages that decide part of this

- [conv.deleted-link.r.a-deleted-link-reads-as-deleted](../conventions/deleted-link.md) · A link to a thing that is gone shows a plain deleted state (decided; answered: q.obj-lb-playbook-version-publish-history-row).
- [obj-lb-playbook.lb-playbook-duplicate.r.what-the-copy-carries](../part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md) · The copy carries the name, the description, what it applies to and the clauses, and nothing about who sees it (today).

## 10. Open questions on the way

- [q.obj-lb-playbook-hand-over-and-the-chat](../part-2-playbooks/obj-lb-playbook/change-owner.md) (one-way door, answered): A playbook's chat is its owner's. Anyone who may open it may edit the playbook. After a hand-over, may the old owner still edit through the old chat? If no answer: wait.
- [q.obj-lb-playbook-history-kept-for](../part-2-playbooks/obj-lb-playbook/00-about.md) (one-way door, answered): How long are the playbook history rows kept (deleted, restored, owner changed, published)? They hold ids only. If no answer: wait.
- [q.obj-lb-playbook-new-owner-who](../part-2-playbooks/obj-lb-playbook/change-owner.md) (one-way door, answered): Only the Legal team may create a playbook. May a playbook be handed to someone outside the Legal team? If no answer: wait.
- [q.obj-lb-playbook-owner-can-change](../part-2-playbooks/obj-lb-playbook/change-owner.md) (one-way door, answered): The owner is the person who made the playbook, and nothing can change it. Should a playbook be handed to a new owner, by whom, and what does the old owner keep? If no answer: wait.
- [q.obj-lb-playbook-owner-stamp-cannot-be-set](../part-2-playbooks/obj-lb-playbook/change-owner.md) (one-way door, answered): The owner is the platform's ownerUserId stamp, set when the row is made. If no automation may change it, where is the new owner of a handed-over playbook kept? If no answer: wait.
- [q.obj-lb-playbook-version-publish-history-row](../part-2-playbooks/obj-lb-playbook-version/lb-playbook-publish.md) (one-way door, answered): Should each publish write a history row, and what may it copy? If no answer: wait.
- [q.obj-lb-playbook-new-controls-place](../part-2-playbooks/obj-lb-playbook/00-about.md) (two-way door, answered): Where do the new Change owner and Restore version controls sit? The PM said what they do, not where. If no answer: both in the playbook's title menu (recommended).

See also: [the obj-lb-playbook page](../part-2-playbooks/obj-lb-playbook/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
