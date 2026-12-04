---
id: legal-template-version
kind: thing
title: Template version
part: part-3-templates
features: [feat.templates-library, feat.template-page]
stored_as: planned, one row per version, published or saved by Clavia (dec.2026-11-29.a-template-version-is-its-own-row)
parent: none
held_by: []
runs: no
status: draft
old_ids: []
---

# Template version

## 1. What it is
One numbered version of a template: v1, v2 and on. A version is made two ways. Each change Clavia makes
to a template saves one at once, marked as made by Clavia and not yet in use: the template Clavia makes
is v1, and each change it makes after saves the next, an Editor's ask included
(legal-template-version.r.each-clavia-change-saves-a-version, dec.2026-11-27.an-agent-change-saves-a-version,
dec.2026-11-27.a-template-clavia-makes-is-v1); and Publish puts the latest version in use, making the
next number from the draft when the draft holds changes no version has (legal-template-version.publish).
Typing by hand stays in the draft with no number. Nothing changes a version's wording afterwards (legal-template-version.r.a-version-never-changes).
The last one Publish put in use is what Intake and Use Template draft from
(legal-template.r.drafts-come-from-the-published-version). Every one is kept while its template lives,
and opens read only from Name ▾ → Versions ▸; the owner or a Legal Admin may write one back into the
draft with Restore this version, which publishes nothing (legal-template.restore-a-version). Until
2026-11-27 versions were kept the Playbook way, made only on Publish
(obj-lb-playbook-version.r.a-version-is-made-only-on-publish-and-duplicate); Clavia's versions are the
difference now, and a clone still writes no version. Playbooks are to take the same change later, in a
change of their own.

Nothing of it is built. Today a template keeps one `version` number on its row
(legal-template.f.version, removed). Each version is a row of its own, written once, naming its
template, as a playbook's are (dec.2026-11-29.a-template-version-is-its-own-row). A version also holds the name, type, language, jurisdiction and
placeholder style as they stood at Publish (legal-template-version.f.details,
dec.2026-11-27.a-version-holds-the-details-too).

## 2. Fields
| id | name | stored as | type | required | personal | holds ids of | meaning | source |
|---|---|---|---|---|---|---|---|---|
| legal-template-version.f.template | template | planned `templateId` (dec.2026-11-29.a-template-version-is-its-own-row) | id | yes | no | legal-template-version.l.template | the template this is a version of. Written once by legal-template-version.publish | pm:request-2026-11-26-templates.md "makes the next version (v1, v2…) from the draft and puts it in use." |
| legal-template-version.f.number | number | planned `versionNumber` (dec.2026-11-29.a-template-version-is-its-own-row) | number | yes | no | n/a: a number, not an id | the version number, from 1, one more than the template's newest version, whether that one was saved by Clavia or made by Publish (legal-template-version.r.version-numbers-are-never-reused). Unique within one template. Shown as "vN": in the list's Version cell, in Details, in Versions ▸ and in Activity tags | pm:request-2026-11-26-templates.md "makes the next version (v1, v2…) from the draft and puts it in use." · pm:request-2026-11-26-templates.md "each change Clavia makes saves a new numbered version (v5, v6…) in Versions, marked as made by Clavia" |
| legal-template-version.f.made-by | made by | planned `madeBy` (dec.2026-11-29.a-template-version-is-its-own-row) | choice: clavia, publish | yes | no | n/a: a choice, not an id | how the version was made: `clavia` when a change Clavia made to the draft saved it (legal-template-version.r.each-clavia-change-saves-a-version), `publish` when Publish made it from a draft that held changes no version had (legal-template-version.publish). Written once. The band over a `clavia` version on show says Clavia saved it; Versions ▸ writes it as any other version, its number and its date (dec.2026-12-03.a-versions-row-says-no-by-clavia) | pm:request-2026-11-26-templates.md "each change Clavia makes saves a new numbered version (v5, v6…) in Versions, marked as made by Clavia" |
| legal-template-version.f.made-on | made on | planned `madeOn` (dec.2026-11-29.a-template-version-is-its-own-row) | date | yes | no | n/a: a timestamp, not an id | when the version was saved: the moment of Clavia's change for a `clavia` version, the press of Publish for a `publish` one. Written once | pm:request-2026-11-26-templates.md "each change Clavia makes saves a new numbered version (v5, v6…) in Versions" |
| legal-template-version.f.wording | wording | planned `blocks` (dec.2026-11-29.a-template-version-is-its-own-row) | list | yes | no | n/a: a paragraph's `id` is its own handle inside the version, and names no other record | the template's wording as the draft stood at Publish: only accepted wording, with no waiting suggestion in it (legal-template-version.publish). Read by Intake and Use Template for the last version, and shown read only for an older one | pm:request-2026-11-26-templates.md "Only accepted wording is published." · pm:request-2026-11-26-templates.md "Intake and Use Template always use the **last published version**, never unpublished changes." |
| legal-template-version.f.fields | fields | planned `fieldList` (dec.2026-11-29.a-template-version-is-its-own-row) | list | yes | no | n/a: each item is a field held in this version (legal-template-field), with a key of its own; no item names another record | the template's fields as they stood at Publish, each a legal-template-field: name, example and key. Use Template shows one box per field of the last version. Restore this version writes these back with the wording | pm:request-2026-11-26-templates.md "**Restore this version** writes an old version's wording and fields back into the draft; it publishes nothing." |
| legal-template-version.f.details | details | planned `details` | json | no | no | n/a: keys are name, type, language, jurisdiction and placeholderStyle, none an id | the template's name, type, language, jurisdiction and placeholder style as they stood at Publish, so Intake and Use Template read them from the last version, and a change after Publish waits in the draft like the wording; Restore this version still writes back only the wording and fields (dec.2026-11-27.a-version-holds-the-details-too) | pm:request-2026-11-26-templates.md "Everything — typing in Clavia, edits in Word, changes asked of Clavia, accepted suggestions — goes into the template's" · pm:answers.md "yes: a version holds the name, type, language, jurisdiction and placeholder style too; Intake and Use Template read them from the last version, and Restore this version still writes back only the wording and fields" |
| legal-template-version.f.published-by | published by | planned `publishedBy` (dec.2026-11-29.a-template-version-is-its-own-row) | id | no | yes | legal-template-version.l.published-by | the owner or Legal Admin whose Publish put it in use. Empty on a version saved by Clavia that no Publish has put in use; written once, at that Publish. Shown on the band of an older version on show ("Viewing v3 · 05 Sep 2026 · Roger Bennett"). Marked personal: it names a person | pm:request-2026-11-26-templates.md "Publishing is done by the owner or a Legal Admin" |
| legal-template-version.f.published-on | published on | planned `publishedOn` (dec.2026-11-29.a-template-version-is-its-own-row) | date | no | no | n/a: a timestamp, not an id | when Publish put it in use; empty on a version saved by Clavia that no Publish has put in use. Shown as "DD Mon YYYY" in Versions ▸ and on the band. legal-template.c.has-unpublished-changes compares the template's Last updated with the last published version's | pm:request-2026-11-26-templates.md "lists every published version and the draft:" · pm:request-2026-11-26-templates.md "Intake keeps using the published version until Publish, which puts the latest version in use" |

## 3. States
None: a version has no status. Its wording is written once and never changed, and it goes only with its
template (legal-template-version.r.a-version-never-changes). Whether a version saved by Clavia has been
put in use is its published on (legal-template-version.f.published-on), and which version is the last
published one is worked out (legal-template-version.c.is-the-last-published).

## 4. Part-way states
None: nobody moves through a version over time. A document drafted from one is a document of its own,
and does not wait on the version.

## 5. Part-way things that reach it
None: this thing has no part-way state.

## 6. Links it stores
| id | to | stored at | how many | enforced by | depends on | if target deleted | if target archived | if target merged | if holder copied | source |
|---|---|---|---|---|---|---|---|---|---|---|
| legal-template-version.l.template | legal-template | planned `templateId` | one | nothing | id only | cascade legal-template.delete.r.what-a-delete-takes | keep legal-template.archive.r.archive-keeps-versions-comments-and-activity | n/a: templates are never merged | n/a: a version is never copied; a clone writes no version (legal-template.clone.r.the-copy-carries-no-comments-activity-versions-or-sharing) | pm:request-2026-11-26-templates.md "An archived template is read only, offered nowhere (Intake, Use Template), and keeps its versions, comments and activity." |
| legal-template-version.l.published-by | n/a: a platform user of the tenant, which is not a record of this app and has no page | planned `publishedBy` | one | nothing | id only | n/a: the platform's users are not this app's records and no action in this book deletes one; the id stays and the band shows the deleted state | n/a: the platform's users have no archive this book can see | n/a: the platform's users are never merged by this app | n/a: a version is never copied | pm:request-2026-11-26-templates.md "Publishing is done by the owner or a Legal Admin" |

## 7. Points at me
Made by the script into [generated/points-at-me.md](../../generated/points-at-me.md). Not written here.

<!-- made by build.py: start. Do not edit by hand. -->
**What happens when someone acts on it:** [Open the Publish box, which says what publishing will do](../../answers/legal-template-version-open-publish-box.md), [Publish a template, putting its latest version in use](../../answers/legal-template-version-publish.md).

**Everything that reaches me.** Every action on another thing that changes this thing. The answer and its rule live on the page in the last column.

| when someone does | through | answer | what happens | decided by | full answer |
|---|---|---|---|---|---|
| legal-template.archive (Archive a template, with Undo) | legal-template-version.l.template | keep | Archive keeps versions, comments, activity, fields and waiting suggestions | legal-template.archive.r.archive-keeps-versions-comments-and-activity | [open](../../answers/legal-template-archive.md) |
| legal-template.delete (Delete a template, after a dialog, with Undo) | legal-template-version.l.template | cascade | What a delete takes, and when it is final | legal-template.delete.r.what-a-delete-takes | [open](../../answers/legal-template-delete.md) |
| legal-template.archive (Archive a template, with Undo) | legal-template-version.l.template | keep | every published version is kept and still opens read only | legal-template.archive.r.archive-keeps-versions-comments-and-activity | [open](../../answers/legal-template-archive.md) |
| legal-template.clone (Clone a template into a new draft) | legal-template-version.l.template | keep | the original's versions stay with it; the copy has none | legal-template.clone.r.the-copy-carries-no-comments-activity-versions-or-sharing | [open](../../answers/legal-template-clone.md) |
| legal-template.delete (Delete a template, after a dialog, with Undo) | legal-template-version.l.template | cascade | every published version goes with the template, for good | legal-template.delete.r.what-a-delete-takes | [open](../../answers/legal-template-delete.md) |
| legal-template.edit-with-chat-land-the-change (Land Clavia's change in the template beside the chat) | legal-template-version.l.template | keep | each reply that changes the draft adds one version, the next number, marked as made by Clavia; every earlier version stays as it was, and the one in use stays in use | legal-template-version.r.each-clavia-change-saves-a-version | [open](../../answers/legal-template-edit-with-chat-land-the-change.md) |
| legal-template.restore-a-version (Restore an older version into the draft) | legal-template-version.l.template | keep | every version, the restored one included, stays exactly as it was | legal-template-version.r.a-version-never-changes | [open](../../answers/legal-template-restore-a-version.md) |
| legal-template.start-reworking-with-chat (Start a change of scope in a template's conversation) | legal-template-version.l.template | keep | a rework that changes the draft adds one version, the next number, marked as made by Clavia; every earlier version stays as it was, and the one in use stays in use | legal-template-version.r.each-clavia-change-saves-a-version | [open](../../answers/legal-template-start-reworking-with-chat.md) |
| legal-template.take-a-new-version-from-a-file (Take a new version of a kept template, from an uploaded file, signed contracts or a described ask) | legal-template-version.l.template | keep | the kept template gains one version, the next number, holding the file's wording and marked as made by Clavia; its version in use stays in use | legal-template-version.r.each-clavia-change-saves-a-version | [open](../../answers/legal-template-take-a-new-version-from-a-file.md) |

**Its own actions that other things start:**

| started by | runs | full answer |
|---|---|---|
| the published vN (with the version as a small vN tag) kind on Template activity events (`kind.legal-template-activity.published`) | legal-template-version.publish | [open](../../answers/legal-template-version-publish.md) |

<!-- made by build.py: end -->

## 8. Conditions
| id | name | test, in plain words | source |
|---|---|---|---|
| legal-template-version.c.is-the-last-published | is the last published version | it has the highest number among its template's versions that a Publish put in use (they have a published on), and the template is Published. A newer version saved by Clavia and not yet put in use does not count. Intake and Use Template draft from this version, and only this one; an Archived template's newest version is offered nowhere | pm:request-2026-11-26-templates.md "Intake and Use Template always use the **last published version**, never unpublished changes." · pm:request-2026-11-26-templates.md "Intake keeps using the published version until Publish, which puts the latest version in use" |

## 9. Always-true rules

#### legal-template-version.r.a-new-template-is-v1-and-the-first-change-after-starts-the-next · A new template is v1; the first change after a Publish starts the next
**The system shall** number a template's first version v1: a template Clavia makes is saved as v1 when it is made, and each change Clavia makes before anyone publishes saves the next (v2, v3) (legal-template-version.r.each-clavia-change-saves-a-version); a draft that holds no version yet (a clone) gets v1 at its first Publish. The first Publish puts the latest version in use, so a template Clavia made and changed twice is published as "Publish v3" (legal-template-version.open-publish-box.r.the-box-says-what-publishing-does). Once a version is published, the first change typed by hand or made in Word shows as the next version's unpublished changes (v2 after v1), which the next Publish makes a version.

```rule
id: legal-template-version.r.a-new-template-is-v1-and-the-first-change-after-starts-the-next
ears: ubiquitous
uses: [legal-template-version.f.number, legal-template.c.has-unpublished-changes]
cases: [numeric-range]
states: [legal-template.s.draft, legal-template.s.published]
status: decided
decision: dec.2026-11-27.a-template-clavia-makes-is-v1
questions: []
examples: [legal-template-version.x.v1-then-v2, legal-template-version.x.typing-saves-no-version, legal-template-version.x.describe-two-asks-then-publish-v3]
sources:
  - pm:request-2026-11-26-templates.md "A new template's draft is **v1**. After v1 is published, the first change starts **v2** as unpublished changes."
  - pm:request-2026-11-26-templates.md "the first publish makes v1 the published version; the first change after that starts v2 (Playbook way)."
  - pm:request-2026-11-26-templates.md "the template Clavia made is v1, each Clavia change saves the next (v2, v3), and the first Publish puts the latest in use"
  - pm:request-2026-11-26-templates.md "each change Clavia makes saves a new numbered version (v5, v6…) in Versions, marked as made by Clavia; Intake keeps using the published version until Publish, which puts the latest version in use; typing by hand and Word edits stay in the draft with no new number."
```

```example
id: legal-template-version.x.v1-then-v2
rules: [legal-template-version.r.a-new-template-is-v1-and-the-first-change-after-starts-the-next]
case: n/a: an always-true rule, not a case
states: [legal-template.s.draft, legal-template.s.published]
given:
  - Grace's new "Mutual NDA" is a Draft, shown as v1
when: Grace publishes it, then changes its notice clause
then:
  - after Publish, Versions ▸ lists v1, and the Version cell reads v1
  - after the change, Details reads "v2 · v1 published", and Versions ▸ still lists only v1 as published
proof: none
```

```example
id: legal-template-version.x.describe-two-asks-then-publish-v3
rules: [legal-template-version.r.a-new-template-is-v1-and-the-first-change-after-starts-the-next, legal-template-version.r.each-clavia-change-saves-a-version]
case: numeric-range
states: [legal-template.s.draft]
given:
  - Ana describes a mutual NDA; Clavia drafts "Mutual NDA Template", a Draft never published
when: Ana asks Clavia in the same chat to make confidentiality two years, then to add a non-solicitation clause, and then presses Publish
then:
  - making the template saved v1, the first ask saved v2 and the second v3, each marked as made by Clavia
  - the box reads "Publish v3" and "Once v3 is published, everyone can use it in Intake and Use Template."; she presses Publish v3, and no new number is made
  - read back: Ana reloads the page; Versions ▸ lists v3 (in use), v2 and v1, Details reads "v3", and Intake drafts from v3
proof: none
```

#### legal-template-version.r.each-clavia-change-saves-a-version · Each change Clavia makes saves a new numbered version, not yet in use
**When** Clavia makes a template (Describe, Upload, Extract), or changes a template on someone's ask (in Edit with Chat, a rework, or a file or a described ask taken as a new version of a kept template; an undo asked of Clavia and a detail or field it sets included), **the system shall** save the draft as it then stands as a version, marked as made by Clavia: the template it makes is v1 (legal-template.r.a-template-clavia-makes-starts-as-a-draft-v1), and each change after saves the next number after the template's newest (v2, v3 before a first Publish; v5 after v4, then v6), one version for each of Clavia's replies that changes the template; it lists the version in Versions ▸ and leaves the published version in use: Intake and Use Template keep drafting from it until Publish puts the latest version in use (legal-template-version.publish). On an Editor's ask it is the same: the Editor's ask changes the draft, and the version holds the draft with the change in it (legal-template-version.r.an-editors-ask-of-clavia-saves-a-version). A reply that changes nothing saves none. Typing by hand, a Word edit, an accepted suggestion and Restore this version save no version: they stay in the draft with no new number until Publish.

```rule
id: legal-template-version.r.each-clavia-change-saves-a-version
ears: event
uses: [legal-template-version.f.number, legal-template-version.f.made-by, legal-template-version.f.made-on, legal-template-version.f.wording, legal-template-version.f.fields, legal-template-version.f.details, legal-template.c.may-change, legal-template-version.c.is-the-last-published]
cases: [numeric-range]
states: [legal-template.s.draft, legal-template.s.published]
status: decided
decision: dec.2026-11-27.a-template-clavia-makes-is-v1
questions: []
examples: [legal-template-version.x.clavia-saves-v5-and-v6, legal-template-version.x.typing-saves-no-version, legal-template-version.x.describe-two-asks-then-publish-v3]
sources:
  - pm:request-2026-11-26-templates.md "apart from publish, every change by an agent would also be considered as a new version."
  - pm:request-2026-11-26-templates.md "the template Clavia made is v1, each Clavia change saves the next (v2, v3), and the first Publish puts the latest in use"
  - pm:answers.md "Yes, a version too (an Editor's ask of Clavia also saves a version, holding their suggestions)"
  - pm:request-2026-11-26-templates.md "each change Clavia makes saves a new numbered version (v5, v6…) in Versions, marked as made by Clavia; Intake keeps using the published version until Publish, which puts the latest version in use; typing by hand and Word edits stay in the draft with no new number."
```

The request said Clavia writes no version (pm:request-2026-11-26-templates.md "No version is written by Clavia; a version is written only by Publish."); Hitansh
Chandra changed that on 2026-11-27 (dec.2026-11-27.an-agent-change-saves-a-version), and then set the
numbers: the template Clavia made is v1 and each change Clavia makes saves the next
(dec.2026-11-27.a-template-clavia-makes-is-v1), an Editor's ask included
(dec.2026-11-27.an-editors-ask-of-clavia-saves-a-version).

```example
id: legal-template-version.x.clavia-saves-v5-and-v6
rules: [legal-template-version.r.each-clavia-change-saves-a-version]
case: numeric-range
states: [legal-template.s.published]
given:
  - "Mutual NDA (UK)" is Published at v4; Roger Bennett owns it
when: Roger asks Clavia in its conversation to make the cap 24 months, and then to shorten the notice clause
then:
  - the first reply saves v5 and the second saves v6, each marked as made by Clavia
  - Intake still offers Mutual NDA (UK) from v4
  - read back: Roger reloads the template page; Versions ▸ lists v6 and v5, which Clavia saved, then v4 to v1, and Details reads "v6 · v4 published"
proof: none
```

```example
id: legal-template-version.x.typing-saves-no-version
rules: [legal-template-version.r.each-clavia-change-saves-a-version, legal-template-version.r.a-new-template-is-v1-and-the-first-change-after-starts-the-next]
case: n/a: just across the line, a change by hand
states: [legal-template.s.published]
given:
  - "Mutual NDA (UK)" is Published at v4, with no version after it
when: Roger types a new sentence into clause 2 on the template page
then:
  - no version is saved; the change waits in the draft
  - read back: Roger reloads; Versions ▸ still ends at v4 under the draft, and Details reads "v5 · v4 published"
proof: none
```

#### legal-template-version.r.an-editors-ask-of-clavia-saves-a-version · An Editor's ask of Clavia changes the draft and saves a version, as anyone's does
**When** Clavia acts on the ask of an Editor of the template, **the system shall** make the change in the draft directly, as for the owner or a Legal Admin (legal-template.edit-with-chat-land-the-change.r.an-editors-ask-changes-the-draft), and save a version, the next number, marked as made by Clavia, holding the draft with the change in it (legal-template-version.r.each-clavia-change-saves-a-version); nothing of the change waits as a suggestion (legal-template-suggestion.create.r.a-change-asked-of-clavia-is-no-suggestion), and the version in use stays in use until the owner or a Legal Admin publishes (legal-template-version.publish).

```rule
id: legal-template-version.r.an-editors-ask-of-clavia-saves-a-version
ears: event
uses: [legal-template.c.may-change, legal-template-suggestion.create.r.a-change-asked-of-clavia-is-no-suggestion, legal-template-version.f.number, legal-template-version.f.made-by, legal-template-version.f.wording]
cases: [who-may]
states: []
level: edge
status: decided
decision: dec.2026-11-27.editors-edit-the-draft-directly
questions: [q.legal-template-version-an-editors-ask-of-clavia]
examples: [legal-template-version.x.matts-ask-saves-a-version]
sources:
  - pm:answers.md "Yes, a version too (an Editor's ask of Clavia also saves a version, holding their suggestions)"
  - pm:request-2026-11-26-templates.md "Editors edit the draft directly in both places, like the owner and Legal Admins"
  - pm:request-2026-11-26-templates.md "Direct edits, no suggestions"
```

On 27 Nov Hitansh Chandra first had an Editor's ask save a version holding the Editor's suggestions
(dec.2026-11-27.an-editors-ask-of-clavia-saves-a-version); the same day he made Editors edit the draft
directly (dec.2026-11-27.editors-edit-the-draft-directly). The version half stays; the version now holds
the draft with the Editor's change in it, and the "holding their suggestions" half ended.

```example
id: legal-template-version.x.matts-ask-saves-a-version
rules: [legal-template-version.r.an-editors-ask-of-clavia-saves-a-version]
case: who-may
states: [legal-template.s.published]
given:
  - "DPA (EU)" is Published at v3, owned by Roger Bennett; Matt Rivera is an Editor of it
when: Matt asks Clavia in its conversation to add a sub-processor clause
then:
  - the clause goes into the draft at once, with no suggestion marks, and Clavia saves v4, marked as made by Clavia, holding the draft with the clause in it
  - Intake still offers DPA (EU) from v3
  - read back: Roger, the owner, reloads the page; the draft holds the clause, Versions ▸ lists v4, which Clavia saved, then v3, and Details reads "v4 · v3 published"
proof: none
```

#### legal-template-version.r.a-clavia-version-while-someone-is-in-word · (removed) A version Clavia saves while someone is in Word holds the Word edits synced so far
Removed on 2026-12-03 by dec.2026-12-03.templates-have-no-open-in-word: nobody opens a template in Word, so no Word edit is ever synced into a version. As it was: **While** someone has the template open in Word, **when** Clavia saves a version, **the system shall** save the draft as it stands at that moment, holding every Word edit already synced into it (legal-template.open-in-editor.r.the-page-follows-word); an edit still being made in Word goes into the draft after, for the next version or the next Publish, and the Word session saves no version of its own.

```rule
id: legal-template-version.r.a-clavia-version-while-someone-is-in-word
ears: complex
uses: [legal-template-version.f.wording, legal-template.f.editor-file, legal-template.open-in-editor.r.the-page-follows-word]
cases: [in-progress]
states: [legal-template.s.open-in-word]
level: edge
status: removed
decision: dec.2026-12-03.templates-have-no-open-in-word
questions: []
examples: [legal-template-version.x.v5-holds-rogers-synced-word-edit]
sources:
  - pm:request-2026-11-26-templates.md "with live sync the version holds the draft as it stands, including the Word edits synced so far; edits still in progress go into the draft for the next version."
```

```example
id: legal-template-version.x.v5-holds-rogers-synced-word-edit
rules: [legal-template-version.r.a-clavia-version-while-someone-is-in-word]
case: in-progress
states: [legal-template.s.open-in-word]
given:
  - "Mutual NDA (UK)" is Published at v4; the company edits templates in Word, and Roger Bennett has it open in Word, where his change to the liability clause has synced into the draft
when: Matt Rivera, its Editor, asks Clavia in its conversation to shorten the notice clause, while Roger is still typing in the termination clause in Word
then:
  - Clavia saves v5 holding Roger's liability change and Matt's shorter notice clause, not the termination wording still being typed
  - read back: Roger reloads the page after Word closes; the draft holds the termination change too, Versions ▸ lists v5 then v4, and Details reads "v6 · v4 published", the termination change waiting for the next Publish
proof: none
```

#### legal-template-version.r.who-sees-a-clavia-version · A version Clavia saved is seen by those who see the draft
**The system shall** list a version saved by Clavia that no Publish has put in use, and open it, only for the people who may see the template's draft (legal-template.c.may-see-the-draft); everyone else sees only the versions Publish put in use.

```rule
id: legal-template-version.r.who-sees-a-clavia-version
ears: ubiquitous
uses: [legal-template-version.f.made-by, legal-template-version.f.published-on, legal-template.c.may-see-the-draft]
cases: [who-may]
states: []
level: edge
status: decided
decision: dec.2026-11-27.an-agent-change-saves-a-version
questions: []
examples: [legal-template-version.x.priya-sees-no-clavia-version]
sources:
  - pm:request-2026-11-26-templates.md "Published templates are visible to everyone whatever the sharing; sharing decides who sees and works on the **draft**."
  - pm:request-2026-11-26-templates.md "each change Clavia makes saves a new numbered version (v5, v6…) in Versions, marked as made by Clavia; Intake keeps using the published version until Publish, which puts the latest version in use; typing by hand and Word edits stay in the draft with no new number."
```

```example
id: legal-template-version.x.priya-sees-no-clavia-version
rules: [legal-template-version.r.who-sees-a-clavia-version]
case: who-may
states: [legal-template.s.published]
given:
  - "Mutual NDA (UK)" is Published at v4, and Clavia saved v5 on Roger's ask; Priya is on no share list of it
when: Priya opens it and its Versions ▸
then:
  - Priya sees v4's wording, and Versions ▸ lists v4 to v1 with no v5
  - Roger, its owner, sees v5 listed above v4
proof: none
```

#### legal-template-version.r.the-words-for-a-clavia-version · How Versions ▸ and the band show a version Clavia saved
**The system shall** show a version saved by Clavia in Versions ▸ as any other version, its number and its date only, "v6 · 27 Nov 2026", with no words after the date (no "by Clavia", and no "in use" on the version in use), as the design's Versions menu draws it, and, when it is on show, the band "Viewing v6 · 27 Nov 2026 · saved by Clavia, not published" while no Publish has put it in use.

```rule
id: legal-template-version.r.the-words-for-a-clavia-version
ears: ubiquitous
uses: [legal-template-version.f.made-by, legal-template-version.f.made-on, legal-template-version.f.published-on]
cases: [figures]
states: []
level: edge
status: decided
decision: dec.2026-12-03.a-versions-row-says-no-by-clavia
questions: [q.legal-template-version-words-for-a-clavia-version]
examples: [legal-template-version.x.versions-list-with-a-clavia-version]
sources:
  - pm:request-2026-12-03-templates-versions-date-only.md "No by Clavia or other words after the date."
  - pm:answers.md "in Versions ▸, with"
  - pm:request-2026-11-26-templates.md "each change Clavia makes saves a new numbered version (v5, v6…) in Versions, marked as made by Clavia; Intake keeps using the published version until Publish, which puts the latest version in use; typing by hand and Word edits stay in the draft with no new number."
  - pm:request-2026-11-26-templates.md "lists every published version and the draft:"
```

```example
id: legal-template-version.x.versions-list-with-a-clavia-version
rules: [legal-template-version.r.the-words-for-a-clavia-version]
case: figures
states: [legal-template.s.published]
given:
  - "Mutual NDA (UK)" is Published at v4, published on 05 Sep 2026; Clavia saved v5 on 27 Nov 2026 on Roger's ask
when: Roger opens Versions ▸ and picks v5
then:
  - Versions ▸ lists "v5 · 27 Nov 2026", then "v4 · 05 Sep 2026", with no "by Clavia" and no "in use"
  - the band reads "Viewing v5 · 27 Nov 2026 · saved by Clavia, not published"
proof: none
```

#### legal-template-version.r.a-clavia-version-in-activity · Each version Clavia saves writes one Activity line naming who asked
**When** Clavia saves a version, **the system shall** write one Activity line, "Clavia saved vN", naming the person whose ask it was, with the version as a small vN tag, as "published vN" is (legal-template.history.clavia-saved-a-version); v1 of a template Clavia makes gets its line beside the "created the template" line, and a reply that saves no version writes none.

```rule
id: legal-template-version.r.a-clavia-version-in-activity
ears: event
uses: [legal-template-version.f.number, legal-template-version.f.made-by, legal-template.r.activity-lines-newest-first]
cases: []
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-template-version-a-clavia-version-in-activity]
examples: [legal-template-version.x.v6-in-activity]
sources:
  - pm:answers.md "naming the person whose ask it was, with a small v6 tag"
  - pm:request-2026-11-26-templates.md "each change Clavia makes saves a new numbered version (v5, v6…) in Versions, marked as made by Clavia; Intake keeps using the published version until Publish, which puts the latest version in use; typing by hand and Word edits stay in the draft with no new number."
```

```example
id: legal-template-version.x.v6-in-activity
rules: [legal-template-version.r.a-clavia-version-in-activity]
case: n/a: a plain behaviour, not a case
states: [legal-template.s.published]
given:
  - Roger asked Clavia to make the cap 24 months, and Clavia saved v6
when: Roger opens the Activity tab
then:
  - the top line reads Clavia saved v6, asked by Roger Bennett, with a small v6 tag
  - read back: Roger reloads the page and opens Activity; the line is still on top, and no line was written for his ask's reply itself
proof: none
```

#### legal-template-version.r.every-published-version-is-kept-and-opens-read-only · Every published version is kept and opens read only
**The system shall** keep every version of a template while the template lives, published or saved by Clavia, list them under Name ▾ → Versions ▸, newest first, each as its number and its date only, "v3 · 05 Sep 2026", one saved by Clavia too (legal-template-version.r.the-words-for-a-clavia-version), with the one on show marked, and show an older version read only with the band "Viewing v3 · 05 Sep 2026 · Roger Bennett", Back to latest, and, for the owner and Legal Admins, Restore this version; the draft is not a row of the list (it is the page's own state, reached by Back to latest), and there is no compare between versions.

```rule
id: legal-template-version.r.every-published-version-is-kept-and-opens-read-only
ears: ubiquitous
uses: [legal-template-version.f.number, legal-template-version.f.published-on, legal-template-version.f.published-by, legal-template.c.is-read-only, legal-template.c.may-manage]
cases: []
states: []
status: decided
decision: dec.2026-12-02.the-versions-list-shows-no-draft-and-dates-carry-a-leading-zero
questions: []
examples: [legal-template-version.x.viewing-v3]
sources:
  - pm:request-2026-11-26-templates.md "Every published version is kept and can be opened read only (9.10)."
  - pm:request-2026-11-26-templates.md "There is no compare between versions."
  - pm:request-2026-12-02-templates-versions-list.md "Draft row: do not show the draft in the Versions list"
  - pm:request-2026-11-26-templates.md "the one on show marked."
  - pm:request-2026-11-26-templates.md "Fields, Details and Activity are read only while an older version is on show."
```

```example
id: legal-template-version.x.viewing-v3
rules: [legal-template-version.r.every-published-version-is-kept-and-opens-read-only, legal-template.restore-a-version.r.who-may]
case: n/a: an always-true rule, not a case
states: [legal-template.s.published]
given:
  - "Mutual NDA (UK)" has v1 to v4 published; Roger Bennett published v3 on 05 Sep 2026
when: Matt Rivera, an Editor, picks v3 under Versions ▸
then:
  - the wording is v3's, read only, under the band "Viewing v3 · 05 Sep 2026 · Roger Bennett" with Back to latest and no Restore this version
  - Fields, Details and Activity are read only; nothing offers a compare
proof: none
```

#### legal-template-version.r.a-version-never-changes · A version never changes
**The system shall** write a version's wording, fields and details once, when Clavia saves it or Publish makes it, and never change or remove them while its template lives: a later change, a Restore this version, an Archive and a Restore of the template all leave every version as it was; the one thing written later is a Clavia version's published by and published on, once, when a Publish puts it in use.

```rule
id: legal-template-version.r.a-version-never-changes
ears: ubiquitous
uses: [legal-template-version.f.wording, legal-template-version.f.fields]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-version.x.restoring-v3-keeps-v4]
sources:
  - pm:request-2026-11-26-templates.md "Every published version is kept and can be opened read only (9.10)."
  - pm:request-2026-11-26-templates.md "**Restore this version** writes an old version's wording and fields back into the draft; it publishes nothing."
  - pm:request-2026-11-26-templates.md "each change Clavia makes saves a new numbered version (v5, v6…) in Versions, marked as made by Clavia; Intake keeps using the published version until Publish, which puts the latest version in use; typing by hand and Word edits stay in the draft with no new number."
```

```example
id: legal-template-version.x.restoring-v3-keeps-v4
rules: [legal-template-version.r.a-version-never-changes]
case: n/a: an always-true rule, not a case
states: [legal-template.s.published]
given:
  - "Mutual NDA (UK)" has v1 to v4 published
when: Roger restores v3 into the draft
then:
  - v3 and v4 read exactly as before, and new documents are still drafted from v4
  - the draft holds v3's wording and fields, and Details reads "v5 · v4 published"
proof: none
```

#### legal-template-version.r.version-numbers-are-never-reused · Version numbers are never reused
**When** a template is published again after Archive and Restore, or after Restore this version, or when Clavia saves a version, **the system shall** give the new version the next number after its newest version, published or saved by Clavia, never reusing one.

```rule
id: legal-template-version.r.version-numbers-are-never-reused
ears: event
uses: [legal-template-version.f.number]
cases: []
states: [legal-template.s.draft]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-version.x.restored-then-published]
sources:
  - pm:request-2026-11-26-templates.md "makes the next version (v1, v2…) from the draft and puts it in use."
  - pm:request-2026-11-26-templates.md "It always comes back as a **Draft**."
  - pm:answers.md "the next after the newest version; numbers are never reused"
  - pm:request-2026-11-26-templates.md "each change Clavia makes saves a new numbered version (v5, v6…) in Versions, marked as made by Clavia; Intake keeps using the published version until Publish, which puts the latest version in use; typing by hand and Word edits stay in the draft with no new number."
```

```example
id: legal-template-version.x.restored-then-published
rules: [legal-template-version.r.version-numbers-are-never-reused]
case: n/a: an always-true rule, not a case
states: [legal-template.s.draft]
given:
  - "Old MSA" had v1 to v3 published, was archived, then restored as a Draft
when: Roger publishes it
then:
  - the new version is v4
proof: none
```

#### legal-template-version.r.how-many-versions-the-list-reads · How many versions Versions ▸ lists
**When** Versions ▸ opens, **the system shall** list every version, published or saved by Clavia, newest first, however many there are, loading more as the person scrolls; the draft is not a row of the list, and a template that holds no version yet shows no Versions entry under Name ▾.

```rule
id: legal-template-version.r.how-many-versions-the-list-reads
ears: event
uses: [legal-template-version.f.number]
cases: [read-cap]
states: []
level: edge
status: decided
decision: dec.2026-12-02.a-template-with-no-version-shows-no-versions-entry
questions: []
examples: [legal-template-version.x.a-template-with-130-versions]
sources:
  - pm:request-2026-12-02-templates-versions-list.md "hidden, as the design draws it and as the code does today"
  - pm:request-2026-12-02-templates-versions-list.md "Draft row: do not show the draft in the Versions list"
  - pm:answers.md "every version, however many, loaded as the person scrolls"
```

```example
id: legal-template-version.x.a-template-with-130-versions
rules: [legal-template-version.r.how-many-versions-the-list-reads]
case: read-cap
states: [legal-template.s.published]
given:
  - a template has been published 130 times
when: Roger opens Versions ▸
then:
  - it lists v130 down, and scrolling to the end loads the rest, down to v1
proof: none
```

## 10. Actions
| verb | action | source |
|---|---|---|
| create | legal-template-version.publish | pm:request-2026-11-26-templates.md "Publishing makes the next version, sets Published, writes Activity, and says" |
| read | legal-template-version.open-publish-box | pm:request-2026-11-26-templates.md "Clicking opens a small box:" |
| update | n/a: a version is written once and never changed (legal-template-version.r.a-version-never-changes); a version Clavia saves is written by legal-template.start-editing-with-chat, legal-template.start-reworking-with-chat and legal-template.take-a-new-version-from-a-file, each change Clavia makes saving one (legal-template-version.r.each-clavia-change-saves-a-version) | pm:request-2026-11-26-templates.md "Every published version is kept and can be opened read only (9.10)." |
| delete | n/a: no one deletes one version; versions go only with their template (legal-template.delete, legal-template.delete.r.what-a-delete-takes) | pm:request-2026-11-26-templates.md "Every published version is kept and can be opened read only (9.10)." |
| archive | n/a: a version has no archive; archiving its template keeps it | pm:request-2026-11-26-templates.md "An archived template is read only, offered nowhere (Intake, Use Template), and keeps its versions, comments and activity." |
| restore | n/a: Restore this version writes a version into its template's draft and changes the template, not the version: it is legal-template.restore-a-version | pm:request-2026-11-26-templates.md "**Restore this version** writes an old version's wording and fields back into the draft; it publishes nothing." |
| move | n/a: a version belongs to the one template it was published from | pm:request-2026-11-26-templates.md "Every published version is kept and can be opened read only (9.10)." |
| copy | n/a: a version is never copied; a clone carries no versions | pm:request-2026-11-26-templates.md "It carries **no** comments, activity, versions or sharing." |
| merge | n/a: versions are never merged, and there is no compare between them | pm:request-2026-11-26-templates.md "There is no compare between versions." |

## 11. History rule
| id | action | record written | copies fields | name readable after target delete | kept for | source |
|---|---|---|---|---|---|---|
| legal-template-version.history.none | n/a: no history row is about a version alone; Publish writes the template's Activity line, legal-template.history.published, Restore this version writes legal-template.history.version-restored, and a version Clavia saves writes legal-template.history.clavia-saved-a-version (legal-template-version.r.a-clavia-version-in-activity) | n/a: the version row itself is the trace of a Publish: who, when and what it held | n/a: no history row of this thing is written, so no field is copied into one | n/a: no history row exists | n/a: the version itself is kept as long as its template (legal-template-version.keep.with-its-template) | pm:request-2026-11-26-templates.md "Publishing makes the next version, sets Published, writes Activity, and says" |

## 12. Keep and erase rule
| id | rule | duty | source |
|---|---|---|---|
| legal-template-version.keep.with-its-template | A version is kept as long as its template: nothing removes one on a timer, and archiving the template keeps every version. Its one personal field is who published it. A delete of the template takes its versions with it; what a delete takes and when is legal-template.delete.r.what-a-delete-takes | n/a: no duty on the goals page names a template | pm:request-2026-11-26-templates.md "An archived template is read only, offered nowhere (Intake, Use Template), and keeps its versions, comments and activity." |

## 13. Conflicts
None: no conflict is open. The request said no version is written by Clavia; Hitansh Chandra's answer of 2026-11-27
replaced that (dec.2026-11-27.an-agent-change-saves-a-version). The Playbook way the request names
(obj-lb-playbook-version.r.a-version-is-made-only-on-publish-and-duplicate) writes a version on a
copy too; the request says a clone carries no versions, and the template rule follows the request.

## 14. Open questions

```question
id: q.legal-template-version-is-its-own-row
blocks: [legal-template-version.f.template, legal-template-version.f.number, legal-template-version.f.wording, legal-template-version.f.fields, legal-template-version.f.published-by, legal-template-version.f.published-on, legal-template-version.l.template, legal-template-version.l.published-by]
ask: How are a template's published versions kept: one row per version, or a list inside the template's row?
options: [one row per version, written once, naming its template, as a playbook's versions are (obj-lb-playbook-version) | a list inside the template row, appended at each Publish]
recommended: one row per version, written once, naming its template, as a playbook's versions are (obj-lb-playbook-version)
default_if_no_answer: wait
door: one-way
level: edge
who: [engineering]
status: answered
answer: the recommended option, Vinay Khatri on 2026-11-29 - pm:answers.md "one row per version, written once, naming its template, as a playbook's versions are". Carried by dec.2026-11-29.a-template-version-is-its-own-row. What a publish does when one of its two writes fails is now q.legal-template-version-a-half-done-publish
```

```question
id: q.legal-template-what-a-version-holds
blocks: [legal-template-version.f.details, legal-template.c.has-unpublished-changes]
ask: A version holds the wording and the fields (Restore this version writes those back). Does it also hold the name, type, language, jurisdiction and placeholder style as they were at Publish, so a change to them after Publish waits in the draft too?
options: [yes: a version holds the name, type, language, jurisdiction and placeholder style too; Intake and Use Template read them from the last version, and Restore this version still writes back only the wording and fields | no: those live only on the template and apply at once, to new drafts too, while the wording waits for Publish]
recommended: yes: a version holds the name, type, language, jurisdiction and placeholder style too; Intake and Use Template read them from the last version, and Restore this version still writes back only the wording and fields
default_if_no_answer: wait
door: one-way
level: main
who: [product, engineering]
status: answered
answer: the recommended option, Hitansh Chandra on 2026-11-27 - pm:answers.md "yes: a version holds the name, type, language, jurisdiction and placeholder style too; Intake and Use Template read them from the last version, and Restore this version still writes back only the wording and fields". Carried by dec.2026-11-27.a-version-holds-the-details-too
```

```question
id: q.legal-template-version-numbers-are-never-reused
blocks: [legal-template-version.r.version-numbers-are-never-reused]
ask: After Archive and Restore, or after Restore this version, which number does the next Publish make?
options: [the next after the newest version; numbers are never reused | the restored version's number plus one]
recommended: the next after the newest version; numbers are never reused
default_if_no_answer: the next after the newest version; numbers are never reused
door: two-way
level: edge
who: [product]
status: answered
answer: the recommended option, Hitansh Chandra on 2026-11-27 - pm:answers.md "the next after the newest version; numbers are never reused"
```

```question
id: q.legal-template-versions-list-read-cap
blocks: [legal-template-version.r.how-many-versions-the-list-reads]
ask: How many versions does Versions ▸ list, and what does a person see past that?
options: [all, up to 100, newest first, with the draft on top; past 100 the oldest are not listed | every version, however many, loaded as the person scrolls]
recommended: all, up to 100, newest first, with the draft on top; past 100 the oldest are not listed
default_if_no_answer: all, up to 100, newest first, with the draft on top; past 100 the oldest are not listed
door: two-way
level: edge
who: [product]
status: answered
answer: not the recommended option: every version, loaded as the person scrolls, Hitansh Chandra on 2026-11-27 - pm:answers.md "every version, however many, loaded as the person scrolls"
```

```question
id: q.legal-template-version-an-editors-ask-of-clavia
blocks: [legal-template-version.r.an-editors-ask-of-clavia-saves-a-version]
ask: Each change Clavia makes to a template now saves a numbered version. When an Editor asks Clavia for a change, Clavia makes the Editor's suggested changes and the draft is not changed. Does that save a version?
options: [no: an Editor's ask makes suggestions only, and saves no version; the owner or a Legal Admin accepting them saves none either, as an accept is a person's change (recommended) | yes: the Editor's ask saves a version holding the draft with the suggestions in it, marked as an Editor's ask | yes: a version is saved when the suggestions are accepted]
recommended: no: an Editor's ask makes suggestions only, and saves no version; the owner or a Legal Admin accepting them saves none either, as an accept is a person's change
default_if_no_answer: no: an Editor's ask makes suggestions only, and saves no version; the owner or a Legal Admin accepting them saves none either, as an accept is a person's change
door: one-way
level: edge
who: [product]
status: answered
answer: not the recommended option: an Editor's ask saves a version holding their suggestions, Hitansh Chandra on 2026-11-27 - pm:answers.md "Yes, a version too (an Editor's ask of Clavia also saves a version, holding their suggestions)". Carried by dec.2026-11-27.an-editors-ask-of-clavia-saves-a-version
```

Later on 27 Nov Editors were made to edit the draft directly (dec.2026-11-27.editors-edit-the-draft-directly),
so the question's ground, that an Editor's ask leaves the draft as it was, no longer holds: the answer's
version half stays, and the version holds the draft with the Editor's change in it, not suggestions.

It was recommended because a version holds the draft, and an Editor's ask leaves the draft as it was.
The question decides what a template's stored history holds, so it is a one-way door, decided by a person.

```question
id: q.legal-template-version-words-for-a-clavia-version
blocks: [legal-template-version.r.the-words-for-a-clavia-version]
ask: Versions ▸ lists a version saved by Clavia, marked as made by Clavia. What do Versions ▸ and the band over a version on show say for one?
options: ["v6 · 27 Nov 2026 · by Clavia" in Versions ▸, with "in use" after the version in use; the band "Viewing v6 · 27 Nov 2026 · saved by Clavia, not published" while no Publish has put it in use (recommended) | a small Clavia mark before "v6 · 27 Nov 2026", and the band as for a published version, naming Clavia | "v6 · draft by Clavia" with no date, and the band "Viewing v6, saved by Clavia"]
recommended: "v6 · 27 Nov 2026 · by Clavia" in Versions ▸, with "in use" after the version in use; the band "Viewing v6 · 27 Nov 2026 · saved by Clavia, not published" while no Publish has put it in use
default_if_no_answer: "v6 · 27 Nov 2026 · by Clavia" in Versions ▸, with "in use" after the version in use; the band "Viewing v6 · 27 Nov 2026 · saved by Clavia, not published" while no Publish has put it in use
door: two-way
level: edge
who: [product]
status: answered
answer: the recommended option, Hitansh Chandra on 2026-11-28 - pm:answers.md "after the version in use; the band". Its "· by Clavia" and its "in use" in Versions ▸ were taken out by Vinay Khatri on 2026-12-03 (Atlas LB-2136), carried by dec.2026-12-03.a-versions-row-says-no-by-clavia; the band stays
```

Recommended because it keeps the published line's shape, and a person can tell at a glance which
version Intake uses.

```question
id: q.legal-template-version-a-clavia-version-in-activity
blocks: [legal-template-version.r.a-clavia-version-in-activity]
ask: Activity lists the request's events, and a Publish writes "published vN". Clavia now saves a version on each change. Does that write an Activity line, and what does it say?
options: [one line, "Clavia saved v6", naming the person whose ask it was, with a small v6 tag (recommended) | no line: Versions ▸ is the record of Clavia's versions | one line, "Clavia changed the draft", with no version named]
recommended: one line, "Clavia saved v6", naming the person whose ask it was, with a small v6 tag
default_if_no_answer: one line, "Clavia saved v6", naming the person whose ask it was, with a small v6 tag
door: two-way
level: edge
who: [product]
status: answered
answer: the recommended option, Hitansh Chandra on 2026-11-27 - pm:answers.md "naming the person whose ask it was, with a small v6 tag"
```

Recommended because a version that appears in Versions ▸ with no line beside it in Activity leaves a
reader asking who asked for it.
