---
id: book.answer-legal-template-version-publish
kind: generated
title: What happens when someone does this: Publish a template, putting its latest version in use
status: generated
---

# What happens when: Publish a template, putting its latest version in use

Action `legal-template-version.publish`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-3-templates/legal-template-version/publish.md](../part-3-templates/legal-template-version/publish.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** "Publish v1, or Publish v5 (the version Publish puts in use: the newest Clavia saved, or the next number)" on Publish box (ours: the box's buttons, second; not shown when the published version has no changes since (legal-template-version.publish.r.the-box-says-what-publishing-does)); the published vN (with the version as a small vN tag) kind on Template activity events.
- **Where the code starts it:** `screen.template-publish-box.publish`.
- **Its own rules:** 18 (17 decided, 1 unknown).
- **Linked things it reaches:** 3 rows. **People part way through:** 1 rows.
- **At a glance:** legal-request.l.templates → old-for-started; legal-template-suggestion.l.template → keep; legal-template-version.l.template → keep; people in legal-template.s.open-in-word → block. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

The owner of a template, or a Legal Admin, presses **Publish** above the template; a small box says
what publishing will do, and **Publish vN** in it puts the template's latest version in use and sets
the template Published: from then on Intake and Use Template draft from it
(legal-template.r.drafts-come-from-the-published-version). The latest version may be one Clavia saved
when it changed the draft (legal-template-version.r.each-clavia-change-saves-a-version); when the draft
holds no change since it, Publish makes no new number. When the draft holds changes no version has,
typed by hand or made in Word, Publish makes the next number from it. Earlier versions
stay in the history, read only (legal-template-version.r.every-published-version-is-kept-and-opens-read-only).
Only accepted wording goes in; suggestions still waiting stay waiting and are named in the box. Since
27 Nov the only suggestions are the changes Word tracked, because someone turned on Word's own Track
changes, whoever made them; nobody's change is a suggestion because they are an Editor
(dec.2026-11-27.editors-edit-the-draft-directly). Whichever edit mode the company has set, Publish is
offered: in Word mode, where the template's content is read only in Clavia, Publish still works in Clavia
(legal-template.r.in-word-mode-the-content-is-read-only-in-clavia), though not while someone has the
template open in Word (legal-template-version.publish.r.word-changes-not-yet-back-stay-in-the-draft). A
name another Published template already has is refused. An Archived template is never published.
There is no approval in this version and no Unpublish (legal-template.r.there-is-no-unpublish).
Nothing of it is built (`ours: no-code-yet`): today Publish sets a status in browser memory
(legal-template.conflict.screens-read-another-store).

The Status cell and the Status row in Details never publish: picking Published there is refused
(legal-template.r.only-the-allowed-status-changes-are-offered), and the message is row
legal-template-version.publish.t.use-publish below. Publish moves Last updated
(legal-template.r.a-status-change-and-last-updated).

(from [part-3-templates/legal-template-version/publish.md](../part-3-templates/legal-template-version/publish.md))

## 2. Rules it follows

#### legal-template-version.publish.r.who-may · Only the owner or a Legal Admin publishes
**The system shall** offer the Publish button, and accept a publish, only from the template's owner or a Legal Admin, with no approval step in this version; an Editor, a Commenter and everyone else see no Publish button.
- Status: decided.
- Uses the test [legal-template.c.may-manage](../part-3-templates/legal-template/00-about.md) (may manage this template): the person owns the template or is a Legal Admin. Then they may publish, archive, restore and delete it, restore an older version into the draft, change its status from the Status cell or Details, and accept or reject suggestions in Clavia, in any status the action allows. Editors and Commenters never may; in Word, whatever Word lets a person do to a tracked change counts (dec.2026-11-27.word-is-trusted-as-it-is). Who shares is not this test: the owner, a Legal Admin or an Editor shares from list Share (legal-template.share.r.who-may)
- Example legal-template-version.publish.x.matt-sees-no-publish: Given Matt Rivera is an Editor of the Draft "Mutual NDA", which Grace owns. When Matt opens the template page. Then the header has no Publish button; a publish call Matt sends straight to the server is refused and the template stays a Draft at v1.
- Example legal-template-version.publish.x.grace-publishes-v1: Given Grace, a Legal Senior, owns the Draft "Mutual NDA", shown as v1, shared with Matt Rivera as Editor. When Grace presses Publish, reads "Publish v1" and "Once v1 is published, everyone can use it in Intake and Use Template.", and presses Publish v1. Then the message says "v1 is published." and the button reads Published; Activity's top line reads "You published v1" with v1 as a tag; Matt is still its Editor, and Grace still its owner; read back: Priya, Non-legal, reloads the Templates list and sees "Mutual NDA" Published at v1, and New Request's "Our templates" offers it.

#### legal-template-version.publish.r.the-button-follows-the-state · The Publish button reads the template's state
**The system shall** show the button above the template as Publish when the template was never published, as Published when it is Published with nothing changed since, and as Publish when it is Published with changes since, a newer version Clavia saved counting as a change (legal-template.c.has-unpublished-changes), each with its own hover words, and a press shall open the Publish box, never publish at once. A Draft brought back from the archive reads Publish too, by legal-template-version.publish.r.a-restored-draft-is-published-with-publish.
- Status: decided.
- Uses the test [legal-template.c.has-unpublished-changes](../part-3-templates/legal-template/00-about.md) (has unpublished changes): the template has a published version, and either Clavia has saved a newer version since (legal-template-version.r.each-clavia-change-saves-a-version) or a change has been saved to its draft since the last Publish, to its wording, fields, name, type, language, jurisdiction or placeholder style, since a version holds all of them (dec.2026-11-27.a-version-holds-the-details-too): its Last updated is later than that version's published on. Then Details reads "v5 · v4 published", the Publish button reads Publish with "vN has changes. New documents are still created from vM", and the next Publish puts the latest version in use (legal-template-version.publish). Worked out when read; nothing stores it
- Example legal-template-version.publish.x.three-buttons: Given "Mutual NDA" was never published; "Vendor MSA" is Published at v4 with nothing changed since; "SaaS MSA" is Published at v4 with a changed clause in its draft. When Roger Bennett, a Legal Admin, points at the button above each. Then "Mutual NDA" reads Publish, hover "Publish this template so people can create documents from it"; "Vendor MSA" reads Published, hover "New documents are created from v4"; "SaaS MSA" reads Publish, hover "v5 has changes. New documents are still created from v4"; read back: Roger reloads each template page; the three buttons and hovers read the same.

#### legal-template-version.publish.r.the-box-says-what-publishing-does · The Publish box says what the next version does
**When** the owner or a Legal Admin presses Publish, **the system shall** open a small box under it: for a template never published, "Publish vN" in the first-time words, N the newest version Clavia saved ("Publish v1" for a template Clavia made and nobody has changed, "Publish v3" after two of Clavia's changes: legal-template-version.r.a-new-template-is-v1-and-the-first-change-after-starts-the-next), or the next number when changes by hand follow it, and "Publish v1" for a draft that holds no version (a clone); "Publish vN" naming the version it replaces when one is published, N being the version Publish will put in use (legal-template-version.publish.r.publish-makes-the-next-version-and-puts-it-in-use), each with Cancel and a Publish vN button; and, while the template is Published with nothing changed since the last Publish, "vN is published" with no button; Cancel closes the box and changes nothing.
- Status: decided.
- Uses the test [legal-template.c.has-unpublished-changes](../part-3-templates/legal-template/00-about.md) (has unpublished changes): the template has a published version, and either Clavia has saved a newer version since (legal-template-version.r.each-clavia-change-saves-a-version) or a change has been saved to its draft since the last Publish, to its wording, fields, name, type, language, jurisdiction or placeholder style, since a version holds all of them (dec.2026-11-27.a-version-holds-the-details-too): its Last updated is later than that version's published on. Then Details reads "v5 · v4 published", the Publish button reads Publish with "vN has changes. New documents are still created from vM", and the next Publish puts the latest version in use (legal-template-version.publish). Worked out when read; nothing stores it
- Example legal-template-version.publish.x.roger-cancels-v5: Given "SaaS MSA" is Published at v4 and its draft has changes. When Roger presses Publish, reads the box, and presses Cancel. Then the box read "Publish v5", "New documents are created from v4 today. v5 replaces it; v4 stays in the history.", Cancel and Publish v5; it closes and nothing changes; read back: Versions ▸ still lists v1 to v4 and the draft, and Details reads "v5 · v4 published".
- Example legal-template-version.publish.x.nothing-to-publish: Given "Vendor MSA" is Published at v4 with nothing changed since. When Roger presses Published. Then the box reads "v4 is published" and "New documents are created from this version. Change it here and publish again when it is ready." with no button.

#### legal-template-version.publish.r.publish-makes-the-next-version-and-puts-it-in-use · Publish puts the latest version in use, making the next number only for changes no version has
**When** the owner or a Legal Admin presses Publish vN in the box, **the system shall** put version N in use: when the draft is exactly as the newest version Clavia saved (no change since it), version N is that version, and Publish writes only who published it and when on it, with no new number; when no version newer than the one in use exists and the draft has changes, Publish writes version N, one more than the template's newest, from the draft's accepted wording and its fields as they stand at the press, made by Publish, naming who published it and when. Either way it sets the template Published, writes the Activity line "published vN", says "vN is published.", and from then on drafts every new document in Intake and Use Template from version N. A draft with changes typed by hand or made in Word after the newest version Clavia saved is legal-template-version.publish.r.changes-by-hand-after-a-clavia-version.
- Status: decided.
- Example legal-template-version.publish.x.roger-publishes-v6-saved-by-clavia: Given "Mutual NDA (UK)" is Published at v4; on Roger's asks Clavia saved v5 and then v6, and nothing changed after v6. When Roger opens the box and presses Publish v6. Then the box read "Publish v6" and "New documents are created from v4 today. v6 replaces it; v4 stays in the history."; no new number is made: v6 is put in use, naming Roger and the time, and v5 stays in Versions ▸, never in use; read back: Priya makes a draft from "Mutual NDA (UK)" with Use Template; it has v6's wording, and Versions ▸ still ends at v6.
- Example legal-template-version.publish.x.grace-publishes-v1: Given Grace, a Legal Senior, owns the Draft "Mutual NDA", shown as v1, shared with Matt Rivera as Editor. When Grace presses Publish, reads "Publish v1" and "Once v1 is published, everyone can use it in Intake and Use Template.", and presses Publish v1. Then the message says "v1 is published." and the button reads Published; Activity's top line reads "You published v1" with v1 as a tag; Matt is still its Editor, and Grace still its owner; read back: Priya, Non-legal, reloads the Templates list and sees "Mutual NDA" Published at v1, and New Request's "Our templates" offers it.
- Example legal-template-version.publish.x.roger-publishes-v5: Given "SaaS MSA" is Published at v4; its draft has a new liability clause Roger typed and one accepted suggestion, a change Matt Rivera made in Word with Track changes on; three more of Matt's tracked changes wait as suggestions. When Roger opens the box, reads "3 suggested changes are still waiting. They won't be in the published version.", and presses Publish v5. Then v5 holds the new liability clause and the accepted suggestion, and none of the three waiting ones; the three stay waiting, marked as before; read back: Priya makes a draft from "SaaS MSA" with Use Template; it has v5's liability clause and none of the three waiting changes, and Versions ▸ lists v1 to v5.
- Example legal-template-version.publish.x.the-renamed-copy-publishes: Given "Mutual NDA" is Published, and Nora has renamed her Draft "Mutual NDA (UK)"; an Archived template is also called "Mutual NDA (UK)". When Nora publishes it. Then it is published as v1: the Archived template's name does not count; read back: the Templates list shows "Mutual NDA (UK)" Published at v1.

#### legal-template-version.publish.r.changes-by-hand-after-a-clavia-version · Changes by hand after the newest version Clavia saved
**While** the draft holds changes typed by hand, made in Word, accepted from a suggestion or written by Restore this version after the newest version Clavia saved, **when** the owner or a Legal Admin publishes, **the system shall** make the next number from the draft as it stands at the press, made by Publish, and put it in use, so the version Clavia saved stays in Versions ▸ and is never in use; the box reads "Publish v7" over Clavia's v6.
- Status: decided; answered: q.legal-template-version-publish-after-changes-by-hand.
- Uses the test [legal-template.c.has-unpublished-changes](../part-3-templates/legal-template/00-about.md) (has unpublished changes): the template has a published version, and either Clavia has saved a newer version since (legal-template-version.r.each-clavia-change-saves-a-version) or a change has been saved to its draft since the last Publish, to its wording, fields, name, type, language, jurisdiction or placeholder style, since a version holds all of them (dec.2026-11-27.a-version-holds-the-details-too): its Last updated is later than that version's published on. Then Details reads "v5 · v4 published", the Publish button reads Publish with "vN has changes. New documents are still created from vM", and the next Publish puts the latest version in use (legal-template-version.publish). Worked out when read; nothing stores it
- Example legal-template-version.publish.x.roger-types-after-clavia-saved-v6: Given "Mutual NDA (UK)" is Published at v4, and Clavia saved v6 on Roger's ask; then Roger typed a sentence into clause 2. When Roger publishes. Then the box reads "Publish v7", and v7 is made from the draft with Roger's sentence and put in use; v6 stays in Versions ▸, marked as made by Clavia, never in use; read back: Roger reloads; Details reads "v7", and Intake offers it from v7.

#### legal-template-version.publish.r.only-accepted-wording-is-published · Only accepted wording is published
**When** a template is published, **the system shall** put into the version only the draft's own wording, accepted suggestions included, and leave every suggestion still waiting out of it, waiting as before.
- Status: decided.
- Example legal-template-version.publish.x.roger-publishes-v5: Given "SaaS MSA" is Published at v4; its draft has a new liability clause Roger typed and one accepted suggestion, a change Matt Rivera made in Word with Track changes on; three more of Matt's tracked changes wait as suggestions. When Roger opens the box, reads "3 suggested changes are still waiting. They won't be in the published version.", and presses Publish v5. Then v5 holds the new liability clause and the accepted suggestion, and none of the three waiting ones; the three stay waiting, marked as before; read back: Priya makes a draft from "SaaS MSA" with Use Template; it has v5's liability clause and none of the three waiting changes, and Versions ▸ lists v1 to v5.

#### legal-template-version.publish.r.publish-with-suggestions-waiting-warns · Publishing with suggestions waiting is allowed, with a warning
**While** two or more suggestions are waiting on the template, **when** the owner or a Legal Admin opens the Publish box, **the system shall** add to the box "N suggested changes are still waiting. They won't be in the published version." and still allow Publish.
- Status: decided.
- Example legal-template-version.publish.x.roger-publishes-v5: Given "SaaS MSA" is Published at v4; its draft has a new liability clause Roger typed and one accepted suggestion, a change Matt Rivera made in Word with Track changes on; three more of Matt's tracked changes wait as suggestions. When Roger opens the box, reads "3 suggested changes are still waiting. They won't be in the published version.", and presses Publish v5. Then v5 holds the new liability clause and the accepted suggestion, and none of the three waiting ones; the three stay waiting, marked as before; read back: Priya makes a draft from "SaaS MSA" with Use Template; it has v5's liability clause and none of the three waiting changes, and Versions ▸ lists v1 to v5.

#### legal-template-version.publish.r.a-taken-name-is-refused · A name another published template has is refused
**If** another Published template has the same name as this one, compared ignoring upper and lower case and spaces at the ends, **then the system shall** refuse the publish, change nothing, and say "Another published template is called <name>. Rename this one before publishing."
- Status: decided.
- Uses the test [legal-template.c.name-is-free](../part-3-templates/legal-template/00-about.md) (the name is free): no other Published template has the same name, compared ignoring upper and lower case and spaces at the ends. A Draft or Archived template's name never counts. Tested at Publish for a template that is not Published, whether renamed on its page or by asking Clavia in Edit with Chat, so a draft may hold any name until then (legal-template.update.r.when-a-new-name-is-checked); tested at once when a Published template is renamed (legal-template.update.r.renaming-a-published-template)
- Example legal-template-version.publish.x.a-second-mutual-nda-is-refused: Given "Mutual NDA" is Published; Nora's Draft is named " mutual nda ". When Nora publishes her Draft. Then the message says "Another published template is called Mutual NDA. Rename this one before publishing."; her Draft stays a Draft at v1, with no version made and no Activity line.
- Example legal-template-version.publish.x.the-renamed-copy-publishes: Given "Mutual NDA" is Published, and Nora has renamed her Draft "Mutual NDA (UK)"; an Archived template is also called "Mutual NDA (UK)". When Nora publishes it. Then it is published as v1: the Archived template's name does not count; read back: the Templates list shows "Mutual NDA (UK)" Published at v1.

#### legal-template-version.publish.r.an-archived-template-is-not-published · An archived template is not published
**If** a publish arrives for a template that is Archived, **then the system shall** refuse it and change nothing; the template page of an Archived template shows no Publish button, and it is published again only after Restore brings it back as a Draft.
- Status: decided.
- Example legal-template-version.publish.x.old-msa-cannot-publish: Given "Old MSA" is Archived, with v1 to v3 published. When Roger opens it, and then sends legal-template-version.publish for it straight to the server. Then the header shows no Publish button; the call is refused, and "Old MSA" stays Archived with v1 to v3.
- Example legal-template-version.publish.x.grace-publishes-v1: Given Grace, a Legal Senior, owns the Draft "Mutual NDA", shown as v1, shared with Matt Rivera as Editor. When Grace presses Publish, reads "Publish v1" and "Once v1 is published, everyone can use it in Intake and Use Template.", and presses Publish v1. Then the message says "v1 is published." and the button reads Published; Activity's top line reads "You published v1" with v1 as a tag; Matt is still its Editor, and Grace still its owner; read back: Priya, Non-legal, reloads the Templates list and sees "Mutual NDA" Published at v1, and New Request's "Our templates" offers it.

#### legal-template-version.publish.r.a-restored-draft-is-published-with-publish · A Draft brought back from the archive is published with Publish
**While** a template is a Draft brought back from the archive, **when** the owner or a Legal Admin presses the button above it, **the system shall** show the button as Publish and offer Publish vN in the box, even when nothing has changed since its last published version, because a Draft is in use nowhere and becomes Published only through Publish.
- Status: decided.
- Uses the test [legal-template.c.has-unpublished-changes](../part-3-templates/legal-template/00-about.md) (has unpublished changes): the template has a published version, and either Clavia has saved a newer version since (legal-template-version.r.each-clavia-change-saves-a-version) or a change has been saved to its draft since the last Publish, to its wording, fields, name, type, language, jurisdiction or placeholder style, since a version holds all of them (dec.2026-11-27.a-version-holds-the-details-too): its Last updated is later than that version's published on. Then Details reads "v5 · v4 published", the Publish button reads Publish with "vN has changes. New documents are still created from vM", and the next Publish puts the latest version in use (legal-template-version.publish). Worked out when read; nothing stores it
- Example legal-template-version.publish.x.old-msa-restored-and-published: Given "Old MSA" had v1 to v3 published, was archived, and Roger restored it; nobody has changed it since. When Roger, a Legal Admin, opens it, points at the button above it, presses it and presses Publish v4. Then the button reads Publish, not Published, and the box has a Publish v4 button; under the recommended words, the hover reads "Publish this template so people can create documents from it" and the box "Once v4 is published, everyone can use it in Intake and Use Template."; "v4 is published." shows, and "Old MSA" is Published at v4; read back: Roger reloads the list on Published; "Old MSA" is in it, and Versions ▸ lists v1 to v4.

#### legal-template-version.publish.r.the-words-for-a-restored-draft · The hover and box words for a Draft brought back from the archive
**When** the owner or a Legal Admin points at or presses Publish on a Draft that was published before it was archived, **the system shall** show the never-published hover "Publish this template so people can create documents from it" and the first-time box with the next number, "Publish v4" with "Once v4 is published, everyone can use it in Intake and Use Template.".
- Status: decided.
- Example legal-template-version.publish.x.old-msa-restored-and-published: Given "Old MSA" had v1 to v3 published, was archived, and Roger restored it; nobody has changed it since. When Roger, a Legal Admin, opens it, points at the button above it, presses it and presses Publish v4. Then the button reads Publish, not Published, and the box has a Publish v4 button; under the recommended words, the hover reads "Publish this template so people can create documents from it" and the box "Once v4 is published, everyone can use it in Intake and Use Template."; "v4 is published." shows, and "Old MSA" is Published at v4; read back: Roger reloads the list on Published; "Old MSA" is in it, and Versions ▸ lists v1 to v4.

#### legal-template-version.publish.r.two-same-name-publishes-at-once · Two templates with one name published at once
**If** two different templates with the same name are published at the same moment, so that neither is Published when the other's name check runs, **then the system shall** let only the first to land become Published and refuse the second with "Another published template is called <name>. Rename this one before publishing.", the name check and the status change landing as one step.
- Status: decided.
- Uses the test [legal-template.c.name-is-free](../part-3-templates/legal-template/00-about.md) (the name is free): no other Published template has the same name, compared ignoring upper and lower case and spaces at the ends. A Draft or Archived template's name never counts. Tested at Publish for a template that is not Published, whether renamed on its page or by asking Clavia in Edit with Chat, so a draft may hold any name until then (legal-template.update.r.when-a-new-name-is-checked); tested at once when a Published template is renamed (legal-template.update.r.renaming-a-published-template)
- Example legal-template-version.publish.x.two-mutual-ndas-at-once: Given Grace owns a Draft "Mutual NDA" and Roger owns another Draft "Mutual NDA"; no Published template has that name. When Grace presses Publish v1 on hers and Roger presses Publish v1 on his in the same moment, and Grace's lands first. Then Grace's "Mutual NDA" is Published at v1; Roger sees "Another published template is called Mutual NDA. Rename this one before publishing." and his stays a Draft with no version; read back: Roger reloads the list on Published; it holds one "Mutual NDA", Grace's.

#### legal-template-version.publish.r.one-suggestion-waiting-words · The warning when one suggestion is waiting
**While** exactly one suggestion is waiting on the template, **when** the owner or a Legal Admin opens the Publish box, **the system shall** add "1 suggested change is still waiting. It won't be in the published version.".
- Status: decided.
- Example legal-template-version.publish.x.one-suggestion-waiting: Given "Mutual NDA" is Published at v1, with changes since and one suggestion of Nora's waiting. When Ana, its owner, presses Publish. Then the box adds "1 suggested change is still waiting. It won't be in the published version."; read back: Ana presses Cancel, reloads the page and presses Publish again; the box reads the same.

#### legal-template-version.publish.r.two-publishes-at-once-make-one-version · Two publishes pressed at once make one version
**If** two people press Publish on one template at the same moment, **then the system shall** make one version from the first, and the second shall find nothing changed since and make none.
- Status: decided.
- Uses the test [legal-template.c.has-unpublished-changes](../part-3-templates/legal-template/00-about.md) (has unpublished changes): the template has a published version, and either Clavia has saved a newer version since (legal-template-version.r.each-clavia-change-saves-a-version) or a change has been saved to its draft since the last Publish, to its wording, fields, name, type, language, jurisdiction or placeholder style, since a version holds all of them (dec.2026-11-27.a-version-holds-the-details-too): its Last updated is later than that version's published on. Then Details reads "v5 · v4 published", the Publish button reads Publish with "vN has changes. New documents are still created from vM", and the next Publish puts the latest version in use (legal-template-version.publish). Worked out when read; nothing stores it
- Example legal-template-version.publish.x.grace-and-roger-press-together: Given "SaaS MSA" is Published at v4 with changes in its draft; Grace owns it and Roger is a Legal Admin. When both press Publish v5 in the same second. Then one v5 is made and one Activity line written; the later press finds nothing changed since and shows "v5 is published" with no button.

#### legal-template-version.publish.r.the-draft-as-it-stands-at-the-press · Publish takes the draft as it stands at the press
**When** the draft changes while the Publish box is open (someone types, Clavia changes it, a suggestion is accepted), **the system shall** publish the draft as it stands when Publish vN is pressed, the change included, and the box's version number and count of waiting suggestions shall be worked out again at the press.
- Status: decided.
- Example legal-template-version.publish.x.matt-is-accepted-while-the-box-is-open: Given Grace has the Publish box of "SaaS MSA" open, reading "Publish v5" and "2 suggested changes are still waiting.". When Roger accepts one of the two in another tab, then Grace presses Publish v5. Then v5 holds the change Roger accepted, and one suggestion is still waiting; read back: Grace reopens the box; it reads "v5 is published" and nothing about two waiting.

#### legal-template-version.publish.r.word-changes-not-yet-back-stay-in-the-draft · Publish is stopped while someone has the template open in Word
**If** the owner or a Legal Admin presses Publish while someone has the template open in Word, **then the system shall** stop the publish, make no version, and tell them that Word editing is still going on, as Intake stops a send for signature while a Word session is open (legal-document.reclaim-as-version.r.sending-for-signature-is-refused-while-a-session-is-open); once the session closes and its changes are in the draft, Publish works.
- Status: decided.
- Example legal-template-version.publish.x.publish-while-matt-is-in-word: Given Matt Rivera, its Editor, has "SaaS MSA" open in Word and has typed a change there; it has not come back yet. When Roger presses Publish v5. Then no v5 is made, and Roger is told Word editing is still going on; read back: when Matt's session closes, his change is in the draft, and Roger's next Publish makes v5 holding it.

#### legal-template-version.publish.r.a-lost-answer-looks-again · A lost answer looks again before it says nothing was made
**If** the answer to Publish vN is lost (a timeout, a 502 or a 504), **then the system shall** show that it is still publishing and read the template again for up to 30 seconds; when the version is there it shall show "vN is published." as for an answer, and only when it is still not there shall it say the publish did not go through and leave the box open to try again.
- Status: decided.
- Example legal-template-version.publish.x.the-answer-is-lost: Given Grace presses Publish v1 on "Mutual NDA", and the answer times out while the write still runs. When the write lands 4 seconds later. Then the screen shows it is still publishing, finds v1 on its next read, and says "v1 is published."; read back: Versions ▸ lists one v1, not two.

#### legal-template-version.publish.r.the-version-and-the-status-land-together · The version and the status land together
**If** writing the version or setting the status fails part way, **then the system shall** undo the other, so the template never stands Published with no new version, nor holds a new version while still a Draft, and shall say the publish did not go through (recommended; open).
- Status: unknown; open: q.legal-template-version-is-its-own-row.
- Example legal-template-version.publish.x.the-status-write-fails: Given Grace presses Publish v1, the version is written, and setting the status to Published fails. When the publish ends. Then under the recommended answer, no v1 is kept, "Mutual NDA" stays a Draft, and the message says the publish did not go through; read back: Versions ▸ lists only the draft.

## 3. What happens to linked things

### Links this action changes

- **legal-request.l.templates** (legal-request → legal-template): **old-for-started**. A request whose document was already drafted from the earlier version keeps that document; a draft made after the publish comes from version N.
  - Rule [legal-template-version.publish.r.publish-makes-the-next-version-and-puts-it-in-use](../part-3-templates/legal-template-version/publish.md) · Publish puts the latest version in use, making the next number only for changes no version has (its words are above).
- **legal-template-suggestion.l.template** (legal-template-suggestion → legal-template): **keep**. A suggestion still waiting stays waiting, marked as before, and is not in the version.
  - Rule [legal-template-version.publish.r.only-accepted-wording-is-published](../part-3-templates/legal-template-version/publish.md) · Only accepted wording is published (its words are above).
- **legal-template-version.l.template** (legal-template-version → legal-template): **keep**. Version N is put in use, made now or saved by Clavia before; every earlier version is kept unchanged and still opens read only.
  - Rule [legal-template-version.publish.r.publish-makes-the-next-version-and-puts-it-in-use](../part-3-templates/legal-template-version/publish.md) · Publish puts the latest version in use, making the next number only for changes no version has (its words are above).

## 4. People part way through

- **Has the template open in Word on legal-template** (`legal-template.s.open-in-word`): **block**. The person in Word keeps working; the publish is stopped with the warning that Word editing is still going on, until their session closes.
  - Rule [legal-template-version.publish.r.word-changes-not-yet-back-stay-in-the-draft](../part-3-templates/legal-template-version/publish.md) · Publish is stopped while someone has the template open in Word (its words are above).

## 5. Step kinds and triggers it reaches

Kinds that run this action:

- published vN (with the version as a small vN tag) (kind.legal-template-activity.published): the published vN (with the version as a small vN tag) kind on Template activity events. Home: [kind.legal-template-activity.published](../part-3-templates/kinds-legal-template-activity.md).

History types it writes, and the triggers that listen to them:

- published vN (with the version as a small vN tag) (kind.legal-template-activity.published). Triggers that listen: none.

## 6. History rows it writes

- [legal-template.history.published](../part-3-templates/legal-template/00-about.md): one row of kind kind.legal-template-activity.published: who, when, and the version number. Copies: legal-template-version.f.number. Name readable after the target is deleted: no: the person's name is read live. Kept for: unknown q.legal-template-activity-store-and-keep.
- A person's history row of type published vN (with the version as a small vN tag) (kind.legal-template-activity.published); see [kind.legal-template-activity.published](../part-3-templates/kinds-legal-template-activity.md).

## 7. Other cases

- **archived**: [legal-template-version.publish.r.an-archived-template-is-not-published](../part-3-templates/legal-template-version/publish.md) · An archived template is not published (decided).
- **call-fails**: [legal-template-version.publish.x.the-status-write-fails](../part-3-templates/legal-template-version/publish.md). Given Grace presses Publish v1, the version is written, and setting the status to Published fails. When the publish ends. Then under the recommended answer, no v1 is kept, "Mutual NDA" stays a Draft, and the message says the publish did not go through; read back: Versions ▸ lists only the draft.
- **changed-while-open**: [legal-template-version.publish.r.the-draft-as-it-stands-at-the-press](../part-3-templates/legal-template-version/publish.md) · Publish takes the draft as it stands at the press (decided).
- **confirm-first**: [legal-template-version.publish.r.the-box-says-what-publishing-does](../part-3-templates/legal-template-version/publish.md) · The Publish box says what the next version does (decided).
- **copy**: n/a, a version is never copied, and a clone of the template writes no version (legal-template.clone).
- **deleted-link**: [legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends](../part-3-templates/legal-template/delete.md) · A gone template refuses what a page still showing it sends (decided).
- **empty-input**: n/a, Publish takes no input of its own; a template with no wording or no fields is published as it stands, and a blank name cannot be saved (legal-template.update.r.a-blank-name-puts-the-old-one-back).
- **lands-where**: n/a, a version is always filed under the one template it was published from (legal-template-version.l.template); there is nothing to pick.
- **lost-answer**: [legal-template-version.publish.r.a-lost-answer-looks-again](../part-3-templates/legal-template-version/publish.md) · A lost answer looks again before it says nothing was made (decided).
- **numeric-range**: [legal-template-version.r.version-numbers-are-never-reused](../part-3-templates/legal-template-version/00-about.md) · Version numbers are never reused (decided).
- **outside**: n/a, Publish sends nothing out of the app; Intake and Use Template read the version inside it, and no one is told by email.
- **part-done**: [legal-template-version.publish.r.the-version-and-the-status-land-together](../part-3-templates/legal-template-version/publish.md) · The version and the status land together (unknown; open: q.legal-template-version-is-its-own-row).
- **read-cap**: n/a, the publish reads the one template's draft and counts its waiting suggestions; it lists no rows to a person.
- **same-name-at-once**: [legal-template-version.publish.r.two-same-name-publishes-at-once](../part-3-templates/legal-template-version/publish.md) · Two templates with one name published at once (decided).
- **same-time**: [legal-template-version.publish.r.two-publishes-at-once-make-one-version](../part-3-templates/legal-template-version/publish.md) · Two publishes pressed at once make one version (decided).
- **server-check**: [legal-template.r.the-server-checks-every-action](../part-3-templates/legal-template/00-about.md) · The server checks every action (decided).
- **time**: n/a, the version is made at the press and is in use at once; nothing is scheduled.
- **who-may**: [legal-template-version.publish.r.who-may](../part-3-templates/legal-template-version/publish.md) · Only the owner or a Legal Admin publishes (decided).

## 8. Where the screen says something else

- screen.template-page.publish shows: Publish, hover: Publish this template so people can create documents from it. What really happens: the button opens the box; a template never published is offered nowhere until v1 is published (rule [legal-template-version.publish.r.the-button-follows-the-state](../part-3-templates/legal-template-version/publish.md)).
- screen.template-page.publish shows: Published, hover: New documents are created from vN. What really happens: Intake and Use Template draft from vN, the last published version; the button opens the box with no Publish button in it (rule [legal-template-version.publish.r.the-button-follows-the-state](../part-3-templates/legal-template-version/publish.md)).
- screen.template-page.publish shows: Publish, hover: vN has changes. New documents are still created from vM. What really happens: the draft holds changes saved since vM was published, or Clavia saved vN since; documents are still drafted from vM until the next Publish (rule [legal-template-version.publish.r.the-button-follows-the-state](../part-3-templates/legal-template-version/publish.md)).
- screen.template-publish-box.publish shows: Publish v1 · Once v1 is published, everyone can use it in Intake and Use Template. · Cancel · Publish v1 (vN in place of v1 when Clavia saved later versions first, as Publish v3). What really happens: the first Publish puts the newest version in use, v1 or the one Clavia saved last, making no new number unless changes by hand follow it, and sets the template Published; everyone signed in may then see and use it (rule [legal-template-version.publish.r.publish-makes-the-next-version-and-puts-it-in-use](../part-3-templates/legal-template-version/publish.md)).
- screen.template-publish-box.publish shows: Publish v5 · New documents are created from v4 today. v5 replaces it; v4 stays in the history. · Cancel · Publish v5. What really happens: v5 becomes the version documents are drafted from, made now or saved by Clavia before; v4 is kept and opens read only from Versions ▸ (rule [legal-template-version.publish.r.publish-makes-the-next-version-and-puts-it-in-use](../part-3-templates/legal-template-version/publish.md)).
- screen.template-publish-box.publish shows: 3 suggested changes are still waiting. They won't be in the published version.. What really happens: every waiting suggestion is counted, each a change Word tracked, whoever made it; they stay waiting and are left out of the version (rule [legal-template-version.publish.r.publish-with-suggestions-waiting-warns](../part-3-templates/legal-template-version/publish.md)).
- screen.template-page.publish shows: v4 is published · New documents are created from this version. Change it here and publish again when it is ready.. What really happens: nothing has changed since v4, so there is no button; a change to the draft starts v5 (legal-template.update is the way to change it) (rule [legal-template-version.publish.r.the-box-says-what-publishing-does](../part-3-templates/legal-template-version/publish.md)).
- screen.template-publish-box.publish shows: v5 is published.. What really happens: version 5 is in use for every new draft, written at this press or saved by Clavia before it; the message shows in the one message area (conv.messages.r.every-message-uses-the-one-message-area) (rule [legal-template-version.publish.r.publish-makes-the-next-version-and-puts-it-in-use](../part-3-templates/legal-template-version/publish.md)).
- screen.template-publish-box.publish shows: Another published template is called <name>. Rename this one before publishing.. What really happens: nothing is published; the rename the message asks for is Name ▾ → Rename or typing in the title (screen.template-page.rename, legal-template.update) (rule [legal-template-version.publish.r.a-taken-name-is-refused](../part-3-templates/legal-template-version/publish.md)).
- screen.templates-list.status-cell-option shows: Use Publish to publish this template.. What really happens: picking Published for a Draft in the Status cell, or in the Status row of Details (screen.template-page.detail-status-option), changes nothing; the Publish button on the template page (screen.template-page.publish) is the way to publish (rule [legal-template.r.only-the-allowed-status-changes-are-offered](../part-3-templates/legal-template/00-about.md)).

## 9. Rules on other pages that decide part of this

- [legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends](../part-3-templates/legal-template/delete.md) · A gone template refuses what a page still showing it sends (decided).
- [legal-template.update.r.a-blank-name-puts-the-old-one-back](../part-3-templates/legal-template/update.md) · A name left empty puts the old one back (decided).
- [legal-template-version.r.version-numbers-are-never-reused](../part-3-templates/legal-template-version/00-about.md) · Version numbers are never reused (decided).
- [legal-template.r.the-server-checks-every-action](../part-3-templates/legal-template/00-about.md) · The server checks every action (decided).
- [legal-template.r.only-the-allowed-status-changes-are-offered](../part-3-templates/legal-template/00-about.md) · Only the status changes that make sense are offered (decided).

## 10. Open questions on the way

- [q.legal-template-activity-store-and-keep](../part-3-templates/legal-template/00-about.md) (one-way door, open): Where are a template's Activity lines kept, what may each copy, and how long do they stay? The draft-made line names a counterparty, which may be a person. If no answer: wait.
- [q.legal-template-version-is-its-own-row](../part-3-templates/legal-template-version/00-about.md) (one-way door, open): How are a template's published versions kept: one row per version, or a list inside the template's row? If no answer: wait.
- [q.legal-template-version-publish-after-changes-by-hand](../part-3-templates/legal-template-version/publish.md) (one-way door, answered): Clavia saved v6 on a change it made, and then someone typed in the draft by hand or edited it in Word. What does Publish do? If no answer: make the next number, v7, from the draft as it stands, and put v7 in use; v6 stays in Versions ▸, never in use.
- [q.legal-template-publish-a-restored-draft-words](../part-3-templates/legal-template-version/publish.md) (two-way door, answered): A template published up to v3 is archived and restored, so it is a Draft that is in use nowhere. Its button reads Publish. Which hover and box words does it show? If no answer: the never-published hover and the first-time box with the next number: "Publish v4", "Once v4 is published, everyone can use it in Intake and Use Template.".
- [q.legal-template-publish-one-suggestion-waiting-words](../part-3-templates/legal-template-version/publish.md) (two-way door, answered): The Publish box warns "3 suggested changes are still waiting. They won't be in the published version." What does it say when one suggestion is waiting? If no answer: 1 suggested change is still waiting. It won't be in the published version..
- [q.legal-template-publish-same-name-at-once](../part-3-templates/legal-template-version/publish.md) (two-way door, answered): Two different templates with the same name are published at the same moment, so each name check finds no other Published template. What happens? If no answer: the first to land is Published; the second is refused with "Another published template is called <name>. Rename this one before publishing.".
- [q.legal-template-publish-two-at-once](../part-3-templates/legal-template-version/publish.md) (two-way door, answered): Two people press Publish on one template at once, the draft changes while the box is open, or the answer to a publish is lost while it may still land. What does each get? If no answer: one version from the first press, the second finds nothing changed and makes none; the draft is taken as it stands at the press; a lost answer reads again for up to 30 seconds before it says nothing was made.
- [q.legal-template-publish-while-open-in-word](../part-3-templates/legal-template-version/publish.md) (two-way door, answered): Someone has the template open in Word, and their changes have not come back yet, when the owner or a Legal Admin publishes it. What is published? If no answer: the draft as it stands in Clavia; the Word changes not yet back go into the draft when the session closes, for the next Publish.

See also: [the legal-template-version page](../part-3-templates/legal-template-version/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
