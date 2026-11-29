---
id: obj-lb-playbook.set-audience
kind: action
thing: obj-lb-playbook
verb: domain
title: Choose who can view a published playbook
feature: feat.playbooks-publish.scope.set-audience
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.publish-playbook-dialog.publish-changes-publish, screen.share-playbook-dialog.invite, screen.share-playbook-dialog.remove-access, screen.share-playbook-dialog.general-access]
started_by: []
touches: [obj-lb-playbook.l.shared-with]
writes_fields: [obj-lb-playbook.f.audience, obj-lb-playbook.f.shared-with]
writes_history: []
edits_kinds: []
reads: []
status: draft
old_ids: []
---

# Choose who can view a published playbook

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/obj-lb-playbook-set-audience.md](../../answers/obj-lb-playbook-set-audience.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
In the Publish dialog the owner picks who can view the playbook: Restricted, with the people they
add, or everyone at the workspace. Pressing Publish (or Publish Changes) writes that choice on the
playbook, with the link name (obj-lb-playbook.set-link-name), and then publishes
(obj-lb-playbook-version.lb-playbook-publish). Who may then see it is
obj-lb-playbook.r.who-may-see-a-playbook.

The PM first decided this one dialog decides who can view, with no separate Share and no Unpublish
(Harshal Kotti, 2026-10-31). On 2026-11-04 Vinay Khatri asked for Share back on a Playbooks list row
(dec.2026-11-04.playbook-row-menu-all-options), so **there are two ways now**: the Publish dialog,
and the list's Share dialog, which writes the audience and the people the moment they change, on a
draft too. There is still no Unpublish. Until LB-765 both wrote the row from the browser, with no
server check (obj-lb-playbook.r.the-browser-writes-the-row-itself, removed); the gap
(f.playbook-writes-skip-the-editor-check) is closed for this field: both now call `set_audience`
on `LB | playbook.edit` (obj-lb-playbook.r.every-write-checks-the-editor).

## 2. Rules

#### obj-lb-playbook.set-audience.r.the-publish-dialog-decides-who-can-view · Who can view is chosen in the Publish dialog, or in the list's Share dialog
**When** the owner presses Publish or Publish Changes, **the system shall** write the audience chosen in the dialog; **when** the owner changes General access, adds people or removes one in the Share dialog opened from a Playbooks list row's Share, it shall write that change at once, with no publish; it shall offer no other place to change who can view a playbook and no way to unpublish it.

```rule
id: obj-lb-playbook.set-audience.r.the-publish-dialog-decides-who-can-view
ears: event
uses: [obj-lb-playbook.f.audience]
cases: []
states: [obj-lb-playbook.s.draft, obj-lb-playbook.s.live]
status: decided
decision: dec.2026-11-04.playbook-row-menu-all-options
questions: [q.playbook-sharing-where-chosen]
examples: [obj-lb-playbook.set-audience.x.ana-publishes-to-two-people, obj-lb-playbook.set-audience.x.ana-shares-from-the-list]
proofs: []
sources:
  - pm:answers.md "keep a separate Share dialog too"
  - pm:answers.md "no Unpublish"
  - fe:clavia/playbooks/PublishPlaybookDialog.tsx "audience,"
  - fe:clavia/playbooks/PlaybooksListScreen.tsx "share: (row: Row) => setSharingKey(row.playbook_key),"
```

#### obj-lb-playbook.set-audience.r.only-the-owner-sets-who-can-view · Only the owner sets who can view a playbook and its link name
**If** anyone but the playbook's owner asks to set who can view it or its link name, **then the system shall** refuse and write nothing, **and shall** refuse a Legal Admin who does not own it the same as anybody else; editors change the draft, and only the owner presses Publish. A Legal Admin who publishes a playbook they do not own sends neither, so their publish goes through with no link name and no refusal (dec.2026-11-30.the-link-name-rides-on-the-publish). This is the one thing a Legal Admin does not do on every playbook (obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook), settled by the PM on 2026-11-23: an Admin may publish a playbook they do not own, and still may not change who it reaches.

```rule
id: obj-lb-playbook.set-audience.r.only-the-owner-sets-who-can-view
ears: unwanted
uses: [obj-lb-playbook.f.owner-user-id, obj-lb-playbook.f.audience, obj-lb-playbook.f.unique-name]
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-30.the-server-refuses-a-legal-admin-on-who-can-view
questions: [q.obj-lb-playbook-who-sets-the-audience]
examples: [obj-lb-playbook.set-audience.x.ben-cannot-set-who-can-view]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6ae9162c9be7ac5b0797fb4b_37.json "Refused: Only the owner of this playbook can change who can view it or its link name. Nothing was written."
  - pm:answers.md "owner only: editors change the draft, and only the owner presses Publish"
  - pm:answers.md "leave it as it is today: the owner alone sets who can view a playbook and its link name, and a legal admin who is not the owner does not, though that admin may publish it"
  - fe:clavia/artifact/viewers/PlaybookArtifact.tsx "{publisher && sharingOn(sharing) && !archived && !viewingOld && ("
  - fe:data/playbookAccess.ts "if (!args.viewerIsOwner || args.linkSet) return {}"
```

#### obj-lb-playbook.set-audience.r.the-apps-settings-decide-the-choices · The app's own settings decide which choices are offered
**While** the app's sharing setting is on, **the system shall** offer Restricted, and "Everyone at <workspace>" only when a workspace group is set; a first publish starts on the default audience, Restricted when none is set; there is no public "anyone with the link"; and while sharing is off, nobody publishes, so nobody sets an audience.

```rule
id: obj-lb-playbook.set-audience.r.the-apps-settings-decide-the-choices
ears: state
uses: [obj-lb-playbook.c.sharing-is-on]
cases: []
states: []
status: unknown
decision: none
questions: [q.playbook-sharing-view-choices]
examples: [obj-lb-playbook.set-audience.x.ana-publishes-to-two-people]
proofs: []
sources:
  - pm:answers.md "the app's own settings decide whether"
  - pm:answers.md "which audience is the default (restricted when unset)"
  - fe:data/sharingConfig.ts "export const defaultAudience = (config: SharingConfig = SHARING): Audience =>"
```

This deploy sets sharing on, offers the workspace, and starts on it
(fe:data/sharingConfig.ts "export const SHARING: SharingConfig = {").

#### obj-lb-playbook.set-audience.r.restricted-keeps-people-and-workspace-drops-them · Restricted keeps the chosen people; the workspace drops them
**When** the audience is written, **the system shall** keep the chosen people with Restricted, and keep no people with the workspace; the owner is never in the list, and a Restricted playbook with no people is the owner's alone.

```rule
id: obj-lb-playbook.set-audience.r.restricted-keeps-people-and-workspace-drops-them
ears: event
uses: [obj-lb-playbook.f.shared-with, obj-lb-playbook.f.audience]
cases: [empty-input]
states: [obj-lb-playbook.s.live]
status: unknown
decision: none
questions: [q.playbook-sharing-view-choices]
examples: [obj-lb-playbook.set-audience.x.ana-publishes-to-two-people, obj-lb-playbook.set-audience.x.narrowed-to-the-workspace]
proofs: []
sources:
  - pm:answers.md "the server does the same small things the browser does today"
  - fe:data/playbookActions.ts "shared_with: JSON.stringify(audience === 'restricted' ? sharedWith : []),"
```

#### obj-lb-playbook.set-audience.r.an-audience-change-alone-takes-no-version · A change of who can view alone writes no new version
**When** the owner presses Publish Changes having changed only who can view, **the system shall** write the audience and make no new version; writing who can view or the link name leaves the playbook's last changed time as it was, so the playbook never reads as changed since its newest version and Publish Changes stays held back after a publish and a reload (dec.2026-11-30.who-can-view-and-the-link-name-leave-the-change-time).

```rule
id: obj-lb-playbook.set-audience.r.an-audience-change-alone-takes-no-version
ears: event
uses: [obj-lb-playbook.f.audience]
cases: []
states: [obj-lb-playbook.s.live]
status: decided
decision: dec.2026-11-30.who-can-view-and-the-link-name-leave-the-change-time
questions: [q.obj-lb-playbook-server-keeps-todays-details]
examples: [obj-lb-playbook.set-audience.x.narrowed-to-the-workspace]
proofs: []
sources:
  - pm:answers.md "the server does the same small things the browser does today"
  - fe:clavia/playbooks/PublishPlaybookDialog.tsx "A change of audience alone"
  - be:entities/WORKFLOW_DEFINITION/6ae9162c9be7ac5b0797fb4b_37.json "A real change of the source EB id stamps updated_at; who can view and the link name never do"
```

#### obj-lb-playbook.set-audience.r.a-failed-publish-takes-the-audience-back · A publish that fails never changes who can view it
**If** the publish fails, **then the system shall** not change who can view the playbook: since LB-765 the audience is written after the publish itself has landed, never before, so a failed publish leaves nothing to take back, and the dialog says the failure's own words.

```rule
id: obj-lb-playbook.set-audience.r.a-failed-publish-takes-the-audience-back
ears: unwanted
uses: [obj-lb-playbook.f.audience]
cases: [part-done, call-fails]
states: []
status: decided
decision: dec.2026-11-02.who-may-see-and-change-a-playbook
questions: [q.obj-lb-playbook-server-keeps-todays-details]
examples: [obj-lb-playbook.set-audience.x.the-publish-is-refused]
proofs: []
sources:
  - pm:answers.md "the server does the same small things the browser does today"
  - fe:clavia/playbooks/PublishPlaybookDialog.tsx "if (linkWrites.separately) await edit(setLinkNameInput(pb.id, linkWrites.separately))"
  - fe:clavia/playbooks/PublishPlaybookDialog.tsx "if (audienceDirty && viewerIsOwner) await edit(setAudienceInput(pb.id, audience, people))"
```

Until LB-765 the audience was written before the publish, and a failed publish took it back with
a second browser write that could itself fail; the order is now reversed, so there is nothing to
take back (fe:clavia/playbooks/PublishPlaybookDialog.tsx "a playbook that never goes live never").

## 3. Examples

```example
id: obj-lb-playbook.set-audience.x.ana-publishes-to-two-people
rules: [obj-lb-playbook.set-audience.r.the-publish-dialog-decides-who-can-view, obj-lb-playbook.set-audience.r.the-apps-settings-decide-the-choices, obj-lb-playbook.set-audience.r.restricted-keeps-people-and-workspace-drops-them]
case: publish
states: [obj-lb-playbook.s.draft]
given:
  - Ana owns the draft "Vendor MSA"; sharing is on and the workspace is offered
when: Ana opens Publish, picks Restricted, adds Ben and Chen, and presses Publish
then:
  - the audience is restricted and the people are Ben and Chen; Ana is not in the list
  - read back: Ben's Playbooks list, read again, shows "Vendor MSA" under Shared with you; Sam's does not
proof: none
```

```example
id: obj-lb-playbook.set-audience.x.ana-shares-from-the-list
rules: [obj-lb-playbook.set-audience.r.the-publish-dialog-decides-who-can-view]
case: edit
states: [obj-lb-playbook.s.live]
given:
  - Ana owns "Vendor MSA", published as v3 and Restricted to Ben; sharing is on
when: Ana chooses Share on its row in the Playbooks list and sets General access to Everyone at the workspace
then:
  - the audience is workspace at once, with no publish and no v4
  - read back: Sam's Playbooks list, read again, shows "Vendor MSA"
proof: none
```

```example
id: obj-lb-playbook.set-audience.x.ben-cannot-set-who-can-view
rules: [obj-lb-playbook.set-audience.r.only-the-owner-sets-who-can-view]
case: who-may
states: [obj-lb-playbook.s.draft]
given:
  - Ana owns the draft "Vendor MSA"; Ben may open its chat, so he may edit it
when: Ben opens "Vendor MSA", and then calls the audience write directly
then:
  - Ben sees no Publish button
  - the direct call is refused, and nothing is written
proof: none
```

```example
id: obj-lb-playbook.set-audience.x.narrowed-to-the-workspace
rules: [obj-lb-playbook.set-audience.r.restricted-keeps-people-and-workspace-drops-them, obj-lb-playbook.set-audience.r.an-audience-change-alone-takes-no-version]
case: edit
states: [obj-lb-playbook.s.live]
given:
  - "Vendor MSA" is published as v3, Restricted to Ben and Chen, with no clause changed since
when: Ana opens Publish, picks Everyone at the workspace, and presses Publish Changes
then:
  - the audience is workspace and no people are kept
  - no v4 is made
  - read back: Sam's Playbooks list, read again, shows "Vendor MSA"; its Versions list still ends at v3
proof: none
```

```example
id: obj-lb-playbook.set-audience.x.the-publish-is-refused
rules: [obj-lb-playbook.set-audience.r.a-failed-publish-takes-the-audience-back]
case: part-done
states: [obj-lb-playbook.s.draft]
given:
  - Ana's draft "Vendor MSA" has a clause the publish refuses
when: Ana picks Restricted with Ben and presses Publish
then:
  - the publish is refused, and the dialog says why
  - the audience goes back to none, so Ben does not see the draft
  - read back: Ben's Playbooks list, read again, has no "Vendor MSA"
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| obj-lb-playbook.set-audience~obj-lb-playbook.l.shared-with | obj-lb-playbook.l.shared-with | clear | a person taken off the list, or every person when the workspace is chosen, is cleared from it; they still see it only when the workspace takes them in | obj-lb-playbook.set-audience.r.restricted-keeps-people-and-workspace-drops-them | decided | see obj-lb-playbook.set-audience.r.restricted-keeps-people-and-workspace-drops-them |

## 5. People part way through
None: a playbook has no part-way state (obj-lb-playbook, section 4). A person who loses sight of a
playbook while it is open on their screen gets the no-access page on its next read
(obj-lb-playbook.r.who-may-see-a-playbook).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| obj-lb-playbook.set-audience.k.same-time | same-time | obj-lb-playbook.r.the-browser-writes-the-row-itself |
| obj-lb-playbook.set-audience.k.copy | copy | n/a: a copy never takes the audience (obj-lb-playbook.lb-playbook-duplicate.r.what-the-copy-carries) |
| obj-lb-playbook.set-audience.k.outside | outside | n/a: nobody is told by message that they were given access; nothing leaves Legal Brain |
| obj-lb-playbook.set-audience.k.who-may | who-may | obj-lb-playbook.set-audience.r.only-the-owner-sets-who-can-view |
| obj-lb-playbook.set-audience.k.time | time | n/a: the audience takes effect when the publish lands |
| obj-lb-playbook.set-audience.k.part-done | part-done | obj-lb-playbook.set-audience.r.a-failed-publish-takes-the-audience-back |
| obj-lb-playbook.set-audience.k.call-fails | call-fails | obj-lb-playbook.set-audience.x.the-publish-is-refused |
| obj-lb-playbook.set-audience.k.changed-while-open | changed-while-open | obj-lb-playbook.r.the-browser-writes-the-row-itself |
| obj-lb-playbook.set-audience.k.empty-input | empty-input | obj-lb-playbook.set-audience.r.restricted-keeps-people-and-workspace-drops-them |
| obj-lb-playbook.set-audience.k.deleted-link | deleted-link | conv.deleted-link.r.a-deleted-link-reads-as-deleted |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| obj-lb-playbook.set-audience.t.share-dialog | screen.share-playbook-dialog.invite | Share “<name>” (the list's Share dialog) | a second place that writes who can view, the moment it changes, as decided on 2026-11-04 | obj-lb-playbook.set-audience.r.the-publish-dialog-decides-who-can-view | yes |
| obj-lb-playbook.set-audience.t.share-on-a-draft | screen.share-playbook-dialog.general-access | Only you can see a draft. The people here get it once it’s published. | true today: the people are written on the draft and see it once it is published | obj-lb-playbook.r.who-may-see-a-playbook | yes |
| obj-lb-playbook.set-audience.t.share-failed | screen.share-playbook-dialog.remove-access | Something went wrong | the reason is dropped | obj-lb-playbook.set-audience.r.the-publish-dialog-decides-who-can-view | no |

## 8. Open questions

```question
id: q.playbook-sharing-view-choices
blocks: [obj-lb-playbook.set-audience.r.restricted-keeps-people-and-workspace-drops-them, obj-lb-playbook.set-audience.r.the-apps-settings-decide-the-choices]
ask: Which "who can view" choices should a playbook offer? Today's decision: Restricted (only the people the owner adds) or Everyone at the workspace, when the app has a workspace group. There is no public "anyone with the link". A first publish starts as Restricted.
options: [as decided: Restricted or Everyone at the workspace, no public link, Restricted first (recommended); Restricted only: every playbook is shared person by person; add "anyone with the link" for people outside the workspace]
recommended: as decided: Restricted or Everyone at the workspace, no public link, Restricted first (recommended)
default_if_no_answer: wait
door: one-way
who: the PM team
status: open
answer: none
```

```question
id: q.playbook-sharing-who-publishes
blocks: [obj-lb-playbook-version.lb-playbook-publish.r.the-owner-or-a-legal-admin-publishes]
ask: Who may publish a playbook? Today's code: the owner alone. Editors change the draft, and only the owner presses Publish, so one person signs off what reviews use.
options: [as decided: the owner alone (recommended); the owner and a Legal Admin; any editor of the playbook]
recommended: as decided: the owner alone (recommended)
default_if_no_answer: wait
door: one-way
who: the PM team
status: answered
answer: the second option, not the recommended one — the owner and a Legal Admin. The PM ruled on 2026-11-17 that an Admin on the Legal team does everything on every playbook, pm:request-2026-11-17-playbook-roles-and-teams.md "all playbooks are shown to legal admins can publish as well", carried as pm:answers.md "an Admin on the Legal team may do every action on every playbook, their own and anybody else's". An editor who is not the owner and not an Admin still may not publish, which is the part of the earlier answer she left standing; she confirmed the Senior row of the access table whole, pm:request-2026-11-17-playbook-roles-and-teams.md "legal seniors are correct". This question asked about picking the audience as well; she spoke only of publishing, so that half is now q.obj-lb-playbook-who-sets-the-audience and is still open
```

```question
id: q.obj-lb-playbook-who-sets-the-audience
blocks: [obj-lb-playbook.set-audience.r.only-the-owner-sets-who-can-view]
ask: Who may pick who can view a playbook, and set its link name? This was asked together with who may publish, and on 2026-11-17 only the publishing half was answered: a Legal Admin may publish any playbook. Whether the same Admin may change who a playbook is shared with was not said. Today's code: the owner alone.
options: [the owner and a Legal Admin, matching who may publish it; the owner alone, so an Admin may publish a playbook but never change who it is shared with; any editor of the playbook]
recommended: the owner and a Legal Admin, matching who may publish it
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: the second option, the owner alone — pm:answers.md "leave it as it is today: the owner alone sets who can view a playbook and its link name, and a legal admin who is not the owner does not, though that admin may publish it". Apoorva Ankit on 2026-11-23. Not the recommended option, which would have matched the audience to who may publish. So the code stands as built and obj-lb-playbook.set-audience.r.only-the-owner-sets-who-can-view is unchanged; what had to change is the Legal Admin rule, whose heading claimed every action on every playbook — it now names this as its one exception
```

```question
id: q.playbook-sharing-where-chosen
blocks: [obj-lb-playbook.set-audience.r.the-publish-dialog-decides-who-can-view]
ask: Where is "who can view" chosen? Today's decision: only in the Publish dialog, so a change of viewers always goes through Publish. Today's code still has a separate Share dialog on the list that changes viewers with no publish.
options: [as decided: only in the Publish dialog (recommended); keep a separate Share dialog too, which changes viewers with no new publish]
recommended: as decided: only in the Publish dialog (recommended)
default_if_no_answer: wait
door: one-way
who: the PM team
status: answered
answer: the second option — pm:answers.md "keep a separate Share dialog too" (Vinay Khatri, 2026-11-04). dec.2026-11-04.playbook-row-menu-all-options carries it
```


```question
id: q.playbook-publish-and-share
blocks: [obj-lb-playbook.set-audience.r.the-publish-dialog-decides-who-can-view]
ask: Is who can view a playbook chosen in the Publish dialog, or in a separate Share dialog? Is there an Unpublish?
options: [as the enterprise chat: one Publish dialog that also decides who can view, and no Unpublish (recommended); a separate Publish and Share]
recommended: as the enterprise chat: one Publish dialog that also decides who can view, and no Unpublish (recommended)
default_if_no_answer: wait
door: one-way
who: the PM, Harshal Kotti
status: answered
answer: the first option — pm:answers.md "one Publish dialog that also decides who can view, and no Unpublish". dec.2026-10-31.playbook-publish-follows-chargepoint carries it. Its "one dialog" part was changed on 2026-11-04: the list's Share dialog is a second place (q.playbook-sharing-where-chosen, dec.2026-11-04.playbook-row-menu-all-options); there is still no Unpublish
```

```question
id: q.playbook-audience-options
blocks: [obj-lb-playbook.set-audience.r.the-apps-settings-decide-the-choices]
ask: Which audiences does Publish offer, and which is the default?
options: [as the enterprise chat: the app's own settings decide whether Everyone at … is offered, the default audience, and whether sharing is on; no public link (recommended); always offer every audience]
recommended: as the enterprise chat: the app's own settings decide whether Everyone at … is offered, the default audience, and whether sharing is on; no public link (recommended)
default_if_no_answer: wait
door: one-way
who: the PM, Harshal Kotti
status: answered
answer: the first option — pm:answers.md "the app's own settings decide whether". dec.2026-10-31.playbook-publish-follows-chargepoint carries it
```
