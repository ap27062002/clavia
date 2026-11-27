---
id: legal-template-version
kind: thing
title: Template version
part: part-3-templates
features: [feat.templates-library, feat.template-page]
stored_as: planned, one row per published version (q.legal-template-version-is-its-own-row)
parent: none
held_by: []
runs: no
status: draft
old_ids: []
---

# Template version

## 1. What it is
One published version of a template: v1, v2 and on. Publish makes it from the template's draft as it
stands, and nothing changes it afterwards (legal-template-version.r.a-version-never-changes). The last
one is what Intake and Use Template draft from (legal-template.r.drafts-come-from-the-published-version).
Every one is kept while its template lives, and opens read only from Name ▾ → Versions ▸; the owner or a
Legal Admin may write one back into the draft with Restore this version, which publishes nothing
(legal-template.restore-a-version). Versions are kept the Playbook way
(obj-lb-playbook-version.r.a-version-is-made-only-on-publish-and-duplicate), with one difference the
request makes: a clone writes no version.

Nothing of it is built. Today a template keeps one `version` number on its row
(legal-template.f.version, removed). Whether each version is a row of its own, as a playbook's are, is
q.legal-template-version-is-its-own-row. A version also holds the name, type, language, jurisdiction and
placeholder style as they stood at Publish (legal-template-version.f.details,
dec.2026-11-27.a-version-holds-the-details-too).

## 2. Fields
| id | name | stored as | type | required | personal | holds ids of | meaning | source |
|---|---|---|---|---|---|---|---|---|
| legal-template-version.f.template | template | planned `templateId` (q.legal-template-version-is-its-own-row) | id | yes | no | legal-template-version.l.template | the template this is a version of. Written once by legal-template-version.publish | pm:request-2026-11-26-templates.md "makes the next version (v1, v2…) from the draft and puts it in use." |
| legal-template-version.f.number | number | planned `versionNumber` (q.legal-template-version-is-its-own-row) | number | yes | no | n/a: a number, not an id | the version number, from 1, one more than the template's newest version (legal-template-version.r.version-numbers-are-never-reused). Unique within one template. Shown as "vN": in the list's Version cell, in Details, in Versions ▸ and in Activity tags | pm:request-2026-11-26-templates.md "makes the next version (v1, v2…) from the draft and puts it in use." |
| legal-template-version.f.wording | wording | planned `blocks` (q.legal-template-version-is-its-own-row) | list | yes | no | n/a: a paragraph's `id` is its own handle inside the version, and names no other record | the template's wording as the draft stood at Publish: only accepted wording, with no waiting suggestion in it (legal-template-version.publish). Read by Intake and Use Template for the last version, and shown read only for an older one | pm:request-2026-11-26-templates.md "Only accepted wording is published." · pm:request-2026-11-26-templates.md "Intake and Use Template always use the **last published version**, never unpublished changes." |
| legal-template-version.f.fields | fields | planned `fieldList` (q.legal-template-version-is-its-own-row) | list | yes | no | n/a: each item is a field held in this version (legal-template-field), with a key of its own; no item names another record | the template's fields as they stood at Publish, each a legal-template-field: name, example and key. Use Template shows one box per field of the last version. Restore this version writes these back with the wording | pm:request-2026-11-26-templates.md "**Restore this version** writes an old version's wording and fields back into the draft; it publishes nothing." |
| legal-template-version.f.details | details | planned `details` | json | no | no | n/a: keys are name, type, language, jurisdiction and placeholderStyle, none an id | the template's name, type, language, jurisdiction and placeholder style as they stood at Publish, so Intake and Use Template read them from the last version, and a change after Publish waits in the draft like the wording; Restore this version still writes back only the wording and fields (dec.2026-11-27.a-version-holds-the-details-too) | pm:request-2026-11-26-templates.md "Everything — typing in Clavia, edits in Word, changes asked of Clavia, accepted suggestions — goes into the template's" · pm:answers.md "yes: a version holds the name, type, language, jurisdiction and placeholder style too; Intake and Use Template read them from the last version, and Restore this version still writes back only the wording and fields" |
| legal-template-version.f.published-by | published by | planned `publishedBy` (q.legal-template-version-is-its-own-row) | id | yes | yes | legal-template-version.l.published-by | the owner or Legal Admin who published it. Shown on the band of an older version on show ("Viewing v3 · 5 Sep 2026 · Roger Bennett"). Marked personal: it names a person | pm:request-2026-11-26-templates.md "Publishing is done by the owner or a Legal Admin" |
| legal-template-version.f.published-on | published on | planned `publishedOn` (q.legal-template-version-is-its-own-row) | date | yes | no | n/a: a timestamp, not an id | when it was published. Shown as "D Mon YYYY" in Versions ▸ and on the band. legal-template.c.has-unpublished-changes compares the template's Last updated with the last version's | pm:request-2026-11-26-templates.md "lists every published version and the draft:" |

## 3. States
None: a version has no status. It is written once and never changed, and it goes only with its
template (legal-template-version.r.a-version-never-changes). Which version is the last published one is
worked out (legal-template-version.c.is-the-last-published).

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
**What happens when someone acts on it:** [Publish a template, making its next version](../../answers/legal-template-version-publish.md).

**Everything that reaches me.** Every action on another thing that changes this thing. The answer and its rule live on the page in the last column.

| when someone does | through | answer | what happens | decided by | full answer |
|---|---|---|---|---|---|
| legal-template.archive (Archive a template, with Undo) | legal-template-version.l.template | keep | Archive keeps versions, comments, activity, fields and waiting suggestions | legal-template.archive.r.archive-keeps-versions-comments-and-activity | [open](../../answers/legal-template-archive.md) |
| legal-template.delete (Delete a template, after a dialog, with Undo) | legal-template-version.l.template | cascade | What a delete takes, and when it is final | legal-template.delete.r.what-a-delete-takes | [open](../../answers/legal-template-delete.md) |
| legal-template.archive (Archive a template, with Undo) | legal-template-version.l.template | keep | every published version is kept and still opens read only | legal-template.archive.r.archive-keeps-versions-comments-and-activity | [open](../../answers/legal-template-archive.md) |
| legal-template.clone (Clone a template into a new draft) | legal-template-version.l.template | keep | the original's versions stay with it; the copy has none | legal-template.clone.r.the-copy-carries-no-comments-activity-versions-or-sharing | [open](../../answers/legal-template-clone.md) |
| legal-template.delete (Delete a template, after a dialog, with Undo) | legal-template-version.l.template | cascade | every published version goes with the template, for good | legal-template.delete.r.what-a-delete-takes | [open](../../answers/legal-template-delete.md) |
| legal-template.restore-a-version (Restore an older version into the draft) | legal-template-version.l.template | keep | every version, the restored one included, stays exactly as it was | legal-template-version.r.a-version-never-changes | [open](../../answers/legal-template-restore-a-version.md) |

**Its own actions that other things start:**

| started by | runs | full answer |
|---|---|---|
| the published vN (with the version as a small vN tag) kind on Template activity events (`kind.legal-template-activity.published`) | legal-template-version.publish | [open](../../answers/legal-template-version-publish.md) |

<!-- made by build.py: end -->

## 8. Conditions
| id | name | test, in plain words | source |
|---|---|---|---|
| legal-template-version.c.is-the-last-published | is the last published version | it has the highest number of its template's versions, and the template is Published. Intake and Use Template draft from this version, and only this one; an Archived template's newest version is offered nowhere | pm:request-2026-11-26-templates.md "Intake and Use Template always use the **last published version**, never unpublished changes." |

## 9. Always-true rules

#### legal-template-version.r.a-new-template-is-v1-and-the-first-change-after-starts-the-next · A new template is v1; the first change after a Publish starts the next
**The system shall** number a new template's draft v1, make v1 the published version at its first Publish, and once a version is published, show the first change saved to the draft as the next version's unpublished changes (v2 after v1), which only the next Publish makes a version.

```rule
id: legal-template-version.r.a-new-template-is-v1-and-the-first-change-after-starts-the-next
ears: ubiquitous
uses: [legal-template-version.f.number, legal-template.c.has-unpublished-changes]
cases: []
states: [legal-template.s.draft, legal-template.s.published]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-version.x.v1-then-v2]
sources:
  - pm:request-2026-11-26-templates.md "A new template's draft is **v1**. After v1 is published, the first change starts **v2** as unpublished changes."
  - pm:request-2026-11-26-templates.md "the first publish makes v1 the published version; the first change after that starts v2 (Playbook way)."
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

#### legal-template-version.r.every-published-version-is-kept-and-opens-read-only · Every published version is kept and opens read only
**The system shall** keep every published version of a template while the template lives, list them and the draft under Name ▾ → Versions ▸ as "v3 · 5 Sep 2026" with the one on show marked, and show an older version read only with the band "Viewing v3 · 5 Sep 2026 · Roger Bennett", Back to latest, and, for the owner and Legal Admins, Restore this version; there is no compare between versions.

```rule
id: legal-template-version.r.every-published-version-is-kept-and-opens-read-only
ears: ubiquitous
uses: [legal-template-version.f.number, legal-template-version.f.published-on, legal-template-version.f.published-by, legal-template.c.is-read-only, legal-template.c.may-manage]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-version.x.viewing-v3]
sources:
  - pm:request-2026-11-26-templates.md "Every published version is kept and can be opened read only (9.10)."
  - pm:request-2026-11-26-templates.md "There is no compare between versions."
  - pm:request-2026-11-26-templates.md "lists every published version and the draft:"
  - pm:request-2026-11-26-templates.md "the one on show marked."
  - pm:request-2026-11-26-templates.md "Fields, Details and Activity are read only while an older version is on show."
```

```example
id: legal-template-version.x.viewing-v3
rules: [legal-template-version.r.every-published-version-is-kept-and-opens-read-only, legal-template.restore-a-version.r.who-may]
case: n/a: an always-true rule, not a case
states: [legal-template.s.published]
given:
  - "Mutual NDA (UK)" has v1 to v4 published; Roger Bennett published v3 on 5 Sep 2026
when: Matt Rivera, an Editor, picks v3 under Versions ▸
then:
  - the wording is v3's, read only, under the band "Viewing v3 · 5 Sep 2026 · Roger Bennett" with Back to latest and no Restore this version
  - Fields, Details and Activity are read only; nothing offers a compare
proof: none
```

#### legal-template-version.r.a-version-never-changes · A version never changes
**The system shall** write a version once, at Publish, and never change or remove it while its template lives: a later change, a Restore this version, an Archive and a Restore of the template all leave every version as it was.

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
**When** a template is published again after Archive and Restore, or after Restore this version, **the system shall** give the new version the next number after its newest version, never reusing one.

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
**When** Versions ▸ opens, **the system shall** list the draft and every published version, newest first, however many there are, loading more as the person scrolls.

```rule
id: legal-template-version.r.how-many-versions-the-list-reads
ears: event
uses: [legal-template-version.f.number]
cases: [read-cap]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-version.x.a-template-with-130-versions]
sources:
  - pm:request-2026-11-26-templates.md "lists every published version and the draft:"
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
  - it lists the draft and v130 down, and scrolling to the end loads the rest, down to v1
proof: none
```

## 10. Actions
| verb | action | source |
|---|---|---|
| create | legal-template-version.publish | pm:request-2026-11-26-templates.md "Publishing makes the next version, sets Published, writes Activity, and says" |
| update | n/a: a version is written once and never changed (legal-template-version.r.a-version-never-changes) | pm:request-2026-11-26-templates.md "Every published version is kept and can be opened read only (9.10)." |
| delete | n/a: no one deletes one version; versions go only with their template (legal-template.delete, legal-template.delete.r.what-a-delete-takes) | pm:request-2026-11-26-templates.md "Every published version is kept and can be opened read only (9.10)." |
| archive | n/a: a version has no archive; archiving its template keeps it | pm:request-2026-11-26-templates.md "An archived template is read only, offered nowhere (Intake, Use Template), and keeps its versions, comments and activity." |
| restore | n/a: Restore this version writes a version into its template's draft and changes the template, not the version: it is legal-template.restore-a-version | pm:request-2026-11-26-templates.md "**Restore this version** writes an old version's wording and fields back into the draft; it publishes nothing." |
| move | n/a: a version belongs to the one template it was published from | pm:request-2026-11-26-templates.md "Every published version is kept and can be opened read only (9.10)." |
| copy | n/a: a version is never copied; a clone carries no versions | pm:request-2026-11-26-templates.md "It carries **no** comments, activity, versions or sharing." |
| merge | n/a: versions are never merged, and there is no compare between them | pm:request-2026-11-26-templates.md "There is no compare between versions." |

## 11. History rule
| id | action | record written | copies fields | name readable after target delete | kept for | source |
|---|---|---|---|---|---|---|
| legal-template-version.history.none | n/a: no history row is about a version alone; Publish writes the template's Activity line, legal-template.history.published, and Restore this version writes legal-template.history.version-restored | n/a: the version row itself is the trace of a Publish: who, when and what it held | n/a: no history row of this thing is written, so no field is copied into one | n/a: no history row exists | n/a: the version itself is kept as long as its template (legal-template-version.keep.with-its-template) | pm:request-2026-11-26-templates.md "Publishing makes the next version, sets Published, writes Activity, and says" |

## 12. Keep and erase rule
| id | rule | duty | source |
|---|---|---|---|
| legal-template-version.keep.with-its-template | A version is kept as long as its template: nothing removes one on a timer, and archiving the template keeps every version. Its one personal field is who published it. A delete of the template takes its versions with it; what a delete takes and when is legal-template.delete.r.what-a-delete-takes | n/a: no duty on the goals page names a template | pm:request-2026-11-26-templates.md "An archived template is read only, offered nowhere (Intake, Use Template), and keeps its versions, comments and activity." |

## 13. Conflicts
None: no two sources disagree about versions. The Playbook way the request names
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
status: open
answer: none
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
