---
id: book.answer-obj-lb-playbook-version-lb-playbook-publish
kind: generated
title: What happens when someone does this: Publish a playbook as a new version
status: generated
---

# What happens when: Publish a playbook as a new version

Action `obj-lb-playbook-version.lb-playbook-publish`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-2-playbooks/obj-lb-playbook-version/lb-playbook-publish.md](../part-2-playbooks/obj-lb-playbook-version/lb-playbook-publish.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Publish, Publish Changes, Publishing… while it runs; held back with a reason in its tooltip, left out when the line under the URL already gives the same reason" on Publish Playbook (the foot of the dialog); the Published kind on Playbook history rows.
- **Where the code starts it:** `screen.publish-playbook-dialog.publish-changes-publish`.
- **Its own rules:** 17 (6 decided, 1 removed, 10 today).
- **Linked things it reaches:** 3 rows. **People part way through:** 0 rows.
- **At a glance:** obj-lb-playbook-version.l.author → keep; obj-lb-playbook-version.l.playbook → keep; obj-lb-playbook-version.l.snapshot-clauses → copy. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

The owner presses Publish, or Publish Changes, in the Publish Playbook dialog. The automation `LB |
playbook.publish` takes the playbook's clauses as they are stored, writes them into a new version
row, and sets the playbook live at that version, so every review started after it uses it. The same
button also writes who can view the playbook and its link name before the publish; those two writes
are obj-lb-playbook.set-audience and obj-lb-playbook.set-link-name, and a change of who can view it
alone writes no version.

What runs today is the live automation, read on the tenant on 2026-11-02 (`live:playbook.publish.v3.ts`). Since 2026-11-03 the tenant runs version 8, which adds refusals for no clauses, a missing Starting Position and a taken live name, quoted from its export (`be:entities/WORKFLOW_DEFINITION/6ae185a10b29da15b96fce87_8.json`). The rest is unchanged from version 3.
Three PM decisions are not built yet: publish refuses an archived playbook, writes one history row, and there is no Unpublish.
Each is a rule below, and each
gap is a findings row.

(from [part-2-playbooks/obj-lb-playbook-version/lb-playbook-publish.md](../part-2-playbooks/obj-lb-playbook-version/lb-playbook-publish.md))

## 2. Rules it follows

#### obj-lb-playbook-version.lb-playbook-publish.r.publish-writes-a-version-and-sets-it-live · A publish writes the next version and sets the playbook live at it
**When** the owner publishes a playbook, **the system shall** write one new version row numbered one more than the highest so far, keyed `<playbook key>-v<number>`, named "Version <number>", unless the call sends a change note, with a snapshot of the stored clauses; then set the playbook's status to live, its version and published version to that number, and its last updated time to the moment of the snapshot.
- Status: today.
- Example obj-lb-playbook-version.lb-playbook-publish.x.ana-publishes-v2: Given Ana owns "Vendor MSA" (key vendor-msa), published as v1; she has since changed its Liability clause. When Ana opens Publish and presses Publish Changes. Then a version row vendor-msa-v2, "Version 2", holds the clauses with the new Liability wording; "Vendor MSA" is live with version 2 and published version 2; one history row holds Ana's user id, vendor-msa, 2 and the time, and no name; read back: Ana closes the dialog and opens Versions; v2 is at the top, marked Latest, and the Playbooks list shows "Vendor MSA" as Published, v2.

#### obj-lb-playbook-version.lb-playbook-publish.r.the-typing-is-saved-first · What is still being typed is saved before the snapshot is taken
**When** the owner presses Publish, **the system shall** first save anything typed on the sheet that is not saved yet, because the snapshot is taken from the stored rows; if that save fails, nothing is published and a message gives the failure's words.
- Status: today.
- Example obj-lb-playbook-version.lb-playbook-publish.x.the-last-words-are-in-v2: Given Ana types a new Not acceptable line on "Liability" and, at once, presses Publish Changes. When the publish runs. Then the new line is saved first, and v2's snapshot holds it; read back: opening v2 from Versions shows the new Not acceptable line; had the save failed, nothing would be published and a message would give the failure's words.

#### obj-lb-playbook-version.lb-playbook-publish.r.only-the-owner-publishes · Only the playbook's owner may publish it; editors change the draft
**If** anyone but the playbook's owner asks to publish it, **then the system shall** refuse, write nothing, and say "Only the owner of this playbook can publish it. Nothing was written."; the Publish button is drawn for the owner alone.
- Status: removed; answered: q.playbook-sharing-who-publishes.
- Example obj-lb-playbook-version.lb-playbook-publish.x.ben-may-not-publish: Given Ana owns "Vendor MSA"; Ben is a Legal Senior who may see it. When Ben opens "Vendor MSA", and then calls the publish automation directly for it. Then Ben sees no Publish button; the direct call is refused with Only the owner of this playbook can publish it. Nothing was written.; no version row is written.

#### obj-lb-playbook-version.lb-playbook-publish.r.the-owner-or-a-legal-admin-publishes · The owner, or a Legal Admin, publishes a playbook
**When** the person pressing Publish is the playbook's owner or a Legal Admin, **the system shall** publish it; **if** they are neither, **then it shall** refuse, write nothing, and say so, so the Publish button is drawn for the owner and for every Legal Admin and for nobody else. Who is a Legal Admin: obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook.
- Status: decided; answered: q.playbook-sharing-who-publishes.
- Uses the test [obj-lb-playbook.c.may-see](../part-2-playbooks/obj-lb-playbook/00-about.md) (may see this playbook): the person is signed in, and one of these holds: they own it; they may edit it (obj-lb-playbook.c.may-edit), in every state; the chat kept on the playbook (`chat_id`) is shared with them in any role, a Commenter included, in every state (dec.2026-11-13.a-chat-commenter-reads-the-playbook-only); they are a Legal Admin (dec.2026-11-19.side-and-level-roles-given-by-six-teams); or the playbook is published and its audience takes them in (`workspace` takes in everyone signed in, `restricted` takes in the people in `shared_with`). A draft and an archived playbook are seen by the owner, by anyone who may edit it, by anyone the playbook's chat is shared with, and by an Admin. The audience only adds viewers and never takes an editor away. A Legal Admin may edit every playbook too, so the Admin case adds an editor and never a reader (obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook, decided 2026-11-17). The server checks it (decided). Today the screens check it with the Admin case, and the server checks nothing
- Example obj-lb-playbook-version.lb-playbook-publish.x.an-admin-publishes-anothers-playbook: Given Ana, a Legal Senior, owns the draft "Vendor MSA" and is on holiday; Priya is a Legal Admin and is not an editor of it; Ben may edit it, because its chat is shared with him as a Contributor, and he is a Junior. When Priya presses Publish, and then Ben tries to. Then Priya's publish goes through: a version is written and the playbook is set live at it; Ben is refused and nothing is written: editing the draft is not publishing it; read back: the playbook reads Published at the new version for Ana, Priya and Ben alike, and the version list holds the one version Priya published.

#### obj-lb-playbook-version.lb-playbook-publish.r.no-publish-while-sharing-is-off · Nobody can publish while the app's sharing is turned off
**While** the app's sharing setting is off (obj-lb-playbook.c.sharing-is-on), **the system shall** draw no Publish button on a playbook, so nothing is published.
- Status: today.
- Uses the test [obj-lb-playbook.c.sharing-is-on](../part-2-playbooks/obj-lb-playbook/00-about.md) (sharing is on): the app's sharing setting is not turned off. It is read live from Settings, `legal_intake_settings.playbookSharing` (the row's one `default` key), by the screens and, since Atlas LB-768 (Pranshu Lakhotia, QA, 15 Nov), by the agent's own tools too (`Clavia | Read playbooks`, `Ask Clavia | Get playbook by name`), so one switch governs both. A key the stored row does not hold counts as on, the same defaults `sharingConfig.ts` names (`SHARING`); those same defaults stand in while the Settings read is loading or has failed, so sharing never flickers off for a read that has not landed. While it is off, nobody publishes, the list shows only your own, and "Everyone at …" is offered only when a workspace group is set
- Example obj-lb-playbook-version.lb-playbook-publish.x.sharing-off-no-button: Given the app's sharing setting is off, and Ana owns the draft "NDA". When Ana opens "NDA". Then the header has no Publish button; read back: the Playbooks list still shows "NDA" as a Draft.

#### obj-lb-playbook-version.lb-playbook-publish.r.an-unknown-playbook-is-refused · A playbook key that names no playbook is refused
**If** the publish names a playbook key that no playbook has, **then the system shall** refuse, write nothing, and say "No playbook found with key <key>."
- Status: today.
- Example obj-lb-playbook-version.lb-playbook-publish.x.deleted-while-the-dialog-was-open: Given Ana has the Publish dialog open on "NDA", and in another tab she deletes "NDA" for real. When Ana presses Publish in the first tab. Then the publish is refused with No playbook found with key nda.; the dialog stays open with that message, and no version row is written.

#### obj-lb-playbook-version.lb-playbook-publish.r.a-blank-or-long-key-is-refused · A blank key, or one over 120 letters, is refused
**If** the playbook key is blank, or longer than 120 letters, **then the system shall** refuse and write nothing, saying "playbook_key is required." or "playbook_key must be at most 120 characters."
- Status: today.
- Example obj-lb-playbook-version.lb-playbook-publish.x.a-direct-call-with-no-key: Given someone calls the publish automation directly with a blank playbook key. When the call runs. Then it answers playbook_key is required. and writes nothing.

#### obj-lb-playbook-version.lb-playbook-publish.r.more-than-500-clauses-is-refused · A playbook with more than 500 clauses is refused
**If** the playbook has more than 500 clause rows, **then the system shall** refuse, write nothing, and say the playbook "has more than 500 clauses, which this automation does not publish."
- Status: today.
- Example obj-lb-playbook-version.lb-playbook-publish.x.five-hundred-and-one-clauses: Given the playbook "Master list" has 501 clause rows. When its owner presses Publish. Then the publish is refused with a message that it has more than 500 clauses; no version row is written and its status does not change.

#### obj-lb-playbook-version.lb-playbook-publish.r.a-clause-with-no-starting-position-is-refused · A playbook with a clause that has no Starting Position is not published
**If** any clause of the playbook has no Starting Position, **then the system shall** refuse the publish, write nothing, and list those clauses, so the owner can fill them in first.
- Status: decided; answered: q.obj-lb-playbook-version-publish-refuses-empty.
- Example obj-lb-playbook-version.lb-playbook-publish.x.audit-has-no-starting-position: Given "Vendor MSA" has 12 clauses; "Audit" has no Starting Position, and "Notices" has only spaces in it. When Ana presses Publish Changes. Then nothing is published, and the dialog says Finish these 2 clauses, naming them by title: "Audit" and "Notices"; no version row is written, and the playbook stays at v1.

#### obj-lb-playbook-version.lb-playbook-publish.r.a-playbook-with-no-clauses-is-refused · A playbook with no clauses is not published
**If** the playbook has no clauses at all, **then the system shall** refuse the publish, write nothing, and say to add a clause first.
- Status: decided; answered: q.obj-lb-playbook-version-publish-no-clauses.
- Example obj-lb-playbook-version.lb-playbook-publish.x.nda-has-no-clauses: Given Ana's draft "NDA" has no clauses. When Ana presses Publish. Then the publish is refused with words that say to add at least one clause first; no version row is written, and "NDA" stays a draft.

#### obj-lb-playbook-version.lb-playbook-publish.r.the-refusal-names-clauses-by-title · Spaces count as no Starting Position, and the refusal names each clause by its title
**If** a publish is refused for clauses with no Starting Position, **then the system shall** count words of only spaces as none, and list each refused clause by its title, or "Untitled clause" when it has none, never by its key.
- Status: decided; answered: q.obj-lb-playbook-version-publish-empty-details.
- Example obj-lb-playbook-version.lb-playbook-publish.x.audit-has-no-starting-position: Given "Vendor MSA" has 12 clauses; "Audit" has no Starting Position, and "Notices" has only spaces in it. When Ana presses Publish Changes. Then nothing is published, and the dialog says Finish these 2 clauses, naming them by title: "Audit" and "Notices"; no version row is written, and the playbook stays at v1.

#### obj-lb-playbook-version.lb-playbook-publish.r.each-publish-writes-one-history-row · Each publish writes one history row, with ids only
**When** a publish writes a version, **the system shall** write one playbook history row with the publisher's platform user id, the playbook, the version number and the time, and no name or email.
- Status: decided; answered: q.obj-lb-playbook-version-publish-history-row.
- Example obj-lb-playbook-version.lb-playbook-publish.x.ana-publishes-v2: Given Ana owns "Vendor MSA" (key vendor-msa), published as v1; she has since changed its Liability clause. When Ana opens Publish and presses Publish Changes. Then a version row vendor-msa-v2, "Version 2", holds the clauses with the new Liability wording; "Vendor MSA" is live with version 2 and published version 2; one history row holds Ana's user id, vendor-msa, 2 and the time, and no name; read back: Ana closes the dialog and opens Versions; v2 is at the top, marked Latest, and the Playbooks list shows "Vendor MSA" as Published, v2.

#### obj-lb-playbook-version.lb-playbook-publish.r.there-is-no-unpublish · Nothing takes a published playbook back to unpublished
**The system shall** offer no way to unpublish a playbook: once published it stays live until it is archived, or until a new publish moves it to the next version.
- Status: decided; answered: q.playbook-publish-and-share.
- Example obj-lb-playbook-version.lb-playbook-publish.x.no-way-back-to-draft: Given "Vendor MSA" is published as v2. When Ana looks for a way to take it back to unpublished, in the Publish dialog and in the title menu. Then there is none; the menu offers Archive, not Unpublish; read back: the Playbooks list still shows "Vendor MSA" as Published, v2.

#### obj-lb-playbook-version.lb-playbook-publish.r.nothing-new-holds-publish-changes-back · Publish Changes waits until there is something new to publish
**While** a published playbook has no change since its newest version and who can view it is as it was published, **the system shall** hold the Publish Changes button back and say "Nothing new to publish. Change the playbook or who can view it first."; a playbook is changed when its last updated time is after its newest version's.
- Status: today.
- Example obj-lb-playbook-version.lb-playbook-publish.x.nothing-new-since-v2: Given "Vendor MSA" was published as v2 an hour ago, and nobody has changed it or who can view it. When Ana opens Publish. Then Publish Changes is held back, and its tooltip says Nothing new to publish. Change the playbook or who can view it first.; read back: Versions still ends at v2.

#### obj-lb-playbook-version.lb-playbook-publish.r.reviews-already-started-keep-their-version · Reviews already started keep the version they pinned
**When** a playbook is published again, **the system shall** leave every contract review already started on the version it pinned when it started; only a review started after the publish uses the new version.
- Status: today.
- Example obj-lb-playbook-version.lb-playbook-publish.x.a-review-keeps-v1: Given a review of contract C1 started against "Vendor MSA" while v1 was published. When Ana publishes "Vendor MSA" as v2. Then the review of C1 still grades against v1; read back: a review of contract C2 started after the publish grades against v2.

#### obj-lb-playbook-version.lb-playbook-publish.r.the-playbook-is-set-live-by-its-key · The last step finds the playbook row by its key
**When** the version row is written, **the system shall** set the playbook live by giving the store the playbook's key as the record to change; if that last step fails, the version row stays written and the playbook keeps its old status and published version.
- Status: today.
- Example obj-lb-playbook-version.lb-playbook-publish.x.a-hand-made-playbook-goes-live: Given Ana made the draft "NDA" with Build manually, so its key is playbook-ab12cd and its record id is an e_ id; every clause of "NDA" has a Starting Position. When Ana presses Publish. Then a version row playbook-ab12cd-v1 is written; "NDA" is live with published version 1; read back: the Playbooks list shows "NDA" as Published, v1; if it still shows Draft, the last step failed and this rule's part-done case is real.

#### obj-lb-playbook-version.lb-playbook-publish.r.the-dialog-waits-while-it-publishes · The dialog waits while a publish runs
**While** a publish runs, **the system shall** show "Publishing…" on the button, take no second press, keep the dialog open, and on the answer either show the Published banner with Done, or keep the dialog open with a message in the failure's own words. Since LB-765 the link name and who can view it are written only after the publish itself lands, so a failed publish never writes them in the first place, and there is nothing to put back.
- Status: today.
- Example obj-lb-playbook-version.lb-playbook-publish.x.ana-presses-twice: Given Ana has the Publish dialog open on "Vendor MSA", with a change to publish. When Ana presses Publish Changes twice, quickly. Then the button reads Publishing… after the first press and takes no second one; one version row is written, then the Published banner shows with Done; read back: Versions shows one new version, not two.

## 3. What happens to linked things

### Links this action changes

- **obj-lb-playbook-version.l.author** (obj-lb-playbook-version → n/a: a platform user of the tenant, which is not a record of this app and has no page): **keep**. The platform stamps the person whose run wrote the version as its author; nothing about the person is changed.
  - Rule [obj-lb-playbook-version.r.the-author-is-the-platform-stamp](../part-2-playbooks/obj-lb-playbook-version/00-about.md) (today): **The system shall** take a version's author from the platform's stamp of who ran the write; it shall write no member key, and in place of a name it shall write only the fixed words "Unknown user" in `by_label`, which the store requires.
- **obj-lb-playbook-version.l.playbook** (obj-lb-playbook-version → obj-lb-playbook): **keep**. The new version names its playbook by key; the playbook stays, and its published version now points at the new number.
  - Rule [obj-lb-playbook-version.lb-playbook-publish.r.publish-writes-a-version-and-sets-it-live](../part-2-playbooks/obj-lb-playbook-version/lb-playbook-publish.md) · A publish writes the next version and sets the playbook live at it (its words are above).
- **obj-lb-playbook-version.l.snapshot-clauses** (obj-lb-playbook-version → obj-lb-playbook-clause): **copy**. Each clause's id and its wording are copied into the snapshot; the clause rows themselves are not changed.
  - Rule [obj-lb-playbook-version.lb-playbook-publish.r.publish-writes-a-version-and-sets-it-live](../part-2-playbooks/obj-lb-playbook-version/lb-playbook-publish.md) · A publish writes the next version and sets the playbook live at it (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- Published (kind.playbook-history.published): the Published kind on Playbook history rows. Home: [kind.playbook-history.published](../part-2-playbooks/kinds-playbook-history.md).

History types it writes, and the triggers that listen to them:

- Published (kind.playbook-history.published). Triggers that listen: none.

## 6. History rows it writes

- [obj-lb-playbook-version.history.published](../part-2-playbooks/obj-lb-playbook-version/00-about.md): one playbook history row per publish (decided), of kind kind.playbook-history.published from kinds-playbook-history.md: the person's platform user id, the playbook, the version and the time. It is kept in OBJ_lb_playbook_history (dec.2026-11-30.playbook-history-rows-live-in-their-own-object), written right after the playbook is set live. Copies: obj-lb-playbook-version.f.author · obj-lb-playbook-version.f.number · obj-lb-playbook-version.f.created-at · obj-lb-playbook-version.f.playbook. Name readable after the target is deleted: no: the row keeps ids only, never a name or an email, so a screen that shows it shows the plain deleted state for anything gone (conv.deleted-link.r.a-deleted-link-reads-as-deleted). Kept for: for ever, ids only: when a person is erased their id stays, and the screen shows Deleted user (pm:answers.md "forever, ids only: playbook history rows are kept as long as the app runs").
- A person's history row of type Published (kind.playbook-history.published); see [kind.playbook-history.published](../part-2-playbooks/kinds-playbook-history.md).

## 7. Other cases

- **call-fails**: [obj-lb-playbook-version.lb-playbook-publish.r.the-dialog-waits-while-it-publishes](../part-2-playbooks/obj-lb-playbook-version/lb-playbook-publish.md) · The dialog waits while a publish runs (today).
- **changed-while-open**: [obj-lb-playbook-version.lb-playbook-publish.r.the-typing-is-saved-first](../part-2-playbooks/obj-lb-playbook-version/lb-playbook-publish.md) · What is still being typed is saved before the snapshot is taken (today).
- **copy**: n/a, a publish copies no playbook; a copy writes its own version 1 (obj-lb-playbook.lb-playbook-duplicate).
- **deleted-link**: [obj-lb-playbook-version.lb-playbook-publish.x.deleted-while-the-dialog-was-open](../part-2-playbooks/obj-lb-playbook-version/lb-playbook-publish.md). Given Ana has the Publish dialog open on "NDA", and in another tab she deletes "NDA" for real. When Ana presses Publish in the first tab. Then the publish is refused with No playbook found with key nda.; the dialog stays open with that message, and no version row is written.
- **empty-input**: [obj-lb-playbook-version.lb-playbook-publish.r.a-playbook-with-no-clauses-is-refused](../part-2-playbooks/obj-lb-playbook-version/lb-playbook-publish.md) · A playbook with no clauses is not published (decided; answered: q.obj-lb-playbook-version-publish-no-clauses).
- **input-while-busy**: [obj-lb-playbook-version.lb-playbook-publish.r.the-dialog-waits-while-it-publishes](../part-2-playbooks/obj-lb-playbook-version/lb-playbook-publish.md) · The dialog waits while a publish runs (today).
- **outside**: n/a, nothing leaves the app; the agent's tools read the new version on their next call.
- **part-done**: [obj-lb-playbook-version.lb-playbook-publish.r.the-playbook-is-set-live-by-its-key](../part-2-playbooks/obj-lb-playbook-version/lb-playbook-publish.md) · The last step finds the playbook row by its key (today).
- **same-time**: [obj-lb-playbook-version.r.numbers-are-unique-per-playbook](../part-2-playbooks/obj-lb-playbook-version/00-about.md) · Two versions of one playbook never share a number (today).
- **time**: n/a, a publish takes effect at once; nothing waits or runs on a clock.
- **who-may**: [obj-lb-playbook-version.lb-playbook-publish.r.only-the-owner-publishes](../part-2-playbooks/obj-lb-playbook-version/lb-playbook-publish.md) · Only the playbook's owner may publish it; editors change the draft (removed; answered: q.playbook-sharing-who-publishes).

## 8. Where the screen says something else

- screen.playbook-artifact.publish shows: Publish (on an archived playbook). What really happens: today it puts the archived playbook live again; the PM decided it is refused (rule [obj-lb-playbook.r.publish-from-archived](../part-2-playbooks/obj-lb-playbook/00-about.md)).
- screen.publish-playbook-dialog.publish-changes-publish shows: Published. Anyone signed in to your workspace can view this playbook. Everything else stays private.. What really happens: the version is live, but today the server shows every playbook to anyone who asks round the screens (rule [obj-lb-playbook.r.the-screens-hide-and-the-server-returns-everything](../part-2-playbooks/obj-lb-playbook/00-about.md)).
- screen.publish-playbook-dialog.publish-changes-publish shows: Only the owner of this playbook can publish it. Nothing was written.. What really happens: nothing is written; today the automation says this to everyone but the owner, a Legal Admin included, and the decided rule lets a Legal Admin publish (dec.2026-11-19.side-and-level-roles-given-by-six-teams), so the words and the gate are owed (rule [obj-lb-playbook-version.lb-playbook-publish.r.the-owner-or-a-legal-admin-publishes](../part-2-playbooks/obj-lb-playbook-version/lb-playbook-publish.md)).

## 9. Rules on other pages that decide part of this

- [obj-lb-playbook-version.r.the-author-is-the-platform-stamp](../part-2-playbooks/obj-lb-playbook-version/00-about.md) · A version's author is the platform user whose run wrote it (today).
- [conv.deleted-link.r.a-deleted-link-reads-as-deleted](../conventions/deleted-link.md) · A link to a thing that is gone shows a plain deleted state (decided; answered: q.obj-lb-playbook-version-publish-history-row).
- [obj-lb-playbook-version.r.numbers-are-unique-per-playbook](../part-2-playbooks/obj-lb-playbook-version/00-about.md) · Two versions of one playbook never share a number (today).
- [obj-lb-playbook.r.publish-from-archived](../part-2-playbooks/obj-lb-playbook/00-about.md) · Publish refuses an archived playbook (decided; answered: q.obj-lb-playbook-publish-from-archived).
- [obj-lb-playbook.r.the-screens-hide-and-the-server-returns-everything](../part-2-playbooks/obj-lb-playbook/00-about.md) · Today the screens hide what a person may not see, and the server returns every playbook (today).

## 10. Open questions on the way

- [q.obj-lb-playbook-publish-from-archived](../part-2-playbooks/obj-lb-playbook/00-about.md) (one-way door, answered): The owner can press Publish on an archived playbook, and it goes live again at once, so reviews use it. Should publish refuse an archived playbook until it is restored to drafts? If no answer: wait.
- [q.obj-lb-playbook-version-publish-history-row](../part-2-playbooks/obj-lb-playbook-version/lb-playbook-publish.md) (one-way door, answered): Should each publish write a history row, and what may it copy? If no answer: wait.
- [q.obj-lb-playbook-version-publish-no-clauses](../part-2-playbooks/obj-lb-playbook-version/lb-playbook-publish.md) (one-way door, answered): Today a playbook with no clauses at all publishes, as an empty version that reviews then use. Should publish refuse it? If no answer: wait.
- [q.obj-lb-playbook-version-publish-refuses-empty](../part-2-playbooks/obj-lb-playbook-version/lb-playbook-publish.md) (one-way door, answered): Today a playbook publishes with blank clauses, and with no clauses at all. Should publish refuse a clause with no Starting Position? If no answer: wait.
- [q.obj-lb-playbook-version-who-publishes](../part-2-playbooks/obj-lb-playbook-version/lb-playbook-publish.md) (one-way door, answered): Anyone who may open a playbook's chat may edit it. May those editors also publish it, or only the owner? If no answer: wait.
- [q.playbook-publish-and-share](../part-2-playbooks/obj-lb-playbook/set-audience.md) (one-way door, answered): Is who can view a playbook chosen in the Publish dialog, or in a separate Share dialog? Is there an Unpublish? If no answer: wait.
- [q.playbook-sharing-who-publishes](../part-2-playbooks/obj-lb-playbook/set-audience.md) (one-way door, answered): Who may publish a playbook? Today's code: the owner alone. Editors change the draft, and only the owner presses Publish, so one person signs off what reviews use. If no answer: wait.
- [q.obj-lb-playbook-version-publish-empty-details](../part-2-playbooks/obj-lb-playbook-version/lb-playbook-publish.md) (two-way door, answered): Two small points the Starting Position answer left. Do words of only spaces count as a Starting Position? Is a refused clause named by its title or its key? If no answer: count only spaces as none, and name each clause by its title (recommended).

See also: [the obj-lb-playbook-version page](../part-2-playbooks/obj-lb-playbook-version/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
