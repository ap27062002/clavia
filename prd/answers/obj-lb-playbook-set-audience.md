---
id: book.answer-obj-lb-playbook-set-audience
kind: generated
title: What happens when someone does this: Choose who can view a published playbook
status: generated
---

# What happens when: Choose who can view a published playbook

Action `obj-lb-playbook.set-audience`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-2-playbooks/obj-lb-playbook/set-audience.md](../part-2-playbooks/obj-lb-playbook/set-audience.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Publish, Publish Changes, Publishing… while it runs; held back with a reason in its tooltip, left out when the line under the URL already gives the same reason" on Publish Playbook (the foot of the dialog); "Restricted, or Everyone at the workspace" on Share “<name>” (General access); "Invite, after Invite people" on Share “<name>” (the foot of the invite step); "Remove access, under a person's Viewer" on Share “<name>” (the people with access).
- **Where the code starts it:** `screen.publish-playbook-dialog.publish-changes-publish`, `screen.share-playbook-dialog.invite`, `screen.share-playbook-dialog.remove-access`, `screen.share-playbook-dialog.general-access`.
- **Its own rules:** 6 (4 decided, 2 unknown).
- **Linked things it reaches:** 1 rows. **People part way through:** 0 rows.
- **At a glance:** obj-lb-playbook.l.shared-with → clear. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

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

(from [part-2-playbooks/obj-lb-playbook/set-audience.md](../part-2-playbooks/obj-lb-playbook/set-audience.md))

## 2. Rules it follows

#### obj-lb-playbook.set-audience.r.the-publish-dialog-decides-who-can-view · Who can view is chosen in the Publish dialog, or in the list's Share dialog
**When** the owner presses Publish or Publish Changes, **the system shall** write the audience chosen in the dialog; **when** the owner changes General access, adds people or removes one in the Share dialog opened from a Playbooks list row's Share, it shall write that change at once, with no publish; it shall offer no other place to change who can view a playbook and no way to unpublish it.
- Status: decided; answered: q.playbook-sharing-where-chosen.
- Example obj-lb-playbook.set-audience.x.ana-publishes-to-two-people: Given Ana owns the draft "Vendor MSA"; sharing is on and the workspace is offered. When Ana opens Publish, picks Restricted, adds Ben and Chen, and presses Publish. Then the audience is restricted and the people are Ben and Chen; Ana is not in the list; read back: Ben's Playbooks list, read again, shows "Vendor MSA" under Shared with you; Sam's does not.
- Example obj-lb-playbook.set-audience.x.ana-shares-from-the-list: Given Ana owns "Vendor MSA", published as v3 and Restricted to Ben; sharing is on. When Ana chooses Share on its row in the Playbooks list and sets General access to Everyone at the workspace. Then the audience is workspace at once, with no publish and no v4; read back: Sam's Playbooks list, read again, shows "Vendor MSA".

#### obj-lb-playbook.set-audience.r.only-the-owner-sets-who-can-view · Only the owner sets who can view a playbook and its link name
**If** anyone but the playbook's owner asks to set who can view it or its link name, **then the system shall** refuse and write nothing, **and shall** refuse a Legal Admin who does not own it the same as anybody else; editors change the draft, and only the owner presses Publish. A Legal Admin who publishes a playbook they do not own sends neither, so their publish goes through with no link name and no refusal (dec.2026-11-30.the-link-name-rides-on-the-publish). This is the one thing a Legal Admin does not do on every playbook (obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook), settled by the PM on 2026-11-23: an Admin may publish a playbook they do not own, and still may not change who it reaches.
- Status: decided; answered: q.obj-lb-playbook-who-sets-the-audience.
- Example obj-lb-playbook.set-audience.x.ben-cannot-set-who-can-view: Given Ana owns the draft "Vendor MSA"; Ben may open its chat, so he may edit it. When Ben opens "Vendor MSA", and then calls the audience write directly. Then Ben sees no Publish button; the direct call is refused, and nothing is written.

#### obj-lb-playbook.set-audience.r.the-apps-settings-decide-the-choices · The app's own settings decide which choices are offered
**While** the app's sharing setting is on, **the system shall** offer Restricted, and "Everyone at <workspace>" only when a workspace group is set; a first publish starts on the default audience, Restricted when none is set; there is no public "anyone with the link"; and while sharing is off, nobody publishes, so nobody sets an audience.
- Status: unknown; open: q.playbook-sharing-view-choices.
- Uses the test [obj-lb-playbook.c.sharing-is-on](../part-2-playbooks/obj-lb-playbook/00-about.md) (sharing is on): the app's sharing setting is not turned off. It is read live from Settings, `legal_intake_settings.playbookSharing` (the row's one `default` key), by the screens and, since Atlas LB-768 (Pranshu Lakhotia, QA, 15 Nov), by the agent's own tools too (`Clavia | Read playbooks`, `Ask Clavia | Get playbook by name`), so one switch governs both. A key the stored row does not hold counts as on, the same defaults `sharingConfig.ts` names (`SHARING`); those same defaults stand in while the Settings read is loading or has failed, so sharing never flickers off for a read that has not landed. While it is off, nobody publishes, the list shows only your own, and "Everyone at …" is offered only when a workspace group is set
- Example obj-lb-playbook.set-audience.x.ana-publishes-to-two-people: Given Ana owns the draft "Vendor MSA"; sharing is on and the workspace is offered. When Ana opens Publish, picks Restricted, adds Ben and Chen, and presses Publish. Then the audience is restricted and the people are Ben and Chen; Ana is not in the list; read back: Ben's Playbooks list, read again, shows "Vendor MSA" under Shared with you; Sam's does not.

#### obj-lb-playbook.set-audience.r.restricted-keeps-people-and-workspace-drops-them · Restricted keeps the chosen people; the workspace drops them
**When** the audience is written, **the system shall** keep the chosen people with Restricted, and keep no people with the workspace; the owner is never in the list, and a Restricted playbook with no people is the owner's alone.
- Status: unknown; open: q.playbook-sharing-view-choices.
- Example obj-lb-playbook.set-audience.x.ana-publishes-to-two-people: Given Ana owns the draft "Vendor MSA"; sharing is on and the workspace is offered. When Ana opens Publish, picks Restricted, adds Ben and Chen, and presses Publish. Then the audience is restricted and the people are Ben and Chen; Ana is not in the list; read back: Ben's Playbooks list, read again, shows "Vendor MSA" under Shared with you; Sam's does not.
- Example obj-lb-playbook.set-audience.x.narrowed-to-the-workspace: Given "Vendor MSA" is published as v3, Restricted to Ben and Chen, with no clause changed since. When Ana opens Publish, picks Everyone at the workspace, and presses Publish Changes. Then the audience is workspace and no people are kept; no v4 is made; read back: Sam's Playbooks list, read again, shows "Vendor MSA"; its Versions list still ends at v3.

#### obj-lb-playbook.set-audience.r.an-audience-change-alone-takes-no-version · A change of who can view alone writes no new version
**When** the owner presses Publish Changes having changed only who can view, **the system shall** write the audience and make no new version; writing who can view or the link name leaves the playbook's last changed time as it was, so the playbook never reads as changed since its newest version and Publish Changes stays held back after a publish and a reload (dec.2026-11-30.who-can-view-and-the-link-name-leave-the-change-time).
- Status: decided; answered: q.obj-lb-playbook-server-keeps-todays-details.
- Example obj-lb-playbook.set-audience.x.narrowed-to-the-workspace: Given "Vendor MSA" is published as v3, Restricted to Ben and Chen, with no clause changed since. When Ana opens Publish, picks Everyone at the workspace, and presses Publish Changes. Then the audience is workspace and no people are kept; no v4 is made; read back: Sam's Playbooks list, read again, shows "Vendor MSA"; its Versions list still ends at v3.

#### obj-lb-playbook.set-audience.r.a-failed-publish-takes-the-audience-back · A publish that fails never changes who can view it
**If** the publish fails, **then the system shall** not change who can view the playbook: since LB-765 the audience is written after the publish itself has landed, never before, so a failed publish leaves nothing to take back, and the dialog says the failure's own words.
- Status: decided; answered: q.obj-lb-playbook-server-keeps-todays-details.
- Example obj-lb-playbook.set-audience.x.the-publish-is-refused: Given Ana's draft "Vendor MSA" has a clause the publish refuses. When Ana picks Restricted with Ben and presses Publish. Then the publish is refused, and the dialog says why; the audience goes back to none, so Ben does not see the draft; read back: Ben's Playbooks list, read again, has no "Vendor MSA".

## 3. What happens to linked things

### Links this action changes

- **obj-lb-playbook.l.shared-with** (obj-lb-playbook → n/a: platform users of the tenant, which are not records of this app and have no page): **clear**. A person taken off the list, or every person when the workspace is chosen, is cleared from it; they still see it only when the workspace takes them in.
  - Rule [obj-lb-playbook.set-audience.r.restricted-keeps-people-and-workspace-drops-them](../part-2-playbooks/obj-lb-playbook/set-audience.md) · Restricted keeps the chosen people; the workspace drops them (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **call-fails**: [obj-lb-playbook.set-audience.x.the-publish-is-refused](../part-2-playbooks/obj-lb-playbook/set-audience.md). Given Ana's draft "Vendor MSA" has a clause the publish refuses. When Ana picks Restricted with Ben and presses Publish. Then the publish is refused, and the dialog says why; the audience goes back to none, so Ben does not see the draft; read back: Ben's Playbooks list, read again, has no "Vendor MSA".
- **changed-while-open**: [obj-lb-playbook.r.the-browser-writes-the-row-itself](../part-2-playbooks/obj-lb-playbook/00-about.md) · Until LB-765, the browser wrote who can view a playbook, its link name and its agent link itself (removed).
- **copy**: n/a, a copy never takes the audience (obj-lb-playbook.lb-playbook-duplicate.r.what-the-copy-carries).
- **deleted-link**: [conv.deleted-link.r.a-deleted-link-reads-as-deleted](../conventions/deleted-link.md) · A link to a thing that is gone shows a plain deleted state (decided; answered: q.obj-lb-playbook-version-publish-history-row).
- **empty-input**: [obj-lb-playbook.set-audience.r.restricted-keeps-people-and-workspace-drops-them](../part-2-playbooks/obj-lb-playbook/set-audience.md) · Restricted keeps the chosen people; the workspace drops them (unknown; open: q.playbook-sharing-view-choices).
- **outside**: n/a, nobody is told by message that they were given access; nothing leaves Legal Brain.
- **part-done**: [obj-lb-playbook.set-audience.r.a-failed-publish-takes-the-audience-back](../part-2-playbooks/obj-lb-playbook/set-audience.md) · A publish that fails never changes who can view it (decided; answered: q.obj-lb-playbook-server-keeps-todays-details).
- **same-time**: [obj-lb-playbook.r.the-browser-writes-the-row-itself](../part-2-playbooks/obj-lb-playbook/00-about.md) · Until LB-765, the browser wrote who can view a playbook, its link name and its agent link itself (removed).
- **time**: n/a, the audience takes effect when the publish lands.
- **who-may**: [obj-lb-playbook.set-audience.r.only-the-owner-sets-who-can-view](../part-2-playbooks/obj-lb-playbook/set-audience.md) · Only the owner sets who can view a playbook and its link name (decided; answered: q.obj-lb-playbook-who-sets-the-audience).

## 8. Where the screen says something else

- screen.share-playbook-dialog.remove-access shows: Something went wrong. What really happens: the reason is dropped (rule [obj-lb-playbook.set-audience.r.the-publish-dialog-decides-who-can-view](../part-2-playbooks/obj-lb-playbook/set-audience.md)).

## 9. Rules on other pages that decide part of this

- [obj-lb-playbook.r.the-browser-writes-the-row-itself](../part-2-playbooks/obj-lb-playbook/00-about.md) · Until LB-765, the browser wrote who can view a playbook, its link name and its agent link itself (removed).
- [obj-lb-playbook.lb-playbook-duplicate.r.what-the-copy-carries](../part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md) · The copy carries the name, the description, what it applies to and the clauses, and nothing about who sees it (today).
- [conv.deleted-link.r.a-deleted-link-reads-as-deleted](../conventions/deleted-link.md) · A link to a thing that is gone shows a plain deleted state (decided; answered: q.obj-lb-playbook-version-publish-history-row).

## 10. Open questions on the way

- [q.obj-lb-playbook-version-publish-history-row](../part-2-playbooks/obj-lb-playbook-version/lb-playbook-publish.md) (one-way door, answered): Should each publish write a history row, and what may it copy? If no answer: wait.
- [q.obj-lb-playbook-who-sets-the-audience](../part-2-playbooks/obj-lb-playbook/set-audience.md) (one-way door, answered): Who may pick who can view a playbook, and set its link name? This was asked together with who may publish, and on 2026-11-17 only the publishing half was answered: a Legal Admin may publish any playbook. Whether the same Admin may change who a playbook is shared with was not said. Today's code: the owner alone. If no answer: wait.
- [q.playbook-audience-options](../part-2-playbooks/obj-lb-playbook/set-audience.md) (one-way door, answered): Which audiences does Publish offer, and which is the default? If no answer: wait.
- [q.playbook-publish-and-share](../part-2-playbooks/obj-lb-playbook/set-audience.md) (one-way door, answered): Is who can view a playbook chosen in the Publish dialog, or in a separate Share dialog? Is there an Unpublish? If no answer: wait.
- [q.playbook-sharing-view-choices](../part-2-playbooks/obj-lb-playbook/set-audience.md) (one-way door, open): Which "who can view" choices should a playbook offer? Today's decision: Restricted (only the people the owner adds) or Everyone at the workspace, when the app has a workspace group. There is no public "anyone with the link". A first publish starts as Restricted. If no answer: wait.
- [q.playbook-sharing-where-chosen](../part-2-playbooks/obj-lb-playbook/set-audience.md) (one-way door, answered): Where is "who can view" chosen? Today's decision: only in the Publish dialog, so a change of viewers always goes through Publish. Today's code still has a separate Share dialog on the list that changes viewers with no publish. If no answer: wait.
- [q.playbook-sharing-who-publishes](../part-2-playbooks/obj-lb-playbook/set-audience.md) (one-way door, answered): Who may publish a playbook? Today's code: the owner alone. Editors change the draft, and only the owner presses Publish, so one person signs off what reviews use. If no answer: wait.
- [q.obj-lb-playbook-server-keeps-todays-details](../part-2-playbooks/obj-lb-playbook/00-about.md) (two-way door, answered): When the playbook and clause writes move into checked automations, does the server do the same small things the browser does today (names, cuts, Undo, what is kept), or only the checks? If no answer: keep today's details: only the checks are new (recommended).

See also: [the obj-lb-playbook page](../part-2-playbooks/obj-lb-playbook/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
