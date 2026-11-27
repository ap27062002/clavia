---
id: legal-template.open-in-editor
kind: action
thing: legal-template
verb: domain
title: Open a template in Word, in Editing or Reviewing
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
status: draft
old_ids: []
---

# Open a template in Word, in Editing or Reviewing

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-template-open-in-editor.md](../../answers/legal-template-open-in-editor.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
**Open in Word** in the template page header works as in Intake: through the company's one SharePoint
connection, the template's Word file is made once, in the one shared library folder, and reused; it
opens in Word in a new tab. The owner and Legal Admins open it in **Editing**; an Editor opens it in
**Reviewing**, so every change they make is a tracked, suggested change; a Commenter is not offered it.
While it is open in Word the template page follows the changes, and when the Word session closes its
changes come back into the **draft**, with no version (legal-template.reclaim-into-the-draft). With no
editor connected, it falls back to a download. Each open in Word writes "opened in Word" in Activity; a fallback to a download writes none (legal-template.open-in-editor.r.the-fallback-writes-no-activity-line).

The Word half is under dec.2026-11-26.word-edits-go-into-the-draft: Word sessions no longer make
versions, the way Intake has worked since 5 Nov
(legal-document.reclaim-as-version.r.a-session-close-makes-no-version), while the one shared
library folder of the older 31 Oct decision stays. Google Docs is gone for
templates: the one connection is SharePoint's (kind.legal-template-editor). Nothing of it is built
(`ours: no-code-yet`): today the button downloads a file in the browser
(legal-template.conflict.open-in-word-is-a-download).

**Word follows Intake.** Every Word case of a template, this page's open and fallback first, follows Intake's Word rules ([legal-document.open-in-editor](../../part-4-requests/legal-document/open-in-editor.md), [legal-document.reclaim-as-version](../../part-4-requests/legal-document/reclaim-as-version.md)) and will follow Intake's update to them, expected in 2-3 days, as Hitansh Chandra said on 2026-11-27: pm:request-2026-11-26-templates.md "For all wrod related cases, we shiuld follow the way things are bing done in Intake".

## 2. Rules

#### legal-template.open-in-editor.r.who-may-and-in-which-mode · Who opens it in Word, and in which mode
**The system shall** offer Open in Word to the template's owner and Legal Admins, who open it in Editing and change the draft directly, and to Editors, who open it in Reviewing so every change is a tracked, suggested change; it shall not offer it to a Commenter or to anyone else, and the server refuses an open from them.

```rule
id: legal-template.open-in-editor.r.who-may-and-in-which-mode
ears: ubiquitous
uses: [legal-template.c.may-change, legal-template.c.may-suggest, legal-template.c.is-read-only-for-the-person, legal-template.f.owner, legal-template.f.shared-with]
cases: [who-may]
states: [legal-template.s.draft, legal-template.s.published]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.open-in-editor.x.three-people-press-open-in-word, legal-template.open-in-editor.x.grace-opens-the-nda-first]
sources:
  - pm:request-2026-11-26-templates.md "**Owner and Legal Admins** open it in **Editing**; **Editors** in **Reviewing**, so every change is a tracked, suggested change; **Commenters** are not offered it."
  - pm:request-2026-11-26-templates.md "3.2 Roles: Open in Word · The owner and Legal Admins (Editing), Editors (Reviewing). Not Commenters"
  - pm:request-2026-11-26-templates.md "B1.7 Who changes the template directly, and who only suggests: **Commenter** · Reads; no changes · Cannot open it in Word · Yes, in Clavia only"
```

#### legal-template.open-in-editor.r.as-in-intake-through-the-one-sharepoint-connection · Open in Word goes through the company's one SharePoint connection, as in Intake
**When** a person who may opens the template in Word, **the system shall** sign in to SharePoint through the company's one connection, the same one Intake's documents use, open the template's Word file in Word in a new tab, and write the Activity line "opened in Word".

```rule
id: legal-template.open-in-editor.r.as-in-intake-through-the-one-sharepoint-connection
ears: event
uses: [legal-template.f.editor-file, legal-document.open-in-editor.r.word-sync-signs-in-through-one-workspace-connection]
cases: [outside]
states: [legal-template.s.open-in-word]
status: decided
decision: dec.2026-11-26.word-edits-go-into-the-draft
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
status: decided
decision: dec.2026-11-26.word-edits-go-into-the-draft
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
status: decided
decision: dec.2026-11-26.word-edits-go-into-the-draft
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
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.open-in-editor.x.roger-watches-grace-in-word]
sources:
  - pm:request-2026-11-26-templates.md "while it is open in Word the page in Clavia follows the changes"
```

An Editor's changes in Reviewing show on the page as their suggestions, to those who may see them
(legal-template-suggestion.r.who-sees-the-marks).

#### legal-template.open-in-editor.r.no-editor-connected-falls-back-to-download · With no editor connected, Open in Word falls back to a download
**When** the company has no SharePoint connection, **the system shall** run the template's download in place of Open in Word (legal-template.download), and make no library folder and no Word file.

```rule
id: legal-template.open-in-editor.r.no-editor-connected-falls-back-to-download
ears: event
uses: [legal-template.download, legal-intake-settings.f.template-library-folder]
cases: [outside]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.open-in-editor.x.no-sharepoint-downloads]
sources:
  - pm:request-2026-11-26-templates.md "With no editor connected, it falls back to a download."
  - pm:request-2026-11-26-templates.md "From the row ⋯ (and Open in Word's fallback). A **.docx** with placeholders in the template's style."
```

#### legal-template.open-in-editor.r.the-fallback-writes-no-activity-line · A fallback to a download writes no "opened in Word"
**When** Open in Word falls back to a download because no editor is connected, **the system shall** write no "opened in Word" line in Activity, since nothing was opened in Word and a download writes no Activity line, as Intake's Open in Word falls back to a plain download that writes no history (legal-document.open-in-editor.r.no-editor-connected-falls-back-to-download).

```rule
id: legal-template.open-in-editor.r.the-fallback-writes-no-activity-line
ears: event
uses: [legal-template.open-in-editor.r.no-editor-connected-falls-back-to-download, legal-template.download]
cases: [outside]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.open-in-editor.x.no-sharepoint-downloads]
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
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.open-in-editor.x.old-msa-has-no-open-in-word, legal-template.open-in-editor.x.grace-opens-the-nda-first]
sources:
  - pm:request-2026-11-26-templates.md "An archived template is read only, offered nowhere (Intake, Use Template), and keeps its versions, comments and activity."
  - pm:answers.md "open in word always opens the latest version"
  - pm:answers.md "Open in Word opens the template's latest draft, never an archived template's read-only copy or an older version"
```

#### legal-template.open-in-editor.r.whose-marks-the-word-file-holds · Whose suggestions the one Word file holds
**When** an Editor opens the template in Reviewing, **the system shall** open the one Word file holding the draft without anyone's waiting suggestions, and bring each Editor's tracked changes back as that Editor's suggestions when the session closes, so each Editor sees only their own suggestions (legal-template-suggestion.r.who-sees-the-marks). How the one shared file keeps two Editors who are in it at once from seeing each other's tracked changes the request does not settle: q.legal-template-two-editors-in-the-one-word-file.

```rule
id: legal-template.open-in-editor.r.whose-marks-the-word-file-holds
ears: event
uses: [legal-template.f.editor-file, legal-template-suggestion.f.author, legal-template-suggestion.r.who-sees-the-marks]
cases: [same-time, outside-must-not-hold]
states: [legal-template.s.open-in-word]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-template-two-editors-in-the-one-word-file]
examples: [legal-template.open-in-editor.x.matt-and-ana-review-in-word]
sources:
  - pm:request-2026-11-26-templates.md "**Who sees them:** the owner and Legal Admins see every suggested change; each Editor sees their own; other Editors and Commenters see the template without them."
  - pm:request-2026-11-26-templates.md "the template's Word file is made once and reused"
  - pm:answers.md "the shared file holds the draft without suggestions, and Editors' tracked changes come back as their suggestions"
```

#### legal-template.open-in-editor.r.who-may · Only a legal admin may open a template in an editor
```rule
id: legal-template.open-in-editor.r.who-may
ears: ubiquitous
uses: []
cases: [who-may]
states: []
status: removed
decision: dec.2026-10-27.pm-is-the-reference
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
rules: [legal-template.open-in-editor.r.who-may-and-in-which-mode]
case: who-may
states: [legal-template.s.draft]
given:
  - Grace owns the Draft "Mutual NDA"; Matt Rivera is its Editor; Lena is its Commenter
when: each opens the template page
then:
  - Grace's Open in Word opens the file in Editing; Matt's opens it in Reviewing
  - Lena's header has no Open in Word, and an open Lena sends straight to the server is refused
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
id: legal-template.open-in-editor.x.no-sharepoint-downloads
rules: [legal-template.open-in-editor.r.no-editor-connected-falls-back-to-download, legal-template.open-in-editor.r.the-fallback-writes-no-activity-line]
case: outside
states: [legal-template.s.draft]
given:
  - the company has no SharePoint connection
when: Grace presses Open in Word on "Mutual NDA"
then:
  - "Mutual NDA.docx" downloads with "Downloading Mutual NDA.docx", and Word is not opened from Clavia
  - read back: the settings row still has no library folder, and the template still has no Word file
  - Activity has no new "opened in Word" line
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
  - Matt Rivera and Ana are both Editors of "DPA (EU)"; Matt has 2 waiting suggestions from Clavia
when: Ana opens it in Word in Reviewing while Matt is not in Word
then:
  - Ana's Word file shows the draft without Matt's 2 suggestions
  - read back: when Ana's session closes, her tracked changes show on the page as Ana's suggestions, and Matt still sees only his own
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
| legal-template.open-in-editor.k.who-may | who-may | legal-template.open-in-editor.r.who-may-and-in-which-mode |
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
| legal-template.open-in-editor.t.menu-item | screen.template-page.open-in-word | Open in Word | opens the template's one Word file in Word, in Editing for the owner and Legal Admins and in Reviewing for an Editor; with no SharePoint connected it downloads a .docx instead | legal-template.open-in-editor.r.who-may-and-in-which-mode | no: today it downloads a file in the browser for everyone (legal-template.conflict.open-in-word-is-a-download) |

## 8. Open questions

```question
id: q.legal-template-two-editors-in-the-one-word-file
blocks: [legal-template.open-in-editor.r.whose-marks-the-word-file-holds]
ask: The template has one Word file, made once and reused, holding the draft without suggestions, and each Editor sees only their own suggestions. Word shows every tracked change in a file to everyone in it. When a second Editor opens the template in Word while the first is still in it, how is each kept from seeing the other's tracked changes?
options: [one Editor in Word at a time: while one Editor has it open, a second Editor's Open in Word says <name> is reviewing it in Word, and the second may suggest in Clavia meanwhile (recommended) | the second Editor gets a Word file of their own for that session, made from the draft, and both come back as each one's suggestions | both work in the one file and see each other's tracked changes while both are in it, an exception to who sees the suggestions]
recommended: one Editor in Word at a time: while one Editor has it open, a second Editor's Open in Word says <name> is reviewing it in Word, and the second may suggest in Clavia meanwhile
default_if_no_answer: one Editor in Word at a time: while one Editor has it open, a second Editor's Open in Word says <name> is reviewing it in Word, and the second may suggest in Clavia meanwhile
door: two-way
level: edge
who: [product, engineering]
status: open
answer: none
```

Recommended because it keeps both the one reused file and the rule that each Editor sees only their
own suggestions; a file per Editor breaks "made once and reused", and a shared session breaks who
sees the marks.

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
