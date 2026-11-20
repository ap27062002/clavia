---
id: book.answer-obj-lb-playbook-lb-playbook-duplicate
kind: generated
title: What happens when someone does this: Copy a playbook (Duplicate, or Clone)
status: generated
---

# What happens when: Copy a playbook (Duplicate, or Clone)

Action `obj-lb-playbook.lb-playbook-duplicate`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md](../part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Clone, then Cloning…" on This chat is the owner's (the page that says This chat is the owner's. Clone is drawn only where it can run (obj-lb-playbook.lb-playbook-duplicate.r.clone-is-offered-only-where-it-can-run): never to a Non-Legal viewer, and not to a non-owner on a playbook never published, whose copy would be refused. It copies the published version); "Duplicate" on Playbooks list (a row's menu; only where a copy can run: a person on the Legal side, and another's playbook only once published).
- **Where the code starts it:** `screen.playbooks-list-screen.duplicate`, `screen.playbook-chat-gate.clone`.
- **Its own rules:** 15 (6 decided, 2 removed, 7 today).
- **Linked things it reaches:** 16 rows. **People part way through:** 0 rows.
- **At a glance:** obj-lb-playbook-clause.l.playbook → copy; obj-lb-playbook-version.l.playbook → clear; obj-lb-playbook.l.chat → clear; obj-lb-playbook.l.last-editor → clear; obj-lb-playbook.l.old-member-owner → clear; obj-lb-playbook.l.owner → clear; obj-lb-playbook.l.shared-with → clear; obj-lb-playbook.l.source-eb-artifact → clear; obj-lb-playbook.l.source-eb-playbook → clear; obj-lb-playbook.l.chat → clear; obj-lb-playbook.l.last-editor → clear; obj-lb-playbook.l.old-member-owner → clear; obj-lb-playbook.l.owner → clear; obj-lb-playbook.l.shared-with → clear; obj-lb-playbook.l.source-eb-artifact → clear; obj-lb-playbook.l.source-eb-playbook → clear. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

Anyone on the Legal side who may see a playbook may copy it. The chat gate's Clone calls
`LB | playbook.duplicate`. The playbook view's title menu, on the canvas and on the link page, has no
Clone: the PM took it out in LB-600 (obj-lb-playbook.lb-playbook-duplicate.r.the-title-menu-has-no-clone). The list's row menu has Duplicate
too, which calls the same automation: it left the list in LB-309 and came back in LB-212
(obj-lb-playbook.r.the-list-row-menu-holds-copy-link-and-download), shown only where a copy can run. The copy is a new draft
at version 1, owned by whoever made it, with the clauses copied under new keys and one version row.

The PM decided one name for every copy, "<name> copy". Clone and the list's Duplicate both send it
now, through one shared name (fe:clavia/playbooks/useClonePlaybook.ts "export const clonedName").

Someone who does not own the playbook copies its published version, the only one they were shown.
The owner copies the playbook as it reads now.

(from [part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md](../part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md))

## 2. Rules it follows

#### obj-lb-playbook.lb-playbook-duplicate.r.what-the-copy-carries · The copy carries the name, the description, what it applies to and the clauses, and nothing about who sees it
**When** a playbook is copied, **the system shall** write a new playbook row with the given name, the source's description and what it applies to, status draft, version 1 and the time now, and shall not copy who can view it, its people, its link name, the agent's ids or its chat; the platform stamps the person who copied it as owner and last editor.
- Status: today.
- Example obj-lb-playbook.lb-playbook-duplicate.x.ben-clones-vendor-msa: Given Ana owns "Vendor MSA", published as v3 to the workspace, link name vendor-msa-a1b2c3, 12 clauses, a chat of her own; Ben may see it. When Ben opens it and presses Clone. Then a new draft "Vendor MSA copy" exists, owned by Ben, at version 1, with 12 clauses from v3 and one version row "Copied from Vendor MSA version 3"; the copy has no audience, no people, no link name, no agent ids and no chat id; Ben lands on the copy's page and reads "You're now viewing your copy."; read back: Ben's Playbooks list, read again, shows "Vendor MSA copy" under Yours as a Draft with 12 clauses.

#### obj-lb-playbook.lb-playbook-duplicate.r.a-copy-starts-with-no-chat · A copy starts with no chat of its own
**When** a playbook is copied, **the system shall** give the copy no chat id, so its first Edit with chat starts a new chat.
- Status: today; answered: q.obj-lb-playbook-chat-id-when-copied-or-gone.
- Example obj-lb-playbook.lb-playbook-duplicate.x.ben-clones-vendor-msa: Given Ana owns "Vendor MSA", published as v3 to the workspace, link name vendor-msa-a1b2c3, 12 clauses, a chat of her own; Ben may see it. When Ben opens it and presses Clone. Then a new draft "Vendor MSA copy" exists, owned by Ben, at version 1, with 12 clauses from v3 and one version row "Copied from Vendor MSA version 3"; the copy has no audience, no people, no link name, no agent ids and no chat id; Ben lands on the copy's page and reads "You're now viewing your copy."; read back: Ben's Playbooks list, read again, shows "Vendor MSA copy" under Yours as a Draft with 12 clauses.

#### obj-lb-playbook.lb-playbook-duplicate.r.the-copy-is-named-name-copy · Every copy is named "<name> copy"
**When** a playbook is copied from any control, **the system shall** name the copy "<name> copy", and "Untitled playbook copy" when the source has no name.
- Status: decided; answered: q.obj-lb-playbook-duplicate-name.
- Example obj-lb-playbook.lb-playbook-duplicate.x.ben-clones-vendor-msa: Given Ana owns "Vendor MSA", published as v3 to the workspace, link name vendor-msa-a1b2c3, 12 clauses, a chat of her own; Ben may see it. When Ben opens it and presses Clone. Then a new draft "Vendor MSA copy" exists, owned by Ben, at version 1, with 12 clauses from v3 and one version row "Copied from Vendor MSA version 3"; the copy has no audience, no people, no link name, no agent ids and no chat id; Ben lands on the copy's page and reads "You're now viewing your copy."; read back: Ben's Playbooks list, read again, shows "Vendor MSA copy" under Yours as a Draft with 12 clauses.

#### obj-lb-playbook.lb-playbook-duplicate.r.today-clone-names-it-cloned · Today Clone names the copy "<name> (Cloned)"
**When** a person presses Clone, **the system shall** name the copy "<name> (Cloned)". (This is the old behaviour; Clone now uses the decided name, obj-lb-playbook.lb-playbook-duplicate.r.the-copy-is-named-name-copy.)
- Status: removed.
- Example obj-lb-playbook.lb-playbook-duplicate.x.today-clone-says-cloned: Given Ben may see Ana's published "Vendor MSA". When Ben presses Clone. Then today the copy is named "Vendor MSA (Cloned)"; read back: Ben's list shows "Vendor MSA (Cloned)".

#### obj-lb-playbook.lb-playbook-duplicate.r.the-clauses-are-copied-under-new-keys · Every clause is copied under a key of the copy
**When** a playbook is copied, **the system shall** write one clause row for each clause of the source, or of the chosen version's snapshot, keyed `<new key>-<clause id>`, with its section, its order and every wording field, the fourth fallback and the hidden drafting wording included; a source with no clauses gives an empty draft.
- Status: today.
- Example obj-lb-playbook.lb-playbook-duplicate.x.ben-clones-vendor-msa: Given Ana owns "Vendor MSA", published as v3 to the workspace, link name vendor-msa-a1b2c3, 12 clauses, a chat of her own; Ben may see it. When Ben opens it and presses Clone. Then a new draft "Vendor MSA copy" exists, owned by Ben, at version 1, with 12 clauses from v3 and one version row "Copied from Vendor MSA version 3"; the copy has no audience, no people, no link name, no agent ids and no chat id; Ben lands on the copy's page and reads "You're now viewing your copy."; read back: Ben's Playbooks list, read again, shows "Vendor MSA copy" under Yours as a Draft with 12 clauses.

#### obj-lb-playbook.lb-playbook-duplicate.r.the-copy-gets-version-1 · The copy gets one version row, version 1
**When** a playbook is copied, **the system shall** write one version row for the copy, number 1, named "Copied from <name>" (with " version <n>" when copied from a version), holding a snapshot of the copied clauses.
- Status: decided; answered: q.obj-lb-playbook-version-when-made.
- Example obj-lb-playbook.lb-playbook-duplicate.x.ben-clones-vendor-msa: Given Ana owns "Vendor MSA", published as v3 to the workspace, link name vendor-msa-a1b2c3, 12 clauses, a chat of her own; Ben may see it. When Ben opens it and presses Clone. Then a new draft "Vendor MSA copy" exists, owned by Ben, at version 1, with 12 clauses from v3 and one version row "Copied from Vendor MSA version 3"; the copy has no audience, no people, no link name, no agent ids and no chat id; Ben lands on the copy's page and reads "You're now viewing your copy."; read back: Ben's Playbooks list, read again, shows "Vendor MSA copy" under Yours as a Draft with 12 clauses.

#### obj-lb-playbook.lb-playbook-duplicate.r.clone-is-offered-only-where-it-can-run · Clone is offered only where the copy can run
**While** the person is not the owner and the playbook was never published, **the system shall** not offer Clone, so nobody is offered a copy that is always refused; the owner, and anyone on the Legal side reading a playbook that has a published version, is offered it.
- Status: decided; answered: q.obj-lb-playbook-clone-on-an-unpublished-draft.
- Example obj-lb-playbook.lb-playbook-duplicate.x.priya-sees-no-clone-on-a-draft: Given Ana owns the draft "Vendor MSA", never published; Priya is a Legal Admin and reads it. When Priya opens its chat, which is Ana's. Then the chat gate offers no Clone.

#### obj-lb-playbook.lb-playbook-duplicate.r.the-title-menu-has-no-clone · The playbook view's title menu offers no Clone
**The system shall** not offer Clone in a playbook's title menu, on the canvas or on the link page, to anyone, owner or not; a copy is made with the list's Duplicate, or with the chat gate's Clone.
- Status: decided; answered: q.playbook-title-menu-clone.
- Example obj-lb-playbook.lb-playbook-duplicate.x.ana-finds-no-clone-in-the-title-menu: Given Ana owns "Vendor MSA", published; Ben is a lawyer on the Legal side and may see it. When Ana opens the title menu of "Vendor MSA", and Ben opens it on its link page. Then Ana's menu offers Rename, Versions, Archive and Delete, and no Clone; Ben is offered no menu item, and no Clone.

#### obj-lb-playbook.lb-playbook-duplicate.r.someone-else-copies-only-the-published-version · Someone who does not own a playbook copies only its published version
**If** a person who does not own the playbook asks to copy its draft, an older version, or a playbook never published, **then the system shall** refuse and write nothing, and say to copy the published version.
- Status: today.
- Example obj-lb-playbook.lb-playbook-duplicate.x.ben-asks-for-the-draft: Given Ana owns "Vendor MSA", published as v3, with unpublished edits since. When Ben calls the duplicate automation for "Vendor MSA" with no version, going round the screens. Then the call is refused with words that say to copy version 3 instead, and nothing is written.

#### obj-lb-playbook.lb-playbook-duplicate.r.only-legal-may-copy · Only someone on the Legal side may copy a playbook
**If** a person who does not hold the Legal access side role asks to copy a playbook, **then the system shall** refuse and write nothing, because a copy is a new playbook; they may still view and download the playbooks shared with them. The gate reads the Legal access role in `legalAccess`. A share role on a chat never counts.
- Status: decided; answered: q.obj-lb-playbook-non-legal-clone.
- Uses the test [obj-lb-playbook.c.may-create](../part-2-playbooks/obj-lb-playbook/00-about.md) (may create a playbook): the person is on the Legal side, at any level — a Legal Admin, a Legal Senior or a Legal Junior: they hold the Legal access side role, read from the settings row's `legalAccess.legalSideRoleIds` (dec.2026-11-19.side-and-level-roles-given-by-six-teams). Nobody on the Non-Legal side may, at any level, a Non-Legal Admin included, and a share role (Admin, Contributor or Commenter) on some chat or playbook never counts. The PM's 2026-11-17 correction that Legal and Non-Legal are not levels (q.obj-lb-playbook-legal-and-non-legal-are-teams-not-roles) still holds: the side is given, with the level, by the one of six teams a person is in, and the gate reads the side role. Today the app creates through the create automation, which refuses anyone else; a direct write of the row is still open to anyone signed in. The automation and the Playbooks list (`mayCreatePlaybook`, which draws New Playbook) both read three role ids written into the code: the old Legal app role and two workspace Admin roles, so a Non-Legal person who holds a workspace Admin role is let in. Reading the ids from the code instead of the Legal access role in `legalAccess` is a gap
- Example obj-lb-playbook.lb-playbook-duplicate.x.nora-cannot-clone: Given Ana's "Vendor MSA" is published to the workspace; Nora works in Sales, does not hold the Legal access side role, and may see it. When Nora asks to clone "Vendor MSA". Then the copy is refused, and nothing is written; Nora can still read "Vendor MSA" and download it.

#### obj-lb-playbook.lb-playbook-duplicate.r.the-owner-saves-before-a-clone · The owner's unsaved typing is saved before the copy
**When** the owner clones the newest version, **the system shall** first save what is typed and not yet saved, and **if** that save fails, **then it shall** not copy and say "Couldn't save your last changes, so the playbook was not cloned. Try again." (This was the title menu's Clone. It left with it in LB-600: obj-lb-playbook.lb-playbook-duplicate.r.the-title-menu-has-no-clone.)
- Status: removed.
- Example obj-lb-playbook.lb-playbook-duplicate.x.the-save-fails-first: Given Ana is typing in "NDA" and the network drops before the save. When Ana presses Clone in the title menu. Then no copy is made; read back: the Playbooks list, read again, has no new copy; the screen says "Couldn't save your last changes, so the playbook was not cloned. Try again.".

#### obj-lb-playbook.lb-playbook-duplicate.r.where-the-copy-shows · Duplicate keeps the list on screen; Clone opens the copy
**When** a copy is made from the list, **the system shall** keep the list on screen and make the new row glow once it is read; **when** it is made by Clone, it shall open the copy on its own page and say "You're now viewing your copy."
- Status: today.
- Example obj-lb-playbook.lb-playbook-duplicate.x.ben-clones-vendor-msa: Given Ana owns "Vendor MSA", published as v3 to the workspace, link name vendor-msa-a1b2c3, 12 clauses, a chat of her own; Ben may see it. When Ben opens it and presses Clone. Then a new draft "Vendor MSA copy" exists, owned by Ben, at version 1, with 12 clauses from v3 and one version row "Copied from Vendor MSA version 3"; the copy has no audience, no people, no link name, no agent ids and no chat id; Ben lands on the copy's page and reads "You're now viewing your copy."; read back: Ben's Playbooks list, read again, shows "Vendor MSA copy" under Yours as a Draft with 12 clauses.
- Example obj-lb-playbook.lb-playbook-duplicate.x.ana-duplicates-from-the-list: Given Ana owns the draft "NDA" with 5 clauses. When Ana chooses Duplicate on its row in the Playbooks list. Then the list stays on screen, and the row "NDA copy" glows once it is read; read back: the list, read again, shows "NDA copy" as a draft with 5 clauses.

#### obj-lb-playbook.lb-playbook-duplicate.r.a-copy-that-fails-says-so · A refused or failed copy says so, in words that differ by control
**If** the copy is refused or fails, **then the system shall** say "Couldn't duplicate this playbook. Try again." on the list, with the refusal's own words when there are some, and "Couldn't clone this artifact. Try again." after Clone.
- Status: today.
- Example obj-lb-playbook.lb-playbook-duplicate.x.the-source-is-gone: Given Ana's list still shows "Old NDA", which another tab of hers deleted a moment ago. When Ana chooses Duplicate on its row. Then the call is refused with "No playbook found with key <its key>."; the list shows that refusal, and no copy appears.

#### obj-lb-playbook.lb-playbook-duplicate.r.a-step-that-fails-leaves-a-part-copy · A copy that fails after its first write leaves a part copy
**If** the clause step or the version step fails after the new playbook row is written, **then the system shall**, today, stop there and leave the new draft with what was written so far, while the screen says the copy failed.
- Status: today.
- Example obj-lb-playbook.lb-playbook-duplicate.x.the-clause-step-fails: Given Ana duplicates "NDA", with 5 clauses. When the new row is written and the clause step fails. Then today a draft "NDA copy" exists with no clauses and no version row; the screen says "Couldn't duplicate this playbook. Try again."; read back: Ana's list, read again, shows "NDA copy" with 0 clauses.

#### obj-lb-playbook.lb-playbook-duplicate.r.two-copies-at-once · Two copies with one name at once each get a key of their own
**If** two copies with the same name are made at the same moment, **then the system shall** give the second one the next free key, with -2, so both copies exist.
- Status: decided; answered: q.obj-lb-playbook-duplicate-same-time.
- Example obj-lb-playbook.lb-playbook-duplicate.x.two-copies-at-once: Given "NDA" is published to the workspace, and no playbook has the key nda-copy. When Ana and Ben each duplicate "NDA" in the same second. Then one copy has the key nda-copy and the other nda-copy-2; read back: the Playbooks list, read again, shows both copies.

## 3. What happens to linked things

### Links this action changes

- **obj-lb-playbook-clause.l.playbook** (obj-lb-playbook-clause → obj-lb-playbook): **copy**. Each clause is written again under a key of the copy, naming the copy; the source's clauses are not touched.
  - Rule [obj-lb-playbook.lb-playbook-duplicate.r.the-clauses-are-copied-under-new-keys](../part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md) · Every clause is copied under a key of the copy (its words are above).
- **obj-lb-playbook-version.l.playbook** (obj-lb-playbook-version → obj-lb-playbook): **clear**. The source's versions are not copied; the copy gets one version row of its own, version 1.
  - Rule [obj-lb-playbook.lb-playbook-duplicate.r.the-copy-gets-version-1](../part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md) · The copy gets one version row, version 1 (its words are above).
- **obj-lb-playbook.l.chat** (obj-lb-playbook → n/a: the platform's own chat case `service_hub_case`, with no page; see the Not written table on part-0-front/features.md): **clear**. The copy holds no chat id, and its first Edit with chat starts a new chat.
  - Rule [obj-lb-playbook.lb-playbook-duplicate.r.a-copy-starts-with-no-chat](../part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md) · A copy starts with no chat of its own (its words are above).
- **obj-lb-playbook.l.last-editor** (obj-lb-playbook → n/a: a platform user of the tenant, which is not a record of this app and has no page): **clear**. The copy's last editor is the person who copied it.
  - Rule [obj-lb-playbook.lb-playbook-duplicate.r.what-the-copy-carries](../part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md) · The copy carries the name, the description, what it applies to and the clauses, and nothing about who sees it (its words are above).
- **obj-lb-playbook.l.old-member-owner** (obj-lb-playbook → n/a: a member row, stored in `OBJ_lb_member`, whose thing page belongs to Settings and is not written): **clear**. The old member key is not written on the copy.
  - Rule [obj-lb-playbook.lb-playbook-duplicate.r.what-the-copy-carries](../part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md) · The copy carries the name, the description, what it applies to and the clauses, and nothing about who sees it (its words are above).
- **obj-lb-playbook.l.owner** (obj-lb-playbook → n/a: a platform user of the tenant, which is not a record of this app and has no page): **clear**. The copy does not take the source's owner; the platform stamps the person who copied it.
  - Rule [obj-lb-playbook.lb-playbook-duplicate.r.what-the-copy-carries](../part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md) · The copy carries the name, the description, what it applies to and the clauses, and nothing about who sees it (its words are above).
- **obj-lb-playbook.l.shared-with** (obj-lb-playbook → n/a: platform users of the tenant, which are not records of this app and have no page): **clear**. The copy has no people; it is its owner's alone.
  - Rule [obj-lb-playbook.lb-playbook-duplicate.r.what-the-copy-carries](../part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md) · The copy carries the name, the description, what it applies to and the clauses, and nothing about who sees it (its words are above).
- **obj-lb-playbook.l.source-eb-artifact** (obj-lb-playbook → n/a: the platform's canvas record `e_artifact_detail`, with no page; see the Not written table on part-0-front/features.md): **clear**. The copy holds no agent canvas id.
  - Rule [obj-lb-playbook.lb-playbook-duplicate.r.what-the-copy-carries](../part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md) · The copy carries the name, the description, what it applies to and the clauses, and nothing about who sees it (its words are above).
- **obj-lb-playbook.l.source-eb-playbook** (obj-lb-playbook → e-playbook): **clear**. The copy holds no agent playbook id, so an import never writes into it.
  - Rule [obj-lb-playbook.lb-playbook-duplicate.r.what-the-copy-carries](../part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md) · The copy carries the name, the description, what it applies to and the clauses, and nothing about who sees it (its words are above).

### Links the obj-lb-playbook stores, when it is copied

- **obj-lb-playbook.l.chat** (to n/a: the platform's own chat case `service_hub_case`, with no page; see the Not written table on part-0-front/features.md): **clear**. Home: [obj-lb-playbook.l.chat](../part-2-playbooks/obj-lb-playbook/00-about.md).
  - Rule [obj-lb-playbook.lb-playbook-duplicate.r.a-copy-starts-with-no-chat](../part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md) · A copy starts with no chat of its own (its words are above).
- **obj-lb-playbook.l.last-editor** (to n/a: a platform user of the tenant, which is not a record of this app and has no page): **clear**. Home: [obj-lb-playbook.l.last-editor](../part-2-playbooks/obj-lb-playbook/00-about.md).
  - Rule [obj-lb-playbook.lb-playbook-duplicate.r.what-the-copy-carries](../part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md) · The copy carries the name, the description, what it applies to and the clauses, and nothing about who sees it (its words are above).
- **obj-lb-playbook.l.old-member-owner** (to n/a: a member row, stored in `OBJ_lb_member`, whose thing page belongs to Settings and is not written): **clear**. Home: [obj-lb-playbook.l.old-member-owner](../part-2-playbooks/obj-lb-playbook/00-about.md).
  - Rule [obj-lb-playbook.lb-playbook-duplicate.r.what-the-copy-carries](../part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md) · The copy carries the name, the description, what it applies to and the clauses, and nothing about who sees it (its words are above).
- **obj-lb-playbook.l.owner** (to n/a: a platform user of the tenant, which is not a record of this app and has no page): **clear**. Home: [obj-lb-playbook.l.owner](../part-2-playbooks/obj-lb-playbook/00-about.md).
  - Rule [obj-lb-playbook.lb-playbook-duplicate.r.what-the-copy-carries](../part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md) · The copy carries the name, the description, what it applies to and the clauses, and nothing about who sees it (its words are above).
- **obj-lb-playbook.l.shared-with** (to n/a: platform users of the tenant, which are not records of this app and have no page): **clear**. Home: [obj-lb-playbook.l.shared-with](../part-2-playbooks/obj-lb-playbook/00-about.md).
  - Rule [obj-lb-playbook.lb-playbook-duplicate.r.what-the-copy-carries](../part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md) · The copy carries the name, the description, what it applies to and the clauses, and nothing about who sees it (its words are above).
- **obj-lb-playbook.l.source-eb-artifact** (to n/a: the platform's canvas record `e_artifact_detail`, with no page; see the Not written table on part-0-front/features.md): **clear**. Home: [obj-lb-playbook.l.source-eb-artifact](../part-2-playbooks/obj-lb-playbook/00-about.md).
  - Rule [obj-lb-playbook.lb-playbook-duplicate.r.what-the-copy-carries](../part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md) · The copy carries the name, the description, what it applies to and the clauses, and nothing about who sees it (its words are above).
- **obj-lb-playbook.l.source-eb-playbook** (to e-playbook): **clear**. Home: [obj-lb-playbook.l.source-eb-playbook](../part-2-playbooks/obj-lb-playbook/00-about.md).
  - Rule [obj-lb-playbook.lb-playbook-duplicate.r.what-the-copy-carries](../part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md) · The copy carries the name, the description, what it applies to and the clauses, and nothing about who sees it (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **call-fails**: [obj-lb-playbook.lb-playbook-duplicate.x.the-clause-step-fails](../part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md). Given Ana duplicates "NDA", with 5 clauses. When the new row is written and the clause step fails. Then today a draft "NDA copy" exists with no clauses and no version row; the screen says "Couldn't duplicate this playbook. Try again."; read back: Ana's list, read again, shows "NDA copy" with 0 clauses.
- **changed-while-open**: [obj-lb-playbook.lb-playbook-duplicate.r.the-owner-saves-before-a-clone](../part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md) · The owner's unsaved typing is saved before the copy (removed).
- **copy**: [obj-lb-playbook.lb-playbook-duplicate.r.what-the-copy-carries](../part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md) · The copy carries the name, the description, what it applies to and the clauses, and nothing about who sees it (today).
- **deleted-link**: [obj-lb-playbook.lb-playbook-duplicate.x.the-source-is-gone](../part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md). Given Ana's list still shows "Old NDA", which another tab of hers deleted a moment ago. When Ana chooses Duplicate on its row. Then the call is refused with "No playbook found with key <its key>."; the list shows that refusal, and no copy appears.
- **empty-input**: [obj-lb-playbook.lb-playbook-duplicate.r.the-copy-is-named-name-copy](../part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md) · Every copy is named "<name> copy" (decided; answered: q.obj-lb-playbook-duplicate-name).
- **outside**: n/a, nothing leaves Legal Brain.
- **part-done**: [obj-lb-playbook.lb-playbook-duplicate.r.a-step-that-fails-leaves-a-part-copy](../part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md) · A copy that fails after its first write leaves a part copy (today).
- **same-time**: [obj-lb-playbook.lb-playbook-duplicate.r.two-copies-at-once](../part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md) · Two copies with one name at once each get a key of their own (decided; answered: q.obj-lb-playbook-duplicate-same-time).
- **time**: n/a, the copy is made at once.
- **who-may**: [obj-lb-playbook.lb-playbook-duplicate.r.only-legal-may-copy](../part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md) · Only someone on the Legal side may copy a playbook (decided; answered: q.obj-lb-playbook-non-legal-clone).

## 8. Where the screen says something else

- screen.playbook-chat-gate.clone shows: Couldn't clone this artifact. Try again.. What really happens: the refusal's own reason is dropped, and the word is artifact, not playbook (rule [obj-lb-playbook.lb-playbook-duplicate.r.a-copy-that-fails-says-so](../part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md)).

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

- [q.obj-lb-playbook-non-legal-clone](../part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md) (one-way door, answered): Only the Legal team may create a playbook. May a Non-Legal person still clone one shared with them? If no answer: wait.
- [q.obj-lb-playbook-version-when-made](../part-2-playbooks/obj-lb-playbook-version/00-about.md) (one-way door, answered): When is a playbook version saved? If no answer: wait.
- [q.obj-lb-playbook-chat-id-when-copied-or-gone](../part-2-playbooks/obj-lb-playbook/00-about.md) (two-way door, answered): Once a playbook keeps the id of its chat, what does a copy get, and what happens when that chat is deleted? If no answer: a copy starts with no chat id; a deleted chat clears the id, and the next Edit with chat starts a new one (recommended).
- [q.obj-lb-playbook-clone-on-an-unpublished-draft](../part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md) (two-way door, answered): An Admin or an editor now sees a draft they do not own. The copy of a never-published playbook by anyone but its owner is always refused. Is Clone offered to them there? If no answer: hide Clone from anyone but the owner while the playbook was never published (recommended).
- [q.obj-lb-playbook-duplicate-name](../part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md) (two-way door, answered): Duplicate names a copy "<name> copy" and Clone names it "<name> (Cloned)". Which one name? If no answer: one name for every copy: <name> copy (recommended).
- [q.obj-lb-playbook-duplicate-same-time](../part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md) (two-way door, answered): Two copies with the same name made in the same second both pick the same new key. What should the second one do? If no answer: the second takes the next free key, with -2, and both copies exist (recommended).
- [q.playbook-title-menu-clone](../part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md) (two-way door, answered): The playbook view's title menu offers Clone, beside the list's Duplicate and the chat gate's Clone. Keep it there? If no answer: no: take Clone out of the title menu, on the canvas and on the link page (recommended).

See also: [the obj-lb-playbook page](../part-2-playbooks/obj-lb-playbook/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
