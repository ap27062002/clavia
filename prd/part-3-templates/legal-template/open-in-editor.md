---
id: legal-template.open-in-editor
kind: action
thing: legal-template
verb: domain
title: Open a template in Word
feature: feat.template-word-and-download.scope.open-in-word
who_may: [actor.legal-admin, actor.lawyer, actor.requester]
started_from: [screen.template-page.open-in-word]
started_by: []
touches: [legal-template.l.editor-session-users]
writes_fields: [legal-template.f.editor-file, legal-intake-settings.f.template-library-folder]
writes_history: [kind.legal-template-activity.opened-in-word]
edits_kinds: [kind.legal-template-editor]
reads: [legal-intake-settings]
ours: no-code-yet
status: removed
old_ids: [legal-template.open-in-editor.r.no-editor-connected-falls-back-to-download -> legal-template.open-in-editor.r.with-no-sharepoint-open-in-word-asks-to-sign-in, legal-template.open-in-editor.x.no-sharepoint-downloads -> legal-template.open-in-editor.x.no-sharepoint-asks-to-sign-in, legal-template.open-in-editor.x.clavia-mode-offers-download -> legal-template.open-in-editor.x.clavia-mode-has-no-open-in-word, legal-template.open-in-editor.x.matt-cannot-accept-in-word -> legal-template.open-in-editor.x.matt-accepts-in-word, legal-template.open-in-editor.x.a-suggestion-made-in-clavia-reaches-the-open-file -> legal-template.open-in-editor.x.a-tracked-change-reaches-clavia-live]
---

# Open a template in Word

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-template-open-in-editor.md](../../answers/legal-template-open-in-editor.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
**Removed on 2026-12-03** (dec.2026-12-03.templates-have-no-open-in-word): templates have no Open in Word.
A template is edited only in Clavia, in Clavia's own .docx editor on the template page or by asking Clavia
in its chat (legal-template.r.wording-changes-in-clavia-only). Open in Word is gone from the template page, for every role and in every state. No Word file is made in
SharePoint for a template, and no Word session is opened or followed. Download stays (legal-template.download).
Open in Word on a request's documents in Intake is not changed. Nothing of it was built. What follows is the
action as it was.

**Open in Word** is offered only while the company edits templates in Word
(legal-template.open-in-editor.r.open-in-word-follows-the-edit-mode); in Clavia mode there is no Open in
Word button at all (dec.2026-11-30.the-word-file-is-kept-in-clavia-and-editing-follows-the-toggle). In Word mode it works as in Intake: through the company's one SharePoint
connection, the template's Word file is made once, in the one shared library folder, and reused; it
opens in Word in a new tab. The owner, Legal Admins and Editors open it, and each changes the draft
directly (dec.2026-11-27.editors-edit-the-draft-directly); Clavia sets no Editing or Reviewing mode for
anyone. A change made with Word's own Track changes on waits as a suggestion; whatever Word lets a person
do in the file, switching tracking or accepting a tracked change, counts (dec.2026-11-27.word-is-trusted-as-it-is).
A Commenter sees the template in Clavia only: Open in Word is hidden from them
(dec.2026-11-27.a-commenter-sees-the-template-in-clavia-only). While it is open in Word the template
page follows the changes, and when the Word session closes its changes come back into the **draft**,
with no version (legal-template.reclaim-into-the-draft). With no
SharePoint connected, Open in Word never falls back to a download: it nudges the person to sign in to SharePoint (legal-template.open-in-editor.r.with-no-sharepoint-open-in-word-asks-to-sign-in). Each open in Word writes "opened in Word" in Activity. The template's Word file is kept in Clavia with or without SharePoint (legal-template.f.blocks).

The Word half is under dec.2026-11-26.word-edits-go-into-the-draft: Word sessions no longer make
versions, the way Intake has worked since 5 Nov
(legal-document.reclaim-as-version.r.a-session-close-makes-no-version), while the one shared
library folder of the older 31 Oct decision stays. Google Docs is gone for
templates: the one connection is SharePoint's (kind.legal-template-editor). Nothing of it is built
(`ours: no-code-yet`): today the button downloads a file in the browser
(legal-template.conflict.open-in-word-is-a-download).

**Word follows Intake.** Every Word case of a template, this page's open first, follows Intake's Word rules ([legal-document.open-in-editor](../../part-4-requests/legal-document/open-in-editor.md), [legal-document.reclaim-as-version](../../part-4-requests/legal-document/reclaim-as-version.md)) and will follow Intake's update to them, expected in 2-3 days, as Hitansh Chandra said on 2026-11-27: pm:request-2026-11-26-templates.md "For all wrod related cases, we shiuld follow the way things are bing done in Intake".

## 2. Rules

#### legal-template.open-in-editor.r.who-may-and-in-which-mode · Who opens it in Word
**While** the company edits templates in Word, **the system shall** offer Open in Word to the template's owner, Legal Admins and Editors, open the one Word file for each of them as Word opens it, with no Editing or Reviewing mode set by Clavia, and take each one's changes into the draft directly, a change Word tracked as a suggestion (legal-template-suggestion.create.r.a-tracked-change-is-a-suggestion).

```rule
id: legal-template.open-in-editor.r.who-may-and-in-which-mode
ears: state
uses: [legal-template.c.wording-is-edited-in-word, legal-template.c.may-change, legal-template.f.owner, legal-template.f.shared-with]
cases: [who-may]
states: [legal-template.s.draft, legal-template.s.published]
status: removed
decision: dec.2026-12-03.templates-have-no-open-in-word
questions: []
examples: [legal-template.open-in-editor.x.three-people-press-open-in-word, legal-template.open-in-editor.x.grace-opens-the-nda-first]
sources:
  - pm:request-2026-11-26-templates.md "Lets change the permissions of Editor, they would be able to edit in word as well as Clavia."
  - pm:request-2026-11-26-templates.md "Editors edit the draft directly in both places, like the owner and Legal Admins"
  - pm:request-2026-11-26-templates.md "Trust Word as it is"
```

The request opened the owner and Legal Admins in Editing and Editors in Reviewing
(pm:request-2026-11-26-templates.md "3.2 Roles: Open in Word · The owner and Legal Admins (Editing), Editors (Reviewing). Not Commenters");
the Editing and Reviewing split ended on 27 Nov.

#### legal-template.open-in-editor.r.a-commenter-is-not-offered-open-in-word · Open in Word is hidden from a Commenter
**The system shall** not show Open in Word, nor a disabled one, to a Commenter or to anyone else who may not change the template, and shall refuse on the server an open in Word they send anyway, so a Commenter sees the template in Clavia only.

```rule
id: legal-template.open-in-editor.r.a-commenter-is-not-offered-open-in-word
ears: ubiquitous
uses: [legal-template.c.is-read-only-for-the-person, legal-template.c.may-change, legal-template.f.shared-with]
cases: [who-may, server-check]
states: []
level: edge
status: removed
decision: dec.2026-12-03.templates-have-no-open-in-word
questions: []
examples: [legal-template.open-in-editor.x.three-people-press-open-in-word]
sources:
  - pm:request-2026-11-26-templates.md "The commenter would only be able to see in Clavia, with open in word either not visible or staying disabled."
  - pm:request-2026-11-26-templates.md "B1.7 Who changes the template directly, and who only suggests: **Commenter** · Reads; no changes · Cannot open it in Word · Yes, in Clavia only"
```

Hidden is this book's pick of the PM's two ways (dec.2026-11-27.a-commenter-sees-the-template-in-clavia-only).
Nobody, Commenter or not, sees the button in Clavia mode
(legal-template.open-in-editor.r.open-in-word-follows-the-edit-mode).

#### legal-template.open-in-editor.r.open-in-word-follows-the-edit-mode · Open in Word in Word mode, no Open in Word button at all in Clavia mode
**While** the company edits templates in Word (legal-template.c.wording-is-edited-in-word), **the system shall** offer Open in Word as legal-template.open-in-editor.r.who-may-and-in-which-mode and legal-template.open-in-editor.r.a-commenter-is-not-offered-open-in-word say; **while** it edits them in Clavia, **the system shall** show no Open in Word button at all, for anyone, open no Word session, and refuse on the server an open in Word that arrives anyway.

```rule
id: legal-template.open-in-editor.r.open-in-word-follows-the-edit-mode
ears: state
uses: [legal-template.c.wording-is-edited-in-word, legal-intake-settings.f.template-edit-mode]
cases: [locked, server-check]
states: []
status: removed
decision: dec.2026-12-03.templates-have-no-open-in-word
questions: []
examples: [legal-template.open-in-editor.x.clavia-mode-has-no-open-in-word, legal-template.open-in-editor.x.three-people-press-open-in-word]
sources:
  - pm:request-2026-11-26-templates.md "in settings we would have the option to either edit in word or in Clavia. Both can never be done, so that solves a few problem."
  - pm:answers.md "Edit in Clavia: edited in Clavia's own Word editor, and there is no Open in Word button at all."
```

```example
id: legal-template.open-in-editor.x.clavia-mode-has-no-open-in-word
rules: [legal-template.open-in-editor.r.open-in-word-follows-the-edit-mode]
case: locked
states: [legal-template.s.published]
given:
  - Roger owns "Mutual NDA (UK)"
when: Roger opens its page, and then sends an open in Word straight to the server
then:
  - the header shows no Open in Word button; the open sent to the server is refused, no Word session opens and Activity has no "opened in Word"
  - read back: Roger reloads; the template is not open in Word for anyone
proof: none
```

#### legal-template.open-in-editor.r.as-in-intake-through-the-one-sharepoint-connection · Open in Word goes through the company's one SharePoint connection, as in Intake
**When** a person who may opens the template in Word, **the system shall** sign in to SharePoint through the company's one connection, the same one Intake's documents use, open the template's Word file in Word in a new tab, and write the Activity line "opened in Word".

```rule
id: legal-template.open-in-editor.r.as-in-intake-through-the-one-sharepoint-connection
ears: event
uses: [legal-template.f.editor-file, legal-document.open-in-editor.r.word-sync-signs-in-through-one-workspace-connection]
cases: [outside]
states: [legal-template.s.open-in-word]
status: removed
decision: dec.2026-12-03.templates-have-no-open-in-word
questions: []
examples: [legal-template.open-in-editor.x.grace-opens-the-nda-first]
sources:
  - pm:request-2026-11-26-templates.md "Works **as in Intake**: through the company's one SharePoint connection, the template's Word file is made once and reused"
  - pm:request-2026-11-26-templates.md "Writes "
  - pm:request-2026-11-26-templates.md "opened in Word"
```

A sign-in that has run out pauses every Word session, templates and documents alike, as in Intake
(legal-document.open-in-editor.r.an-expired-sign-in-pauses-every-session).

#### legal-template.open-in-editor.r.the-library-folder-is-made-once · The one shared library folder is made once and reused by every template
**When** a template is opened in Word and the company has no library folder yet, **the system shall** make one on the SharePoint the one connection reaches, keep it on the settings row, and reuse it for every template after.

```rule
id: legal-template.open-in-editor.r.the-library-folder-is-made-once
ears: event
uses: [legal-intake-settings.f.template-library-folder]
cases: []
states: []
status: removed
decision: dec.2026-12-03.templates-have-no-open-in-word
questions: []
examples: [legal-template.open-in-editor.x.grace-opens-the-nda-first]
sources:
  - pm:request-2026-11-26-templates.md "the shared library folder for the Word files stays."
  - pm:answers.md "one shared library folder, one file per template"
```

#### legal-template.open-in-editor.r.a-templates-file-is-made-once · A template's Word file is made once, from the draft, and reused
**When** a template with no Word file yet is opened in Word, **the system shall** make its file in the library folder from the draft as it stands, with its placeholders in the template's style, and reuse that same file on every later open, by anyone.

```rule
id: legal-template.open-in-editor.r.a-templates-file-is-made-once
ears: event
uses: [legal-template.f.editor-file, legal-template.f.blocks, legal-template.f.placeholder-style]
cases: [same-time]
states: []
status: removed
decision: dec.2026-12-03.templates-have-no-open-in-word
questions: []
examples: [legal-template.open-in-editor.x.grace-opens-the-nda-first, legal-template.open-in-editor.x.roger-joins-graces-file]
sources:
  - pm:request-2026-11-26-templates.md "Works **as in Intake**: through the company's one SharePoint connection, the template's Word file is made once and reused"
  - pm:request-2026-11-26-templates.md "the choice restyles every placeholder in the template, in Word files and in documents drafted from it."
```

#### legal-template.open-in-editor.r.the-page-follows-word · While it is open in Word, the page follows the changes
**While** someone has the template open in Word, **the system shall** have the template page in Clavia follow the changes made there, without a reload, for everyone who has the page open, as the request page does for a document (legal-document.open-in-editor.r.the-page-re-reads-while-word-has-the-file).

```rule
id: legal-template.open-in-editor.r.the-page-follows-word
ears: state
uses: [legal-template.f.editor-file, legal-template.f.blocks]
cases: [changed-while-open]
states: [legal-template.s.open-in-word]
status: removed
decision: dec.2026-12-03.templates-have-no-open-in-word
questions: []
examples: [legal-template.open-in-editor.x.roger-watches-grace-in-word]
sources:
  - pm:request-2026-11-26-templates.md "while it is open in Word the page in Clavia follows the changes"
```

A change made in Word with Track changes on shows on the page as its author's suggestion, to everyone
who can see the draft (legal-template-suggestion.r.who-sees-the-marks); every other change shows in the
draft as it is made.

#### legal-template.open-in-editor.r.with-no-sharepoint-open-in-word-asks-to-sign-in · With no SharePoint connected, Open in Word asks the person to sign in to SharePoint
**When** a person who may presses Open in Word while the company edits templates in Word and SharePoint is not connected, **the system shall** nudge the person to sign in to SharePoint, never download the template in its place nor open it in Clavia's own editor, make no library folder, and write no "opened in Word" line, since nothing opened in Word; the template's Word file stays kept in Clavia (legal-template.f.blocks).

```rule
id: legal-template.open-in-editor.r.with-no-sharepoint-open-in-word-asks-to-sign-in
ears: event
uses: [legal-template.c.wording-is-edited-in-word, legal-intake-settings.f.template-library-folder, legal-template.f.blocks]
cases: [outside]
states: []
status: removed
decision: dec.2026-12-03.templates-have-no-open-in-word
questions: []
examples: [legal-template.open-in-editor.x.no-sharepoint-asks-to-sign-in]
sources:
  - pm:answers.md "Edit in Word: edited in Word; Open in Word always opens Word, and if SharePoint is not connected the person is nudged to sign in to SharePoint."
  - pm:answers.md "The Word file is always kept in Clavia: every template starts from a Word file imported into Clavia, so Clavia always has its own copy, with or without SharePoint."
```

Until 30 Nov this rule was legal-template.open-in-editor.r.no-editor-connected-falls-back-to-download: with no
editor connected, Open in Word downloaded the template (pm:request-2026-11-26-templates.md "With no editor connected, it falls back to a download.").
The fallback went with the PM's card of 30 Nov (dec.2026-11-30.the-word-file-is-kept-in-clavia-and-editing-follows-the-toggle).

#### legal-template.open-in-editor.r.the-fallback-writes-no-activity-line · A fallback to a download writes no "opened in Word"
**When** Open in Word falls back to a download because no editor is connected, **the system shall** write no "opened in Word" line in Activity, since nothing was opened in Word and a download writes no Activity line, as Intake's Open in Word falls back to a plain download that writes no history (legal-document.open-in-editor.r.no-editor-connected-falls-back-to-download).

**Removed on 2026-11-30:** Open in Word no longer falls back to a download (dec.2026-11-30.the-word-file-is-kept-in-clavia-and-editing-follows-the-toggle); with no SharePoint it asks the person to sign in (legal-template.open-in-editor.r.with-no-sharepoint-open-in-word-asks-to-sign-in), which writes no Activity line. The rule is kept for the record.

```rule
id: legal-template.open-in-editor.r.the-fallback-writes-no-activity-line
ears: event
uses: [legal-template.download]
cases: []
states: []
level: edge
status: removed
decision: dec.2026-12-03.templates-have-no-open-in-word
questions: []
examples: []
sources:
  - pm:request-2026-11-26-templates.md "For all wrod related cases, we shiuld follow the way things are bing done in Intake"
  - pm:request-2026-11-26-templates.md "opened in Word"
  - pm:request-2026-11-26-templates.md "With no editor connected, it falls back to a download."
  - pm:request-2026-11-26-templates.md "From the row ⋯ (and Open in Word's fallback). A **.docx** with placeholders in the template's style."
```

#### legal-template.open-in-editor.r.not-for-a-read-only-template · No Open in Word while the template is read only
**If** the template is Archived, or an older version is on show, **then the system shall** offer no Open in Word, and Download stays the way to take a copy; Open in Word always opens the template's latest draft, never an Archived template's read-only copy or an older version.

```rule
id: legal-template.open-in-editor.r.not-for-a-read-only-template
ears: unwanted
uses: [legal-template.c.is-read-only, legal-template.download]
cases: [locked]
states: [legal-template.s.archived]
level: edge
status: removed
decision: dec.2026-12-03.templates-have-no-open-in-word
questions: []
examples: [legal-template.open-in-editor.x.old-msa-has-no-open-in-word, legal-template.open-in-editor.x.grace-opens-the-nda-first]
sources:
  - pm:request-2026-11-26-templates.md "An archived template is read only, offered nowhere (Intake, Use Template), and keeps its versions, comments and activity."
  - pm:answers.md "open in word always opens the latest version"
  - pm:answers.md "Open in Word opens the template's latest draft, never an archived template's read-only copy or an older version"
```

#### legal-template.open-in-editor.r.whose-marks-the-word-file-holds · The one Word file shows every tracked change, as Word does
**When** someone opens the template in Word, **the system shall** open the one Word file holding the draft with every waiting suggestion in it as a tracked change, each under its author's name, so everyone in the file, two people in it at once among them, sees every tracked change, as Word does; **while** the file is open, **the system shall** bring each change made there back at once, a change made with Track changes on as its author's suggestion and every other change into the draft, where everyone who can see the draft sees it in Clavia too (legal-template-suggestion.r.who-sees-the-marks). How a tracked change is settled in Word is legal-template.open-in-editor.r.accept-or-reject-in-word.

```rule
id: legal-template.open-in-editor.r.whose-marks-the-word-file-holds
ears: event
uses: [legal-template.f.editor-file, legal-template-suggestion.f.author, legal-template-suggestion.r.who-sees-the-marks]
cases: [same-time, outside-must-not-hold, in-progress]
states: [legal-template.s.open-in-word]
level: edge
status: removed
decision: dec.2026-12-03.templates-have-no-open-in-word
questions: []
examples: [legal-template.open-in-editor.x.matt-and-ana-review-in-word, legal-template.open-in-editor.x.a-tracked-change-reaches-clavia-live]
sources:
  - pm:request-2026-11-26-templates.md "the template's Word file is made once and reused"
  - pm:answers.md "In both places let it behave the way Word does (everyone in the Word file sees every tracked change, as Word does, and in Clavia too every suggested change is shown to everyone who can see the draft)"
  - pm:request-2026-11-26-templates.md "the file shows every waiting suggestion as a tracked change"
  - pm:request-2026-11-26-templates.md "suggested changes then come only from Word's own tracked changes when someone turns them on"
```

Hitansh Chandra's earlier answer had the shared file hold the draft without anyone's waiting
suggestions (q.legal-template-open-in-word-open-points); his later answer of 2026-11-27 replaces that
part (dec.2026-11-27.the-word-file-holds-every-waiting-suggestion). Since the same day Editors are
not opened in Reviewing, so a change in Word is tracked only when someone has Track changes on
(dec.2026-11-27.editors-edit-the-draft-directly).

#### legal-template.open-in-editor.r.accept-or-reject-in-word · In Word, whatever Word lets a person do counts
**The system shall** take as final whatever Word allows a person to do in the template's Word file, whoever they are, the owner, a Legal Admin or an Editor: Track changes on or off is theirs to set, an edit with tracking off lands in the draft, and an accept or a reject done in Word settles that suggestion in Clavia at once, writing the Activity line the mark's own Accept or Reject writes (legal-template-suggestion.accept, legal-template-suggestion.reject); Clavia forces no Reviewing mode and undoes nothing Word allowed.

```rule
id: legal-template.open-in-editor.r.accept-or-reject-in-word
ears: ubiquitous
uses: [legal-template-suggestion.f.state, legal-template.c.may-change, legal-template.f.editor-file]
cases: [who-may, in-progress]
states: [legal-template.s.open-in-word, legal-template-suggestion.s.waiting]
level: edge
status: removed
decision: dec.2026-12-03.templates-have-no-open-in-word
questions: []
examples: [legal-template.open-in-editor.x.roger-accepts-matts-change-in-word, legal-template.open-in-editor.x.matt-accepts-in-word]
sources:
  - pm:request-2026-11-26-templates.md "Trust Word as it is"
  - pm:request-2026-11-26-templates.md "the file shows every waiting suggestion as a tracked change"
```

The earlier answer let only the owner or a Legal Admin settle a tracked change in Word, "Editors
cannot" (dec.2026-11-27.the-word-file-holds-every-waiting-suggestion); asked about an Editor in Word
switching off tracking or accepting, the PM chose to trust Word (dec.2026-11-27.word-is-trusted-as-it-is).
In Clavia, accept and reject stay with the owner and Legal Admins
(legal-template-suggestion.accept.r.only-the-owner-and-legal-admins-settle).

#### legal-template.open-in-editor.r.who-may · Only a legal admin may open a template in an editor
```rule
id: legal-template.open-in-editor.r.who-may
ears: ubiquitous
uses: []
cases: [who-may]
states: []
status: removed
decision: dec.2026-12-03.templates-have-no-open-in-word
questions: []
examples: []
sources:
  - pm:answers.md "a legal admin approves a template by making it live"
```

Removed on 2026-11-26: the owner, Legal Admins and Editors open it now, each in their own mode
(legal-template.open-in-editor.r.who-may-and-in-which-mode).

## 3. Examples

```example
id: legal-template.open-in-editor.x.three-people-press-open-in-word
rules: [legal-template.open-in-editor.r.who-may-and-in-which-mode, legal-template.open-in-editor.r.open-in-word-follows-the-edit-mode, legal-template.open-in-editor.r.a-commenter-is-not-offered-open-in-word]
case: who-may
states: [legal-template.s.draft]
given:
  - the company edits templates in Word; Grace owns the Draft "Mutual NDA"; Matt Rivera is its Editor; Lena is its Commenter
when: each opens the template page
then:
  - Grace's Open in Word and Matt's each open the one Word file, as Word opens it, with no Reviewing mode set for Matt
  - Lena's header shows no Open in Word, not even greyed out, and an open Lena sends straight to the server is refused
  - read back: Matt changes clause 3 in Word with Track changes off; Grace reloads the page and clause 3 reads as Matt wrote it, with no mark
proof: none
```

```example
id: legal-template.open-in-editor.x.grace-opens-the-nda-first
rules: [legal-template.open-in-editor.r.who-may-and-in-which-mode, legal-template.open-in-editor.r.as-in-intake-through-the-one-sharepoint-connection, legal-template.open-in-editor.r.the-library-folder-is-made-once, legal-template.open-in-editor.r.a-templates-file-is-made-once, legal-template.open-in-editor.r.not-for-a-read-only-template]
case: happy path
states: [legal-template.s.draft]
given:
  - the company's SharePoint is connected; no template has ever been opened in Word; "Mutual NDA" uses Square brackets
when: Grace presses Open in Word on "Mutual NDA"
then:
  - the library folder is made and kept on the settings row, the template's file is made in it from the draft, and Word opens it in a new tab, in Editing
  - read back: Grace goes back to Clavia; Activity's top line reads "You opened in Word", and the SharePoint library folder holds one file for "Mutual NDA", its blanks in square brackets
proof: none
```

```example
id: legal-template.open-in-editor.x.roger-joins-graces-file
rules: [legal-template.open-in-editor.r.a-templates-file-is-made-once]
case: same-time
states: [legal-template.s.open-in-word, kind.legal-template-editor.sharepoint]
given:
  - Grace has "Mutual NDA" open in Word
when: Roger Bennett, a Legal Admin, presses Open in Word on it, twice in quick succession
then:
  - Roger opens the same file Grace has open, once, not a second copy
  - read back: the library folder still holds one file for "Mutual NDA"
proof: none
```

```example
id: legal-template.open-in-editor.x.roger-watches-grace-in-word
rules: [legal-template.open-in-editor.r.the-page-follows-word]
case: changed-while-open
states: [legal-template.s.open-in-word]
given:
  - Grace has "Mutual NDA" open in Word; Roger has its template page open in Clavia
when: Grace rewrites clause 5 in Word
then:
  - Roger's page shows the new clause 5 without a reload
  - read back: Roger reloads the page after Grace's session closes; clause 5 reads as Grace wrote it, and the draft, not a new version, holds it
proof: none
```

```example
id: legal-template.open-in-editor.x.no-sharepoint-asks-to-sign-in
rules: [legal-template.open-in-editor.r.with-no-sharepoint-open-in-word-asks-to-sign-in]
case: outside
states: [legal-template.s.draft]
given:
  - the company edits templates in Word, and its SharePoint connection has dropped; Grace owns "Mutual NDA"
when: Grace presses Open in Word on "Mutual NDA"
then:
  - she is nudged to sign in to SharePoint; nothing downloads, Word does not open, and the wording stays read only in Clavia
  - read back: Grace reloads the page; nothing new is in the library folder, the template's Word file is still kept in Clavia, and Activity has no new "opened in Word" line
proof: none
```

```example
id: legal-template.open-in-editor.x.old-msa-has-no-open-in-word
rules: [legal-template.open-in-editor.r.not-for-a-read-only-template]
case: locked
states: [legal-template.s.archived]
given:
  - "Old MSA" is Archived; Roger is a Legal Admin
when: Roger opens its template page, and then opens v2 of "Vendor MSA" from Versions ▸
then:
  - neither shows Open in Word; Download stays in the row ⋯
proof: none
```

```example
id: legal-template.open-in-editor.x.matt-and-ana-review-in-word
rules: [legal-template.open-in-editor.r.whose-marks-the-word-file-holds]
case: same-time
states: [legal-template.s.open-in-word]
given:
  - Matt Rivera and Ana are both Editors of "DPA (EU)"; 2 tracked changes of Matt's wait as suggestions
when: Ana opens it in Word while Matt is in it too, turns Track changes on and adds one change
then:
  - Ana's Word file shows Matt's 2 suggestions as tracked changes, and Matt sees Ana's change in it, as Word shows them
  - read back: Ana's change shows on the page as Ana's suggestion at once, and Matt, Ana and the owner each see all 3
proof: none
```

```example
id: legal-template.open-in-editor.x.a-tracked-change-reaches-clavia-live
rules: [legal-template.open-in-editor.r.whose-marks-the-word-file-holds]
case: in-progress
states: [legal-template.s.open-in-word]
given:
  - the company edits templates in Word; Roger Bennett owns "DPA (EU)" and has its page open in Clavia; Matt Rivera, its Editor, has it open in Word with Track changes on
when: Matt adds a sub-processor sentence to clause 8, then turns Track changes off and fixes a typo in clause 2
then:
  - Roger's page shows the clause 8 sentence as Matt's suggestion and the clause 2 fix in the draft, without a reload
  - read back: Roger reloads the template page; the clause 8 mark is there, Activity reads "Matt Rivera suggested a change", and clause 2 reads as fixed
proof: none
```

```example
id: legal-template.open-in-editor.x.roger-accepts-matts-change-in-word
rules: [legal-template.open-in-editor.r.accept-or-reject-in-word]
case: in-progress
states: [legal-template.s.open-in-word, legal-template-suggestion.s.waiting]
given:
  - Roger Bennett owns "DPA (EU)"; Matt Rivera's "sub-processors are listed in Annex 3" waits as his suggestion
when: Roger opens it in Word in Editing and accepts that tracked change there
then:
  - the suggestion is Accepted in Clavia at once, its words are in the draft, and its mark is gone for everyone
  - the Activity reads "Roger Bennett accepted Matt Rivera's change to Annex 3", as an accept from the mark writes
  - read back: Roger closes Word and reloads the page; the draft holds the Annex 3 words and no suggestion waits on them
proof: none
```

```example
id: legal-template.open-in-editor.x.matt-accepts-in-word
rules: [legal-template.open-in-editor.r.accept-or-reject-in-word]
case: who-may
states: [legal-template.s.open-in-word, legal-template-suggestion.s.waiting]
given:
  - Matt Rivera, an Editor of "DPA (EU)", has it open in Word, where Ana's waiting suggestion shows as a tracked change
when: Matt accepts Ana's tracked change in Word, as Word lets him
then:
  - the suggestion is Accepted in Clavia at once, its words are in the draft, and Activity reads "Matt Rivera accepted Ana's change to Annex 3"
  - read back: Roger opens the page; no mark is left on Annex 3, and the draft holds Ana's words
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-template.open-in-editor~legal-template.l.editor-session-users | legal-template.l.editor-session-users | keep | the person who opens it is added to who has the file open; the platform user is unchanged | legal-template.open-in-editor.r.as-in-intake-through-the-one-sharepoint-connection | decided | see legal-template.open-in-editor.r.as-in-intake-through-the-one-sharepoint-connection |

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| legal-template.open-in-editor~kind.legal-template-editor.sharepoint | kind.legal-template-editor.sharepoint | keep | the person is taken straight into the one file in Word, in a new tab; others already in it go on, in the same file | legal-template.open-in-editor.r.a-templates-file-is-made-once | decided | see legal-template.open-in-editor.r.a-templates-file-is-made-once |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-template.open-in-editor.k.same-time | same-time | legal-template.open-in-editor.x.roger-joins-graces-file |
| legal-template.open-in-editor.k.copy | copy | n/a: opening makes no copy of the template; its one Word file is made once and reused, and a clone has none until it is opened (legal-template.clone) |
| legal-template.open-in-editor.k.outside | outside | legal-template.open-in-editor.r.as-in-intake-through-the-one-sharepoint-connection |
| legal-template.open-in-editor.k.who-may | who-may | legal-template.open-in-editor.r.a-commenter-is-not-offered-open-in-word |
| legal-template.open-in-editor.k.server-check | server-check | legal-template.r.the-server-checks-every-action |
| legal-template.open-in-editor.k.time | time | n/a: the open takes effect at once; when a session counts as closed is legal-template.reclaim-into-the-draft |
| legal-template.open-in-editor.k.part-done | part-done | q.legal-template-open-in-editor-folder-made-then-file-fails |
| legal-template.open-in-editor.k.call-fails | call-fails | q.legal-template-open-in-editor-folder-made-then-file-fails |
| legal-template.open-in-editor.k.changed-while-open | changed-while-open | legal-template.open-in-editor.r.the-page-follows-word |
| legal-template.open-in-editor.k.input-while-busy | input-while-busy | legal-template.open-in-editor.x.roger-joins-graces-file |
| legal-template.open-in-editor.k.empty-input | empty-input | n/a: Open in Word takes no input; a template with empty wording opens as an empty file |
| legal-template.open-in-editor.k.deleted-link | deleted-link | legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends |
| legal-template.open-in-editor.k.read-cap | read-cap | n/a: it reads the one settings row for the library folder; it lists no rows |
| legal-template.open-in-editor.k.outside-value | outside-value | n/a: the SharePoint site and the library folder come from the company's one connection and its settings row (legal-intake-settings.f.template-library-folder); the file is named after the template, and nothing is fixed on every install |
| legal-template.open-in-editor.k.outside-must-not-hold | outside-must-not-hold | legal-template.open-in-editor.r.whose-marks-the-word-file-holds |
| legal-template.open-in-editor.k.read-when-run | read-when-run | legal-template.reclaim-into-the-draft.r.a-closed-session-goes-into-the-draft |
| legal-template.open-in-editor.k.locked | locked | legal-template.open-in-editor.r.not-for-a-read-only-template |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-template.open-in-editor.t.menu-item | screen.template-page.open-in-word | Open in Word | opens the template's one Word file in Word, as Word opens it, for the owner, Legal Admins and Editors, who each change the draft directly; hidden from a Commenter; offered only while the company edits templates in Word, and in Clavia mode there is no Open in Word button at all; with no SharePoint connected it nudges the person to sign in to SharePoint and never downloads in its place (dec.2026-11-30.the-word-file-is-kept-in-clavia-and-editing-follows-the-toggle) | legal-template.open-in-editor.r.who-may-and-in-which-mode | no: today it downloads a file in the browser for everyone (legal-template.conflict.open-in-word-is-a-download) |

## 8. Open questions

```question
id: q.legal-template-two-editors-in-the-one-word-file
blocks: [legal-template.open-in-editor.r.whose-marks-the-word-file-holds, legal-template.open-in-editor.r.accept-or-reject-in-word]
ask: The template has one Word file, made once and reused, holding the draft without suggestions, and each Editor sees only their own suggestions. Word shows every tracked change in a file to everyone in it. When a second Editor opens the template in Word while the first is still in it, how is each kept from seeing the other's tracked changes?
options: [one Editor in Word at a time: while one Editor has it open, a second Editor's Open in Word says <name> is reviewing it in Word, and the second may suggest in Clavia meanwhile (recommended) | the second Editor gets a Word file of their own for that session, made from the draft, and both come back as each one's suggestions | both work in the one file and see each other's tracked changes while both are in it, an exception to who sees the suggestions]
recommended: one Editor in Word at a time: while one Editor has it open, a second Editor's Open in Word says <name> is reviewing it in Word, and the second may suggest in Clavia meanwhile
default_if_no_answer: not the recommended option: as Word does, in both places, Hitansh Chandra on 2026-11-27 - pm:answers.md "In both places let it behave the way Word does (everyone in the Word file sees every tracked change, as Word does, and in Clavia too every suggested change is shown to everyone who can see the draft)"
door: two-way
level: edge
who: [product, engineering]
status: answered
answer: not the recommended option: as Word does, in both places, and with Editors no longer in Reviewing nor kept from each other's marks, Hitansh Chandra on 2026-11-27 - pm:answers.md "In both places let it behave the way Word does (everyone in the Word file sees every tracked change, as Word does, and in Clavia too every suggested change is shown to everyone who can see the draft)", then pm:request-2026-11-26-templates.md "Editors edit the draft directly in both places, like the owner and Legal Admins" and pm:request-2026-11-26-templates.md "Trust Word as it is". Two Editors share the one file and see each other's tracked changes, as Word shows them. Carried by dec.2026-11-27.word-is-trusted-as-it-is
```

Recommended because it kept both the one reused file and the rule that each Editor saw only their
own suggestions. Both premises are gone: every suggestion is seen by everyone who sees the draft, and
an Editor changes the draft directly, so the PM's answer, Word's way, holds.

```question
id: q.legal-template-open-in-word-open-points
blocks: [legal-template.open-in-editor.r.not-for-a-read-only-template, legal-template.open-in-editor.r.whose-marks-the-word-file-holds]
ask: Two things the request does not say about Open in Word. Is it offered on an Archived template or an older version on show? And the one Word file is shared, while each Editor sees only their own suggestions: whose marks does the file hold?
options: [not offered while read only, Download stays; the file holds the draft without anyone's waiting suggestions, each Editor's tracked changes come back as their suggestions, and two Editors in it at once see each other's while both are in (recommended) | offered read only in Word on an Archived template | each Editor gets a Word copy of their own, so no Editor ever sees another's marks]
recommended: not offered while read only, Download stays; the file holds the draft without anyone's waiting suggestions, each Editor's tracked changes come back as their suggestions, and two Editors in it at once see each other's while both are in
default_if_no_answer: not offered while read only, Download stays; the file holds the draft without anyone's waiting suggestions, each Editor's tracked changes come back as their suggestions, and two Editors in it at once see each other's while both are in
door: two-way
level: edge
who: [product, engineering]
status: answered
answer: the recommended option, with Open in Word always opening the latest draft, Hitansh Chandra on 2026-11-27 - pm:answers.md "Open in Word opens the template's latest draft, never an archived template's read-only copy or an older version"
```

Recommended because the request keeps one Word file per template, and Word shows the tracked changes
of everyone in a file; the third option keeps the marks apart at the cost of a file per Editor.

```question
id: q.legal-template-open-in-editor-folder-made-then-file-fails
blocks: [legal-template.open-in-editor.k.part-done]
ask: Opening a template can write two things in one run: the shared library folder, when this is the workspace's first ever template open, and the template's own editor-file. If the folder is made but creating the file inside it then fails, is the half-made folder kept for the next attempt to reuse, or rolled back? legal-document.open-in-editor asked the same question of its own per-request folder and left it to the developers.
options: [keep the folder and retry only the file; the folder is harmless on its own and every later template needs it anyway (recommended); roll back the folder too, so a failed open leaves no trace; the developers' own judgement, the same answer the document side of this question was given]
recommended: keep the folder and retry only the file; the folder is harmless on its own and every later template needs it anyway
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: the developers' call — pm:answers.md "developers' call", the same answer the document side of this question was given. Not the recommended option. This book asserts neither target: whether a half-made folder is kept or rolled back is for whoever writes legal-template.open-in-editor to record from the real write's own behaviour
```

```question
id: q.legal-template-open-in-word-fallback-activity
blocks: [legal-template.open-in-editor.r.the-fallback-writes-no-activity-line]
ask: Open in Word writes "opened in Word" in Activity, and with no editor connected it falls back to a download, which writes no Activity line. What does a fallback write?
options: [nothing: no Word was opened, and a download writes no line (recommended) | "opened in Word", as every press of Open in Word | a new line, "downloaded <name>.docx"]
recommended: nothing: no Word was opened, and a download writes no line
default_if_no_answer: nothing: no Word was opened, and a download writes no line
door: two-way
level: edge
who: [product]
status: answered
answer: the recommended option, as Intake does it, Hitansh Chandra on 2026-11-27 - pm:request-2026-11-26-templates.md "For all wrod related cases, we shiuld follow the way things are bing done in Intake", and, asked on this question, pm:request-2026-11-26-templates.md "Lets ignore section 12 of Part A, because that part specifically belongs to Intake part of the PRD". Intake's no-editor fallback is a plain download that writes no history, so a template's fallback writes no opened in Word line
```

Recommended because Activity's events list has "opened in Word" and no download line, and a line
saying the template was opened in Word would be untrue.
