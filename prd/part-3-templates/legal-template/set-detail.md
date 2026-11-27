---
id: legal-template.set-detail
kind: action
thing: legal-template
verb: update
title: Change a template's type, jurisdiction or language in Details
feature: feat.template-page.scope.details
who_may: [actor.legal-admin, actor.lawyer, actor.requester]
started_from: [screen.template-page.detail-type-option, screen.template-page.detail-jurisdiction-option, screen.template-page.detail-language-option]
started_by: [legal-template.edit-with-chat]
touches: []
writes_fields: [legal-template.f.type, legal-template.f.jurisdiction, legal-template.f.language, legal-template.f.last-updated]
writes_history: [kind.legal-template-activity.detail-changed]
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: []
---

# Change a template's type, jurisdiction or language in Details

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-template-set-detail.md](../../answers/legal-template-set-detail.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
The Details tab of the template page lists Type, Jurisdiction, Language, Owner, Status, Version,
Created and Last updated. Clavia sets Type, Language and Jurisdiction when it makes a template
(conv.template-drafting.r.how-the-type-is-set, conv.template-drafting.r.how-the-language-is-set,
conv.template-drafting.r.how-the-jurisdiction-is-set); anyone who can edit changes them later here. The
owner and Legal Admins pick a value from a searchable list and it saves at once, with an Activity line;
an Editor's pick is a suggestion. Owner is read only for everyone
(legal-template.r.the-owner-never-changes); Status offers the allowed changes, which are Archive and
Restore (legal-template.archive, legal-template.restore); Version, Created and Last updated are worked
out (legal-template.r.the-version-detail, legal-template.r.dates-on-the-template-page). Nothing of it is
built (`ours: no-code-yet`).


**Word mode:** it works here too (legal-template.r.in-word-mode-only-typing-moves-to-word).
## 2. Rules

#### legal-template.set-detail.r.who-may · Who changes the type, jurisdiction and language
**The system shall** let the owner and Legal Admins change Type, Jurisdiction and Language directly, take an Editor's change of any of them as a suggestion, and show them read only to a Commenter and everyone else.

```rule
id: legal-template.set-detail.r.who-may
ears: ubiquitous
uses: [legal-template.c.may-change, legal-template.c.may-suggest, legal-template.c.is-read-only-for-the-person, legal-template.f.owner, legal-template.f.shared-with]
cases: [who-may]
states: [legal-template.s.draft, legal-template.s.published]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.set-detail.x.lena-reads-details, legal-template.set-detail.x.roger-sets-germany]
sources:
  - pm:request-2026-11-26-templates.md "9.6 Details tab: Type · The owner, Legal Admins (Editors: as a suggestion) · Searchable list of the company's contract types"
  - pm:request-2026-11-26-templates.md "Anyone who can edit changes these later in the template's Details tab."
```

The server refuses a change from anyone else (legal-template.r.the-server-checks-every-action).

#### legal-template.set-detail.r.the-type-list-is-the-contract-types · Type offers the contract types, searchable
**When** a person who may change the template opens Type, in Details, **the system shall** offer a searchable list of the company's contract types, the same list the Repository uses (legal-template.r.the-type-is-one-of-the-contract-types), with the current one marked.

```rule
id: legal-template.set-detail.r.the-type-list-is-the-contract-types
ears: event
uses: [legal-template.f.type, kind.legal-repository-type.other]
cases: []
states: []
status: decided
decision: dec.2026-11-26.templates-use-the-contract-types
questions: []
examples: [legal-template.set-detail.x.nora-finds-dpa]
sources:
  - pm:request-2026-11-26-templates.md "9.6 Details tab: Type · The owner, Legal Admins (Editors: as a suggestion) · Searchable list of the company's contract types"
```

#### legal-template.set-detail.r.jurisdiction-list-with-flags-and-regions · Jurisdiction offers a searchable list with flags, regions included
**When** a person who may change the template opens the Jurisdiction row, **the system shall** offer a searchable list of jurisdictions, each with its flag, regions included (such as a US state or the EU), with the current one marked.

```rule
id: legal-template.set-detail.r.jurisdiction-list-with-flags-and-regions
ears: event
uses: [legal-template.f.jurisdiction]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.set-detail.x.roger-sets-germany]
sources:
  - pm:request-2026-11-26-templates.md "9.6 Details tab: Jurisdiction · Same · Searchable list with flags, regions included"
```

#### legal-template.set-detail.r.the-language-list · Language offers a searchable list of languages
**When** a person who may change the template opens the Language row, **the system shall** offer a searchable list of languages, with the current one marked.

```rule
id: legal-template.set-detail.r.the-language-list
ears: event
uses: [legal-template.f.language]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.set-detail.x.matt-suggests-german]
sources:
  - pm:request-2026-11-26-templates.md "9.6 Details tab: Language · Same · Searchable list of languages"
```

Picking another language than the wording is in changes only the detail here. The asks that translate,
make a bilingual template or only change the label belong to Edit with Chat (legal-template.edit-with-chat).

#### legal-template.set-detail.r.a-detail-saves-at-once-and-writes-activity · A detail saves at once and writes an Activity line
**When** the owner or a Legal Admin picks a value in the Type, Jurisdiction or Language row, **the system shall** save it at once, with no Save button, write the Activity line "changed <detail> to <value>", move Last updated, and leave the owner, the status, the share list and the conversation as they were.

```rule
id: legal-template.set-detail.r.a-detail-saves-at-once-and-writes-activity
ears: event
uses: [legal-template.f.type, legal-template.f.jurisdiction, legal-template.f.language, legal-template.f.last-updated, legal-template.f.owner, legal-template.f.status, legal-template.f.shared-with, legal-template.f.conversation]
cases: []
states: [legal-template.s.draft, legal-template.s.published]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.set-detail.x.roger-sets-germany]
sources:
  - pm:request-2026-11-26-templates.md "Each change saves at once and writes an Activity line."
  - pm:request-2026-11-26-templates.md "changed <detail> to <value>"
  - pm:request-2026-11-26-templates.md "Every save moves Last updated."
```

A detail changed on a Published template goes into the draft and waits there like the wording, since a
version holds the details too (legal-template-version.f.details, dec.2026-11-27.a-version-holds-the-details-too);
it is the detail the next Publish carries.

#### legal-template.set-detail.r.an-editors-change-is-a-suggestion · An Editor's detail change is a suggestion
**When** an Editor picks a value in the Type, Jurisdiction or Language row, **the system shall** make it a suggested change of theirs (legal-template-suggestion.create), leave the detail as it was, and write no "changed" Activity line until it is accepted.

```rule
id: legal-template.set-detail.r.an-editors-change-is-a-suggestion
ears: event
uses: [legal-template.c.may-suggest, legal-template-suggestion.create, legal-template-suggestion.create.r.every-editor-change-is-a-suggestion]
cases: []
states: [legal-template.s.draft, legal-template.s.published]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.set-detail.x.matt-suggests-german]
sources:
  - pm:request-2026-11-26-templates.md "9.6 Details tab: Type · The owner, Legal Admins (Editors: as a suggestion) · Searchable list of the company's contract types"
  - pm:request-2026-11-26-templates.md "Suggestions to fields and details are suggestions too"
```

#### legal-template.set-detail.r.read-only-details-take-no-change · Details take no change while the template is read only
**If** the template is Archived, or an older version is on show, **then the system shall** show Details read only, for everyone, and refuse a change that arrives anyway.

```rule
id: legal-template.set-detail.r.read-only-details-take-no-change
ears: unwanted
uses: [legal-template.c.is-read-only, legal-template.restore]
cases: [locked]
states: [legal-template.s.archived]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.set-detail.x.old-msa-details-are-read-only, legal-template.set-detail.x.roger-sets-germany]
sources:
  - pm:request-2026-11-26-templates.md "Fields, Details and Activity are read only while an older version is on show."
  - pm:request-2026-11-26-templates.md "An archived template is read only, offered nowhere (Intake, Use Template), and keeps its versions, comments and activity."
```

#### legal-template.set-detail.r.two-changes-at-once-and-a-cleared-detail · Two changes at once, and a detail cleared
**When** two people change the same detail at the same moment, **the system shall** keep the later one and write both Activity lines; a person may clear Jurisdiction or Language back to blank, which writes "changed <detail> to" blank, and Type can never be cleared, only changed.

```rule
id: legal-template.set-detail.r.two-changes-at-once-and-a-cleared-detail
ears: event
uses: [legal-template.f.jurisdiction, legal-template.f.language, legal-template.f.type]
cases: [same-time, empty-input]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.set-detail.x.grace-and-roger-set-the-law]
sources:
  - pm:request-2026-11-26-templates.md "Each change saves at once and writes an Activity line."
  - pm:answers.md "the later change is kept and both Activity lines are written; Jurisdiction and Language can be cleared, Type cannot"
```

## 3. Examples

```example
id: legal-template.set-detail.x.lena-reads-details
rules: [legal-template.set-detail.r.who-may]
case: who-may
states: [legal-template.s.draft]
given:
  - Lena is a Commenter on the Draft "DPA (EU)"
when: Lena opens Details
then:
  - Type, Jurisdiction and Language show their values with no list to open, and Owner, Status, Version, Created and Last updated read only
  - a change Lena sends straight to the server is refused
proof: none
```

```example
id: legal-template.set-detail.x.roger-sets-germany
rules: [legal-template.set-detail.r.who-may, legal-template.set-detail.r.jurisdiction-list-with-flags-and-regions, legal-template.set-detail.r.a-detail-saves-at-once-and-writes-activity, legal-template.set-detail.r.read-only-details-take-no-change]
case: happy path
states: [legal-template.s.published]
given:
  - "Vendor MSA" is Published with Jurisdiction England and Wales, last updated 24 Sep; Roger Bennett is a Legal Admin
when: on 4 Nov at 14:05 Roger opens Jurisdiction, types "ger" and picks Germany, shown with its flag
then:
  - it saves at once; Activity's top line reads "You changed Jurisdiction to Germany"
  - nothing else of the template changes, its owner and its status included
  - read back: Roger reloads the list grouped by Jurisdiction; "Vendor MSA" sits under Germany and reads Last updated "Today, 14:05"
proof: none
```

```example
id: legal-template.set-detail.x.nora-finds-dpa
rules: [legal-template.set-detail.r.the-type-list-is-the-contract-types]
case: happy path
states: [legal-template.s.draft]
given:
  - Nora owns the Draft "Processor terms", whose Type is Other
when: Nora opens Type, types "dp" and picks the one match
then:
  - the list offered the seven contract types and Other; "dp" left DPA only
  - read back: Nora reloads the page; its Type is DPA, and the list's Type filter counts it under DPA
proof: none
```

```example
id: legal-template.set-detail.x.matt-suggests-german
rules: [legal-template.set-detail.r.an-editors-change-is-a-suggestion, legal-template.set-detail.r.the-language-list]
case: happy path
states: [legal-template.s.draft]
given:
  - Matt Rivera is an Editor of "DPA (EU)", whose Language is English
when: Matt opens Language, searches "germ" and picks German
then:
  - Language still reads English; Matt's suggestion to make it German waits for Roger
  - read back: Roger reopens Details and sees Matt's suggested German on Language; Activity has no "changed Language" line
proof: none
```

```example
id: legal-template.set-detail.x.old-msa-details-are-read-only
rules: [legal-template.set-detail.r.read-only-details-take-no-change]
case: locked
states: [legal-template.s.archived]
given:
  - "Old MSA" is Archived; Roger is a Legal Admin
when: Roger opens Details
then:
  - Type, Jurisdiction and Language open no list; Status offers only Restore's choice, Draft
  - a Type change Roger sends straight to the server is refused
proof: none
```

```example
id: legal-template.set-detail.x.grace-and-roger-set-the-law
rules: [legal-template.set-detail.r.two-changes-at-once-and-a-cleared-detail]
case: same-time
states: [legal-template.s.draft]
given:
  - Grace owns "SoW (US)" with Jurisdiction New York; Roger is a Legal Admin
when: in the same second Grace picks California and Roger picks Delaware, which lands second
then:
  - Jurisdiction reads Delaware, and Activity has both lines
  - read back: Grace reloads Details; it reads Delaware
proof: none
```

## 4. Ripple
None: a detail is a value on the template's own row, and no other record holds a link a detail change
touches. A request that picks a template by its type, jurisdiction and language reads them when it is
made (legal-request.legal-intake-update-draft.r.submit-with-ai-picks-the-template-that-fits).

## 5. People part way through
None: Details are not in the Word file, so a person in Word is not part way through a detail change,
and no other wait state of a template holds them.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-template.set-detail.k.same-time | same-time | legal-template.set-detail.r.two-changes-at-once-and-a-cleared-detail |
| legal-template.set-detail.k.copy | copy | n/a: a detail change copies nothing; a clone copies the details (legal-template.clone) |
| legal-template.set-detail.k.outside | outside | n/a: the change saves inside the app and is sent nowhere |
| legal-template.set-detail.k.who-may | who-may | legal-template.set-detail.r.who-may |
| legal-template.set-detail.k.server-check | server-check | legal-template.r.the-server-checks-every-action |
| legal-template.set-detail.k.time | time | n/a: it saves at once; nothing depends on a date |
| legal-template.set-detail.k.changed-while-open | changed-while-open | legal-template.set-detail.r.two-changes-at-once-and-a-cleared-detail |
| legal-template.set-detail.k.empty-input | empty-input | legal-template.set-detail.r.two-changes-at-once-and-a-cleared-detail |
| legal-template.set-detail.k.deleted-link | deleted-link | legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends |
| legal-template.set-detail.k.locked | locked | legal-template.set-detail.r.read-only-details-take-no-change |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-template.set-detail.t.activity-line | screen.template-page.detail-type-option | changed <detail> to <value> | the Activity line written for every detail the owner or a Legal Admin changes; an Editor's pick writes no such line until it is accepted | legal-template.set-detail.r.a-detail-saves-at-once-and-writes-activity | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-template-set-detail-open-points
blocks: [legal-template.set-detail.r.two-changes-at-once-and-a-cleared-detail]
ask: Two people change one detail at the same moment; and a person wants to clear Jurisdiction or Language back to blank. What happens?
options: [the later change is kept and both Activity lines are written; Jurisdiction and Language can be cleared, Type cannot (recommended) | the later change is refused as stale | no detail can be cleared once it has a value]
recommended: the later change is kept and both Activity lines are written; Jurisdiction and Language can be cleared, Type cannot
default_if_no_answer: the later change is kept and both Activity lines are written; Jurisdiction and Language can be cleared, Type cannot
door: two-way
level: edge
who: [product]
status: answered
answer: the recommended option, Hitansh Chandra on 2026-11-27 - pm:answers.md "the later change is kept and both Activity lines are written; Jurisdiction and Language can be cleared, Type cannot"
```

Recommended because Clavia itself leaves Jurisdiction and Language blank when it is unsure
(conv.template-drafting.r.never-writes-a-detail-it-is-unsure-of), and Type is never blank: it is Other
when nothing fits (legal-template.f.type).
