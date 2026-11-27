---
id: legal-template.restore-a-version
kind: action
thing: legal-template
verb: update
title: Restore an older version into the draft
feature: feat.template-page.scope.versions
who_may: [actor.legal-admin, actor.lawyer]
started_from: [screen.template-page.version-band-restore]
started_by: []
touches: [legal-template-version.l.template, legal-template-suggestion.l.template, legal-template-comment.l.template]
writes_fields: [legal-template.f.blocks, legal-template.f.field-list, legal-template.f.last-updated, legal-template-suggestion.f.text-changed-since]
writes_history: [kind.legal-template-activity.version-restored]
edits_kinds: []
reads: [legal-template-version]
ours: no-code-yet
status: draft
old_ids: []
---

# Restore an older version into the draft

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-template-restore-a-version.md](../../answers/legal-template-restore-a-version.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
An older version opened from Versions ▸ shows read only, and for the owner and Legal Admins its band
offers **Restore this version** (legal-template-version.r.every-published-version-is-kept-and-opens-read-only).
Restore this version writes that version's wording and fields back into the draft. It publishes nothing:
new documents are still drafted from the last published version until the next Publish, and every
version, the restored one included, stays as it was (legal-template-version.r.a-version-never-changes).
The message says "v3 is restored into the draft." A version Clavia saved, in use or not, is restored
the same way, and a restore is a person's change, so it saves no version of its own
(legal-template-version.r.each-clavia-change-saves-a-version). Nothing of it is built (`ours: no-code-yet`).

A version also holds the name and details, and a restore still writes back the wording and fields only
(dec.2026-11-27.a-version-holds-the-details-too).


**Word mode:** the content is read only in Clavia, yet Restore this version is still offered; a file
open in Word takes the restored wording at once (legal-template.restore-a-version.r.others-at-work-on-the-draft).
## 2. Rules

#### legal-template.restore-a-version.r.who-may · Only the owner or a Legal Admin restores a version into the draft
**The system shall** show Restore this version on the band of an older version only to the template's owner and Legal Admins, and accept a restore only from them; everyone else who may see the version gets the band with Back to latest only.

```rule
id: legal-template.restore-a-version.r.who-may
ears: ubiquitous
uses: [legal-template.c.may-manage, legal-template.f.owner]
cases: [who-may]
states: [legal-template.s.draft, legal-template.s.published]
status: decided
decision: dec.2026-11-26.owner-or-legal-admin-publishes
questions: []
examples: [legal-template-version.x.viewing-v3, legal-template.restore-a-version.x.roger-restores-v3]
sources:
  - pm:request-2026-11-26-templates.md "3.2 Roles: Restore an older version into the draft · The owner or a Legal Admin"
  - pm:request-2026-11-26-templates.md "**Back to latest** and, for the owner and Legal Admins, **Restore this version**"
```

The server refuses a restore from anyone else (legal-template.r.the-server-checks-every-action). The
example of an Editor who sees no Restore this version is on the version's page
(legal-template-version.x.viewing-v3).

#### legal-template.restore-a-version.r.writes-the-version-into-the-draft · Restore this version writes the version into the draft and publishes nothing
**When** the owner or a Legal Admin presses Restore this version on an older version, published or saved by Clavia, **the system shall** write that version's wording and fields into the draft in place of the draft's, save no new version, show the draft again, say "vN is restored into the draft.", write the Activity line "restored vN into the draft", move Last updated, publish nothing, and leave the owner, the status, the share list and the conversation as they were.

```rule
id: legal-template.restore-a-version.r.writes-the-version-into-the-draft
ears: event
uses: [legal-template-version.f.wording, legal-template-version.f.fields, legal-template.f.blocks, legal-template.f.field-list, legal-template.f.last-updated, legal-template.f.owner, legal-template.f.status, legal-template.f.shared-with, legal-template.f.conversation]
cases: []
states: [legal-template.s.draft, legal-template.s.published]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.restore-a-version.x.roger-restores-v3]
sources:
  - pm:request-2026-11-26-templates.md "**Restore this version** writes an old version's wording and fields back into the draft; it publishes nothing."
  - pm:request-2026-11-26-templates.md "(writes it into the draft; message "
  - pm:request-2026-11-26-templates.md "v3 is restored into the draft."
  - pm:request-2026-11-26-templates.md "restored vN into the draft"
  - pm:request-2026-11-26-templates.md "each change Clavia makes saves a new numbered version (v5, v6…) in Versions, marked as made by Clavia; Intake keeps using the published version until Publish, which puts the latest version in use; typing by hand and Word edits stay in the draft with no new number."
```

A field the draft had that the version did not is gone from the draft with its placeholders; a field
the version had comes back with its name and example. Publishing the restored draft makes the next
number after the newest, a version Clavia saved counting (legal-template-version.r.version-numbers-are-never-reused). The message has no
Undo.

#### legal-template.restore-a-version.r.not-on-an-archived-template · No version is restored into an Archived template
**If** the template is Archived, **then the system shall** show its older versions with Back to latest only, and refuse a Restore this version that arrives anyway, since its draft is read only.

```rule
id: legal-template.restore-a-version.r.not-on-an-archived-template
ears: unwanted
uses: [legal-template.c.is-read-only, legal-template.restore]
cases: [locked]
states: [legal-template.s.archived]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.restore-a-version.x.old-msa-v2-has-no-restore, legal-template.restore-a-version.x.roger-restores-v3]
sources:
  - pm:request-2026-11-26-templates.md "An archived template is read only, offered nowhere (Intake, Use Template), and keeps its versions, comments and activity."
```

#### legal-template.restore-a-version.r.others-at-work-on-the-draft · A restore while someone has the template open in Word syncs into their file live
**While** someone has the template open in Word, **when** the owner or a Legal Admin presses Restore this version, **the system shall** write the version over the draft as it stands, the Word edits already synced into it included, and sync the restored wording into the open Word file at once, as a change Clavia makes is synced (legal-template.r.in-word-mode-the-content-is-read-only-in-clavia); an edit still being made in Word lands on the restored draft after it. A restore while someone types in the draft in Clavia writes the version over the draft and shows the restored draft to everyone at once. Unlike Publish (legal-template-version.publish.r.word-changes-not-yet-back-stay-in-the-draft), a restore is not stopped.

```rule
id: legal-template.restore-a-version.r.others-at-work-on-the-draft
ears: complex
uses: [legal-template.f.blocks, legal-template.f.editor-file, legal-template.r.in-word-mode-the-content-is-read-only-in-clavia]
cases: [same-time, changed-while-open, in-progress]
states: [legal-template.s.open-in-word]
level: edge
status: decided
decision: dec.2026-11-27.in-word-mode-clavias-controls-still-work-and-sync-live
questions: []
examples: [legal-template.restore-a-version.x.grace-is-in-word-when-v3-comes-back]
sources:
  - pm:request-2026-11-26-templates.md "**Restore this version** writes an old version's wording and fields back into the draft; it publishes nothing."
  - pm:request-2026-11-26-templates.md "they still work in Clavia and sync into the Word file live; only typing the wording happens in Word."
  - pm:request-2026-11-26-templates.md "Publish, Versions (view and restore), Share, Archive, Restore, Delete, Clone, Download, comments and the Details tab still work"
```

Hitansh Chandra first answered that a restore is stopped while someone is in Word, as Publish is
(q.legal-template-restore-a-version-while-others-work); his later answer of the same day, that
Restore this version still works in Word mode and syncs into the Word file live, replaces it
(dec.2026-11-27.in-word-mode-clavias-controls-still-work-and-sync-live).

#### legal-template.restore-a-version.r.a-restore-lands-whole-or-not-at-all · A restore lands whole, or not at all
**If** any write of a restore fails (the draft, the "The text changed since this was suggested" mark on a waiting suggestion, or the Activity line), **then the system shall** leave the draft, the suggestions and Activity as they were before and say the version was not restored.

```rule
id: legal-template.restore-a-version.r.a-restore-lands-whole-or-not-at-all
ears: unwanted
uses: [legal-template.f.blocks, legal-template.f.field-list, legal-template-suggestion.f.text-changed-since]
cases: [part-done, call-fails]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.restore-a-version.x.the-activity-line-cannot-be-written]
sources:
  - pm:request-2026-11-26-templates.md "**Restore this version** writes an old version's wording and fields back into the draft; it publishes nothing."
  - pm:answers.md "the writes land together or not at all: the draft, the suggestions and Activity stay as they were, and the person is told it did not go through"
```

## 3. Examples

```example
id: legal-template.restore-a-version.x.roger-restores-v3
rules: [legal-template.restore-a-version.r.who-may, legal-template.restore-a-version.r.writes-the-version-into-the-draft, legal-template.restore-a-version.r.not-on-an-archived-template]
case: happy path
states: [legal-template.s.published]
given:
  - "Mutual NDA (UK)" is Published at v4; v3, published on 5 Sep 2026 by Roger Bennett, had no non-solicitation clause and no field Notice address, which v4 and the draft have
when: Roger opens v3 from Versions ▸ and presses Restore this version
then:
  - the message says "v3 is restored into the draft."; the page shows the draft, without the non-solicitation clause and without Notice address
  - Activity's top line reads "You restored v3 into the draft"; Details reads "v5 · v4 published"
  - read back: Priya makes a draft with Use Template; it still has v4's non-solicitation clause; Versions ▸ lists v1 to v4 and the draft, and v3 and v4 read as before
proof: none
```

```example
id: legal-template.restore-a-version.x.old-msa-v2-has-no-restore
rules: [legal-template.restore-a-version.r.not-on-an-archived-template]
case: locked
states: [legal-template.s.archived]
given:
  - "Old MSA" is Archived with v1 to v3; Roger is a Legal Admin
when: Roger opens v2 from Versions ▸
then:
  - the band offers Back to latest only, and a restore Roger sends straight to the server is refused
proof: none
```

```example
id: legal-template.restore-a-version.x.grace-is-in-word-when-v3-comes-back
rules: [legal-template.restore-a-version.r.others-at-work-on-the-draft]
case: in-progress
states: [legal-template.s.open-in-word]
given:
  - the company edits templates in Word; Grace owns "Mutual NDA (UK)" and has it open in Word, where her change to clause 6 has synced into the draft
when: Roger, a Legal Admin, presses Restore this version on v3
then:
  - the draft holds v3's wording and fields, clause 6 included, and Grace's open Word file shows v3's wording at once, without her closing it
  - read back: Grace closes Word with no further edit; Roger reloads the page and the draft holds v3's wording, and the Activity reads "restored v3 into the draft"
proof: none
```

```example
id: legal-template.restore-a-version.x.the-activity-line-cannot-be-written
rules: [legal-template.restore-a-version.r.a-restore-lands-whole-or-not-at-all]
case: call-fails
states: [legal-template.s.published]
given:
  - "Mutual NDA (UK)" is Published at v4; Roger Bennett, a Legal Admin, is viewing v3; the server will fail the write of the Activity line
when: Roger presses Restore this version
then:
  - the draft is as it was before, Activity has no new line, and Roger is told the version was not restored
  - read back: Roger presses Back to latest and the draft is unchanged
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-template.restore-a-version~legal-template-version.l.template | legal-template-version.l.template | keep | every version, the restored one included, stays exactly as it was | legal-template-version.r.a-version-never-changes | decided | see legal-template-version.r.a-version-never-changes |
| legal-template.restore-a-version~legal-template-suggestion.l.template | legal-template-suggestion.l.template | keep | a waiting suggestion whose text the restore changed stays, marked "The text changed since this was suggested"; one whose text or field is gone is legal-template-suggestion.r.a-suggestion-whose-text-or-field-is-gone | legal-template-suggestion.r.a-suggestion-survives-a-change-to-its-text | decided | see legal-template-suggestion.r.a-suggestion-survives-a-change-to-its-text |
| legal-template.restore-a-version~legal-template-comment.l.template | legal-template-comment.l.template | keep | a thread whose words the restore took away stays, with nothing highlighted | legal-template-comment.r.a-thread-outlives-its-words | decided | see legal-template-comment.r.a-thread-outlives-its-words |

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| legal-template.restore-a-version~legal-template.s.open-in-word | legal-template.s.open-in-word | keep | the person in Word keeps working; the restored wording syncs into their open file at once, and what they type after lands on it | legal-template.restore-a-version.r.others-at-work-on-the-draft | decided | see legal-template.restore-a-version.r.others-at-work-on-the-draft |

**Word follows Intake.** Someone editing in Word during a restore is treated by Intake's rules for Word sessions ([legal-document.open-in-editor](../../part-4-requests/legal-document/open-in-editor.md), [legal-document.reclaim-as-version](../../part-4-requests/legal-document/reclaim-as-version.md)); once Intake revises them, so does this page.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-template.restore-a-version.k.same-time | same-time | legal-template.restore-a-version.r.others-at-work-on-the-draft |
| legal-template.restore-a-version.k.copy | copy | n/a: the version's wording and fields are written into the draft; the version itself is not copied as a record and stays as it was |
| legal-template.restore-a-version.k.outside | outside | n/a: the restore writes the draft inside the app; an open Word file takes the restored wording at once (legal-template.restore-a-version.r.others-at-work-on-the-draft), and a closed one when it is next opened |
| legal-template.restore-a-version.k.who-may | who-may | legal-template.restore-a-version.r.who-may |
| legal-template.restore-a-version.k.server-check | server-check | legal-template.r.the-server-checks-every-action |
| legal-template.restore-a-version.k.time | time | n/a: the restore takes effect at once, and its message has no Undo |
| legal-template.restore-a-version.k.changed-while-open | changed-while-open | legal-template.restore-a-version.r.others-at-work-on-the-draft |
| legal-template.restore-a-version.k.empty-input | empty-input | n/a: Restore this version takes no input; it acts on the version on show |
| legal-template.restore-a-version.k.deleted-link | deleted-link | legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends |
| legal-template.restore-a-version.k.read-cap | read-cap | n/a: the restore reads one version, the one on show; how many versions Versions ▸ lists is legal-template-version.r.how-many-versions-the-list-reads |
| legal-template.restore-a-version.k.locked | locked | legal-template.restore-a-version.r.not-on-an-archived-template |
| legal-template.restore-a-version.k.part-done | part-done | legal-template.restore-a-version.r.a-restore-lands-whole-or-not-at-all |
| legal-template.restore-a-version.k.call-fails | call-fails | legal-template.restore-a-version.r.a-restore-lands-whole-or-not-at-all |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-template.restore-a-version.t.restored-into-the-draft | screen.template-page.version-band-restore | v3 is restored into the draft. | v3's wording and fields replace the draft's; nothing is published, and documents are still drafted from the last published version until the next Publish (screen.template-page.publish) | legal-template.restore-a-version.r.writes-the-version-into-the-draft | n/a: no code yet |
| legal-template.restore-a-version.t.band | screen.template-page.version-band | Viewing v3 · 5 Sep 2026 · Roger Bennett · Back to latest · Restore this version | the older version is read only; Back to latest (screen.template-page.version-band-back) shows the draft again, and Restore this version, for the owner and Legal Admins only, writes it into the draft | legal-template.restore-a-version.r.who-may | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-template-restore-a-version-while-others-work
blocks: [legal-template.restore-a-version.r.others-at-work-on-the-draft, legal-template.restore-a-version~legal-template.s.open-in-word]
ask: A version is restored into the draft while someone else is typing in it or has it open in Word. What happens to their work?
options: [an open Word session's changes come into the draft first, then the version replaces the draft, and everyone sees the restored draft at once (recommended) | the restore is refused while anyone has the template open in Word | the Word session's changes are added on top of the restored version when it closes]
recommended: an open Word session's changes come into the draft first, then the version replaces the draft, and everyone sees the restored draft at once
default_if_no_answer: an open Word session's changes come into the draft first, then the version replaces the draft, and everyone sees the restored draft at once
door: two-way
level: edge
who: [product]
status: answered
answer: not the recommended option (option B): the restore is stopped while Word editing is still going on, Hitansh Chandra on 2026-11-27 - pm:answers.md "the restore is stopped with the same warning as Publish while someone has the template open in Word (Word editing is still going on), until they close Word"
```

Recommended because a restore is asked for on purpose, to go back to that wording, and bringing the
Word changes in first means no session writes over the restored draft after it.
