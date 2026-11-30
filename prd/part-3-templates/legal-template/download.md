---
id: legal-template.download
kind: action
thing: legal-template
verb: domain
title: Download a template as a .docx
feature: feat.template-word-and-download.scope.download
who_may: [actor.legal-admin, actor.lawyer, actor.requester]
started_from: [screen.templates-list.row-download, screen.template-page.download]
started_by: []
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: [legal-template-version]
ours: no-code-yet
status: draft
old_ids: []
---

# Download a template as a .docx

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-template-download.md](../../answers/legal-template-download.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Everyone who can see a template may pick **Download** in its row ⋯. Open in Word never runs it
(dec.2026-11-30.the-word-file-is-kept-in-clavia-and-editing-follows-the-toggle). In Clavia mode the template page's header
keeps a Download button of its own, for the same people (legal-template.download.r.the-header-download-in-clavia-mode). It
gives a **.docx** of the template, its placeholders in the template's style, with the message
"Downloading <name>.docx". The owner, Legal Admins and Editors get the draft; everyone else gets the
published version. Nothing is stored and nothing is written in Activity. This is the template itself,
with its blanks. Nothing of it is
built (`ours: no-code-yet`).

## 2. Rules

#### legal-template.download.r.who-may · Everyone who can see the template may download it
**The system shall** offer Download in the row ⋯ of every template the person may see, in any status, and refuse a download of a template they may not see.

```rule
id: legal-template.download.r.who-may
ears: ubiquitous
uses: [legal-template.c.may-see]
cases: [who-may]
states: [legal-template.s.draft, legal-template.s.published, legal-template.s.archived]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.download.x.nora-cannot-download-graces-draft, legal-template.download.x.priya-downloads-the-published-nda]
sources:
  - pm:request-2026-11-26-templates.md "3.2 Roles: Download · Everyone who can see it: the owner, Legal Admins and Editors get the draft; everyone else the published version"
  - pm:request-2026-11-26-templates.md "**Download** (section 11)."
```

#### legal-template.download.r.who-gets-which-version · The owner, Legal Admins and Editors get the draft; everyone else the published version
**When** a person downloads a template, **the system shall** give the owner, a Legal Admin or an Editor the draft as it stands, and everyone else, a Commenter included, the last published version.

```rule
id: legal-template.download.r.who-gets-which-version
ears: event
uses: [legal-template.f.owner, legal-template.f.shared-with, legal-template.c.may-manage, legal-template.c.may-suggest, legal-template-version.c.is-the-last-published]
cases: [who-may]
states: [legal-template.s.published]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.download.x.priya-downloads-the-published-nda, legal-template.download.x.matt-downloads-the-draft]
sources:
  - pm:request-2026-11-26-templates.md "The owner, Legal Admins and Editors get the draft; everyone else the published version."
```

A Commenter reads the draft on the page (legal-template.r.a-commenter-reads-the-draft-and-comments-in-clavia-only)
and still downloads the published version: the request gives the draft's file to those who may change
it or suggest. What a person gets when there is no published version for them is
legal-template.download.r.when-there-is-no-version-for-them.

#### legal-template.download.r.the-header-download-in-clavia-mode · In Clavia mode the header keeps a Download of its own, for everyone who may download
**While** the company edits templates in Clavia (legal-template.c.wording-is-edited-in-word is false), **the system shall** show a Download button of its own in the template page's header, with no Open in Word beside it, to everyone who may see the template, as the row's Download is (legal-template.download.r.who-may), a Commenter and a person who sees only the published version included, and give each the version legal-template.download.r.who-gets-which-version gives: the draft to the owner, a Legal Admin or an Editor, and the last published version to everyone else.

```rule
id: legal-template.download.r.the-header-download-in-clavia-mode
ears: state
uses: [legal-template.c.wording-is-edited-in-word, legal-template.c.may-see, legal-template.download.r.who-gets-which-version]
cases: [who-may]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-template-a-download-on-the-template-page-in-clavia-mode]
examples: [legal-template.download.x.ben-downloads-from-the-header]
sources:
  - pm:answers.md "the header keeps a Download button of its own in Clavia mode, for everyone who may see the template, a Commenter included, as the row's Download"
  - pm:request-2026-11-26-templates.md "Clavia mode: typed in Clavia, and Open in Word becomes Download."
  - pm:request-2026-11-26-templates.md "3.2 Roles: Download · Everyone who can see it: the owner, Legal Admins and Editors get the draft; everyone else the published version"
```

Open in Word is gone from Clavia mode since the PM's card of 30 Nov
(dec.2026-11-30.the-word-file-is-kept-in-clavia-and-editing-follows-the-toggle). Hitansh Chandra answered
q.legal-template-a-download-on-the-template-page-in-clavia-mode the same day: the header keeps a Download
button of its own in Clavia mode, shown to the same people as the row's Download, a Commenter included,
and giving each the version the row's Download gives (screen.template-page.download).

```example
id: legal-template.download.x.ben-downloads-from-the-header
rules: [legal-template.download.r.the-header-download-in-clavia-mode]
case: who-may
states: [legal-template.s.published]
given:
  - the company edits templates in Clavia; "Mutual NDA" is Published at v2 with a changed Notices clause in its draft; Ben is its Commenter and Nora its Editor
when: Ben, then Nora, press Download in the template page's header
then:
  - Ben's file holds v2, without the changed Notices clause; Nora's holds the draft, with it
  - read back: Ben opens his file in Word; it has v2's wording, no tracked changes and no comments, and the template's Activity has no new line
proof: none
```

#### legal-template.download.r.a-docx-with-placeholders-in-the-style · A .docx with the placeholders in the template's style
**When** a download is given, **the system shall** hand the person's browser a .docx named "<name>.docx", laid out as the template's Word file, with each placeholder in the template's placeholder style, show "Downloading <name>.docx", store nothing and write no Activity line.

```rule
id: legal-template.download.r.a-docx-with-placeholders-in-the-style
ears: event
uses: [legal-template.f.placeholder-style, legal-template.f.blocks, legal-template-version.f.wording, conv.messages.r.every-message-uses-the-one-message-area]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.download.x.priya-downloads-the-published-nda]
sources:
  - pm:request-2026-11-26-templates.md "From the row ⋯ (and Open in Word's fallback). A **.docx** with placeholders in the template's style."
  - pm:request-2026-11-26-templates.md "14. Messages: Download · "
  - pm:request-2026-11-26-templates.md "Downloading <name>.docx"
```

#### legal-template.download.r.what-a-download-holds · A download holds accepted text only
**When** a download is given, **the system shall** put in the file only the wording the person gets, with no waiting suggestion as a tracked change and no comment thread.

```rule
id: legal-template.download.r.what-a-download-holds
ears: event
uses: [legal-template.f.blocks, legal-template-suggestion.f.state]
cases: [outside-must-not-hold]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.download.x.priya-downloads-the-published-nda]
sources:
  - pm:request-2026-11-26-templates.md "From the row ⋯ (and Open in Word's fallback). A **.docx** with placeholders in the template's style."
  - pm:answers.md "everyone who can see the template may download it, a never-published one included; the file has the accepted text only, with no suggestions and no comments"
```

#### legal-template.download.r.when-there-is-no-version-for-them · A template never published is downloaded as its draft
**When** a person who gets the published version (a Commenter, or anyone who is not the owner, a Legal Admin or an Editor) downloads a template they may see that was never published, **the system shall** give them the draft's accepted wording, since there is no published version to give.

```rule
id: legal-template.download.r.when-there-is-no-version-for-them
ears: event
uses: [legal-template-version.c.is-the-last-published, legal-template.f.shared-with]
cases: [empty-input]
states: [legal-template.s.draft]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.download.x.lena-and-a-new-draft, legal-template.download.x.matt-downloads-the-draft]
sources:
  - pm:request-2026-11-26-templates.md "The owner, Legal Admins and Editors get the draft; everyone else the published version."
  - pm:answers.md "everyone who can see the template may download it, a never-published one included; the file has the accepted text only, with no suggestions and no comments"
  - pm:answers.md "yes they can download. No suggestions and comments"
```

## 3. Examples

```example
id: legal-template.download.x.nora-cannot-download-graces-draft
rules: [legal-template.download.r.who-may]
case: who-may
states: [legal-template.s.draft]
given:
  - Grace's Draft "SoW (US)" is shared with no one; Nora is a Legal Junior
when: Nora sends a download of it straight to the server
then:
  - it is refused and no file is given; "SoW (US)" is not in Nora's list to download from
proof: none
```

```example
id: legal-template.download.x.priya-downloads-the-published-nda
rules: [legal-template.download.r.who-may, legal-template.download.r.who-gets-which-version, legal-template.download.r.a-docx-with-placeholders-in-the-style, legal-template.download.r.what-a-download-holds]
case: happy path
states: [legal-template.s.published]
given:
  - "Mutual NDA (UK)" is Published at v4 with Curly braces; its draft has a new clause 9 and one waiting suggestion; Priya is Non-legal
when: Priya picks Download in its row ⋯
then:
  - the message says "Downloading Mutual NDA (UK).docx", and the file holds v4, with {Counterparty} where the blanks are and no clause 9
  - read back: Priya opens the downloaded file in Word; it has v4's wording, no tracked changes and no comments; the template's Activity has no new line
proof: none
```

```example
id: legal-template.download.x.matt-downloads-the-draft
rules: [legal-template.download.r.who-gets-which-version, legal-template.download.r.when-there-is-no-version-for-them]
case: who-may
states: [legal-template.s.published]
given:
  - Matt Rivera is an Editor of "Mutual NDA (UK)", whose draft has a new clause 9
when: Matt downloads it
then:
  - his file holds the draft, with clause 9
  - read back: Matt opens the file; clause 9 is there
proof: none
```

```example
id: legal-template.download.x.lena-and-a-new-draft
rules: [legal-template.download.r.when-there-is-no-version-for-them]
case: empty-input
states: [legal-template.s.draft]
given:
  - Lena is a Commenter on the Draft "DPA (EU)", never published
when: Lena picks Download in its row ⋯
then:
  - she gets "DPA (EU).docx", the draft's accepted wording with no suggestion and no comment
proof: none
```

## 4. Ripple
None: a download writes nothing and changes no link.

## 5. People part way through
None: a download leaves the template as it was; a person in Word goes on, and the file given is the
draft as it stands in Clavia.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-template.download.k.same-time | same-time | n/a: a download writes nothing, so two people downloading at once each get their own file |
| legal-template.download.k.copy | copy | n/a: the file goes to the person's own computer and is kept nowhere in the app |
| legal-template.download.k.outside | outside | n/a: the file goes only to the browser of the person who asked; nothing is sent to another system |
| legal-template.download.k.who-may | who-may | legal-template.download.r.who-may |
| legal-template.download.k.server-check | server-check | legal-template.r.the-server-checks-every-action |
| legal-template.download.k.time | time | n/a: the file is made from the template as it stands when Download is pressed |
| legal-template.download.k.changed-while-open | changed-while-open | n/a: the file is made at the press from what is stored then; a change made after it is not in the file |
| legal-template.download.k.empty-input | empty-input | legal-template.download.r.when-there-is-no-version-for-them |
| legal-template.download.k.deleted-link | deleted-link | legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends |
| legal-template.download.k.read-cap | read-cap | n/a: it reads one template and its one last published version |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-template.download.t.downloading | screen.templates-list.row-download | Downloading <name>.docx | a .docx of the draft (for the owner, Legal Admins and Editors) or of the last published version (for everyone else) goes to the browser; nothing is recorded | legal-template.download.r.who-gets-which-version | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-template-download-open-points
blocks: [legal-template.download.r.when-there-is-no-version-for-them, legal-template.download.r.what-a-download-holds]
ask: Download gives the owner, Legal Admins and Editors the draft and everyone else the published version. What does a person who gets the published version get from a template never published, and does a downloaded draft hold waiting suggestions or comments?
options: [Download is not offered to them until it is published; a download holds accepted text only, with no suggestions and no comments (recommended) | they get the draft | an Editor's download holds their own suggestions as tracked changes]
recommended: Download is not offered to them until it is published; a download holds accepted text only, with no suggestions and no comments
default_if_no_answer: Download is not offered to them until it is published; a download holds accepted text only, with no suggestions and no comments
door: two-way
level: edge
who: [product]
status: answered
answer: not the recommended option: everyone who can see it may download it, never-published included, Hitansh Chandra on 2026-11-27 - pm:answers.md "everyone who can see the template may download it, a never-published one included; the file has the accepted text only, with no suggestions and no comments"
```

```question
id: q.legal-template-a-download-on-the-template-page-in-clavia-mode
blocks: [legal-template.download.r.the-header-download-in-clavia-mode]
ask: In Clavia mode the template page's header used to show Download where Open in Word stands in Word mode. Hitansh Chandra said on 30 Nov that in Clavia mode there is no Open in Word button at all. Does the template page still offer Download in Clavia mode, and to whom?
options: [no Download on the template page in Clavia mode: Download stays in the list's row ⋯ only, for everyone who may see the template (recommended) | the header keeps a Download button of its own in Clavia mode, for everyone who may see the template, a Commenter included, as the row's Download | Download moves into Name ▾ on the template page, in both modes, for everyone who may see the template]
recommended: no Download on the template page in Clavia mode: Download stays in the list's row ⋯ only, for everyone who may see the template
default_if_no_answer: no Download on the template page in Clavia mode: Download stays in the list's row ⋯ only, for everyone who may see the template
door: two-way
level: edge
who: [product]
status: answered
answer: not the recommended option: the header keeps its own Download in Clavia mode, Hitansh Chandra on 2026-11-30 - pm:answers.md "the header keeps a Download button of its own in Clavia mode, for everyone who may see the template, a Commenter included, as the row's Download"
```

Recommended because it reads "there is no Open in Word button at all" (pm:answers.md "Edit in Clavia: edited in Clavia's own Word editor, and there is no Open in Word button at all.") as the header having no button in that place, and the row ⋯'s Download already gives everyone who may see the template their copy. A screen control only: it stores nothing, so it is two-way.
