---
id: book.answer-legal-template-open-in-editor
kind: generated
title: What happens when someone does this: Open a template in Word
status: generated
---

# What happens when: Open a template in Word

Action `legal-template.open-in-editor`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-3-templates/legal-template/open-in-editor.md](../part-3-templates/legal-template/open-in-editor.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`), Requester (`actor.requester`).
- **Started from:** the opened in Word kind on Template activity events; the SharePoint Word kind on Legal template editor kinds; the Edit in Word kind on Where templates are edited.
- **Where the code starts it:** `screen.template-page.open-in-word`.
- **Its own rules:** 13 (13 removed).
- **Linked things it reaches:** 1 rows. **People part way through:** 1 rows.
- **At a glance:** legal-template.l.editor-session-users → keep; people in kind.legal-template-editor.sharepoint → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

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

**Word follows Intake.** Every Word case of a template, this page's open first, follows Intake's Word rules ([legal-document.open-in-editor](../part-4-requests/legal-document/open-in-editor.md), [legal-document.reclaim-as-version](../part-4-requests/legal-document/reclaim-as-version.md)) and will follow Intake's update to them, expected in 2-3 days, as Hitansh Chandra said on 2026-11-27: pm:request-2026-11-26-templates.md "For all wrod related cases, we shiuld follow the way things are bing done in Intake".

(from [part-3-templates/legal-template/open-in-editor.md](../part-3-templates/legal-template/open-in-editor.md))

## 2. Rules it follows

#### legal-template.open-in-editor.r.who-may-and-in-which-mode · Who opens it in Word
**While** the company edits templates in Word, **the system shall** offer Open in Word to the template's owner, Legal Admins and Editors, open the one Word file for each of them as Word opens it, with no Editing or Reviewing mode set by Clavia, and take each one's changes into the draft directly, a change Word tracked as a suggestion (legal-template-suggestion.create.r.a-tracked-change-is-a-suggestion).
- Status: removed.
- Uses the test [legal-template.c.wording-is-edited-in-word](../part-3-templates/legal-template/00-about.md) (the content is edited in Word (removed)): never: removed under dec.2026-12-03.templates-have-no-open-in-word; there is no edit mode and a template is edited only in Clavia (legal-template.r.wording-changes-in-clavia-only, which dec.2026-11-27.editors-edit-the-draft-directly set before). Before: the company's template edit mode (legal-intake-settings.f.template-edit-mode) is `word`. Then the template's content in Clavia, its wording, fields, placeholders, placeholder style and suggestions, is read only, for the owner and Legal Admins too; content changes are made in Word or by asking Clavia in the chat, and Open in Word opens Word (legal-template.r.in-word-mode-the-content-is-read-only-in-clavia, dec.2026-11-27.in-word-mode-the-content-is-read-only-in-clavia). When it is `clavia`, the template is edited in Clavia's own .docx editor and through the chat, and there is no Open in Word button at all (dec.2026-11-30.the-word-file-is-kept-in-clavia-and-editing-follows-the-toggle). An empty setting counts as Clavia (legal-intake-settings.set-template-edit-mode.r.the-mode-before-anyone-sets-it). The mode always follows the setting: while it is `word` and the company's SharePoint connection has dropped, the content stays read only in Clavia, with a nudge to reconnect SharePoint, and is never edited in Clavia's editor until the connection is back (legal-intake-settings.set-template-edit-mode.r.word-mode-needs-sharepoint). Read when the template page is read; nothing on the template stores it
- Uses the test [legal-template.c.may-change](../part-3-templates/legal-template/00-about.md) (may change the draft directly): the person owns the template, is a Legal Admin, or is on its share list as Editor (in chat share, Admin or Contributor), and the template is not read only (legal-template.c.is-read-only). Then their typing, renames, field changes, details and Clavia's changes on their ask go straight into the draft, in Clavia only (legal-template.r.wording-changes-in-clavia-only, dec.2026-12-03.templates-have-no-open-in-word). Since 27 Nov an Editor changes the draft directly, like the owner and Legal Admins (dec.2026-11-27.editors-edit-the-draft-directly)
- Example legal-template.open-in-editor.x.three-people-press-open-in-word: Given the company edits templates in Word; Grace owns the Draft "Mutual NDA"; Matt Rivera is its Editor; Lena is its Commenter. When each opens the template page. Then Grace's Open in Word and Matt's each open the one Word file, as Word opens it, with no Reviewing mode set for Matt; Lena's header shows no Open in Word, not even greyed out, and an open Lena sends straight to the server is refused; read back: Matt changes clause 3 in Word with Track changes off; Grace reloads the page and clause 3 reads as Matt wrote it, with no mark.
- Example legal-template.open-in-editor.x.grace-opens-the-nda-first: Given the company's SharePoint is connected; no template has ever been opened in Word; "Mutual NDA" uses Square brackets. When Grace presses Open in Word on "Mutual NDA". Then the library folder is made and kept on the settings row, the template's file is made in it from the draft, and Word opens it in a new tab, in Editing; read back: Grace goes back to Clavia; Activity's top line reads "You opened in Word", and the SharePoint library folder holds one file for "Mutual NDA", its blanks in square brackets.

#### legal-template.open-in-editor.r.a-commenter-is-not-offered-open-in-word · Open in Word is hidden from a Commenter
**The system shall** not show Open in Word, nor a disabled one, to a Commenter or to anyone else who may not change the template, and shall refuse on the server an open in Word they send anyway, so a Commenter sees the template in Clavia only.
- Status: removed.
- Uses the test [legal-template.c.is-read-only-for-the-person](../part-3-templates/legal-template/00-about.md) (is read only for this person): legal-template.c.may-change does not hold for the person: a Commenter, and everyone else who may see the template. They read the wording in Clavia and change nothing (dec.2026-11-27.a-commenter-sees-the-template-in-clavia-only)
- Uses the test [legal-template.c.may-change](../part-3-templates/legal-template/00-about.md) (may change the draft directly): the person owns the template, is a Legal Admin, or is on its share list as Editor (in chat share, Admin or Contributor), and the template is not read only (legal-template.c.is-read-only). Then their typing, renames, field changes, details and Clavia's changes on their ask go straight into the draft, in Clavia only (legal-template.r.wording-changes-in-clavia-only, dec.2026-12-03.templates-have-no-open-in-word). Since 27 Nov an Editor changes the draft directly, like the owner and Legal Admins (dec.2026-11-27.editors-edit-the-draft-directly)
- Example legal-template.open-in-editor.x.three-people-press-open-in-word: Given the company edits templates in Word; Grace owns the Draft "Mutual NDA"; Matt Rivera is its Editor; Lena is its Commenter. When each opens the template page. Then Grace's Open in Word and Matt's each open the one Word file, as Word opens it, with no Reviewing mode set for Matt; Lena's header shows no Open in Word, not even greyed out, and an open Lena sends straight to the server is refused; read back: Matt changes clause 3 in Word with Track changes off; Grace reloads the page and clause 3 reads as Matt wrote it, with no mark.

#### legal-template.open-in-editor.r.open-in-word-follows-the-edit-mode · Open in Word in Word mode, no Open in Word button at all in Clavia mode
**While** the company edits templates in Word (legal-template.c.wording-is-edited-in-word), **the system shall** offer Open in Word as legal-template.open-in-editor.r.who-may-and-in-which-mode and legal-template.open-in-editor.r.a-commenter-is-not-offered-open-in-word say; **while** it edits them in Clavia, **the system shall** show no Open in Word button at all, for anyone, open no Word session, and refuse on the server an open in Word that arrives anyway.
- Status: removed.
- Uses the test [legal-template.c.wording-is-edited-in-word](../part-3-templates/legal-template/00-about.md) (the content is edited in Word (removed)): never: removed under dec.2026-12-03.templates-have-no-open-in-word; there is no edit mode and a template is edited only in Clavia (legal-template.r.wording-changes-in-clavia-only, which dec.2026-11-27.editors-edit-the-draft-directly set before). Before: the company's template edit mode (legal-intake-settings.f.template-edit-mode) is `word`. Then the template's content in Clavia, its wording, fields, placeholders, placeholder style and suggestions, is read only, for the owner and Legal Admins too; content changes are made in Word or by asking Clavia in the chat, and Open in Word opens Word (legal-template.r.in-word-mode-the-content-is-read-only-in-clavia, dec.2026-11-27.in-word-mode-the-content-is-read-only-in-clavia). When it is `clavia`, the template is edited in Clavia's own .docx editor and through the chat, and there is no Open in Word button at all (dec.2026-11-30.the-word-file-is-kept-in-clavia-and-editing-follows-the-toggle). An empty setting counts as Clavia (legal-intake-settings.set-template-edit-mode.r.the-mode-before-anyone-sets-it). The mode always follows the setting: while it is `word` and the company's SharePoint connection has dropped, the content stays read only in Clavia, with a nudge to reconnect SharePoint, and is never edited in Clavia's editor until the connection is back (legal-intake-settings.set-template-edit-mode.r.word-mode-needs-sharepoint). Read when the template page is read; nothing on the template stores it
- Example legal-template.open-in-editor.x.clavia-mode-has-no-open-in-word: Given Roger owns "Mutual NDA (UK)". When Roger opens its page, and then sends an open in Word straight to the server. Then the header shows no Open in Word button; the open sent to the server is refused, no Word session opens and Activity has no "opened in Word"; read back: Roger reloads; the template is not open in Word for anyone.
- Example legal-template.open-in-editor.x.three-people-press-open-in-word: Given the company edits templates in Word; Grace owns the Draft "Mutual NDA"; Matt Rivera is its Editor; Lena is its Commenter. When each opens the template page. Then Grace's Open in Word and Matt's each open the one Word file, as Word opens it, with no Reviewing mode set for Matt; Lena's header shows no Open in Word, not even greyed out, and an open Lena sends straight to the server is refused; read back: Matt changes clause 3 in Word with Track changes off; Grace reloads the page and clause 3 reads as Matt wrote it, with no mark.

#### legal-template.open-in-editor.r.as-in-intake-through-the-one-sharepoint-connection · Open in Word goes through the company's one SharePoint connection, as in Intake
**When** a person who may opens the template in Word, **the system shall** sign in to SharePoint through the company's one connection, the same one Intake's documents use, open the template's Word file in Word in a new tab, and write the Activity line "opened in Word".
- Status: removed.
- Example legal-template.open-in-editor.x.grace-opens-the-nda-first: Given the company's SharePoint is connected; no template has ever been opened in Word; "Mutual NDA" uses Square brackets. When Grace presses Open in Word on "Mutual NDA". Then the library folder is made and kept on the settings row, the template's file is made in it from the draft, and Word opens it in a new tab, in Editing; read back: Grace goes back to Clavia; Activity's top line reads "You opened in Word", and the SharePoint library folder holds one file for "Mutual NDA", its blanks in square brackets.

#### legal-template.open-in-editor.r.the-library-folder-is-made-once · The one shared library folder is made once and reused by every template
**When** a template is opened in Word and the company has no library folder yet, **the system shall** make one on the SharePoint the one connection reaches, keep it on the settings row, and reuse it for every template after.
- Status: removed.
- Example legal-template.open-in-editor.x.grace-opens-the-nda-first: Given the company's SharePoint is connected; no template has ever been opened in Word; "Mutual NDA" uses Square brackets. When Grace presses Open in Word on "Mutual NDA". Then the library folder is made and kept on the settings row, the template's file is made in it from the draft, and Word opens it in a new tab, in Editing; read back: Grace goes back to Clavia; Activity's top line reads "You opened in Word", and the SharePoint library folder holds one file for "Mutual NDA", its blanks in square brackets.

#### legal-template.open-in-editor.r.a-templates-file-is-made-once · A template's Word file is made once, from the draft, and reused
**When** a template with no Word file yet is opened in Word, **the system shall** make its file in the library folder from the draft as it stands, with its placeholders in the template's style, and reuse that same file on every later open, by anyone.
- Status: removed.
- Example legal-template.open-in-editor.x.grace-opens-the-nda-first: Given the company's SharePoint is connected; no template has ever been opened in Word; "Mutual NDA" uses Square brackets. When Grace presses Open in Word on "Mutual NDA". Then the library folder is made and kept on the settings row, the template's file is made in it from the draft, and Word opens it in a new tab, in Editing; read back: Grace goes back to Clavia; Activity's top line reads "You opened in Word", and the SharePoint library folder holds one file for "Mutual NDA", its blanks in square brackets.
- Example legal-template.open-in-editor.x.roger-joins-graces-file: Given Grace has "Mutual NDA" open in Word. When Roger Bennett, a Legal Admin, presses Open in Word on it, twice in quick succession. Then Roger opens the same file Grace has open, once, not a second copy; read back: the library folder still holds one file for "Mutual NDA".

#### legal-template.open-in-editor.r.the-page-follows-word · While it is open in Word, the page follows the changes
**While** someone has the template open in Word, **the system shall** have the template page in Clavia follow the changes made there, without a reload, for everyone who has the page open, as the request page does for a document (legal-document.open-in-editor.r.the-page-re-reads-while-word-has-the-file).
- Status: removed.
- Example legal-template.open-in-editor.x.roger-watches-grace-in-word: Given Grace has "Mutual NDA" open in Word; Roger has its template page open in Clavia. When Grace rewrites clause 5 in Word. Then Roger's page shows the new clause 5 without a reload; read back: Roger reloads the page after Grace's session closes; clause 5 reads as Grace wrote it, and the draft, not a new version, holds it.

#### legal-template.open-in-editor.r.with-no-sharepoint-open-in-word-asks-to-sign-in · With no SharePoint connected, Open in Word asks the person to sign in to SharePoint
**When** a person who may presses Open in Word while the company edits templates in Word and SharePoint is not connected, **the system shall** nudge the person to sign in to SharePoint, never download the template in its place nor open it in Clavia's own editor, make no library folder, and write no "opened in Word" line, since nothing opened in Word; the template's Word file stays kept in Clavia (legal-template.f.blocks).
- Status: removed.
- Uses the test [legal-template.c.wording-is-edited-in-word](../part-3-templates/legal-template/00-about.md) (the content is edited in Word (removed)): never: removed under dec.2026-12-03.templates-have-no-open-in-word; there is no edit mode and a template is edited only in Clavia (legal-template.r.wording-changes-in-clavia-only, which dec.2026-11-27.editors-edit-the-draft-directly set before). Before: the company's template edit mode (legal-intake-settings.f.template-edit-mode) is `word`. Then the template's content in Clavia, its wording, fields, placeholders, placeholder style and suggestions, is read only, for the owner and Legal Admins too; content changes are made in Word or by asking Clavia in the chat, and Open in Word opens Word (legal-template.r.in-word-mode-the-content-is-read-only-in-clavia, dec.2026-11-27.in-word-mode-the-content-is-read-only-in-clavia). When it is `clavia`, the template is edited in Clavia's own .docx editor and through the chat, and there is no Open in Word button at all (dec.2026-11-30.the-word-file-is-kept-in-clavia-and-editing-follows-the-toggle). An empty setting counts as Clavia (legal-intake-settings.set-template-edit-mode.r.the-mode-before-anyone-sets-it). The mode always follows the setting: while it is `word` and the company's SharePoint connection has dropped, the content stays read only in Clavia, with a nudge to reconnect SharePoint, and is never edited in Clavia's editor until the connection is back (legal-intake-settings.set-template-edit-mode.r.word-mode-needs-sharepoint). Read when the template page is read; nothing on the template stores it
- Example legal-template.open-in-editor.x.no-sharepoint-asks-to-sign-in: Given the company edits templates in Word, and its SharePoint connection has dropped; Grace owns "Mutual NDA". When Grace presses Open in Word on "Mutual NDA". Then she is nudged to sign in to SharePoint; nothing downloads, Word does not open, and the wording stays read only in Clavia; read back: Grace reloads the page; nothing new is in the library folder, the template's Word file is still kept in Clavia, and Activity has no new "opened in Word" line.

#### legal-template.open-in-editor.r.the-fallback-writes-no-activity-line · A fallback to a download writes no "opened in Word"
**Removed on 2026-11-30:** Open in Word no longer falls back to a download (dec.2026-11-30.the-word-file-is-kept-in-clavia-and-editing-follows-the-toggle); with no SharePoint it asks the person to sign in (legal-template.open-in-editor.r.with-no-sharepoint-open-in-word-asks-to-sign-in), which writes no Activity line. The rule is kept for the record.
- Status: removed.

#### legal-template.open-in-editor.r.not-for-a-read-only-template · No Open in Word while the template is read only
**If** the template is Archived, or an older version is on show, **then the system shall** offer no Open in Word, and Download stays the way to take a copy; Open in Word always opens the template's latest draft, never an Archived template's read-only copy or an older version.
- Status: removed.
- Uses the test [legal-template.c.is-read-only](../part-3-templates/legal-template/00-about.md) (is read only): the template is Archived, or the template page shows an older version (legal-template-version.r.every-published-version-is-kept-and-opens-read-only). Then no one changes its wording, fields or details, nor suggests a change; with an older version on show, Fields, Details and Activity are read only too
- Example legal-template.open-in-editor.x.old-msa-has-no-open-in-word: Given "Old MSA" is Archived; Roger is a Legal Admin. When Roger opens its template page, and then opens v2 of "Vendor MSA" from Versions ▸. Then neither shows Open in Word; Download stays in the row ⋯.
- Example legal-template.open-in-editor.x.grace-opens-the-nda-first: Given the company's SharePoint is connected; no template has ever been opened in Word; "Mutual NDA" uses Square brackets. When Grace presses Open in Word on "Mutual NDA". Then the library folder is made and kept on the settings row, the template's file is made in it from the draft, and Word opens it in a new tab, in Editing; read back: Grace goes back to Clavia; Activity's top line reads "You opened in Word", and the SharePoint library folder holds one file for "Mutual NDA", its blanks in square brackets.

#### legal-template.open-in-editor.r.whose-marks-the-word-file-holds · The one Word file shows every tracked change, as Word does
**When** someone opens the template in Word, **the system shall** open the one Word file holding the draft with every waiting suggestion in it as a tracked change, each under its author's name, so everyone in the file, two people in it at once among them, sees every tracked change, as Word does; **while** the file is open, **the system shall** bring each change made there back at once, a change made with Track changes on as its author's suggestion and every other change into the draft, where everyone who can see the draft sees it in Clavia too (legal-template-suggestion.r.who-sees-the-marks). How a tracked change is settled in Word is legal-template.open-in-editor.r.accept-or-reject-in-word.
- Status: removed.
- Example legal-template.open-in-editor.x.matt-and-ana-review-in-word: Given Matt Rivera and Ana are both Editors of "DPA (EU)"; 2 tracked changes of Matt's wait as suggestions. When Ana opens it in Word while Matt is in it too, turns Track changes on and adds one change. Then Ana's Word file shows Matt's 2 suggestions as tracked changes, and Matt sees Ana's change in it, as Word shows them; read back: Ana's change shows on the page as Ana's suggestion at once, and Matt, Ana and the owner each see all 3.
- Example legal-template.open-in-editor.x.a-tracked-change-reaches-clavia-live: Given the company edits templates in Word; Roger Bennett owns "DPA (EU)" and has its page open in Clavia; Matt Rivera, its Editor, has it open in Word with Track changes on. When Matt adds a sub-processor sentence to clause 8, then turns Track changes off and fixes a typo in clause 2. Then Roger's page shows the clause 8 sentence as Matt's suggestion and the clause 2 fix in the draft, without a reload; read back: Roger reloads the template page; the clause 8 mark is there, Activity reads "Matt Rivera suggested a change", and clause 2 reads as fixed.

#### legal-template.open-in-editor.r.accept-or-reject-in-word · In Word, whatever Word lets a person do counts
**The system shall** take as final whatever Word allows a person to do in the template's Word file, whoever they are, the owner, a Legal Admin or an Editor: Track changes on or off is theirs to set, an edit with tracking off lands in the draft, and an accept or a reject done in Word settles that suggestion in Clavia at once, writing the Activity line the mark's own Accept or Reject writes (legal-template-suggestion.accept, legal-template-suggestion.reject); Clavia forces no Reviewing mode and undoes nothing Word allowed.
- Status: removed.
- Uses the test [legal-template.c.may-change](../part-3-templates/legal-template/00-about.md) (may change the draft directly): the person owns the template, is a Legal Admin, or is on its share list as Editor (in chat share, Admin or Contributor), and the template is not read only (legal-template.c.is-read-only). Then their typing, renames, field changes, details and Clavia's changes on their ask go straight into the draft, in Clavia only (legal-template.r.wording-changes-in-clavia-only, dec.2026-12-03.templates-have-no-open-in-word). Since 27 Nov an Editor changes the draft directly, like the owner and Legal Admins (dec.2026-11-27.editors-edit-the-draft-directly)
- Example legal-template.open-in-editor.x.roger-accepts-matts-change-in-word: Given Roger Bennett owns "DPA (EU)"; Matt Rivera's "sub-processors are listed in Annex 3" waits as his suggestion. When Roger opens it in Word in Editing and accepts that tracked change there. Then the suggestion is Accepted in Clavia at once, its words are in the draft, and its mark is gone for everyone; the Activity reads "Roger Bennett accepted Matt Rivera's change to Annex 3", as an accept from the mark writes; read back: Roger closes Word and reloads the page; the draft holds the Annex 3 words and no suggestion waits on them.
- Example legal-template.open-in-editor.x.matt-accepts-in-word: Given Matt Rivera, an Editor of "DPA (EU)", has it open in Word, where Ana's waiting suggestion shows as a tracked change. When Matt accepts Ana's tracked change in Word, as Word lets him. Then the suggestion is Accepted in Clavia at once, its words are in the draft, and Activity reads "Matt Rivera accepted Ana's change to Annex 3"; read back: Roger opens the page; no mark is left on Annex 3, and the draft holds Ana's words.

#### legal-template.open-in-editor.r.who-may · Only a legal admin may open a template in an editor
#### legal-template.open-in-editor.r.who-may · Only a legal admin may open a template in an editor
- Status: removed.

## 3. What happens to linked things

### Links this action changes

- **legal-template.l.editor-session-users** (legal-template → n/a: a platform user of the tenant, which is not a record of this app and has no page): **keep**. The person who opens it is added to who has the file open; the platform user is unchanged.
  - Rule [legal-template.open-in-editor.r.as-in-intake-through-the-one-sharepoint-connection](../part-3-templates/legal-template/open-in-editor.md) · Open in Word goes through the company's one SharePoint connection, as in Intake (its words are above).

## 4. People part way through

- **SharePoint Word (Legal template editor kinds)** (`kind.legal-template-editor.sharepoint`): **keep**. The person is taken straight into the one file in Word, in a new tab; others already in it go on, in the same file.
  - Rule [legal-template.open-in-editor.r.a-templates-file-is-made-once](../part-3-templates/legal-template/open-in-editor.md) · A template's Word file is made once, from the draft, and reused (its words are above).

## 5. Step kinds and triggers it reaches

Kinds that run this action:

- opened in Word (kind.legal-template-activity.opened-in-word): the opened in Word kind on Template activity events. Home: [kind.legal-template-activity.opened-in-word](../part-3-templates/kinds-legal-template-activity.md).
- SharePoint Word (kind.legal-template-editor.sharepoint): the SharePoint Word kind on Legal template editor kinds. Home: [kind.legal-template-editor.sharepoint](../part-3-templates/kinds-legal-template-editor.md).
- Edit in Word (kind.template-edit-mode.word): the Edit in Word kind on Where templates are edited. Home: [kind.template-edit-mode.word](../part-9-settings/kinds-template-edit-mode.md).

It edits a list that people walk through (kind.legal-template-editor). Each kind with an outside effect has its row in section 4.

History types it writes, and the triggers that listen to them:

- opened in Word (kind.legal-template-activity.opened-in-word). Triggers that listen: none.

## 6. History rows it writes

- [legal-template.history.opened-in-word](../part-3-templates/legal-template/00-about.md): **removed on 2026-12-03** (dec.2026-12-03.templates-have-no-open-in-word): no row of this kind is written; the id is kept for the record. As it stood before: one row of kind kind.legal-template-activity.opened-in-word: who and when. Copies: n/a: ids only. Name readable after the target is deleted: no: the person's name is read live. Kept for: as long as the template, and erased with it (dec.2026-11-29.template-activity-keeps-ids-and-goes-with-the-template).
- A person's history row of type opened in Word (kind.legal-template-activity.opened-in-word); see [kind.legal-template-activity.opened-in-word](../part-3-templates/kinds-legal-template-activity.md).

## 7. Other cases

- **call-fails**: [q.legal-template-open-in-editor-folder-made-then-file-fails](../part-3-templates/legal-template/open-in-editor.md). Answered question: Opening a template can write two things in one run: the shared library folder, when this is the workspace's first ever template open, and the template's own editor-file. If the folder is made but creating the file inside it then fails, is the half-made folder kept for the next attempt to reuse, or rolled back? legal-document.open-in-editor asked the same question of its own per-request folder and left it to the developers.
- **changed-while-open**: [legal-template.open-in-editor.r.the-page-follows-word](../part-3-templates/legal-template/open-in-editor.md) · While it is open in Word, the page follows the changes (removed).
- **copy**: n/a, opening makes no copy of the template; its one Word file is made once and reused, and a clone has none until it is opened (legal-template.clone).
- **deleted-link**: [legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends](../part-3-templates/legal-template/delete.md) · A gone template refuses what a page still showing it sends (decided).
- **empty-input**: n/a, Open in Word takes no input; a template with empty wording opens as an empty file.
- **input-while-busy**: [legal-template.open-in-editor.x.roger-joins-graces-file](../part-3-templates/legal-template/open-in-editor.md). Given Grace has "Mutual NDA" open in Word. When Roger Bennett, a Legal Admin, presses Open in Word on it, twice in quick succession. Then Roger opens the same file Grace has open, once, not a second copy; read back: the library folder still holds one file for "Mutual NDA".
- **locked**: [legal-template.open-in-editor.r.not-for-a-read-only-template](../part-3-templates/legal-template/open-in-editor.md) · No Open in Word while the template is read only (removed).
- **outside**: [legal-template.open-in-editor.r.as-in-intake-through-the-one-sharepoint-connection](../part-3-templates/legal-template/open-in-editor.md) · Open in Word goes through the company's one SharePoint connection, as in Intake (removed).
- **outside-must-not-hold**: [legal-template.open-in-editor.r.whose-marks-the-word-file-holds](../part-3-templates/legal-template/open-in-editor.md) · The one Word file shows every tracked change, as Word does (removed).
- **outside-value**: n/a, the SharePoint site and the library folder come from the company's one connection and its settings row (legal-intake-settings.f.template-library-folder); the file is named after the template, and nothing is fixed on every install.
- **part-done**: [q.legal-template-open-in-editor-folder-made-then-file-fails](../part-3-templates/legal-template/open-in-editor.md). Answered question: Opening a template can write two things in one run: the shared library folder, when this is the workspace's first ever template open, and the template's own editor-file. If the folder is made but creating the file inside it then fails, is the half-made folder kept for the next attempt to reuse, or rolled back? legal-document.open-in-editor asked the same question of its own per-request folder and left it to the developers.
- **read-cap**: n/a, it reads the one settings row for the library folder; it lists no rows.
- **read-when-run**: [legal-template.reclaim-into-the-draft.r.a-closed-session-goes-into-the-draft](../part-3-templates/legal-template/reclaim-into-the-draft.md) · A closed Word session's changes go into the draft, never a version (removed).
- **same-time**: [legal-template.open-in-editor.x.roger-joins-graces-file](../part-3-templates/legal-template/open-in-editor.md). Given Grace has "Mutual NDA" open in Word. When Roger Bennett, a Legal Admin, presses Open in Word on it, twice in quick succession. Then Roger opens the same file Grace has open, once, not a second copy; read back: the library folder still holds one file for "Mutual NDA".
- **server-check**: [legal-template.r.the-server-checks-every-action](../part-3-templates/legal-template/00-about.md) · The server checks every action (decided).
- **time**: n/a, the open takes effect at once; when a session counts as closed is legal-template.reclaim-into-the-draft.
- **who-may**: [legal-template.open-in-editor.r.a-commenter-is-not-offered-open-in-word](../part-3-templates/legal-template/open-in-editor.md) · Open in Word is hidden from a Commenter (removed).

## 8. Where the screen says something else

- screen.template-page.open-in-word shows: Open in Word. What really happens: opens the template's one Word file in Word, as Word opens it, for the owner, Legal Admins and Editors, who each change the draft directly; hidden from a Commenter; offered only while the company edits templates in Word, and in Clavia mode there is no Open in Word button at all; with no SharePoint connected it nudges the person to sign in to SharePoint and never downloads in its place (dec.2026-11-30.the-word-file-is-kept-in-clavia-and-editing-follows-the-toggle) (rule [legal-template.open-in-editor.r.who-may-and-in-which-mode](../part-3-templates/legal-template/open-in-editor.md)).

## 9. Rules on other pages that decide part of this

- [legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends](../part-3-templates/legal-template/delete.md) · A gone template refuses what a page still showing it sends (decided).
- [legal-template.reclaim-into-the-draft.r.a-closed-session-goes-into-the-draft](../part-3-templates/legal-template/reclaim-into-the-draft.md) · A closed Word session's changes go into the draft, never a version (removed).
- [legal-template.r.the-server-checks-every-action](../part-3-templates/legal-template/00-about.md) · The server checks every action (decided).

## 10. Open questions on the way

- [q.legal-template-open-in-editor-folder-made-then-file-fails](../part-3-templates/legal-template/open-in-editor.md) (one-way door, answered): Opening a template can write two things in one run: the shared library folder, when this is the workspace's first ever template open, and the template's own editor-file. If the folder is made but creating the file inside it then fails, is the half-made folder kept for the next attempt to reuse, or rolled back? legal-document.open-in-editor asked the same question of its own per-request folder and left it to the developers. If no answer: wait.
- [q.legal-template-open-in-word-fallback-activity](../part-3-templates/legal-template/open-in-editor.md) (two-way door, answered): Open in Word writes "opened in Word" in Activity, and with no editor connected it falls back to a download, which writes no Activity line. What does a fallback write? If no answer: nothing: no Word was opened, and a download writes no line.
- [q.legal-template-open-in-word-open-points](../part-3-templates/legal-template/open-in-editor.md) (two-way door, answered): Two things the request does not say about Open in Word. Is it offered on an Archived template or an older version on show? And the one Word file is shared, while each Editor sees only their own suggestions: whose marks does the file hold? If no answer: not offered while read only, Download stays; the file holds the draft without anyone's waiting suggestions, each Editor's tracked changes come back as their suggestions, and two Editors in it at once see each other's while both are in.
- [q.legal-template-two-editors-in-the-one-word-file](../part-3-templates/legal-template/open-in-editor.md) (two-way door, answered): The template has one Word file, made once and reused, holding the draft without suggestions, and each Editor sees only their own suggestions. Word shows every tracked change in a file to everyone in it. When a second Editor opens the template in Word while the first is still in it, how is each kept from seeing the other's tracked changes? If no answer: not the recommended option: as Word does, in both places, Hitansh Chandra on 2026-11-27 - pm:answers.md "In both places let it behave the way Word does (everyone in the Word file sees every tracked change, as Word does, and in Clavia too every suggested change is shown to everyone who can see the draft)".

See also: [the legal-template page](../part-3-templates/legal-template/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
