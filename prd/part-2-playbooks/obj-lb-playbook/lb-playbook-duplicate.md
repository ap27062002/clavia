---
id: obj-lb-playbook.lb-playbook-duplicate
kind: action
thing: obj-lb-playbook
verb: copy
title: Copy a playbook (Duplicate, or Clone)
feature: feat.playbooks-archive-and-delete.scope.duplicate
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.playbooks-list-screen.duplicate, screen.playbook-chat-gate.clone]
started_by: []
touches: [obj-lb-playbook.l.owner, obj-lb-playbook.l.last-editor, obj-lb-playbook.l.shared-with, obj-lb-playbook.l.old-member-owner, obj-lb-playbook.l.source-eb-playbook, obj-lb-playbook.l.source-eb-artifact, obj-lb-playbook.l.chat, obj-lb-playbook-clause.l.playbook, obj-lb-playbook-version.l.playbook]
writes_fields: [obj-lb-playbook.f.playbook-key, obj-lb-playbook.f.name, obj-lb-playbook.f.description, obj-lb-playbook.f.status, obj-lb-playbook.f.version, obj-lb-playbook.f.updated-at, obj-lb-playbook.f.applies-to, obj-lb-playbook-clause.f.clause-key, obj-lb-playbook-clause.f.playbook, obj-lb-playbook-clause.f.section, obj-lb-playbook-clause.f.section-order, obj-lb-playbook-clause.f.clause-order, obj-lb-playbook-clause.f.title, obj-lb-playbook-clause.f.starting-position, obj-lb-playbook-clause.f.not-acceptable, obj-lb-playbook-clause.f.fallback-1, obj-lb-playbook-clause.f.fallback-2, obj-lb-playbook-clause.f.fallback-3, obj-lb-playbook-clause.f.fallback-4, obj-lb-playbook-version.f.version-key, obj-lb-playbook-version.f.playbook, obj-lb-playbook-version.f.number, obj-lb-playbook-version.f.name, obj-lb-playbook-version.f.by-label, obj-lb-playbook-version.f.created-at, obj-lb-playbook-version.f.snapshot]
writes_history: []
edits_kinds: []
reads: [obj-lb-playbook-clause, obj-lb-playbook-version]
status: draft
old_ids: []
---

# Copy a playbook (Duplicate, or Clone)

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/obj-lb-playbook-lb-playbook-duplicate.md](../../answers/obj-lb-playbook-lb-playbook-duplicate.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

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

## 2. Rules

#### obj-lb-playbook.lb-playbook-duplicate.r.what-the-copy-carries · The copy carries the name, the description, what it applies to and the clauses, and nothing about who sees it
**When** a playbook is copied, **the system shall** write a new playbook row with the given name, the source's description and what it applies to, status draft, version 1 and the time now, and shall not copy who can view it, its people, its link name, the agent's ids or its chat; the platform stamps the person who copied it as owner and last editor.

```rule
id: obj-lb-playbook.lb-playbook-duplicate.r.what-the-copy-carries
ears: event
uses: [obj-lb-playbook.f.owner-user-id]
cases: [copy]
states: [obj-lb-playbook.s.draft]
status: today
decision: dec.2026-10-31.playbook-owner-is-the-signed-in-user
questions: []
examples: [obj-lb-playbook.lb-playbook-duplicate.x.ben-clones-vendor-msa]
proofs: []
sources:
  - live:playbook.duplicate.v2.ts "Create the new playbook as a draft"
  - live:playbook.duplicate.v2.ts "applies_to: planTheDuplicate.result.applies_to.map((v) => v),"
  - fe:clavia/playbooks/useClonePlaybook.ts "copy it. The copy is the cloner's"
```

#### obj-lb-playbook.lb-playbook-duplicate.r.a-copy-starts-with-no-chat · A copy starts with no chat of its own
**When** a playbook is copied, **the system shall** give the copy no chat id, so its first Edit with chat starts a new chat.

```rule
id: obj-lb-playbook.lb-playbook-duplicate.r.a-copy-starts-with-no-chat
ears: event
uses: [obj-lb-playbook.f.chat-id]
cases: [copy]
states: [obj-lb-playbook.s.draft]
status: today
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.obj-lb-playbook-chat-id-when-copied-or-gone]
examples: [obj-lb-playbook.lb-playbook-duplicate.x.ben-clones-vendor-msa]
proofs: [tests/automations/6ae914b59be7ac5b0797cd3c.json#duplicate-leaves-chat-id-empty]
sources:
  - pm:answers.md "a copy starts fresh with no chat id and starts a new chat"
  - live:playbook.duplicate.v2.ts "applies_to: planTheDuplicate.result.applies_to.map((v) => v),"
```

The copy's new row names its fields one by one, and `chat_id` is not among them, so a copy keeps no
chat id (live:playbook.duplicate.v2.ts "Create the new playbook as a draft").

#### obj-lb-playbook.lb-playbook-duplicate.r.the-copy-is-named-name-copy · Every copy is named "<name> copy"
**When** a playbook is copied from any control, **the system shall** name the copy "<name> copy", and "Untitled playbook copy" when the source has no name.

```rule
id: obj-lb-playbook.lb-playbook-duplicate.r.the-copy-is-named-name-copy
ears: event
uses: [obj-lb-playbook.f.name]
cases: [copy]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.obj-lb-playbook-duplicate-name]
examples: [obj-lb-playbook.lb-playbook-duplicate.x.ben-clones-vendor-msa]
proofs: []
sources:
  - pm:answers.md "from the list and from Clone alike"
  - fe:clavia/playbooks/useClonePlaybook.ts "|| 'Untitled playbook'} copy`"
  - fe:clavia/playbooks/PlaybooksListScreen.tsx "name: clonedName(row.name),"
  - fe:clavia/playbooks/useClonePlaybook.ts "name: clonedName(source.name),"
```

#### obj-lb-playbook.lb-playbook-duplicate.r.today-clone-names-it-cloned · Today Clone names the copy "<name> (Cloned)"
**When** a person presses Clone, **the system shall** name the copy "<name> (Cloned)". (This is the old behaviour; Clone now uses the decided name, obj-lb-playbook.lb-playbook-duplicate.r.the-copy-is-named-name-copy.)

```rule
id: obj-lb-playbook.lb-playbook-duplicate.r.today-clone-names-it-cloned
ears: event
uses: [obj-lb-playbook.f.name]
cases: [copy]
states: []
status: removed
decision: none
questions: []
examples: [obj-lb-playbook.lb-playbook-duplicate.x.today-clone-says-cloned]
proofs: []
sources:
  - fe:clavia/playbooks/useClonePlaybook.ts "as the list's Duplicate names it (PB-19: one rule for both)"
```

#### obj-lb-playbook.lb-playbook-duplicate.r.the-clauses-are-copied-under-new-keys · Every clause is copied under a key of the copy
**When** a playbook is copied, **the system shall** write one clause row for each clause of the source, or of the chosen version's snapshot, keyed `<new key>-<clause id>`, with its section, its order and every wording field, the fourth fallback and the hidden drafting wording included; a source with no clauses gives an empty draft.

```rule
id: obj-lb-playbook.lb-playbook-duplicate.r.the-clauses-are-copied-under-new-keys
ears: event
uses: [obj-lb-playbook-clause.f.clause-key, obj-lb-playbook-clause.f.fallback-4]
cases: [copy]
states: []
status: today
decision: none
questions: []
examples: [obj-lb-playbook.lb-playbook-duplicate.x.ben-clones-vendor-msa]
proofs: []
sources:
  - live:playbook.duplicate.v2.ts "Copy the clauses under the new keys"
  - live:playbook.duplicate.v2.ts "A source with no clauses is copied too, as an empty draft."
```

The new key is the copy's name in lower case with dashes, and a number added when it is taken
(live:playbook.duplicate.v2.ts "A key the caller gave is taken as it is"). Since version 29 the key
read takes only the playbooks whose key starts with the copy's key
(be:entities/WORKFLOW_DEFINITION/6ae185aef0959a6e5a716110_29.json "Read the keys already in use that start with the copy's key, so the new one is free"),
at most 500 of them, and refuses beyond that; before it read every playbook, so the QA tenant, which
holds more playbooks than that cap, refused every copy (seen on 30 Nov 2026). The clause read takes at most 500 clauses.
Both are code caps for the findings owner, not rules.

#### obj-lb-playbook.lb-playbook-duplicate.r.the-copy-gets-version-1 · The copy gets one version row, version 1
**When** a playbook is copied, **the system shall** write one version row for the copy, number 1, named "Copied from <name>" (with " version <n>" when copied from a version), holding a snapshot of the copied clauses.

```rule
id: obj-lb-playbook.lb-playbook-duplicate.r.the-copy-gets-version-1
ears: event
uses: [obj-lb-playbook-version.f.number, obj-lb-playbook-version.f.snapshot]
cases: [copy]
states: [obj-lb-playbook.s.draft]
status: decided
decision: dec.2026-11-02.playbook-versions-and-history
questions: [q.obj-lb-playbook-version-when-made]
examples: [obj-lb-playbook.lb-playbook-duplicate.x.ben-clones-vendor-msa]
proofs: []
sources:
  - pm:answers.md "a version is saved only on publish and on duplicate"
  - live:playbook.duplicate.v2.ts "Record the starting version"
  - live:playbook.duplicate.v2.ts "number: 1,"
```

The version row still writes `by_label` "Unknown user" (live:playbook.duplicate.v2.ts "by_label"),
an old member field that goes with obj-lb-playbook.r.old-member-fields-go-after-the-move.

#### obj-lb-playbook.lb-playbook-duplicate.r.clone-is-offered-only-where-it-can-run · Clone is offered only where the copy can run
**While** the person is not the owner and the playbook was never published, **the system shall** not offer Clone, so nobody is offered a copy that is always refused; the owner, and anyone on the Legal side reading a playbook that has a published version, is offered it.

```rule
id: obj-lb-playbook.lb-playbook-duplicate.r.clone-is-offered-only-where-it-can-run
ears: state
uses: [obj-lb-playbook.f.published-version, obj-lb-playbook.f.owner-user-id]
cases: [who-may]
states: [obj-lb-playbook.s.draft]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.obj-lb-playbook-clone-on-an-unpublished-draft]
examples: [obj-lb-playbook.lb-playbook-duplicate.x.priya-sees-no-clone-on-a-draft]
proofs: []
sources:
  - pm:answers.md "yes, use the recommended option for each of the small two-way questions of part-2-playbooks"
  - live:playbook.duplicate.v2.ts "only its owner can copy an unpublished playbook. Nothing was written."
  - pm:request-2026-11-19-side-and-level-access.md "I can have a person with legal, I can have a non-legal role, I can have an admin role"
```

#### obj-lb-playbook.lb-playbook-duplicate.r.the-title-menu-has-no-clone · The playbook view's title menu offers no Clone
**The system shall** not offer Clone in a playbook's title menu, on the canvas or on the link page, to anyone, owner or not; a copy is made with the list's Duplicate, or with the chat gate's Clone.

```rule
id: obj-lb-playbook.lb-playbook-duplicate.r.the-title-menu-has-no-clone
ears: ubiquitous
uses: []
cases: [who-may]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.playbook-title-menu-clone]
examples: [obj-lb-playbook.lb-playbook-duplicate.x.ana-finds-no-clone-in-the-title-menu]
proofs: []
sources:
  - pm:answers.md "Remove clone option from here."
```

#### obj-lb-playbook.lb-playbook-duplicate.r.someone-else-copies-only-the-published-version · Someone who does not own a playbook copies only its published version
**If** a person who does not own the playbook asks to copy its draft, an older version, or a playbook never published, **then the system shall** refuse and write nothing, and say to copy the published version.

```rule
id: obj-lb-playbook.lb-playbook-duplicate.r.someone-else-copies-only-the-published-version
ears: unwanted
uses: [obj-lb-playbook.f.published-version, obj-lb-playbook.f.owner-user-id]
cases: [who-may]
states: [obj-lb-playbook.s.draft, obj-lb-playbook.s.live]
status: today
decision: none
questions: []
examples: [obj-lb-playbook.lb-playbook-duplicate.x.ben-asks-for-the-draft]
proofs: []
sources:
  - live:playbook.duplicate.v2.ts "someone who does not own it copies only its published version"
  - live:playbook.duplicate.v2.ts "only its owner can copy an unpublished playbook. Nothing was written."
  - fe:clavia/playbooks/PlaybooksListScreen.tsx "fromVersion: isOwner(row, me.userId) ? undefined : (row.published_version ?? undefined),"
```

Who may see the source at all is obj-lb-playbook.r.who-may-see-a-playbook. Today the automation does
not check that, so a direct call can copy the published version of a restricted playbook; the
decided rule closes it on the server.

#### obj-lb-playbook.lb-playbook-duplicate.r.only-legal-may-copy · Only someone on the Legal side may copy a playbook
**If** a person who does not hold the Legal access side role asks to copy a playbook, **then the system shall** refuse and write nothing, because a copy is a new playbook; they may still view and download the playbooks shared with them. The gate reads the Legal access role in `legalAccess`. A share role on a chat never counts.

```rule
id: obj-lb-playbook.lb-playbook-duplicate.r.only-legal-may-copy
ears: unwanted
uses: [obj-lb-playbook.c.may-create]
cases: [who-may]
states: [obj-lb-playbook.s.live]
status: decided
decision: dec.2026-11-19.side-and-level-roles-given-by-six-teams
questions: [q.obj-lb-playbook-non-legal-clone]
examples: [obj-lb-playbook.lb-playbook-duplicate.x.nora-cannot-clone]
proofs: []
sources:
  - pm:answers.md "only Legal may clone: a clone is a kind of create, so a Non-Legal person cannot clone a playbook"
  - pm:request-2026-11-19-side-and-level-access.md "I can have a person with legal, I can have a non-legal role, I can have an admin role"
```

Today anyone who may see a playbook may clone it, and the chat gate offers Clone to everyone it
turns away (fe:clavia/playbooks/PlaybookChatGate.tsx "Cloning…"). That is a gap.

#### obj-lb-playbook.lb-playbook-duplicate.r.the-owner-saves-before-a-clone · The owner's unsaved typing is saved before the copy
**When** the owner clones the newest version, **the system shall** first save what is typed and not yet saved, and **if** that save fails, **then it shall** not copy and say "Couldn't save your last changes, so the playbook was not cloned. Try again." (This was the title menu's Clone. It left with it in LB-600: obj-lb-playbook.lb-playbook-duplicate.r.the-title-menu-has-no-clone.)

```rule
id: obj-lb-playbook.lb-playbook-duplicate.r.the-owner-saves-before-a-clone
ears: complex
uses: []
cases: [call-fails]
states: [obj-lb-playbook.s.draft]
status: removed
decision: none
questions: []
examples: [obj-lb-playbook.lb-playbook-duplicate.x.the-save-fails-first]
proofs: []
sources:
  - pm:answers.md "Remove clone option from here."
```

#### obj-lb-playbook.lb-playbook-duplicate.r.where-the-copy-shows · Duplicate keeps the list on screen; Clone opens the copy
**When** a copy is made from the list, **the system shall** keep the list on screen and make the new row glow once it is read; **when** it is made by Clone, it shall open the copy on its own page and say "You're now viewing your copy."

```rule
id: obj-lb-playbook.lb-playbook-duplicate.r.where-the-copy-shows
ears: event
uses: []
cases: []
states: [obj-lb-playbook.s.draft]
status: today
decision: none
questions: []
examples: [obj-lb-playbook.lb-playbook-duplicate.x.ben-clones-vendor-msa, obj-lb-playbook.lb-playbook-duplicate.x.ana-duplicates-from-the-list]
proofs: []
sources:
  - fe:clavia/playbooks/PlaybooksListScreen.tsx "if (result.playbook_key) flash(result.playbook_key)"
  - fe:clavia/playbooks/useClonePlaybook.ts "navigate(`/playbooks/${result.playbook_key}`, { state: { copied: true } })"
  - fe:clavia/playbooks/useClonePlaybook.ts "You're now viewing your copy."
```

#### obj-lb-playbook.lb-playbook-duplicate.r.a-copy-that-fails-says-so · A refused or failed copy says so, in words that differ by control
**If** the copy is refused or fails, **then the system shall** say "Couldn't duplicate this playbook. Try again." on the list, with the refusal's own words when there are some, and "Couldn't clone this artifact. Try again." after Clone.

```rule
id: obj-lb-playbook.lb-playbook-duplicate.r.a-copy-that-fails-says-so
ears: unwanted
uses: []
cases: [not-found, call-fails]
states: []
status: today
decision: none
questions: []
examples: [obj-lb-playbook.lb-playbook-duplicate.x.the-source-is-gone]
proofs: []
sources:
  - fe:clavia/playbooks/PlaybooksListScreen.tsx "Couldn't duplicate this playbook. Try again."
  - fe:clavia/playbooks/useClonePlaybook.ts "Couldn't clone this artifact. Try again."
  - live:playbook.duplicate.v2.ts "No playbook found with key"
```

#### obj-lb-playbook.lb-playbook-duplicate.r.a-step-that-fails-leaves-a-part-copy · A copy that fails after its first write leaves a part copy
**If** the clause step or the version step fails after the new playbook row is written, **then the system shall**, today, stop there and leave the new draft with what was written so far, while the screen says the copy failed.

```rule
id: obj-lb-playbook.lb-playbook-duplicate.r.a-step-that-fails-leaves-a-part-copy
ears: unwanted
uses: []
cases: [part-done, call-fails]
states: [obj-lb-playbook.s.draft]
status: today
decision: none
questions: []
examples: [obj-lb-playbook.lb-playbook-duplicate.x.the-clause-step-fails]
proofs: []
sources:
  - live:playbook.duplicate.v2.ts "Create the new playbook as a draft"
  - live:playbook.duplicate.v2.ts "Copy the clauses under the new keys"
```

The part copy is the person's own draft and can be deleted for real, since it was never published.

#### obj-lb-playbook.lb-playbook-duplicate.r.two-copies-at-once · Two copies with one name at once each get a key of their own
**If** two copies with the same name are made at the same moment, **then the system shall** give the second one the next free key, with -2, so both copies exist.

```rule
id: obj-lb-playbook.lb-playbook-duplicate.r.two-copies-at-once
ears: unwanted
uses: [obj-lb-playbook.f.playbook-key]
cases: [same-time]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.obj-lb-playbook-duplicate-same-time]
examples: [obj-lb-playbook.lb-playbook-duplicate.x.two-copies-at-once]
proofs: []
sources:
  - pm:answers.md "yes, use the recommended option for each of the small two-way questions of part-2-playbooks"
  - live:playbook.duplicate.v2.ts "Read the keys already in use, so the new one is free"
  - be:entities/WORKFLOW_DEFINITION/6ae185aef0959a6e5a716110_29.json "Pick the next free key, with -2, -3 and so on"
```

Both runs read the keys in use before either writes, so both can pick the same key, and the key is
the row's primary key (be:entities/ENTITY_TYPE/OBJ_lb_playbook_12.json "primaryKeyField"), so the
platform refuses the second create (LB-1233, QA: a duplicate key error). Since version 29 on QA the
second run then reads the keys again
(be:entities/WORKFLOW_DEFINITION/6ae185aef0959a6e5a716110_29.json "Read the keys in use again, now that another copy took the planned one"),
counts the key it lost as taken, and creates the copy, its clauses and its version 1 under the next
free key, once. If that create fails too, or no free key is left, the run writes nothing and answers
in its own words (be:entities/WORKFLOW_DEFINITION/6ae185aef0959a6e5a716110_29.json "Refused: another copy took").

## 3. Examples

```example
id: obj-lb-playbook.lb-playbook-duplicate.x.ben-clones-vendor-msa
rules: [obj-lb-playbook.lb-playbook-duplicate.r.what-the-copy-carries, obj-lb-playbook.lb-playbook-duplicate.r.a-copy-starts-with-no-chat, obj-lb-playbook.lb-playbook-duplicate.r.the-copy-is-named-name-copy, obj-lb-playbook.lb-playbook-duplicate.r.the-clauses-are-copied-under-new-keys, obj-lb-playbook.lb-playbook-duplicate.r.the-copy-gets-version-1, obj-lb-playbook.lb-playbook-duplicate.r.where-the-copy-shows]
case: copy
states: [obj-lb-playbook.s.live]
given:
  - Ana owns "Vendor MSA", published as v3 to the workspace, link name vendor-msa-a1b2c3, 12 clauses, a chat of her own
  - Ben may see it
when: Ben opens it and presses Clone
then:
  - a new draft "Vendor MSA copy" exists, owned by Ben, at version 1, with 12 clauses from v3 and one version row "Copied from Vendor MSA version 3"
  - the copy has no audience, no people, no link name, no agent ids and no chat id
  - Ben lands on the copy's page and reads "You're now viewing your copy."
  - read back: Ben's Playbooks list, read again, shows "Vendor MSA copy" under Yours as a Draft with 12 clauses
proof: none
```

```example
id: obj-lb-playbook.lb-playbook-duplicate.x.ana-duplicates-from-the-list
rules: [obj-lb-playbook.lb-playbook-duplicate.r.where-the-copy-shows]
case: copy
states: [obj-lb-playbook.s.draft]
given:
  - Ana owns the draft "NDA" with 5 clauses
when: Ana chooses Duplicate on its row in the Playbooks list
then:
  - the list stays on screen, and the row "NDA copy" glows once it is read
  - read back: the list, read again, shows "NDA copy" as a draft with 5 clauses
proof: none
```

```example
id: obj-lb-playbook.lb-playbook-duplicate.x.today-clone-says-cloned
rules: [obj-lb-playbook.lb-playbook-duplicate.r.today-clone-names-it-cloned]
case: copy
states: [obj-lb-playbook.s.live]
given:
  - Ben may see Ana's published "Vendor MSA"
when: Ben presses Clone
then:
  - today the copy is named "Vendor MSA (Cloned)"
  - read back: Ben's list shows "Vendor MSA (Cloned)"
proof: none
```

```example
id: obj-lb-playbook.lb-playbook-duplicate.x.ben-asks-for-the-draft
rules: [obj-lb-playbook.lb-playbook-duplicate.r.someone-else-copies-only-the-published-version]
case: who-may
states: [obj-lb-playbook.s.live]
given:
  - Ana owns "Vendor MSA", published as v3, with unpublished edits since
when: Ben calls the duplicate automation for "Vendor MSA" with no version, going round the screens
then:
  - the call is refused with words that say to copy version 3 instead, and nothing is written
proof: none
```

```example
id: obj-lb-playbook.lb-playbook-duplicate.x.priya-sees-no-clone-on-a-draft
rules: [obj-lb-playbook.lb-playbook-duplicate.r.clone-is-offered-only-where-it-can-run]
case: who-may
states: [obj-lb-playbook.s.draft]
given:
  - Ana owns the draft "Vendor MSA", never published
  - Priya is a Legal Admin and reads it
when: Priya opens its chat, which is Ana's
then:
  - the chat gate offers no Clone
proof: none
```

```example
id: obj-lb-playbook.lb-playbook-duplicate.x.ana-finds-no-clone-in-the-title-menu
rules: [obj-lb-playbook.lb-playbook-duplicate.r.the-title-menu-has-no-clone]
case: who-may
states: [obj-lb-playbook.s.live]
given:
  - Ana owns "Vendor MSA", published
  - Ben is a lawyer on the Legal side and may see it
when: Ana opens the title menu of "Vendor MSA", and Ben opens it on its link page
then:
  - Ana's menu offers Rename, Versions, Archive and Delete, and no Clone
  - Ben is offered no menu item, and no Clone
proof: none
```

```example
id: obj-lb-playbook.lb-playbook-duplicate.x.nora-cannot-clone
rules: [obj-lb-playbook.lb-playbook-duplicate.r.only-legal-may-copy]
case: who-may
states: [obj-lb-playbook.s.live]
given:
  - Ana's "Vendor MSA" is published to the workspace
  - Nora works in Sales, does not hold the Legal access side role, and may see it
when: Nora asks to clone "Vendor MSA"
then:
  - the copy is refused, and nothing is written
  - Nora can still read "Vendor MSA" and download it
proof: none
```

```example
id: obj-lb-playbook.lb-playbook-duplicate.x.the-save-fails-first
rules: [obj-lb-playbook.lb-playbook-duplicate.r.the-owner-saves-before-a-clone]
case: call-fails
states: [obj-lb-playbook.s.draft]
given:
  - Ana is typing in "NDA" and the network drops before the save
when: Ana presses Clone in the title menu
then:
  - no copy is made
  - read back: the Playbooks list, read again, has no new copy
  - the screen says "Couldn't save your last changes, so the playbook was not cloned. Try again."
proof: none
```

```example
id: obj-lb-playbook.lb-playbook-duplicate.x.the-source-is-gone
rules: [obj-lb-playbook.lb-playbook-duplicate.r.a-copy-that-fails-says-so]
case: not-found
states: []
given:
  - Ana's list still shows "Old NDA", which another tab of hers deleted a moment ago
when: Ana chooses Duplicate on its row
then:
  - the call is refused with "No playbook found with key <its key>."
  - the list shows that refusal, and no copy appears
proof: none
```

```example
id: obj-lb-playbook.lb-playbook-duplicate.x.the-clause-step-fails
rules: [obj-lb-playbook.lb-playbook-duplicate.r.a-step-that-fails-leaves-a-part-copy]
case: part-done
states: [obj-lb-playbook.s.draft]
given:
  - Ana duplicates "NDA", with 5 clauses
when: the new row is written and the clause step fails
then:
  - today a draft "NDA copy" exists with no clauses and no version row
  - the screen says "Couldn't duplicate this playbook. Try again."
  - read back: Ana's list, read again, shows "NDA copy" with 0 clauses
proof: none
```

```example
id: obj-lb-playbook.lb-playbook-duplicate.x.two-copies-at-once
rules: [obj-lb-playbook.lb-playbook-duplicate.r.two-copies-at-once]
case: same-time
states: [obj-lb-playbook.s.live]
given:
  - "NDA" is published to the workspace, and no playbook has the key nda-copy
when: Ana and Ben each duplicate "NDA" in the same second
then:
  - one copy has the key nda-copy and the other nda-copy-2
  - read back: the Playbooks list, read again, shows both copies
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| obj-lb-playbook.lb-playbook-duplicate~obj-lb-playbook.l.owner | obj-lb-playbook.l.owner | clear | the copy does not take the source's owner; the platform stamps the person who copied it | obj-lb-playbook.lb-playbook-duplicate.r.what-the-copy-carries | today | see obj-lb-playbook.lb-playbook-duplicate.r.what-the-copy-carries |
| obj-lb-playbook.lb-playbook-duplicate~obj-lb-playbook.l.last-editor | obj-lb-playbook.l.last-editor | clear | the copy's last editor is the person who copied it | obj-lb-playbook.lb-playbook-duplicate.r.what-the-copy-carries | today | see obj-lb-playbook.lb-playbook-duplicate.r.what-the-copy-carries |
| obj-lb-playbook.lb-playbook-duplicate~obj-lb-playbook.l.shared-with | obj-lb-playbook.l.shared-with | clear | the copy has no people; it is its owner's alone | obj-lb-playbook.lb-playbook-duplicate.r.what-the-copy-carries | today | see obj-lb-playbook.lb-playbook-duplicate.r.what-the-copy-carries |
| obj-lb-playbook.lb-playbook-duplicate~obj-lb-playbook.l.old-member-owner | obj-lb-playbook.l.old-member-owner | clear | the old member key is not written on the copy | obj-lb-playbook.lb-playbook-duplicate.r.what-the-copy-carries | today | see obj-lb-playbook.lb-playbook-duplicate.r.what-the-copy-carries |
| obj-lb-playbook.lb-playbook-duplicate~obj-lb-playbook.l.source-eb-playbook | obj-lb-playbook.l.source-eb-playbook | clear | the copy holds no agent playbook id, so an import never writes into it | obj-lb-playbook.lb-playbook-duplicate.r.what-the-copy-carries | today | see obj-lb-playbook.lb-playbook-duplicate.r.what-the-copy-carries |
| obj-lb-playbook.lb-playbook-duplicate~obj-lb-playbook.l.source-eb-artifact | obj-lb-playbook.l.source-eb-artifact | clear | the copy holds no agent canvas id | obj-lb-playbook.lb-playbook-duplicate.r.what-the-copy-carries | today | see obj-lb-playbook.lb-playbook-duplicate.r.what-the-copy-carries |
| obj-lb-playbook.lb-playbook-duplicate~obj-lb-playbook.l.chat | obj-lb-playbook.l.chat | clear | the copy holds no chat id, and its first Edit with chat starts a new chat | obj-lb-playbook.lb-playbook-duplicate.r.a-copy-starts-with-no-chat | decided | see obj-lb-playbook.lb-playbook-duplicate.r.a-copy-starts-with-no-chat |
| obj-lb-playbook.lb-playbook-duplicate~obj-lb-playbook-clause.l.playbook | obj-lb-playbook-clause.l.playbook | copy | each clause is written again under a key of the copy, naming the copy; the source's clauses are not touched | obj-lb-playbook.lb-playbook-duplicate.r.the-clauses-are-copied-under-new-keys | today | see obj-lb-playbook.lb-playbook-duplicate.r.the-clauses-are-copied-under-new-keys |
| obj-lb-playbook.lb-playbook-duplicate~obj-lb-playbook-version.l.playbook | obj-lb-playbook-version.l.playbook | clear | the source's versions are not copied; the copy gets one version row of its own, version 1 | obj-lb-playbook.lb-playbook-duplicate.r.the-copy-gets-version-1 | decided | see obj-lb-playbook.lb-playbook-duplicate.r.the-copy-gets-version-1 |

## 5. People part way through
None: a playbook has no part-way state (obj-lb-playbook, section 4). Reviews of the source keep using
the source; a copy is a draft, so no review uses it until it is published.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| obj-lb-playbook.lb-playbook-duplicate.k.same-time | same-time | obj-lb-playbook.lb-playbook-duplicate.r.two-copies-at-once |
| obj-lb-playbook.lb-playbook-duplicate.k.copy | copy | obj-lb-playbook.lb-playbook-duplicate.r.what-the-copy-carries |
| obj-lb-playbook.lb-playbook-duplicate.k.outside | outside | n/a: nothing leaves Legal Brain |
| obj-lb-playbook.lb-playbook-duplicate.k.who-may | who-may | obj-lb-playbook.lb-playbook-duplicate.r.only-legal-may-copy |
| obj-lb-playbook.lb-playbook-duplicate.k.time | time | n/a: the copy is made at once |
| obj-lb-playbook.lb-playbook-duplicate.k.part-done | part-done | obj-lb-playbook.lb-playbook-duplicate.r.a-step-that-fails-leaves-a-part-copy |
| obj-lb-playbook.lb-playbook-duplicate.k.call-fails | call-fails | obj-lb-playbook.lb-playbook-duplicate.x.the-clause-step-fails |
| obj-lb-playbook.lb-playbook-duplicate.k.changed-while-open | changed-while-open | obj-lb-playbook.lb-playbook-duplicate.r.the-owner-saves-before-a-clone |
| obj-lb-playbook.lb-playbook-duplicate.k.empty-input | empty-input | obj-lb-playbook.lb-playbook-duplicate.r.the-copy-is-named-name-copy |
| obj-lb-playbook.lb-playbook-duplicate.k.deleted-link | deleted-link | obj-lb-playbook.lb-playbook-duplicate.x.the-source-is-gone |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| obj-lb-playbook.lb-playbook-duplicate.t.clone-name | screen.playbook-chat-gate.clone | <name> copy | the copy is named "<name> copy", as the PM decided | obj-lb-playbook.lb-playbook-duplicate.r.the-copy-is-named-name-copy | yes |
| obj-lb-playbook.lb-playbook-duplicate.t.list-item | screen.playbooks-list-screen.duplicate | Duplicate | makes "<name> copy" and keeps the list on screen; on the row only where a copy can run, as the PM decided on 2026-11-04 | obj-lb-playbook.r.the-list-row-menu-holds-copy-link-and-download | yes |
| obj-lb-playbook.lb-playbook-duplicate.t.clone-failed | screen.playbook-chat-gate.clone | Couldn't clone this artifact. Try again. | the refusal's own reason is dropped, and the word is artifact, not playbook | obj-lb-playbook.lb-playbook-duplicate.r.a-copy-that-fails-says-so | no |
| obj-lb-playbook.lb-playbook-duplicate.t.viewing-copy | screen.playbook-chat-gate.clone | You're now viewing your copy. | the copy is open on its own page | obj-lb-playbook.lb-playbook-duplicate.r.where-the-copy-shows | yes |

## 8. Open questions

```question
id: q.playbook-title-menu-clone
blocks: [obj-lb-playbook.lb-playbook-duplicate.r.the-title-menu-has-no-clone]
ask: The playbook view's title menu offers Clone, beside the list's Duplicate and the chat gate's Clone. Keep it there?
options: [no: take Clone out of the title menu, on the canvas and on the link page (recommended); keep it]
recommended: no: take Clone out of the title menu, on the canvas and on the link page (recommended)
default_if_no_answer: no: take Clone out of the title menu, on the canvas and on the link page (recommended)
door: two-way
who: the PM team, Nishtha Sharma
status: answered
answer: the first option — pm:answers.md "Remove clone option from here." dec.2026-10-27.pm-is-the-reference carries it
```

```question
id: q.obj-lb-playbook-duplicate-name
blocks: [obj-lb-playbook.lb-playbook-duplicate.r.the-copy-is-named-name-copy]
ask: Duplicate names a copy "<name> copy" and Clone names it "<name> (Cloned)". Which one name?
options: [one name for every copy: <name> copy (recommended); keep both]
recommended: one name for every copy: <name> copy (recommended)
default_if_no_answer: one name for every copy: <name> copy (recommended)
door: two-way
who: the PM, Saumya Pandey
status: answered
answer: the first option — pm:answers.md "from the list and from Clone alike". dec.2026-10-27.pm-is-the-reference carries it
```

```question
id: q.obj-lb-playbook-duplicate-same-time
blocks: [obj-lb-playbook.lb-playbook-duplicate.r.two-copies-at-once]
ask: Two copies with the same name made in the same second both pick the same new key. What should the second one do?
options: [the second takes the next free key, with -2, and both copies exist (recommended); the second is refused with words saying to try again]
recommended: the second takes the next free key, with -2, and both copies exist (recommended)
default_if_no_answer: the second takes the next free key, with -2, and both copies exist (recommended)
door: two-way
who: the PM, Saumya Pandey
status: answered
answer: the recommended option — pm:answers.md "yes, use the recommended option for each of the small two-way questions of part-2-playbooks". Decided by Saumya Pandey (delegated in chat 2026-11-02); step: recommended. dec.2026-10-27.pm-is-the-reference carries it
```

```question
id: q.obj-lb-playbook-non-legal-clone
blocks: [obj-lb-playbook.lb-playbook-duplicate.r.only-legal-may-copy]
ask: Only the Legal team may create a playbook. May a Non-Legal person still clone one shared with them?
options: [no: a clone is a kind of create, so only Legal may clone (recommended); yes: anyone who may see it may clone it, as today]
recommended: no: a clone is a kind of create, so only Legal may clone (recommended)
default_if_no_answer: wait
door: one-way
who: the PM, Saumya Pandey
status: answered
answer: the first option — pm:answers.md "only Legal may clone: a clone is a kind of create, so a Non-Legal person cannot clone a playbook". dec.2026-11-02.who-may-see-and-change-a-playbook carries it
```

```question
id: q.obj-lb-playbook-clone-on-an-unpublished-draft
blocks: [obj-lb-playbook.lb-playbook-duplicate.r.clone-is-offered-only-where-it-can-run]
ask: An Admin or an editor now sees a draft they do not own. The copy of a never-published playbook by anyone but its owner is always refused. Is Clone offered to them there?
options: [hide Clone from anyone but the owner while the playbook was never published (recommended); show it and let the copy be refused with its reason]
recommended: hide Clone from anyone but the owner while the playbook was never published (recommended)
default_if_no_answer: hide Clone from anyone but the owner while the playbook was never published (recommended)
door: two-way
who: the PM, Saumya Pandey
status: answered
answer: the recommended option — pm:answers.md "yes, use the recommended option for each of the small two-way questions of part-2-playbooks". Decided by Saumya Pandey (delegated in chat 2026-11-02); step: recommended. dec.2026-10-27.pm-is-the-reference carries it
```
