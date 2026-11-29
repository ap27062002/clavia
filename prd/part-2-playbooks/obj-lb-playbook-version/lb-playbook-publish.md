---
id: obj-lb-playbook-version.lb-playbook-publish
kind: action
feature: feat.playbooks-publish.scope.publish
thing: obj-lb-playbook-version
verb: domain
title: Publish a playbook as a new version
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.publish-playbook-dialog.publish-changes-publish]
started_by: []
touches: [obj-lb-playbook-version.l.playbook, obj-lb-playbook-version.l.snapshot-clauses, obj-lb-playbook-version.l.author]
writes_fields: [obj-lb-playbook-version.f.record-id, obj-lb-playbook-version.f.version-key, obj-lb-playbook-version.f.playbook, obj-lb-playbook-version.f.number, obj-lb-playbook-version.f.name, obj-lb-playbook-version.f.by-label, obj-lb-playbook-version.f.created-at, obj-lb-playbook-version.f.snapshot, obj-lb-playbook-version.f.author, obj-lb-playbook.f.status, obj-lb-playbook.f.version, obj-lb-playbook.f.published-version, obj-lb-playbook.f.updated-at, obj-lb-playbook.f.last-modified-by]
writes_history: [kind.playbook-history.published]
edits_kinds: []
reads: [obj-lb-playbook, obj-lb-playbook-clause]
status: draft
old_ids: []
---

# Publish a playbook as a new version

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/obj-lb-playbook-version-lb-playbook-publish.md](../../answers/obj-lb-playbook-version-lb-playbook-publish.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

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

## 2. Rules

#### obj-lb-playbook-version.lb-playbook-publish.r.publish-writes-a-version-and-sets-it-live · A publish writes the next version and sets the playbook live at it
**When** the owner publishes a playbook, **the system shall** write one new version row numbered one more than the highest so far, keyed `<playbook key>-v<number>`, named "Version <number>", unless the call sends a change note, with a snapshot of the stored clauses; then set the playbook's status to live, its version and published version to that number, and its last updated time to the moment of the snapshot.

```rule
id: obj-lb-playbook-version.lb-playbook-publish.r.publish-writes-a-version-and-sets-it-live
ears: event
uses: [obj-lb-playbook-version.f.number, obj-lb-playbook-version.f.snapshot, obj-lb-playbook.f.published-version]
cases: []
states: [obj-lb-playbook.s.draft, obj-lb-playbook.s.live]
status: today
decision: none
questions: []
examples: [obj-lb-playbook-version.lb-playbook-publish.x.ana-publishes-v2]
proofs: []
sources:
  - live:playbook.publish.v3.ts "Snapshots the clause rows into a new OBJ_lb_playbook_version row, and sets the playbook live at that version number."
  - live:playbook.publish.v3.ts "versionKey = key + '-v' + nextNumber"
  - live:playbook.publish.v3.ts "versionName = note.isEmpty() ? ('Version ' + nextNumber) : note"
  - live:playbook.publish.v3.ts "// Set the playbook live at the new version"
```

The automation takes a change note, but the dialog never sends one
(fe:data/playbookActions.ts "change_note: input.changeNote,"), so every version is named
"Version <number>". What the snapshot holds is obj-lb-playbook-version.r.the-snapshot-holds-the-playbook-as-it-read.
A version's number is never shared (obj-lb-playbook-version.r.numbers-are-unique-per-playbook).

#### obj-lb-playbook-version.lb-playbook-publish.r.the-typing-is-saved-first · What is still being typed is saved before the snapshot is taken
**When** the owner presses Publish, **the system shall** first save anything typed on the sheet that is not saved yet, because the snapshot is taken from the stored rows; if that save fails, nothing is published and a message gives the failure's words.

```rule
id: obj-lb-playbook-version.lb-playbook-publish.r.the-typing-is-saved-first
ears: event
uses: []
cases: [call-fails]
states: []
status: today
decision: none
questions: []
examples: [obj-lb-playbook-version.lb-playbook-publish.x.the-last-words-are-in-v2]
proofs: []
sources:
  - fe:clavia/playbooks/PublishPlaybookDialog.tsx "const unsaved = await saveNow()"
  - fe:clavia/playbooks/PublishPlaybookDialog.tsx "if (unsaved) throw new Error(unsaved)"
  - fe:clavia/playbooks/usePlaybookEditor.ts "anything still only in the draft would not be in the snapshot."
```

#### obj-lb-playbook-version.lb-playbook-publish.r.only-the-owner-publishes · Only the playbook's owner may publish it; editors change the draft
**If** anyone but the playbook's owner asks to publish it, **then the system shall** refuse, write nothing, and say "Only the owner of this playbook can publish it. Nothing was written."; the Publish button is drawn for the owner alone.

```rule
id: obj-lb-playbook-version.lb-playbook-publish.r.only-the-owner-publishes
ears: unwanted
uses: [obj-lb-playbook.f.owner-user-id]
cases: [who-may]
states: []
status: removed
decision: none
questions: [q.playbook-sharing-who-publishes]
examples: [obj-lb-playbook-version.lb-playbook-publish.x.ben-may-not-publish]
proofs: []
sources:
  - pm:answers.md "owner only: editors change the draft, and only the owner presses Publish, so one person signs off what reviews use"
  - live:playbook.publish.v3.ts "message = 'Only the owner of this playbook can publish it. Nothing was written.'"
  - fe:data/playbookAccess.ts "Publish, Rename, Versions and Delete stay the owner's alone (`isOwner`), as there."
  - fe:clavia/artifact/viewers/PlaybookArtifact.tsx "{publisher && sharingOn(sharing) && !archived && !viewingOld && ("
```

**Withdrawn on 2026-11-17 as far as the Admin goes.** The PM ruled that a Legal Admin
"can publish as well" (pm:request-2026-11-17-playbook-roles-and-teams.md), so being an Admin now
does add the right to publish another person's playbook, which this rule denied. The owner's half of
it stands and is carried on, with the Admin beside them, by
obj-lb-playbook-version.lb-playbook-publish.r.the-owner-or-a-legal-admin-publishes. The rule is kept
here as the record of what the code does and what was answered before.

An editor who is not the owner may still change the clauses
(obj-lb-playbook.r.editors-are-the-owner-and-chat-openers) and may not publish them, unless they are
a Legal Admin.

#### obj-lb-playbook-version.lb-playbook-publish.r.the-owner-or-a-legal-admin-publishes · The owner, or a Legal Admin, publishes a playbook
**When** the person pressing Publish is the playbook's owner or a Legal Admin, **the system shall** publish it; **if** they are neither, **then it shall** refuse, write nothing, and say so, so the Publish button is drawn for the owner and for every Legal Admin and for nobody else. Who is a Legal Admin: obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook.

```rule
id: obj-lb-playbook-version.lb-playbook-publish.r.the-owner-or-a-legal-admin-publishes
ears: complex
uses: [obj-lb-playbook.f.owner-user-id, obj-lb-playbook.c.may-see]
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-19.side-and-level-roles-given-by-six-teams
questions: [q.playbook-sharing-who-publishes]
examples: [obj-lb-playbook-version.lb-playbook-publish.x.an-admin-publishes-anothers-playbook]
proofs: []
sources:
  - pm:answers.md "an Admin on the Legal team may do every action on every playbook, their own and anybody else's"
  - pm:request-2026-11-17-playbook-roles-and-teams.md "all playbooks are shown to legal admins can publish as well"
  - pm:request-2026-11-19-side-and-level-access.md "I can have a person with legal, I can have a non-legal role, I can have an admin role"
```

**An editor is still not a publisher.** Only two kinds of person press Publish: the owner, and an
Admin. Somebody who may edit the playbook because its chat is shared with them changes the draft and
cannot set it live, which is the part of the earlier answer the PM left standing — and she confirmed
the Senior row of the access table whole: "legal seniors are correct". **Today the deployed
automation refuses everyone but the owner**, with the message this page quotes, and the screens draw
Publish on `isOwner` alone, so the Admin case is work owed.

```example
id: obj-lb-playbook-version.lb-playbook-publish.x.an-admin-publishes-anothers-playbook
rules: [obj-lb-playbook-version.lb-playbook-publish.r.the-owner-or-a-legal-admin-publishes]
case: who-may
states: []
given:
  - Ana, a Legal Senior, owns the draft "Vendor MSA" and is on holiday
  - Priya is a Legal Admin and is not an editor of it
  - Ben may edit it, because its chat is shared with him as a Contributor, and he is a Junior
when: Priya presses Publish, and then Ben tries to
then:
  - Priya's publish goes through: a version is written and the playbook is set live at it
  - Ben is refused and nothing is written: editing the draft is not publishing it
  - read back: the playbook reads Published at the new version for Ana, Priya and Ben alike, and the version list holds the one version Priya published
proof: none
```

#### obj-lb-playbook-version.lb-playbook-publish.r.no-publish-while-sharing-is-off · Nobody can publish while the app's sharing is turned off
**While** the app's sharing setting is off (obj-lb-playbook.c.sharing-is-on), **the system shall** draw no Publish button on a playbook, so nothing is published.

```rule
id: obj-lb-playbook-version.lb-playbook-publish.r.no-publish-while-sharing-is-off
ears: state
uses: [obj-lb-playbook.c.sharing-is-on]
cases: [who-may]
states: []
status: today
decision: none
questions: []
examples: [obj-lb-playbook-version.lb-playbook-publish.x.sharing-off-no-button]
proofs: []
sources:
  - fe:clavia/artifact/viewers/PlaybookArtifact.tsx "{publisher && sharingOn(sharing) && !archived && !viewingOld && ("
```

The automation itself does not read the setting. A call made round the screens still publishes.

#### obj-lb-playbook-version.lb-playbook-publish.r.an-unknown-playbook-is-refused · A playbook key that names no playbook is refused
**If** the publish names a playbook key that no playbook has, **then the system shall** refuse, write nothing, and say "No playbook found with key <key>."

```rule
id: obj-lb-playbook-version.lb-playbook-publish.r.an-unknown-playbook-is-refused
ears: unwanted
uses: []
cases: [not-found, link]
states: []
status: today
decision: none
questions: []
examples: [obj-lb-playbook-version.lb-playbook-publish.x.deleted-while-the-dialog-was-open]
proofs: []
sources:
  - live:playbook.publish.v3.ts "message = 'No playbook found with key ' + key + '.'"
```

#### obj-lb-playbook-version.lb-playbook-publish.r.a-blank-or-long-key-is-refused · A blank key, or one over 120 letters, is refused
**If** the playbook key is blank, or longer than 120 letters, **then the system shall** refuse and write nothing, saying "playbook_key is required." or "playbook_key must be at most 120 characters."

```rule
id: obj-lb-playbook-version.lb-playbook-publish.r.a-blank-or-long-key-is-refused
ears: unwanted
uses: []
cases: [bad-input, empty-input]
states: []
status: today
decision: none
questions: []
examples: [obj-lb-playbook-version.lb-playbook-publish.x.a-direct-call-with-no-key]
proofs: []
sources:
  - live:playbook.publish.v3.ts "message = 'playbook_key is required.'"
  - live:playbook.publish.v3.ts "message = 'playbook_key must be at most 120 characters.'"
```

The screen always sends the key of the playbook on screen, so only a call made round the screens can
send a bad one.

#### obj-lb-playbook-version.lb-playbook-publish.r.more-than-500-clauses-is-refused · A playbook with more than 500 clauses is refused
**If** the playbook has more than 500 clause rows, **then the system shall** refuse, write nothing, and say the playbook "has more than 500 clauses, which this automation does not publish."

```rule
id: obj-lb-playbook-version.lb-playbook-publish.r.more-than-500-clauses-is-refused
ears: unwanted
uses: []
cases: [too-many]
states: []
status: today
decision: none
questions: []
examples: [obj-lb-playbook-version.lb-playbook-publish.x.five-hundred-and-one-clauses]
proofs: []
sources:
  - live:playbook.publish.v3.ts "has more than 500 clauses, which this automation does not publish."
  - live:playbook.publish.v3.ts "clauses_truncated: readItsClauses.hasMore,"
```

The sheet shows only the first 300 clauses (obj-lb-playbook-clause.r.the-sheet-reads-up-to-300-clauses),
so a playbook of 301 to 500 clauses publishes clauses its owner cannot see on the sheet.

#### obj-lb-playbook-version.lb-playbook-publish.r.a-clause-with-no-starting-position-is-refused · A playbook with a clause that has no Starting Position is not published
**If** any clause of the playbook has no Starting Position, **then the system shall** refuse the publish, write nothing, and list those clauses, so the owner can fill them in first.

```rule
id: obj-lb-playbook-version.lb-playbook-publish.r.a-clause-with-no-starting-position-is-refused
ears: unwanted
uses: [obj-lb-playbook-clause.f.starting-position]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-11-02.playbook-versions-and-history
questions: [q.obj-lb-playbook-version-publish-refuses-empty]
examples: [obj-lb-playbook-version.lb-playbook-publish.x.audit-has-no-starting-position]
proofs: []
sources:
  - pm:answers.md "publish refuses a playbook that has a clause with no Starting Position, and lists those clauses; nothing is published until they are filled in"
  - fe:clavia/playbooks/PublishPlaybookDialog.tsx "Finish {problem.length === 1 ? 'this clause' : `these ${problem.length} clauses`}: {problem.join(', ')}."
```

Since publish version 8 (deployed 2026-11-03) each clause whose Starting Position is empty is refused
and listed (be:entities/WORKFLOW_DEFINITION/6ae185a10b29da15b96fce87_33.json "if (txt(c['starting_position']).isEmpty())"). Until then nothing was checked.
The dialog's line for the refused clauses now shows. The history half of
f.playbook-publish-writes-no-history-and-allows-empty is still open. A playbook with no clauses at all, words of
only spaces, and how the refused clauses are named are the next two rules.

#### obj-lb-playbook-version.lb-playbook-publish.r.a-playbook-with-no-clauses-is-refused · A playbook with no clauses is not published
**If** the playbook has no clauses at all, **then the system shall** refuse the publish, write nothing, and say to add a clause first.

```rule
id: obj-lb-playbook-version.lb-playbook-publish.r.a-playbook-with-no-clauses-is-refused
ears: unwanted
uses: []
cases: [empty-input]
states: []
status: decided
decision: dec.2026-11-02.playbook-versions-and-history
questions: [q.obj-lb-playbook-version-publish-no-clauses]
examples: [obj-lb-playbook-version.lb-playbook-publish.x.nda-has-no-clauses]
proofs: []
sources:
  - pm:answers.md "refuse: publish refuses a playbook with no clauses at all and says to add at least one clause first, because a review cannot use an empty playbook"
  - be:entities/WORKFLOW_DEFINITION/6ae185a10b29da15b96fce87_33.json "Add at least one clause before you publish. This playbook has no clauses, so nothing was written."
```

Since publish version 8 it is refused; until then it published an empty snapshot.

#### obj-lb-playbook-version.lb-playbook-publish.r.the-refusal-names-clauses-by-title · Spaces count as no Starting Position, and the refusal names each clause by its title
**If** a publish is refused for clauses with no Starting Position, **then the system shall** count words of only spaces as none, and list each refused clause by its title, or "Untitled clause" when it has none, never by its key.

```rule
id: obj-lb-playbook-version.lb-playbook-publish.r.the-refusal-names-clauses-by-title
ears: unwanted
uses: [obj-lb-playbook-clause.f.title, obj-lb-playbook-clause.f.starting-position]
cases: [bad-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.obj-lb-playbook-version-publish-empty-details]
examples: [obj-lb-playbook-version.lb-playbook-publish.x.audit-has-no-starting-position]
proofs: []
sources:
  - pm:answers.md "yes, use the recommended option for each of the small two-way questions of part-2-playbooks opened on 2026-11-02"
  - be:entities/WORKFLOW_DEFINITION/6ae185a10b29da15b96fce87_33.json "ct.isEmpty() ? 'Untitled clause' : ct"
```

The dialog's line now names clauses by title, or Untitled clause (fe:clavia/playbooks/playbookModel.ts "return problems.map((p) => (p.clause_title ?? '').trim() || 'Untitled clause')"). Since publish version 8 (deployed 2026-11-03) the automation fills `problems`, and the line shows.

An archived playbook is refused, and has to be restored to a draft first. That rule is written once,
on the playbook's page: obj-lb-playbook.r.publish-from-archived. Today it is published
(f.playbook-publish-ignores-status).

#### obj-lb-playbook-version.lb-playbook-publish.r.each-publish-writes-one-history-row · Each publish writes one history row, with ids only
**When** a publish writes a version, **the system shall** write one playbook history row with the publisher's platform user id, the playbook, the version number and the time, and no name or email.

```rule
id: obj-lb-playbook-version.lb-playbook-publish.r.each-publish-writes-one-history-row
ears: event
uses: [obj-lb-playbook-version.f.author]
cases: []
states: []
status: decided
decision: dec.2026-11-30.playbook-history-rows-live-in-their-own-object
questions: [q.obj-lb-playbook-version-publish-history-row]
examples: [obj-lb-playbook-version.lb-playbook-publish.x.ana-publishes-v2]
proofs: []
sources:
  - pm:answers.md "each publish writes one history row with the person's id, the version and the time, and copies no names or emails"
  - be:entities/WORKFLOW_DEFINITION/6ae185a10b29da15b96fce87_33.json "Write one published history row of ids (LB-1361)"
```

Since 2026-11-30 `LB | playbook.publish` writes the row to OBJ_lb_playbook_history, kind published,
right after it sets the playbook live; a refused publish writes none, and a failed history write
does not fail the publish (dec.2026-11-30.playbook-history-rows-live-in-their-own-object). Its shape and how long it is kept are obj-lb-playbook-version.history.published.
A gone person on it reads as deleted (conv.deleted-link.r.a-deleted-link-reads-as-deleted).

#### obj-lb-playbook-version.lb-playbook-publish.r.there-is-no-unpublish · Nothing takes a published playbook back to unpublished
**The system shall** offer no way to unpublish a playbook: once published it stays live until it is archived, or until a new publish moves it to the next version.

```rule
id: obj-lb-playbook-version.lb-playbook-publish.r.there-is-no-unpublish
ears: ubiquitous
uses: [obj-lb-playbook.f.status]
cases: []
states: [obj-lb-playbook.s.live]
status: decided
decision: dec.2026-10-31.playbook-publish-follows-chargepoint
questions: [q.playbook-publish-and-share]
examples: [obj-lb-playbook-version.lb-playbook-publish.x.no-way-back-to-draft]
proofs: []
sources:
  - pm:answers.md "one Publish dialog that also decides who can view, and no Unpublish"
```

The code has none today either. Archiving is obj-lb-playbook.lb-playbook-archive-archive.

#### obj-lb-playbook-version.lb-playbook-publish.r.nothing-new-holds-publish-changes-back · Publish Changes waits until there is something new to publish
**While** a published playbook has no change since its newest version and who can view it is as it was published, **the system shall** hold the Publish Changes button back and say "Nothing new to publish. Change the playbook or who can view it first."; a playbook is changed when its last updated time is after its newest version's.

```rule
id: obj-lb-playbook-version.lb-playbook-publish.r.nothing-new-holds-publish-changes-back
ears: state
uses: [obj-lb-playbook.f.updated-at, obj-lb-playbook-version.f.created-at]
cases: [empty-input]
states: [obj-lb-playbook.s.live]
status: today
decision: none
questions: []
examples: [obj-lb-playbook-version.lb-playbook-publish.x.nothing-new-since-v2]
proofs: []
sources:
  - fe:data/playbookAccess.ts "export const NOTHING_TO_PUBLISH = 'Nothing new to publish. Change the playbook or who can view it first.'"
  - fe:clavia/playbooks/playbookModel.ts "return pb.updatedAt > newest"
  - fe:clavia/playbooks/PublishPlaybookDialog.tsx "if (contentChanged) await publish({ playbookKey: pb.id, linkName: linkWrites.withPublish })"
```

When only who can view it changed, the button writes that and calls no publish, so no version is
written (obj-lb-playbook.set-audience). A playbook whose rows carry no times, as the seeded ones,
never counts as changed.

#### obj-lb-playbook-version.lb-playbook-publish.r.reviews-already-started-keep-their-version · Reviews already started keep the version they pinned
**When** a playbook is published again, **the system shall** leave every contract review already started on the version it pinned when it started; only a review started after the publish uses the new version.

```rule
id: obj-lb-playbook-version.lb-playbook-publish.r.reviews-already-started-keep-their-version
ears: event
uses: [obj-lb-playbook.f.published-version]
cases: [in-progress]
states: []
status: today
decision: none
questions: []
examples: [obj-lb-playbook-version.lb-playbook-publish.x.a-review-keeps-v1]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_25.json "pins the published playbook version"
```

#### obj-lb-playbook-version.lb-playbook-publish.r.the-playbook-is-set-live-by-its-key · The last step finds the playbook row by its key
**When** the version row is written, **the system shall** set the playbook live by giving the store the playbook's key as the record to change; if that last step fails, the version row stays written and the playbook keeps its old status and published version.

```rule
id: obj-lb-playbook-version.lb-playbook-publish.r.the-playbook-is-set-live-by-its-key
ears: event
uses: [obj-lb-playbook.f.playbook-key, obj-lb-playbook.f.record-id]
cases: [part-done, call-fails]
states: []
status: today
decision: none
questions: []
examples: [obj-lb-playbook-version.lb-playbook-publish.x.a-hand-made-playbook-goes-live]
proofs: []
sources:
  - live:playbook.publish.v3.ts "recordId: checkTheInputs.result.playbook_key,"
  - fe:data/playbooks.ts "A playbook made by `LB | playbook.create` gets a generated"
  - fe:data/playbooks.ts "first new playbook the id and the key are NOT interchangeable."
```

**This needs a proof first.** A playbook made by hand in this app has a record id that is not its
key. If the store does not find a row by its key here, publishing such a playbook writes the version
and fails at its last step, so the playbook stays a draft. The seeded playbooks hide this, because
their record id and key are the same. The example below is the proof to run. Nothing in the
automation puts back a version row whose last step failed, and the next publish writes the next
number.

#### obj-lb-playbook-version.lb-playbook-publish.r.the-dialog-waits-while-it-publishes · The dialog waits while a publish runs
**While** a publish runs, **the system shall** show "Publishing…" on the button, take no second press, keep the dialog open, and on the answer either show the Published banner with Done, or keep the dialog open with a message in the failure's own words. Since LB-765 the link name and who can view it are written only after the publish itself lands, so a failed publish never writes them in the first place, and there is nothing to put back.

```rule
id: obj-lb-playbook-version.lb-playbook-publish.r.the-dialog-waits-while-it-publishes
ears: state
uses: []
cases: [same-time, call-fails]
states: []
status: today
decision: none
questions: []
examples: [obj-lb-playbook-version.lb-playbook-publish.x.ana-presses-twice]
proofs: []
sources:
  - fe:clavia/playbooks/PublishPlaybookDialog.tsx "{busy ? 'Publishing…' : published ? 'Publish Changes' : 'Publish'}"
  - fe:clavia/playbooks/PublishPlaybookDialog.tsx "const canPublish = gate.canPublish && !busy"
  - fe:clavia/playbooks/PublishPlaybookDialog.tsx "if (linkWrites.separately) await edit(setLinkNameInput(pb.id, linkWrites.separately))"
  - fe:clavia/playbooks/PublishPlaybookDialog.tsx "toast.error(failureMessage(failure, 'Something went wrong. Please try again'))"
```

## 3. Examples

```example
id: obj-lb-playbook-version.lb-playbook-publish.x.ana-publishes-v2
rules: [obj-lb-playbook-version.lb-playbook-publish.r.publish-writes-a-version-and-sets-it-live, obj-lb-playbook-version.lb-playbook-publish.r.each-publish-writes-one-history-row]
case: happy path
states: [obj-lb-playbook.s.live]
given:
  - Ana owns "Vendor MSA" (key vendor-msa), published as v1; she has since changed its Liability clause
when: Ana opens Publish and presses Publish Changes
then:
  - a version row vendor-msa-v2, "Version 2", holds the clauses with the new Liability wording
  - "Vendor MSA" is live with version 2 and published version 2
  - one history row holds Ana's user id, vendor-msa, 2 and the time, and no name
  - read back: Ana closes the dialog and opens Versions; v2 is at the top, marked Latest, and the Playbooks list shows "Vendor MSA" as Published, v2
proof: none
```

```example
id: obj-lb-playbook-version.lb-playbook-publish.x.the-last-words-are-in-v2
rules: [obj-lb-playbook-version.lb-playbook-publish.r.the-typing-is-saved-first]
case: call-fails
states: []
given:
  - Ana types a new Not acceptable line on "Liability" and, at once, presses Publish Changes
when: the publish runs
then:
  - the new line is saved first, and v2's snapshot holds it
  - read back: opening v2 from Versions shows the new Not acceptable line
  - had the save failed, nothing would be published and a message would give the failure's words
proof: none
```

```example
id: obj-lb-playbook-version.lb-playbook-publish.x.ben-may-not-publish
rules: [obj-lb-playbook-version.lb-playbook-publish.r.only-the-owner-publishes]
case: who-may
states: []
given:
  - Ana owns "Vendor MSA"; Ben is a Legal Senior who may see it
when: Ben opens "Vendor MSA", and then calls the publish automation directly for it
then:
  - Ben sees no Publish button
  - the direct call is refused with Only the owner of this playbook can publish it. Nothing was written.
  - no version row is written
proof: none
```

```example
id: obj-lb-playbook-version.lb-playbook-publish.x.sharing-off-no-button
rules: [obj-lb-playbook-version.lb-playbook-publish.r.no-publish-while-sharing-is-off]
case: who-may
states: []
given:
  - the app's sharing setting is off, and Ana owns the draft "NDA"
when: Ana opens "NDA"
then:
  - the header has no Publish button
  - read back: the Playbooks list still shows "NDA" as a Draft
proof: none
```

```example
id: obj-lb-playbook-version.lb-playbook-publish.x.deleted-while-the-dialog-was-open
rules: [obj-lb-playbook-version.lb-playbook-publish.r.an-unknown-playbook-is-refused]
case: link
states: []
given:
  - Ana has the Publish dialog open on "NDA", and in another tab she deletes "NDA" for real
when: Ana presses Publish in the first tab
then:
  - the publish is refused with No playbook found with key nda.
  - the dialog stays open with that message, and no version row is written
proof: none
```

```example
id: obj-lb-playbook-version.lb-playbook-publish.x.a-direct-call-with-no-key
rules: [obj-lb-playbook-version.lb-playbook-publish.r.a-blank-or-long-key-is-refused]
case: bad-input
states: []
given:
  - someone calls the publish automation directly with a blank playbook key
when: the call runs
then:
  - it answers playbook_key is required. and writes nothing
proof: none
```

```example
id: obj-lb-playbook-version.lb-playbook-publish.x.five-hundred-and-one-clauses
rules: [obj-lb-playbook-version.lb-playbook-publish.r.more-than-500-clauses-is-refused]
case: too-many
states: []
given:
  - the playbook "Master list" has 501 clause rows
when: its owner presses Publish
then:
  - the publish is refused with a message that it has more than 500 clauses
  - no version row is written and its status does not change
proof: none
```

```example
id: obj-lb-playbook-version.lb-playbook-publish.x.audit-has-no-starting-position
rules: [obj-lb-playbook-version.lb-playbook-publish.r.a-clause-with-no-starting-position-is-refused, obj-lb-playbook-version.lb-playbook-publish.r.the-refusal-names-clauses-by-title]
case: empty-input
states: []
given:
  - "Vendor MSA" has 12 clauses; "Audit" has no Starting Position, and "Notices" has only spaces in it
when: Ana presses Publish Changes
then:
  - nothing is published, and the dialog says Finish these 2 clauses, naming them by title: "Audit" and "Notices"
  - no version row is written, and the playbook stays at v1
proof: none
```

```example
id: obj-lb-playbook-version.lb-playbook-publish.x.nda-has-no-clauses
rules: [obj-lb-playbook-version.lb-playbook-publish.r.a-playbook-with-no-clauses-is-refused]
case: empty-input
states: [obj-lb-playbook.s.draft]
given:
  - Ana's draft "NDA" has no clauses
when: Ana presses Publish
then:
  - the publish is refused with words that say to add at least one clause first
  - no version row is written, and "NDA" stays a draft
proof: none
```

```example
id: obj-lb-playbook-version.lb-playbook-publish.x.no-way-back-to-draft
rules: [obj-lb-playbook-version.lb-playbook-publish.r.there-is-no-unpublish]
case: state
states: [obj-lb-playbook.s.live]
given:
  - "Vendor MSA" is published as v2
when: Ana looks for a way to take it back to unpublished, in the Publish dialog and in the title menu
then:
  - there is none; the menu offers Archive, not Unpublish
  - read back: the Playbooks list still shows "Vendor MSA" as Published, v2
proof: none
```

```example
id: obj-lb-playbook-version.lb-playbook-publish.x.nothing-new-since-v2
rules: [obj-lb-playbook-version.lb-playbook-publish.r.nothing-new-holds-publish-changes-back]
case: empty-input
states: [obj-lb-playbook.s.live]
given:
  - "Vendor MSA" was published as v2 an hour ago, and nobody has changed it or who can view it
when: Ana opens Publish
then:
  - Publish Changes is held back, and its tooltip says Nothing new to publish. Change the playbook or who can view it first.
  - read back: Versions still ends at v2
proof: none
```

```example
id: obj-lb-playbook-version.lb-playbook-publish.x.a-review-keeps-v1
rules: [obj-lb-playbook-version.lb-playbook-publish.r.reviews-already-started-keep-their-version]
case: in-progress
states: []
given:
  - a review of contract C1 started against "Vendor MSA" while v1 was published
when: Ana publishes "Vendor MSA" as v2
then:
  - the review of C1 still grades against v1
  - read back: a review of contract C2 started after the publish grades against v2
proof: none
```

```example
id: obj-lb-playbook-version.lb-playbook-publish.x.a-hand-made-playbook-goes-live
rules: [obj-lb-playbook-version.lb-playbook-publish.r.the-playbook-is-set-live-by-its-key]
case: part-done
states: [obj-lb-playbook.s.draft]
given:
  - Ana made the draft "NDA" with Build manually, so its key is playbook-ab12cd and its record id is an e_ id
  - every clause of "NDA" has a Starting Position
when: Ana presses Publish
then:
  - a version row playbook-ab12cd-v1 is written
  - "NDA" is live with published version 1
  - read back: the Playbooks list shows "NDA" as Published, v1; if it still shows Draft, the last step failed and this rule's part-done case is real
proof: none
```

```example
id: obj-lb-playbook-version.lb-playbook-publish.x.ana-presses-twice
rules: [obj-lb-playbook-version.lb-playbook-publish.r.the-dialog-waits-while-it-publishes]
case: same-time
states: []
given:
  - Ana has the Publish dialog open on "Vendor MSA", with a change to publish
when: Ana presses Publish Changes twice, quickly
then:
  - the button reads Publishing… after the first press and takes no second one
  - one version row is written, then the Published banner shows with Done
  - read back: Versions shows one new version, not two
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| obj-lb-playbook-version.lb-playbook-publish~obj-lb-playbook-version.l.playbook | obj-lb-playbook-version.l.playbook | keep | the new version names its playbook by key; the playbook stays, and its published version now points at the new number | obj-lb-playbook-version.lb-playbook-publish.r.publish-writes-a-version-and-sets-it-live | today | see obj-lb-playbook-version.lb-playbook-publish.r.publish-writes-a-version-and-sets-it-live |
| obj-lb-playbook-version.lb-playbook-publish~obj-lb-playbook-version.l.snapshot-clauses | obj-lb-playbook-version.l.snapshot-clauses | copy | each clause's id and its wording are copied into the snapshot; the clause rows themselves are not changed | obj-lb-playbook-version.lb-playbook-publish.r.publish-writes-a-version-and-sets-it-live | today | see obj-lb-playbook-version.lb-playbook-publish.r.publish-writes-a-version-and-sets-it-live |
| obj-lb-playbook-version.lb-playbook-publish~obj-lb-playbook-version.l.author | obj-lb-playbook-version.l.author | keep | the platform stamps the person whose run wrote the version as its author; nothing about the person is changed | obj-lb-playbook-version.r.the-author-is-the-platform-stamp | today | see obj-lb-playbook-version.r.the-author-is-the-platform-stamp |

## 5. People part way through
None: neither a version nor a playbook has a part-way state. Contract reviews already started are
part-7-contracts' records; what a publish does to them is
obj-lb-playbook-version.lb-playbook-publish.r.reviews-already-started-keep-their-version.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| obj-lb-playbook-version.lb-playbook-publish.k.same-time | same-time | obj-lb-playbook-version.r.numbers-are-unique-per-playbook |
| obj-lb-playbook-version.lb-playbook-publish.k.copy | copy | n/a: a publish copies no playbook; a copy writes its own version 1 (obj-lb-playbook.lb-playbook-duplicate) |
| obj-lb-playbook-version.lb-playbook-publish.k.outside | outside | n/a: nothing leaves the app; the agent's tools read the new version on their next call |
| obj-lb-playbook-version.lb-playbook-publish.k.who-may | who-may | obj-lb-playbook-version.lb-playbook-publish.r.only-the-owner-publishes |
| obj-lb-playbook-version.lb-playbook-publish.k.time | time | n/a: a publish takes effect at once; nothing waits or runs on a clock |
| obj-lb-playbook-version.lb-playbook-publish.k.part-done | part-done | obj-lb-playbook-version.lb-playbook-publish.r.the-playbook-is-set-live-by-its-key |
| obj-lb-playbook-version.lb-playbook-publish.k.call-fails | call-fails | obj-lb-playbook-version.lb-playbook-publish.r.the-dialog-waits-while-it-publishes |
| obj-lb-playbook-version.lb-playbook-publish.k.changed-while-open | changed-while-open | obj-lb-playbook-version.lb-playbook-publish.r.the-typing-is-saved-first |
| obj-lb-playbook-version.lb-playbook-publish.k.input-while-busy | input-while-busy | obj-lb-playbook-version.lb-playbook-publish.r.the-dialog-waits-while-it-publishes |
| obj-lb-playbook-version.lb-playbook-publish.k.empty-input | empty-input | obj-lb-playbook-version.lb-playbook-publish.r.a-playbook-with-no-clauses-is-refused |
| obj-lb-playbook-version.lb-playbook-publish.k.deleted-link | deleted-link | obj-lb-playbook-version.lb-playbook-publish.x.deleted-while-the-dialog-was-open |

Changed while the dialog is open: the snapshot is what is stored when the automation runs. A change
the agent writes between the save and the snapshot goes into the version; one written after it goes
into the draft only, and Publish Changes is offered again.

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| obj-lb-playbook-version.lb-playbook-publish.t.button | screen.publish-playbook-dialog.publish-changes-publish | Publish, then Publish Changes once it has been published | the clauses are saved, then a new version is written and the playbook goes live at it | obj-lb-playbook-version.lb-playbook-publish.r.publish-writes-a-version-and-sets-it-live | yes |
| obj-lb-playbook-version.lb-playbook-publish.t.finish-clauses | screen.publish-playbook-dialog.publish-changes-publish | Finish these 2 clauses: <titles>. | since publish version 8, a clause with no Starting Position is refused, nothing is published, and the line names each refused clause by title, or Untitled clause | obj-lb-playbook-version.lb-playbook-publish.r.a-clause-with-no-starting-position-is-refused | yes |
| obj-lb-playbook-version.lb-playbook-publish.t.archived | screen.playbook-artifact.publish | Publish (on an archived playbook) | today it puts the archived playbook live again; the PM decided it is refused | obj-lb-playbook.r.publish-from-archived | no |
| obj-lb-playbook-version.lb-playbook-publish.t.banner | screen.publish-playbook-dialog.publish-changes-publish | Published. Anyone signed in to your workspace can view this playbook. Everything else stays private. | the version is live, but today the server shows every playbook to anyone who asks round the screens | obj-lb-playbook.r.the-screens-hide-and-the-server-returns-everything | no |
| obj-lb-playbook-version.lb-playbook-publish.t.nothing-new | screen.publish-playbook-dialog.publish-changes-publish | Nothing new to publish. Change the playbook or who can view it first. | the button is held back until the playbook or who can view it changes | obj-lb-playbook-version.lb-playbook-publish.r.nothing-new-holds-publish-changes-back | yes |
| obj-lb-playbook-version.lb-playbook-publish.t.not-owner | screen.publish-playbook-dialog.publish-changes-publish | Only the owner of this playbook can publish it. Nothing was written. | nothing is written; today the automation says this to everyone but the owner, a Legal Admin included, and the decided rule lets a Legal Admin publish (dec.2026-11-19.side-and-level-roles-given-by-six-teams), so the words and the gate are owed | obj-lb-playbook-version.lb-playbook-publish.r.the-owner-or-a-legal-admin-publishes | no |

## 8. Open questions

```question
id: q.obj-lb-playbook-version-who-publishes
blocks: [obj-lb-playbook-version.lb-playbook-publish.r.only-the-owner-publishes]
ask: Anyone who may open a playbook's chat may edit it. May those editors also publish it, or only the owner?
options: [owner only: editors change the draft and only the owner publishes (recommended); every editor may publish]
recommended: owner only: editors change the draft and only the owner publishes (recommended)
default_if_no_answer: wait
door: one-way
who: the PM, Saumya Pandey
status: answered
answer: the first option — pm:answers.md "owner only: editors change the draft, and only the owner presses Publish, so one person signs off what reviews use". dec.2026-11-02.who-may-see-and-change-a-playbook carries it
```

```question
id: q.obj-lb-playbook-version-publish-no-clauses
blocks: [obj-lb-playbook-version.lb-playbook-publish.r.a-playbook-with-no-clauses-is-refused]
ask: Today a playbook with no clauses at all publishes, as an empty version that reviews then use. Should publish refuse it?
options: [refuse, and say to add at least one clause first (recommended); publish it as it reads, as today]
recommended: refuse, and say to add at least one clause first (recommended)
default_if_no_answer: wait
door: one-way
who: the PM, Saumya Pandey
status: answered
answer: the first option — pm:answers.md "refuse: publish refuses a playbook with no clauses at all and says to add at least one clause first, because a review cannot use an empty playbook". dec.2026-11-02.playbook-versions-and-history carries it
```

```question
id: q.obj-lb-playbook-version-publish-empty-details
blocks: [obj-lb-playbook-version.lb-playbook-publish.r.the-refusal-names-clauses-by-title]
ask: Two small points the Starting Position answer left. Do words of only spaces count as a Starting Position? Is a refused clause named by its title or its key?
options: [count only spaces as none, and name each clause by its title (recommended); count spaces as words, and name clauses by key, as today]
recommended: count only spaces as none, and name each clause by its title (recommended)
default_if_no_answer: count only spaces as none, and name each clause by its title (recommended)
door: two-way
who: the PM, Saumya Pandey
status: answered
answer: the first option — pm:answers.md "yes, use the recommended option for each of the small two-way questions of part-2-playbooks opened on 2026-11-02". Decided by Saumya Pandey (delegated in chat 2026-11-02); step: recommended. dec.2026-10-27.pm-is-the-reference carries it
```

```question
id: q.obj-lb-playbook-version-publish-refuses-empty
blocks: [obj-lb-playbook-version.lb-playbook-publish.r.a-clause-with-no-starting-position-is-refused]
ask: Today a playbook publishes with blank clauses, and with no clauses at all. Should publish refuse a clause with no Starting Position?
options: [refuse a clause with no Starting Position, and list those clauses; publish as it reads, as the enterprise chat does; refuse only a playbook with no clauses]
recommended: refuse a clause with no Starting Position, and list those clauses
default_if_no_answer: wait
door: one-way
who: the PM, Saumya Pandey
status: answered
answer: the first option — pm:answers.md "publish refuses a playbook that has a clause with no Starting Position, and lists those clauses; nothing is published until they are filled in". dec.2026-11-02.playbook-versions-and-history carries it. Its third option, a playbook with no clauses, was answered on its own: q.obj-lb-playbook-version-publish-no-clauses
```

```question
id: q.obj-lb-playbook-version-publish-history-row
blocks: [obj-lb-playbook-version.lb-playbook-publish.r.each-publish-writes-one-history-row]
ask: Should each publish write a history row, and what may it copy?
options: [yes, ids only: the person's id, the version and the time, no names or emails; yes, with the person's name as it was then; no, the version row is enough]
recommended: yes, ids only: the person's id, the version and the time, no names or emails
default_if_no_answer: wait
door: one-way
who: the PM, Saumya Pandey
status: answered
answer: the first option — pm:answers.md "yes, ids only: each publish writes one history row with the person's id, the version and the time, and copies no names or emails". dec.2026-11-02.playbook-versions-and-history carries it. The same answer asked for a whole-app rule on gone linked things, which is conv.deleted-link.r.a-deleted-link-reads-as-deleted
```
