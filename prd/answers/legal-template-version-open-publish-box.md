---
id: book.answer-legal-template-version-open-publish-box
kind: generated
title: What happens when someone does this: Open the Publish box, which says what publishing will do
status: generated
---

# What happens when: Open the Publish box, which says what publishing will do

Action `legal-template-version.open-publish-box`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-3-templates/legal-template-version/open-publish-box.md](../part-3-templates/legal-template-version/open-publish-box.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** "Publish, or Published, with its hover line" on One template's page (ours: the header, on the right, before ×).
- **Where the code starts it:** `screen.template-page.publish`.
- **Its own rules:** 6 (6 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

The Publish button above the template shows the template's state: Publish when it was never published, Published
when nothing changed since its last Publish, and Publish when it has changes since, each with its own hover words.
Only the owner of a template and Legal Admins see it (legal-template-version.publish.r.who-may). Pressing it never
publishes: it opens a small box under it that says what publishing will do, names the version it would put in use
and the one it replaces, and warns when suggestions are still waiting. Publish vN in that box is
legal-template-version.publish; Cancel closes the box and changes nothing. Opening the box makes no call of its own: it shows
the template, its versions and its waiting suggestions as the page read them, and writes nothing. Nothing of it is built (`ours: no-code-yet`).

This page was split from legal-template-version.publish (chg.2026-11-29.split-template-publish), so that the button
and its box are one ticket and the publish itself is another.

(from [part-3-templates/legal-template-version/open-publish-box.md](../part-3-templates/legal-template-version/open-publish-box.md))

## 2. Rules it follows

#### legal-template-version.open-publish-box.r.the-button-follows-the-state · The Publish button reads the template's state
**The system shall** show the button above the template as Publish when the template was never published, as Published when it is Published with nothing changed since, and as Publish when it is Published with changes since, a newer version Clavia saved counting as a change (legal-template.c.has-unpublished-changes), each with its own hover words, and a press shall open the Publish box, never publish at once. A Draft brought back from the archive reads Publish too, by legal-template-version.open-publish-box.r.a-restored-draft-is-published-with-publish.
- Status: decided.
- Uses the test [legal-template.c.has-unpublished-changes](../part-3-templates/legal-template/00-about.md) (has unpublished changes): the template has a published version, and either Clavia has saved a newer version since (legal-template-version.r.each-clavia-change-saves-a-version) or a change has been saved to its draft since the last Publish, to its wording, fields, name, type, language, jurisdiction or placeholder style, since a version holds all of them (dec.2026-11-27.a-version-holds-the-details-too): its Last updated is later than that version's published on. Then Details reads "v5 · v4 published", the Publish button reads Publish with "vN has changes. New documents are still created from vM", and the next Publish puts the latest version in use (legal-template-version.publish). Worked out when read; nothing stores it
- Example legal-template-version.open-publish-box.x.three-buttons: Given "Mutual NDA" was never published; "Vendor MSA" is Published at v4 with nothing changed since; "SaaS MSA" is Published at v4 with a changed clause in its draft. When Roger Bennett, a Legal Admin, points at the button above each. Then "Mutual NDA" reads Publish, hover "Publish this template so people can create documents from it"; "Vendor MSA" reads Published, hover "New documents are created from v4"; "SaaS MSA" reads Publish, hover "v5 has changes. New documents are still created from v4"; read back: Roger reloads each template page; the three buttons and hovers read the same.

#### legal-template-version.open-publish-box.r.the-box-says-what-publishing-does · The Publish box says what the next version does
**When** the owner or a Legal Admin presses Publish, **the system shall** open a small box under it: for a template never published, "Publish vN" in the first-time words, N the newest version Clavia saved ("Publish v1" for a template Clavia made and nobody has changed, "Publish v3" after two of Clavia's changes: legal-template-version.r.a-new-template-is-v1-and-the-first-change-after-starts-the-next), or the next number when changes by hand follow it, and "Publish v1" for a draft that holds no version (a clone); "Publish vN" naming the version it replaces when one is published, N being the version Publish will put in use (legal-template-version.publish.r.publish-makes-the-next-version-and-puts-it-in-use), each with Cancel and a Publish vN button; and, while the template is Published with nothing changed since the last Publish, "vN is published" with no button; Cancel closes the box and changes nothing.
- Status: decided.
- Uses the test [legal-template.c.has-unpublished-changes](../part-3-templates/legal-template/00-about.md) (has unpublished changes): the template has a published version, and either Clavia has saved a newer version since (legal-template-version.r.each-clavia-change-saves-a-version) or a change has been saved to its draft since the last Publish, to its wording, fields, name, type, language, jurisdiction or placeholder style, since a version holds all of them (dec.2026-11-27.a-version-holds-the-details-too): its Last updated is later than that version's published on. Then Details reads "v5 · v4 published", the Publish button reads Publish with "vN has changes. New documents are still created from vM", and the next Publish puts the latest version in use (legal-template-version.publish). Worked out when read; nothing stores it
- Example legal-template-version.open-publish-box.x.roger-cancels-v5: Given "SaaS MSA" is Published at v4 and its draft has changes. When Roger presses Publish, reads the box, and presses Cancel. Then the box read "Publish v5", "New documents are created from v4 today. v5 replaces it; v4 stays in the history.", Cancel and Publish v5; it closes and nothing changes; read back: Versions ▸ still lists v1 to v4 and the draft, and Details reads "v5 · v4 published".
- Example legal-template-version.open-publish-box.x.nothing-to-publish: Given "Vendor MSA" is Published at v4 with nothing changed since. When Roger presses Published. Then the box reads "v4 is published" and "New documents are created from this version. Change it here and publish again when it is ready." with no button.

#### legal-template-version.open-publish-box.r.publish-with-suggestions-waiting-warns · Publishing with suggestions waiting is allowed, with a warning
**While** two or more suggestions are waiting on the template, **when** the owner or a Legal Admin opens the Publish box, **the system shall** add to the box "N suggested changes are still waiting. They won't be in the published version." and still allow Publish.
- Status: decided.
- Example legal-template-version.publish.x.roger-publishes-v5: Given "SaaS MSA" is Published at v4; its draft has a new liability clause Roger typed and one accepted suggestion, a change Matt Rivera made in Word with Track changes on; three more of Matt's tracked changes wait as suggestions. When Roger opens the box, reads "3 suggested changes are still waiting. They won't be in the published version.", and presses Publish v5. Then v5 holds the new liability clause and the accepted suggestion, and none of the three waiting ones; the three stay waiting, marked as before; read back: Priya makes a draft from "SaaS MSA" with Use Template; it has v5's liability clause and none of the three waiting changes, and Versions ▸ lists v1 to v5.

#### legal-template-version.open-publish-box.r.a-restored-draft-is-published-with-publish · A Draft brought back from the archive is published with Publish
**While** a template is a Draft brought back from the archive, **when** the owner or a Legal Admin presses the button above it, **the system shall** show the button as Publish and offer Publish vN in the box, even when nothing has changed since its last published version, because a Draft is in use nowhere and becomes Published only through Publish.
- Status: decided.
- Uses the test [legal-template.c.has-unpublished-changes](../part-3-templates/legal-template/00-about.md) (has unpublished changes): the template has a published version, and either Clavia has saved a newer version since (legal-template-version.r.each-clavia-change-saves-a-version) or a change has been saved to its draft since the last Publish, to its wording, fields, name, type, language, jurisdiction or placeholder style, since a version holds all of them (dec.2026-11-27.a-version-holds-the-details-too): its Last updated is later than that version's published on. Then Details reads "v5 · v4 published", the Publish button reads Publish with "vN has changes. New documents are still created from vM", and the next Publish puts the latest version in use (legal-template-version.publish). Worked out when read; nothing stores it
- Example legal-template-version.open-publish-box.x.old-msa-restored-and-published: Given "Old MSA" had v1 to v3 published, was archived, and Roger restored it; nobody has changed it since. When Roger, a Legal Admin, opens it, points at the button above it, presses it and presses Publish v4. Then the button reads Publish, not Published, and the box has a Publish v4 button; under the recommended words, the hover reads "Publish this template so people can create documents from it" and the box "Once v4 is published, everyone can use it in Intake and Use Template."; "v4 is published." shows, and "Old MSA" is Published at v4; read back: Roger reloads the list on Published; "Old MSA" is in it, and Versions ▸ lists v1 to v4.

#### legal-template-version.open-publish-box.r.the-words-for-a-restored-draft · The hover and box words for a Draft brought back from the archive
**When** the owner or a Legal Admin points at or presses Publish on a Draft that was published before it was archived, **the system shall** show the never-published hover "Publish this template so people can create documents from it" and the first-time box with the next number, "Publish v4" with "Once v4 is published, everyone can use it in Intake and Use Template.".
- Status: decided.
- Example legal-template-version.open-publish-box.x.old-msa-restored-and-published: Given "Old MSA" had v1 to v3 published, was archived, and Roger restored it; nobody has changed it since. When Roger, a Legal Admin, opens it, points at the button above it, presses it and presses Publish v4. Then the button reads Publish, not Published, and the box has a Publish v4 button; under the recommended words, the hover reads "Publish this template so people can create documents from it" and the box "Once v4 is published, everyone can use it in Intake and Use Template."; "v4 is published." shows, and "Old MSA" is Published at v4; read back: Roger reloads the list on Published; "Old MSA" is in it, and Versions ▸ lists v1 to v4.

#### legal-template-version.open-publish-box.r.one-suggestion-waiting-words · The warning when one suggestion is waiting
**While** exactly one suggestion is waiting on the template, **when** the owner or a Legal Admin opens the Publish box, **the system shall** add "1 suggested change is still waiting. It won't be in the published version.".
- Status: decided.
- Example legal-template-version.open-publish-box.x.one-suggestion-waiting: Given "Mutual NDA" is Published at v1, with changes since and one suggestion of Nora's waiting. When Ana, its owner, presses Publish. Then the box adds "1 suggested change is still waiting. It won't be in the published version."; read back: Ana presses Cancel, reloads the page and presses Publish again; the box reads the same.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **confirm-first**: [legal-template-version.open-publish-box.r.the-box-says-what-publishing-does](../part-3-templates/legal-template-version/open-publish-box.md) · The Publish box says what the next version does (decided).
- **copy**: n/a, nothing is written, so nothing can be copied.
- **deleted-link**: n/a, opening the box sends nothing; a Publish vN pressed in it after the template is gone is refused by legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends.
- **empty-input**: n/a, the box takes no input; a draft that holds no version, a clone, reads "Publish v1" (legal-template-version.open-publish-box.r.the-box-says-what-publishing-does).
- **outside**: n/a, the box is drawn in the app and sends nothing out of it.
- **read-cap**: n/a, it reads one template and counts its waiting suggestions; it lists no rows to a person.
- **same-time**: n/a, opening the box writes nothing; two people pressing Publish vN at once is legal-template-version.publish.r.two-publishes-at-once-make-one-version.
- **scope**: n/a, it reads the one template the page shows, with its versions and its waiting suggestions; no workspace or team is picked, it follows no search, filter or sort of the Templates list, and it reads the whole of that one template, never a page of rows.
- **server-check**: n/a, the box makes no call of its own and writes nothing; it shows what the template page already read, and the server checks the publish itself (legal-template.r.the-server-checks-every-action).
- **time**: n/a, the box shows the template as the page last read it, and its version number and count are worked out again at the press of Publish vN (legal-template-version.publish.r.the-draft-as-it-stands-at-the-press); nothing is scheduled.
- **who-may**: [legal-template-version.publish.r.who-may](../part-3-templates/legal-template-version/publish.md) · Only the owner or a Legal Admin publishes (decided).

## 8. Where the screen says something else

- screen.template-page.publish shows: Publish, hover: Publish this template so people can create documents from it. What really happens: the button opens the box; a template never published is offered nowhere until v1 is published (rule [legal-template-version.open-publish-box.r.the-button-follows-the-state](../part-3-templates/legal-template-version/open-publish-box.md)).
- screen.template-page.publish shows: Published, hover: New documents are created from vN. What really happens: Intake and Use Template draft from vN, the last published version; the button opens the box with no Publish button in it (rule [legal-template-version.open-publish-box.r.the-button-follows-the-state](../part-3-templates/legal-template-version/open-publish-box.md)).
- screen.template-page.publish shows: Publish, hover: vN has changes. New documents are still created from vM. What really happens: the draft holds changes saved since vM was published, or Clavia saved vN since; documents are still drafted from vM until the next Publish (rule [legal-template-version.open-publish-box.r.the-button-follows-the-state](../part-3-templates/legal-template-version/open-publish-box.md)).
- screen.template-publish-box.publish shows: 3 suggested changes are still waiting. They won't be in the published version.. What really happens: every waiting suggestion is counted, each a change Word tracked, whoever made it; they stay waiting and are left out of the version (rule [legal-template-version.open-publish-box.r.publish-with-suggestions-waiting-warns](../part-3-templates/legal-template-version/open-publish-box.md)).
- screen.template-page.publish shows: v4 is published · New documents are created from this version. Change it here and publish again when it is ready.. What really happens: nothing has changed since v4, so there is no button; a change to the draft starts v5 (legal-template.update is the way to change it) (rule [legal-template-version.open-publish-box.r.the-box-says-what-publishing-does](../part-3-templates/legal-template-version/open-publish-box.md)).

## 9. Rules on other pages that decide part of this

- [legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends](../part-3-templates/legal-template/delete.md) · A gone template refuses what a page still showing it sends (decided).
- [legal-template-version.publish.r.two-publishes-at-once-make-one-version](../part-3-templates/legal-template-version/publish.md) · Two publishes pressed at once make one version (decided).
- [legal-template.r.the-server-checks-every-action](../part-3-templates/legal-template/00-about.md) · The server checks every action (decided).
- [legal-template-version.publish.r.the-draft-as-it-stands-at-the-press](../part-3-templates/legal-template-version/publish.md) · Publish takes the draft as it stands at the press (decided).
- [legal-template-version.publish.r.who-may](../part-3-templates/legal-template-version/publish.md) · Only the owner or a Legal Admin publishes (decided).

## 10. Open questions on the way

- [q.legal-template-publish-a-restored-draft-words](../part-3-templates/legal-template-version/open-publish-box.md) (two-way door, answered): A template published up to v3 is archived and restored, so it is a Draft that is in use nowhere. Its button reads Publish. Which hover and box words does it show? If no answer: the never-published hover and the first-time box with the next number: "Publish v4", "Once v4 is published, everyone can use it in Intake and Use Template.".
- [q.legal-template-publish-one-suggestion-waiting-words](../part-3-templates/legal-template-version/open-publish-box.md) (two-way door, answered): The Publish box warns "3 suggested changes are still waiting. They won't be in the published version." What does it say when one suggestion is waiting? If no answer: 1 suggested change is still waiting. It won't be in the published version..

See also: [the legal-template-version page](../part-3-templates/legal-template-version/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
